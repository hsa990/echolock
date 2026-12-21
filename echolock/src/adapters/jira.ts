/**
 * Read-only Jira adapter. Collects requirements and evidence attachments for one project,
 * as the current user, within request and time budgets, and reports exactly what could not be read.
 *
 * The gateway exposes only READ operations. There is no write path by construction.
 */
import { cmp } from '../engine/analyze';
import { ISSUE_KEY_RE, LIMITS, MANIFEST_FILENAME_RE } from '../schemas/evidence-v1';
import type { AccessReport, AttachmentInput, FetchStatus, RequirementInput, ScanInput } from '../engine/types';

export interface JiraResponse {
  status: number;
  headers: { get(name: string): string | null };
  json(): Promise<unknown>;
  arrayBuffer(): Promise<ArrayBuffer>;
}

/** Implemented by the resolver with api.asUser().requestJira (user permissions apply). */
export interface JiraGateway {
  /** POST /rest/api/3/search/jql (a read operation despite the verb). */
  searchJql(body: { jql: string; fields: string[]; maxResults: number; nextPageToken?: string }): Promise<JiraResponse>;
  /** GET /rest/api/3/attachment/content/{id}?redirect=false */
  attachmentContent(attachmentId: string): Promise<JiraResponse>;
  /** GET /rest/api/3/project/{key}/version?startAt=&maxResults=50&orderBy=-sequence */
  projectVersions(projectKey: string, startAt: number): Promise<JiraResponse>;
  /** GET /rest/api/3/version/{id} */
  version(id: string): Promise<JiraResponse>;
}

export interface Budget {
  maxRequests: number;
  deadlineMs: number; // total wall-clock budget for collection
  requestTimeoutMs: number;
  maxRetries: number;
  maxPagesPerQuery: number;
  pageSize: number;
  maxConcurrentDownloads: number;
}

export const DEFAULT_BUDGET: Budget = {
  // Every attachment the engine will evaluate (200), 2 x 10 search pages, release checks, and some retries.
  // Six downloads at a time leaves about 0.5 s per attachment inside the deadline.
  maxRequests: 240,
  deadlineMs: 18_000, // resolver invocations time out at 25 s
  requestTimeoutMs: 8_000,
  maxRetries: 2,
  maxPagesPerQuery: 10,
  pageSize: 100,
  maxConcurrentDownloads: 6,
};

export const REQUIREMENT_LABEL = 'echolock-requirement';
export const PROJECT_KEY_RE = /^[A-Z][A-Z0-9_]{0,9}$/;
export const RELEASE_ID_RE = /^[1-9]\d{0,17}$/;

/** The release is missing, in another project, hidden from the user, or could not be confirmed. */
export class ReleaseNotFoundError extends Error {
  constructor(message = 'This release does not exist in this project, or you cannot see it.') {
    super(message);
    this.name = 'ReleaseNotFoundError';
  }
}

export interface CollectStats {
  requests: number;
  retries: number;
  elapsedMs: number;
  requirementPages: number;
  evidencePages: number;
}

type Outcome<T> = { ok: true; value: T } | { ok: false; status: FetchStatus; detail: string };

function mapStatus(status: number): FetchStatus {
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not_found';
  if (status === 429) return 'rate_limited';
  return 'server_error';
}

/** The Forge proxy failed before Jira answered. Handled like the same HTTP error from Jira: bounded retry, then reported. */
function failedResponse(status: number): JiraResponse {
  return { status: status >= 400 && status <= 599 ? status : 502, headers: { get: () => null }, json: async () => null, arrayBuffer: async () => new ArrayBuffer(0) };
}

export interface Clock {
  now(): number;
  sleep(ms: number): Promise<void>;
}
export const realClock: Clock = { now: () => Date.now(), sleep: (ms) => new Promise((r) => setTimeout(r, ms)) };

export class Collector {
  readonly stats: CollectStats = { requests: 0, retries: 0, elapsedMs: 0, requirementPages: 0, evidencePages: 0 };
  private readonly started: number;

  constructor(
    private readonly gateway: JiraGateway,
    private readonly budget: Budget = DEFAULT_BUDGET,
    private readonly clock: Clock = realClock,
  ) {
    this.started = clock.now();
  }

