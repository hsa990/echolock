/**
 * Read-only Jira adapter. Collects requirements and evidence attachments for one project,
 * as the current user, within request and time budgets, and reports exactly what could not be read.
 *
 * The gateway exposes only two READ operations. There is no write path by construction.
 */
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
}

export interface Budget {
  maxRequests: number;
  deadlineMs: number; // total wall-clock budget for collection
  requestTimeoutMs: number;
  maxRetries: number;
  maxPagesPerQuery: number;
  pageSize: number;
}

export const DEFAULT_BUDGET: Budget = {
  maxRequests: 80,
  deadlineMs: 18_000, // resolver invocations time out at 25 s
  requestTimeoutMs: 8_000,
  maxRetries: 2,
  maxPagesPerQuery: 10,
  pageSize: 100,
};

export const REQUIREMENT_LABEL = 'echolock-requirement';
const PROJECT_KEY_RE = /^[A-Z][A-Z0-9_]{0,9}$/;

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
        throw e; // e.g. Forge consent / auth errors must surface to the resolver, not be hidden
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
      const body: any = await out.value.json().catch(() => null);
      if (!body || !Array.isArray(body.issues)) {
        problems.push({ kind: 'search', ref: `${label} page ${page}`, status: 'server_error', detail: 'unexpected response shape' });
        return { issues, complete: false, pages: page };
      }
      issues.push(...body.issues);
      token = typeof body.nextPageToken === 'string' && body.nextPageToken ? body.nextPageToken : undefined;
      if (!token || body.isLast === true) return { issues, complete: true, pages: page };
    }
    problems.push({ kind: 'search', ref: `${label}`, status: 'budget_exhausted', detail: `more than ${this.budget.maxPagesPerQuery} pages` });
    return { issues, complete: false, pages: this.budget.maxPagesPerQuery };
  }

  async download(attachmentId: string): Promise<Outcome<Uint8Array>> {
    const out = await this.call(() => this.gateway.attachmentContent(attachmentId));
    if (!out.ok) return out;
    const buf = new Uint8Array(await out.value.arrayBuffer());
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
  opts: { projectKey: string; targetRevision: string | null; evaluatedAt: string; budget?: Budget; clock?: Clock },
): Promise<{ input: ScanInput; stats: CollectStats }> {
  if (!PROJECT_KEY_RE.test(opts.projectKey)) throw new Error('invalid project key');
  const c = new Collector(gateway, opts.budget ?? DEFAULT_BUDGET, opts.clock ?? realClock);
  const problems: AccessReport['problems'] = [];

  const reqSearch = await c.search(
    `project = "${opts.projectKey}" AND labels = "${REQUIREMENT_LABEL}" ORDER BY key ASC`,
    ['summary', 'status'],
    problems,
    'requirements',
  );
  c.stats.requirementPages = reqSearch.pages;
  const requirements: RequirementInput[] = [];
  const seen = new Set<string>();
  for (const issue of reqSearch.issues) {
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

  const evSearch = await c.search(`project = "${opts.projectKey}" AND attachments IS NOT EMPTY ORDER BY key ASC`, ['attachment'], problems, 'evidence');
  c.stats.evidencePages = evSearch.pages;
  const attachments: AttachmentInput[] = [];
  for (const issue of evSearch.issues) {
    const issueKey = typeof issue?.key === 'string' && ISSUE_KEY_RE.test(issue.key) ? issue.key : null;
    if (!issueKey) continue;
    const list = Array.isArray(issue.fields?.attachment) ? issue.fields.attachment : [];
    for (const a of list) {
      const id = String(a?.id ?? '');
      const filename = typeof a?.filename === 'string' ? a.filename.slice(0, 255) : '';
      if (!/^\d{1,18}$/.test(id) || !MANIFEST_FILENAME_RE.test(filename)) continue;
      const size = Number.isFinite(a?.size) ? Number(a.size) : 0;
      if (size > LIMITS.maxManifestBytes) {
        attachments.push({ issueKey, attachmentId: id, filename, size, fetchStatus: 'too_large' });
        continue;
      }
      const got = await c.download(id);
      if (got.ok) attachments.push({ issueKey, attachmentId: id, filename, size, fetchStatus: 'ok', bytes: got.value });
      else {
        attachments.push({ issueKey, attachmentId: id, filename, size, fetchStatus: got.status });
        if (got.status !== 'too_large') problems.push({ kind: 'attachment', ref: `${issueKey}/${id}`, status: got.status, detail: got.detail });
      }
    }
  }

  const complete = reqSearch.complete && evSearch.complete && problems.length === 0;
  return {
    input: {
      scope: { kind: 'project', key: opts.projectKey },
      targetRevision: opts.targetRevision,
      requirements,
      attachments,
      access: { complete, problems },
      evaluatedAt: opts.evaluatedAt,
    },
    stats: c.finish(),
  };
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
