/** In-memory Jira double: per-user visibility, nextPageToken pagination, scripted HTTP failures. Test-only. */
import type { JiraGateway, JiraResponse } from '../../src/adapters/jira';

export interface FakeAttachment { id: string; filename: string; bytes: Uint8Array; size?: number; }
export interface FakeIssue { key: string; labels?: string[]; statusCategory?: string; summary?: string; attachments?: FakeAttachment[]; visibleTo?: string[]; fixVersions?: string[] }
export interface FakeVersion { id: string; name: string; project?: string; description?: string; released?: boolean; archived?: boolean; releaseDate?: string; visibleTo?: string[] }

const res = (status: number, body: unknown, headers: Record<string, string> = {}): JiraResponse => ({
  status,
  headers: { get: (n) => headers[n.toLowerCase()] ?? null },
  json: async () => body,
  arrayBuffer: async () => (body instanceof Uint8Array ? body.slice().buffer : new TextEncoder().encode(JSON.stringify(body)).buffer),
});

export class FakeJira {
  calls: { op: string; arg: string; user: string }[] = [];
  /** key: "search:requirements:<page>" | "search:evidence:<page>" | "att:<id>" | "versions:<page>" | "version:<id>" → queued statuses (then success). */
  failures = new Map<string, Array<number | 'hang' | 'throw-consent' | 'throw-proxy'>>();
  /** Every JQL string received. */
  jql: string[] = [];
  /** Emulates JQL resolving a number to a version NAME before an id. */
  numericNameWins = false;
  maxInFlight = 0;
  private inFlight = 0;
  /** In Jira's order (newest first). `project` defaults to PAY. */
  constructor(public issues: FakeIssue[], public pageSize?: number, public versions: FakeVersion[] = [], public versionPageSize = 50) {}

  static projectId(key: string): number {
    return 10_000 + [...key].reduce((n, c) => n * 7 + c.charCodeAt(0), 0);
  }
  private versionJson(v: FakeVersion) {
    return {
      id: v.id, name: v.name, released: v.released ?? false, archived: v.archived ?? false, projectId: FakeJira.projectId(v.project ?? 'PAY'),
      ...(v.description !== undefined ? { description: v.description } : {}),
      ...(v.releaseDate ? { releaseDate: v.releaseDate } : {}),
    };
  }
  private visibleVersions(user: string) {
    return this.versions.filter((v) => !v.visibleTo || v.visibleTo.includes(user));
  }

  private visible(user: string) {
    return this.issues.filter((i) => !i.visibleTo || i.visibleTo.includes(user));
  }
  private scripted(key: string): JiraResponse | 'hang' | 'throw-consent' | null {
    const q = this.failures.get(key);
    if (!q || !q.length) return null;
    const s = q.shift()!;
    // The shape @forge/api throws when its proxy, not Jira, fails.
    if (s === 'throw-proxy') throw Object.assign(new Error('Forge platform failed to process runtime HTTP request - 502 - UPSTREAM'), { name: 'PROXY_ERR', status: 502, errorCode: 'UPSTREAM' });
    if (s === 'hang' || s === 'throw-consent') return s;
    return res(s, { errorMessages: ['scripted'] }, s === 429 ? { 'retry-after': '0.01' } : {});
  }