  get maxConcurrentDownloads(): number {
    return this.budget.maxConcurrentDownloads;
  }

  private remainingMs(): number {
    return this.budget.deadlineMs - (this.clock.now() - this.started);
  }

  /** One logical request with timeout, bounded retries on 429/5xx, and budget accounting. */
  private async call(fn: () => Promise<JiraResponse>): Promise<Outcome<JiraResponse>> {
    for (let attempt = 0; ; attempt++) {
      if (this.stats.requests >= this.budget.maxRequests) return { ok: false, status: 'budget_exhausted', detail: 'request budget exhausted' };
      const remaining = this.remainingMs();
      if (remaining <= 0) return { ok: false, status: 'budget_exhausted', detail: 'time budget exhausted' };
      this.stats.requests++;
      let res: JiraResponse;
      try {
        res = await withTimeout(fn(), Math.min(this.budget.requestTimeoutMs, remaining));
      } catch (e) {
        if (e instanceof TimeoutError) return { ok: false, status: 'timeout', detail: 'request timed out' };
        // Anything but a proxy failure must surface to the resolver, above all the Forge consent error.
        if ((e as Error | null)?.name !== 'PROXY_ERR') throw e;
        res = failedResponse(Number((e as { status?: unknown }).status));
      }
      if (res.status >= 200 && res.status < 300) return { ok: true, value: res };
      const status = mapStatus(res.status);
      const retryable = res.status === 429 || res.status >= 500;
      if (!retryable || attempt >= this.budget.maxRetries) return { ok: false, status, detail: `HTTP ${res.status}` };
      const retryAfter = Number(res.headers.get('retry-after'));
      const delay = Math.min(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 250 * 2 ** attempt, 2000);
      if (delay >= this.remainingMs()) return { ok: false, status, detail: `HTTP ${res.status}; no time left to retry` };
      this.stats.retries++;
      await this.clock.sleep(delay);
    }
  }

  /** The body can also hang or break after the headers arrived. Returns null when it cannot be read in time. */
  private async json(res: JiraResponse): Promise<any> {
    try {
      return await withTimeout(res.json(), Math.min(this.budget.requestTimeoutMs, this.remainingMs()));
    } catch {
      return null;
    }
  }

  /** Paginated JQL search with nextPageToken. Returns issues read so far and whether every page was read. */
  async search(jql: string, fields: string[], problems: AccessReport['problems'], label: string): Promise<{ issues: any[]; complete: boolean; pages: number }> {
    const issues: any[] = [];
    let token: string | undefined;
    for (let page = 1; page <= this.budget.maxPagesPerQuery; page++) {
      const out = await this.call(() => this.gateway.searchJql({ jql, fields, maxResults: this.budget.pageSize, ...(token ? { nextPageToken: token } : {}) }));
      if (!out.ok) {
        problems.push({ kind: 'search', ref: `${label} page ${page}`, status: out.status, detail: out.detail });
        return { issues, complete: false, pages: page };
      }
      const body: any = await this.json(out.value);
      if (!body || !Array.isArray(body.issues)) {
        problems.push({ kind: 'search', ref: `${label} page ${page}`, status: 'server_error', detail: 'unreadable or unexpected response' });
        return { issues, complete: false, pages: page };
      }
      issues.push(...body.issues);
      token = typeof body.nextPageToken === 'string' && body.nextPageToken ? body.nextPageToken : undefined;
      if (!token || body.isLast === true) return { issues, complete: true, pages: page };
    }
    problems.push({ kind: 'search', ref: `${label}`, status: 'budget_exhausted', detail: `more than ${this.budget.maxPagesPerQuery} pages` });
    return { issues, complete: false, pages: this.budget.maxPagesPerQuery };
  }

  /** Paginated project versions in Jira's order. `complete` is true only when Jira confirmed the last page. */
  async versions(projectKey: string): Promise<{ versions: any[]; complete: boolean }> {
    const versions: any[] = [];
    for (let page = 1; page <= this.budget.maxPagesPerQuery; page++) {
      const out = await this.call(() => this.gateway.projectVersions(projectKey, versions.length));
      if (!out.ok) return { versions, complete: false };
      const body: any = await this.json(out.value);
      if (!body || !Array.isArray(body.values)) return { versions, complete: false };
      versions.push(...body.values);
      if (body.isLast === true || (Number.isFinite(body.total) && versions.length >= body.total)) return { versions, complete: true };
      if (body.values.length === 0) return { versions, complete: false };
    }
    return { versions, complete: false };
  }

