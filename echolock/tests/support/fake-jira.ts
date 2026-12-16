/** In-memory Jira double: per-user visibility, nextPageToken pagination, scripted HTTP failures. Test-only. */
import type { JiraGateway, JiraResponse } from '../../src/adapters/jira';

export interface FakeAttachment { id: string; filename: string; bytes: Uint8Array; size?: number; }
export interface FakeIssue { key: string; labels?: string[]; statusCategory?: string; summary?: string; attachments?: FakeAttachment[]; visibleTo?: string[] }

const res = (status: number, body: unknown, headers: Record<string, string> = {}): JiraResponse => ({
  status,
  headers: { get: (n) => headers[n.toLowerCase()] ?? null },
  json: async () => body,
  arrayBuffer: async () => (body instanceof Uint8Array ? body.slice().buffer : new TextEncoder().encode(JSON.stringify(body)).buffer),
});

export class FakeJira {
  calls: { op: string; arg: string; user: string }[] = [];
  /** key: "search:requirements:<page>" | "search:evidence:<page>" | "att:<id>" → queued statuses (then success). */
  failures = new Map<string, Array<number | 'hang' | 'throw-consent'>>();
  constructor(public issues: FakeIssue[], public pageSize?: number) {}

  private visible(user: string) {
    return this.issues.filter((i) => !i.visibleTo || i.visibleTo.includes(user));
  }
  private scripted(key: string): JiraResponse | 'hang' | 'throw-consent' | null {
    const q = this.failures.get(key);
    if (!q || !q.length) return null;
    const s = q.shift()!;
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
        const project = /project = "([A-Z0-9_]+)"/.exec(body.jql)![1]!;
        const all = this.visible(user)
          .filter((i) => i.key.startsWith(`${project}-`))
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
              attachment: (i.attachments ?? []).map((a) => ({ id: a.id, filename: a.filename, size: a.size ?? a.bytes.byteLength })),
            },
          })),
          ...(next ? { nextPageToken: next } : {}),
          isLast: !next,
        });
      },
      attachmentContent: async (id) => {
        this.calls.push({ op: 'attachment', arg: id, user });
        const s = this.scripted(`att:${id}`);
        if (s === 'hang') return new Promise(() => {});
        if (s === 'throw-consent') throw Object.assign(new Error('NEEDS_AUTHENTICATION_ERR'), { code: 'NEEDS_AUTHENTICATION_ERR' });
        if (s) return s;
        const owner = this.visible(user).find((i) => i.attachments?.some((a) => a.id === id));
        if (!owner) return res(this.issues.some((i) => i.attachments?.some((a) => a.id === id)) ? 403 : 404, {});
        return res(200, owner.attachments!.find((a) => a.id === id)!.bytes);
      },
    };
  }
}