  gatewayFor(user: string): JiraGateway {
    return {
      searchJql: async (body) => {
        const label = body.jql.includes('labels = "echolock-requirement"') ? 'requirements' : 'evidence';
        const offset = Number(body.nextPageToken ?? 0);
        const page = Math.floor(offset / (this.pageSize ?? body.maxResults)) + 1;
        this.calls.push({ op: 'search', arg: `${label}:${page}`, user });
        const s = this.scripted(`search:${label}:${page}`);
        if (s === 'hang') return new Promise(() => {});
        if (s === 'throw-consent') throw Object.assign(new Error('NEEDS_AUTHENTICATION_ERR'), { code: 'NEEDS_AUTHENTICATION_ERR' });
        if (s) return s;
        this.jql.push(body.jql);
        const project = /project = "([A-Z0-9_]+)"/.exec(body.jql)![1]!;
        const asked = / AND fixVersion = (\d+) AND /.exec(body.jql)?.[1];
        const named = this.numericNameWins ? this.versions.find((v) => (v.project ?? 'PAY') === project && v.name === asked) : undefined;
        const fixVersion = named?.id ?? asked;
        const all = this.visible(user)
          .filter((i) => i.key.startsWith(`${project}-`))
          .filter((i) => fixVersion === undefined || i.fixVersions?.includes(fixVersion))
          .filter((i) => (label === 'requirements' ? i.labels?.includes('echolock-requirement') : (i.attachments?.length ?? 0) > 0))
          .sort((a, b) => (a.key < b.key ? -1 : 1));
        const size = this.pageSize ?? body.maxResults;
        const slice = all.slice(offset, offset + size);
        const next = offset + size < all.length ? String(offset + size) : undefined;
        return res(200, {
          issues: slice.map((i) => ({
            key: i.key,
            fields: {
              summary: i.summary ?? i.key,
              status: { statusCategory: { key: i.statusCategory ?? 'done' } },
              ...(body.fields.includes('fixVersions') ? { fixVersions: (i.fixVersions ?? []).map((id) => ({ id })) } : {}),
              attachment: (i.attachments ?? []).map((a) => ({ id: a.id, filename: a.filename, size: a.size ?? a.bytes.byteLength })),
            },
          })),
          ...(next ? { nextPageToken: next } : {}),
          isLast: !next,
        });
      },
      attachmentContent: async (id) => {
        this.calls.push({ op: 'attachment', arg: id, user });
        this.maxInFlight = Math.max(this.maxInFlight, ++this.inFlight);
        await new Promise((r) => setTimeout(r, 0));
        this.inFlight--;
        const s = this.scripted(`att:${id}`);
        if (s === 'hang') return new Promise(() => {});
        if (s === 'throw-consent') throw Object.assign(new Error('NEEDS_AUTHENTICATION_ERR'), { code: 'NEEDS_AUTHENTICATION_ERR' });
        if (s) return s;
        const owner = this.visible(user).find((i) => i.attachments?.some((a) => a.id === id));
        if (!owner) return res(this.issues.some((i) => i.attachments?.some((a) => a.id === id)) ? 403 : 404, {});
        return res(200, owner.attachments!.find((a) => a.id === id)!.bytes);
      },
      projectVersions: async (projectKey, startAt) => {
        const page = Math.floor(startAt / this.versionPageSize) + 1;
        this.calls.push({ op: 'versions', arg: `${projectKey}:${startAt}`, user });
        const s = this.scripted(`versions:${page}`);
        if (s === 'hang') return new Promise(() => {});
        if (s === 'throw-consent') throw Object.assign(new Error('NEEDS_AUTHENTICATION_ERR'), { code: 'NEEDS_AUTHENTICATION_ERR' });
        if (s) return s;
        const all = this.visibleVersions(user).filter((v) => (v.project ?? 'PAY') === projectKey);
        const values = all.slice(startAt, startAt + this.versionPageSize).map((v) => this.versionJson(v));
        return res(200, { startAt, maxResults: this.versionPageSize, total: all.length, isLast: startAt + values.length >= all.length, values });
      },
      version: async (id) => {
        this.calls.push({ op: 'version', arg: id, user });
        const s = this.scripted(`version:${id}`);
        if (s === 'hang') return new Promise(() => {});
        if (s === 'throw-consent') throw Object.assign(new Error('NEEDS_AUTHENTICATION_ERR'), { code: 'NEEDS_AUTHENTICATION_ERR' });
        if (s) return s;
        const v = this.visibleVersions(user).find((x) => x.id === id);
        return v ? res(200, this.versionJson(v)) : res(404, {});
      },
    };
  }
}