  /** Confirms that a version belongs to the context project. Throws ReleaseNotFoundError otherwise. */
  async release(projectKey: string, projectId: string | null, releaseId: string): Promise<{ id: string; name: string }> {
    const out = await this.call(() => this.gateway.version(releaseId));
    if (!out.ok) {
      if (out.status === 'unauthorized' || out.status === 'forbidden' || out.status === 'not_found') throw new ReleaseNotFoundError();
      throw new ReleaseNotFoundError(`Jira could not confirm this release (${out.detail}). Try again.`);
    }
    const v: any = await this.json(out.value);
    if (String(v?.id) !== releaseId || typeof v.name !== 'string') throw new ReleaseNotFoundError();
    const inProject =
      projectId !== null && v.projectId !== undefined
        ? String(v.projectId) === projectId
        : (await this.versions(projectKey)).versions.some((x) => String(x?.id) === releaseId);
    if (!inProject) throw new ReleaseNotFoundError();
    return { id: releaseId, name: v.name.slice(0, 255) };
  }

  async download(attachmentId: string): Promise<Outcome<Uint8Array>> {
    const out = await this.call(() => this.gateway.attachmentContent(attachmentId));
    if (!out.ok) return out;
    let buf: Uint8Array;
    try {
      buf = new Uint8Array(await withTimeout(out.value.arrayBuffer(), Math.min(this.budget.requestTimeoutMs, this.remainingMs())));
    } catch (e) {
      if (e instanceof TimeoutError) return { ok: false, status: 'timeout', detail: 'download timed out' };
      return { ok: false, status: 'server_error', detail: 'download failed' };
    }
    if (buf.byteLength > LIMITS.maxManifestBytes) return { ok: false, status: 'too_large', detail: 'body exceeded manifest limit' };
    return { ok: true, value: buf };
  }

  finish(): CollectStats {
    this.stats.elapsedMs = this.clock.now() - this.started;
    return this.stats;
  }
}

export async function collectProjectScan(
  gateway: JiraGateway,
  opts: {
    projectKey: string;
    /** From the Forge context. When null, membership of a release is checked against the project's version list. */
    projectId?: string | null;
    /** Limits both queries to one Jira version of the project. */
    releaseId?: string | null;
    targetRevision: string | null;
    evaluatedAt: string;
    budget?: Budget;
    clock?: Clock;
  },
): Promise<{ input: ScanInput; release: { id: string; name: string } | null; stats: CollectStats }> {
  if (!PROJECT_KEY_RE.test(opts.projectKey)) throw new Error('invalid project key');
  const releaseId = opts.releaseId ?? null;
  if (releaseId !== null && !RELEASE_ID_RE.test(releaseId)) throw new Error('invalid release id');
  const c = new Collector(gateway, opts.budget ?? DEFAULT_BUDGET, opts.clock ?? realClock);
  const problems: AccessReport['problems'] = [];
  const release = releaseId === null ? null : await c.release(opts.projectKey, opts.projectId ?? null, releaseId);

  // Only a validated key and validated digits ever reach JQL; the release name never does.
  const where = `project = "${opts.projectKey}"${release ? ` AND fixVersion = ${release.id}` : ''}`;
  const versionField = release ? ['fixVersions'] : [];
  // JQL may resolve a number to a version NAMED with those digits. Keep only work items that carry the id,
  // and call the scan incomplete if there were others, because the right ones may be missing.
  const inRelease = (issues: any[], label: string): any[] => {
    if (!release) return issues;
    const kept = issues.filter((i) => Array.isArray(i?.fields?.fixVersions) && i.fields.fixVersions.some((v: any) => String(v?.id) === release.id));
    if (kept.length < issues.length) {
      problems.push({ kind: 'search', ref: label, status: 'server_error', detail: `Jira returned ${issues.length - kept.length} work item(s) that are not in the selected release` });
    }
    return kept;
  };

  const reqSearch = await c.search(
    `${where} AND labels = "${REQUIREMENT_LABEL}" ORDER BY key ASC`,
    ['summary', 'status', ...versionField],
    problems,
    'requirements',
  );
  c.stats.requirementPages = reqSearch.pages;
  const requirements: RequirementInput[] = [];
  const seen = new Set<string>();
  for (const issue of inRelease(reqSearch.issues, 'requirements')) {
    const key = typeof issue?.key === 'string' ? issue.key : '';
    if (!ISSUE_KEY_RE.test(key) || seen.has(key)) continue;
    seen.add(key);
    const cat = issue.fields?.status?.statusCategory?.key;
    requirements.push({
      key,
      summary: typeof issue.fields?.summary === 'string' ? issue.fields.summary.slice(0, 255) : undefined,
      jiraStatusCategory: cat === 'new' || cat === 'indeterminate' || cat === 'done' ? cat : undefined,
    });
  }

  const evSearch = await c.search(`${where} AND attachments IS NOT EMPTY ORDER BY key ASC`, ['attachment', ...versionField], problems, 'evidence');
  c.stats.evidencePages = evSearch.pages;
  const found = new Map<string, Omit<AttachmentInput, 'fetchStatus' | 'bytes'>>();
  for (const issue of inRelease(evSearch.issues, 'evidence')) {
    const issueKey = typeof issue?.key === 'string' && ISSUE_KEY_RE.test(issue.key) ? issue.key : null;
    if (!issueKey) continue;
    if (!Array.isArray(issue.fields?.attachment)) {
      // The query matched this item because it has attachments, so evidence (or a failure) may be hidden here.
      problems.push({ kind: 'issue', ref: issueKey, status: 'server_error', detail: 'Jira did not return the attachment list' });
      continue;
    }
    for (const a of issue.fields.attachment) {
      const id = String(a?.id ?? '');
      const filename = typeof a?.filename === 'string' ? a.filename.slice(0, 255) : '';
      if (!/^\d{1,18}$/.test(id) || !MANIFEST_FILENAME_RE.test(filename)) continue;
      found.set(`${issueKey}/${id}`, { issueKey, attachmentId: id, filename, size: Number.isFinite(a?.size) ? Number(a.size) : 0 });
    }
  }
  // Same order and cut-off as the engine, so requests are spent only on attachments it will evaluate.
  const ordered = [...found].sort(([a], [b]) => cmp(a, b));
  const results = await mapBounded(ordered, c.maxConcurrentDownloads, async ([, a], i): Promise<Outcome<Uint8Array>> => {
    if (a.size > LIMITS.maxManifestBytes) return { ok: false, status: 'too_large', detail: 'declared size exceeds manifest limit' };
    if (i >= LIMITS.maxAttachmentsPerScan) return { ok: false, status: 'budget_exhausted', detail: `beyond the limit of ${LIMITS.maxAttachmentsPerScan} attachments` };
    return c.download(a.attachmentId);
  });
  const attachments: AttachmentInput[] = ordered.map(([ref, a], i) => {
    const got = results[i]!;
    if (got.ok) return { ...a, fetchStatus: 'ok', bytes: got.value };
    if (got.status !== 'too_large') problems.push({ kind: 'attachment', ref, status: got.status, detail: got.detail });
    return { ...a, fetchStatus: got.status };
  });

  const complete = reqSearch.complete && evSearch.complete && problems.length === 0;
  return {
    input: {
      scope: release ? { kind: 'version', key: opts.projectKey, label: release.name } : { kind: 'project', key: opts.projectKey },
      targetRevision: opts.targetRevision,
      requirements,
      attachments,
      access: { complete, problems },
      evaluatedAt: opts.evaluatedAt,
    },
    release,
    stats: c.finish(),
  };
}

/** Runs fn over items with at most `limit` in flight. Results keep item order; the first throw stops new work. */
async function mapBounded<T, R>(items: readonly T[], limit: number, fn: (item: T, index: number) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      try {
        out[i] = await fn(items[i]!, i);
      } catch (e) {
        next = items.length;
        throw e;
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

class TimeoutError extends Error {}
function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    p.finally(() => timer && clearTimeout(timer)),
    new Promise<T>((_, reject) => {
      timer = setTimeout(() => reject(new TimeoutError('timeout')), ms);
    }),
  ]);
}
