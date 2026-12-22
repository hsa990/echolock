import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { collectProjectScan, DEFAULT_BUDGET } from '../../src/adapters/jira';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { createScanHandler } from '../../src/resolver/scan';
import { FakeJira, type FakeIssue } from '../support/fake-jira';
import { buildManifest, REV } from '../support/fixtures';

const GEN = join(import.meta.dirname, '../../fixtures/evidence/generated');
function generated(name: string) {
  const dir = join(GEN, readdirSync(GEN).find((d) => d.startsWith(`${name}-`))!);
  const meta = JSON.parse(readFileSync(join(dir, 'scenario.json'), 'utf8'));
  return { meta, files: meta.attachments.map((a: any) => ({ ...a, bytes: new Uint8Array(readFileSync(join(dir, a.file))) })) };
}
const reqIssues = (): FakeIssue[] => ['PAY-1', 'PAY-2', 'PAY-3'].map((key) => ({ key, labels: ['echolock-requirement'] }));
function projectFrom(name: string): { issues: FakeIssue[]; target: string } {
  const { meta, files } = generated(name);
  const byIssue = new Map<string, FakeIssue>();
  for (const f of files) {
    const i: FakeIssue = byIssue.get(f.issueKey) ?? { key: f.issueKey, attachments: [] };
    i.attachments!.push({ id: f.attachmentId, filename: f.file, bytes: f.bytes });
    byIssue.set(f.issueKey, i);
  }
  return { issues: [...reqIssues(), ...byIssue.values()], target: meta.targetRevision };
}
const ctx = (accountId = 'user-a', key = 'PAY') => ({ accountId, cloudId: 'cloud-1', extension: { project: { key } } });
const handlerFor = (jira: FakeJira, budget = { ...DEFAULT_BUDGET, requestTimeoutMs: 200 }) =>
  createScanHandler({ gatewayFor: (c) => jira.gatewayFor(c.accountId!), hasher: nodeHasher, now: () => new Date(), requestId: () => 'req-1', budget });

describe('adapter + resolver against a fake Jira', () => {
  it('real scenario B evidence → 66.7 % resilience, minimal requests', async () => {
    const { issues, target } = projectFrom('B');
    const jira = new FakeJira(issues);
    const r = await handlerFor(jira)({ payload: { targetRevision: target }, context: ctx() });
    if (!r.ok) throw new Error(JSON.stringify(r));
    expect(r.analysis.scan.complete).toBe(true);
    expect(r.analysis.resilience.n1ResiliencePercent).toBe(66.7);
    expect(r.stats.requests).toBe(2 + 3);
  });
  it('follows nextPageToken across pages', async () => {
    const issues: FakeIssue[] = Array.from({ length: 250 }, (_, i) => ({ key: `PAY-${i + 1}`, labels: ['echolock-requirement'] }));
    const jira = new FakeJira(issues);
    const r = await handlerFor(jira)({ payload: { targetRevision: 'a'.repeat(40) }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.analysis.baseline.counts.total).toBe(250);
    expect(r.stats.requirementPages).toBe(3);
    expect(r.analysis.scan.complete).toBe(true);
  });
  it('page cap reached → incomplete, never complete', async () => {
    const issues: FakeIssue[] = Array.from({ length: 30 }, (_, i) => ({ key: `PAY-${i + 1}`, labels: ['echolock-requirement'] }));
    const r = await handlerFor(new FakeJira(issues, 2), { ...DEFAULT_BUDGET, maxPagesPerQuery: 3 })({ payload: { targetRevision: null }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.analysis.scan.complete).toBe(false);
    expect(r.analysis.scan.problems.some((p) => p.status === 'budget_exhausted')).toBe(true);
  });
  for (const [status, mapped] of [[401, 'unauthorized'], [403, 'forbidden'], [404, 'not_found'], [500, 'server_error'], [503, 'server_error']] as const) {
    it(`attachment HTTP ${status} → ${mapped}, scan incomplete, no FAIL`, async () => {
      const { issues, target } = projectFrom('B');
      const jira = new FakeJira(issues);
      const victim = issues.flatMap((i) => i.attachments ?? [])[0]!.id;
      jira.failures.set(`att:${victim}`, [status, status, status]);
      const r = await handlerFor(jira)({ payload: { targetRevision: target }, context: ctx() });
      if (!r.ok) throw new Error('fail');
      expect(r.analysis.scan.complete).toBe(false);
      expect(r.analysis.scan.problems).toContainEqual(expect.objectContaining({ kind: 'attachment', status: mapped }));
      expect(r.analysis.baseline.counts.fail).toBe(0);
      expect(r.analysis.baseline.counts.unknown).toBe(1);
      expect(r.analysis.findings.map((f) => f.code)).toContain('SCAN_INCOMPLETE');
    });
  }
  it('429 is retried with Retry-After and then succeeds', async () => {
    const { issues, target } = projectFrom('A');
    const jira = new FakeJira(issues);
    jira.failures.set('search:evidence:1', [429]);
    const r = await handlerFor(jira)({ payload: { targetRevision: target }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.stats.retries).toBe(1);
    expect(r.analysis.scan.complete).toBe(true);
  });
  it('persistent 429 gives up after bounded retries and reports rate_limited', async () => {
    const { issues, target } = projectFrom('A');
    const jira = new FakeJira(issues);
    jira.failures.set('search:evidence:1', [429, 429, 429, 429]);
    const r = await handlerFor(jira)({ payload: { targetRevision: target }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(jira.calls.filter((c) => c.arg === 'evidence:1')).toHaveLength(3);
    expect(r.analysis.scan.problems).toContainEqual(expect.objectContaining({ kind: 'search', status: 'rate_limited' }));
    expect(r.analysis.baseline.requirements.every((x) => x.status === 'UNKNOWN')).toBe(true);
  });
  it('server error on requirements page 2 → partial requirement list flagged incomplete', async () => {
    const issues: FakeIssue[] = Array.from({ length: 5 }, (_, i) => ({ key: `PAY-${i + 1}`, labels: ['echolock-requirement'] }));
    const jira = new FakeJira(issues, 2);
    jira.failures.set('search:requirements:2', [500, 500, 500]);
    const r = await handlerFor(jira)({ payload: { targetRevision: null }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.analysis.baseline.counts.total).toBe(2);
    expect(r.analysis.scan.complete).toBe(false);
  });
  it('a hanging request times out and is reported', async () => {
    const { issues, target } = projectFrom('A');
    const jira = new FakeJira(issues);
    const id = issues.flatMap((i) => i.attachments ?? [])[0]!.id;
    jira.failures.set(`att:${id}`, ['hang']);
    const r = await handlerFor(jira, { ...DEFAULT_BUDGET, requestTimeoutMs: 50 })({ payload: { targetRevision: target }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.analysis.scan.problems).toContainEqual(expect.objectContaining({ status: 'timeout' }));
  });
  it('request budget exhaustion marks remaining attachments and the scan incomplete', async () => {
    const { issues, target } = projectFrom('B');
    const r = await handlerFor(new FakeJira(issues), { ...DEFAULT_BUDGET, maxRequests: 3 })({ payload: { targetRevision: target }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.stats.requests).toBe(3);
    expect(r.analysis.scan.problems.filter((p) => p.status === 'budget_exhausted')).toHaveLength(2);
    expect(r.analysis.scan.complete).toBe(false);
  });
  it('over-size attachments are refused without downloading; other files are ignored', async () => {
    const jira = new FakeJira([
      ...reqIssues(),
      { key: 'PAY-10', attachments: [
        { id: '1', filename: 'big.echolock.json', bytes: new Uint8Array(1), size: 10_000_000 },
        { id: '2', filename: 'screenshot.png', bytes: new Uint8Array(5) },
        { id: '3', filename: 'notes.json', bytes: new Uint8Array(5) },
      ] },
    ]);
    const r = await handlerFor(jira)({ payload: { targetRevision: 'a'.repeat(40) }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(jira.calls.filter((c) => c.op === 'attachment')).toHaveLength(0);
    expect(r.analysis.findings.map((f) => `${f.code}|${f.target}`)).toContain('INVALID_MANIFEST|att:PAY-10/1');
    expect(r.analysis.scan.complete).toBe(true);
  });
  it('a Forge consent/auth error surfaces instead of becoming a silent partial scan', async () => {
    const { issues, target } = projectFrom('A');
    const jira = new FakeJira(issues);
    jira.failures.set('search:requirements:1', ['throw-consent']);
    await expect(handlerFor(jira)({ payload: { targetRevision: target }, context: ctx() })).rejects.toThrow('NEEDS_AUTHENTICATION_ERR');
  });
  it('downloads with bounded concurrency; the output order and the request budget stay exact', async () => {
    const attachments = Array.from({ length: 40 }, (_, i) => ({ id: String(100 + i), filename: `${i}.echolock.json`, bytes: new TextEncoder().encode(`{"n":${i}}`) }));
    const issues: FakeIssue[] = [...reqIssues(), { key: 'PAY-10', attachments: [...attachments].reverse() }];
    const run = async (maxRequests: number) => {
      const jira = new FakeJira(issues);
      const { input, stats } = await collectProjectScan(jira.gatewayFor('u'), {
        projectKey: 'PAY', targetRevision: null, evaluatedAt: '2026-12-16T00:00:00Z', budget: { ...DEFAULT_BUDGET, maxRequests },
      });
      return { jira, input, stats };
    };
    const full = await run(240);
    expect(full.jira.maxInFlight).toBe(6);
    expect(full.input.attachments.map((a) => a.attachmentId)).toEqual(attachments.map((a) => a.id));
    expect(full.input.attachments.every((a, i) => new TextDecoder().decode(a.bytes) === `{"n":${i}}`)).toBe(true);
    const short = await run(12);
    expect(short.stats.requests).toBe(12);
    expect(short.jira.calls).toHaveLength(12);
    expect(short.input.attachments.filter((a) => a.fetchStatus === 'ok').map((a) => a.attachmentId)).toEqual(attachments.slice(0, 10).map((a) => a.id));
    expect(short.input.access.complete).toBe(false);
    expect(short.input.access.problems.filter((p) => p.status === 'budget_exhausted')).toHaveLength(30);
  });
  it('the default budget covers every attachment the engine evaluates; more than that is incomplete, not silent', async () => {
    const make = (n: number): FakeIssue[] => [
      ...reqIssues(),
      { key: 'PAY-10', attachments: Array.from({ length: n }, (_, i) => ({ id: String(1000 + i), filename: 'x.echolock.json', bytes: new TextEncoder().encode(String(i)) })) },
    ];
    const at = await handlerFor(new FakeJira(make(200)))({ payload: { targetRevision: null }, context: ctx() });
    if (!at.ok) throw new Error('fail');
    expect(at.analysis.scan.complete).toBe(true);
    const jira = new FakeJira(make(203));
    const over = await handlerFor(jira)({ payload: { targetRevision: null }, context: ctx() });
    if (!over.ok) throw new Error('fail');
    expect(jira.calls.filter((c) => c.op === 'attachment')).toHaveLength(200);
    expect(over.analysis.scan.complete).toBe(false);
    expect(over.analysis.scan.problems.filter((p) => p.status === 'budget_exhausted')).toHaveLength(3);
  });
  it('a consent error during parallel downloads reaches Forge and stops further downloads', async () => {
    const attachments = Array.from({ length: 40 }, (_, i) => ({ id: String(100 + i), filename: 'x.echolock.json', bytes: new Uint8Array(1) }));
    const jira = new FakeJira([...reqIssues(), { key: 'PAY-10', attachments }]);
    jira.failures.set('att:100', ['throw-consent']);
    await expect(handlerFor(jira)({ payload: { targetRevision: null }, context: ctx() })).rejects.toThrow('NEEDS_AUTHENTICATION_ERR');
    expect(jira.calls.filter((c) => c.op === 'attachment').length).toBeLessThan(15);
  });
  // Jira and browsers insert text before the extension when a second file has the same name. Skipping such a file
  // silently could hide a recorded failure behind a scan marked complete.
  it.each(['payments.echolock (3f2c9a10-7d1e-4b7e-9a55-0c1d2e3f4a5b).json', 'payments.echolock (1).json', 'payments.echolock-2.json', 'payments.echolock copy.json', 'PAYMENTS.ECHOLOCK.JSON'])('a renamed second file is read, not skipped: %s', async (filename) => {
    const bytes = (exec: string, result: 'passed' | 'failed') => new TextEncoder().encode(JSON.stringify(buildManifest({ manifestId: exec, exec, rev: 'A', records: [['auth.session', result, ['PAY-1']]] }, { issue: 'PAY-10', id: '1' })));
    const jira = new FakeJira([
      { key: 'PAY-1', labels: ['echolock-requirement'] },
      { key: 'PAY-10', attachments: [{ id: '1', filename: 'payments.echolock.json', bytes: bytes('run-1', 'passed') }, { id: '2', filename, bytes: bytes('run-2', 'failed') }] },
    ]);
    const r = await handlerFor(jira)({ payload: { targetRevision: REV.A }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(Object.values(r.view.artifacts).map((a) => a.filename)).toEqual(['payments.echolock.json', filename]);
    expect(r.analysis.scan).toMatchObject({ complete: true, manifestsParsed: 2, manifestsRejected: 0 });
    // One run passed and one failed at the same revision: a conflict, never PASS.
    expect(r.analysis.baseline.requirements[0]!.status).toBe('UNKNOWN');
  });
  it('other JSON attachments are not treated as evidence', async () => {
    const names = ['report.json', 'echolock.json', 'my-echolock.json', 'a.echolocked.json', 'a.echolock.json.txt', 'a.echolock.b.json'];
    const jira = new FakeJira([...reqIssues(), { key: 'PAY-10', attachments: names.map((filename, i) => ({ id: String(i + 1), filename, bytes: new Uint8Array(1) })) }]);
    const r = await handlerFor(jira)({ payload: { targetRevision: null }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.view.artifacts).toEqual({});
  });
  it('a Forge proxy error is retried, then reported for that attachment only', async () => {
    const { issues, target } = projectFrom('B');
    const [first, second] = issues.flatMap((i) => i.attachments ?? []).map((a) => a.id);
    const jira = new FakeJira(issues);
    jira.failures.set(`att:${first}`, ['throw-proxy']);
    jira.failures.set(`att:${second}`, ['throw-proxy', 'throw-proxy', 'throw-proxy', 'throw-proxy']);
    const r = await handlerFor(jira)({ payload: { targetRevision: target }, context: ctx() });
    if (!r.ok) throw new Error(JSON.stringify(r));
    expect(r.analysis.scan.complete).toBe(false);
    expect(r.analysis.scan.problems).toHaveLength(1);
    expect(r.analysis.scan.problems[0]).toMatchObject({ kind: 'attachment', status: 'server_error' });
    expect(r.analysis.scan.problems[0]!.ref.endsWith(`/${second}`)).toBe(true);
  });
  it('a body that never arrives or breaks midway is reported for that attachment only', async () => {
    const { issues, target } = projectFrom('B');
    const [hang, broken] = issues.flatMap((i) => i.attachments ?? []).map((a) => a.id);
    const jira = new FakeJira(issues);
    const gateway = jira.gatewayFor('u');
    const { input } = await collectProjectScan(
      {
        ...gateway,
        attachmentContent: async (id) => {
          const r = await gateway.attachmentContent(id);
          if (id === hang) return { ...r, arrayBuffer: () => new Promise<ArrayBuffer>(() => {}) };
          if (id === broken) return { ...r, arrayBuffer: () => Promise.reject(new Error('socket closed')) };
          return r;
        },
      },
      { projectKey: 'PAY', targetRevision: target, evaluatedAt: new Date().toISOString(), budget: { ...DEFAULT_BUDGET, requestTimeoutMs: 50 } },
    );
    expect(input.attachments.map((a) => a.fetchStatus)).toEqual(['timeout', 'server_error', 'ok']);
    expect(input.access.complete).toBe(false);
  });
  it('a search body that never arrives ends in an incomplete scan instead of hanging', async () => {
    const gateway = new FakeJira(reqIssues()).gatewayFor('u');
    const { input } = await collectProjectScan(
      { ...gateway, searchJql: async (body) => ({ ...(await gateway.searchJql(body)), json: () => new Promise(() => {}) }) },
      { projectKey: 'PAY', targetRevision: null, evaluatedAt: new Date().toISOString(), budget: { ...DEFAULT_BUDGET, requestTimeoutMs: 50 } },
    );
    expect(input.access.complete).toBe(false);
    expect(input.access.problems.map((p) => p.ref)).toEqual(['requirements page 1', 'evidence page 1']);
  });
  it('a work item returned without its attachment list makes the scan incomplete, because a failure may be hidden', async () => {
    const { issues, target } = projectFrom('B');
    const jira = new FakeJira(issues);
    const gateway = jira.gatewayFor('u');
    const { input } = await collectProjectScan(
      {
        ...gateway,
        searchJql: async (body) => {
          const r = await gateway.searchJql(body);
          const page: any = await r.json();
          if (body.fields.includes('attachment')) for (const i of page.issues) delete i.fields.attachment;
          return { ...r, json: async () => page };
        },
      },
      { projectKey: 'PAY', targetRevision: target, evaluatedAt: new Date().toISOString() },
    );
    expect(input.attachments).toEqual([]);
    expect(input.access).toMatchObject({ complete: false, problems: [{ kind: 'issue', status: 'server_error' }] });
  });
  it('refuses a result over the Forge response limit with a clear message', async () => {
    const attachments = Array.from({ length: 9 }, (_, m) => ({
      id: String(100 + m),
      filename: 'x.echolock.json',
      bytes: new TextEncoder().encode(
        JSON.stringify(buildManifest({ manifestId: `m${m}`, exec: `r${m}`, records: Array.from({ length: 700 }, (_, i) => [`${'t'.repeat(400)}${i}`, 'passed', ['PAY-1']]) }, { issue: 'PAY-10', id: String(m) })),
      ),
    }));
    const r = await handlerFor(new FakeJira([...reqIssues(), { key: 'PAY-10', attachments }]))({ payload: { targetRevision: REV.A }, context: ctx() });
    expect(r).toMatchObject({ ok: false, error: { code: 'RESULT_TOO_LARGE' } });
  });
  it('returns display data for requirements and artifacts, including the ones that failed to download', async () => {
    const { issues, target } = projectFrom('B');
    issues[0]!.summary = 'Authentication';
    issues[1]!.statusCategory = 'something-else';
    const jira = new FakeJira(issues);
    jira.failures.set('att:70003', [403]);
    const r = await handlerFor(jira)({ payload: { targetRevision: target }, context: ctx() });
    if (!r.ok) throw new Error('fail');
    expect(r.mode).toBe('live');
    expect(r.view.release).toBeNull();
    expect(r.view.requirements['PAY-1']).toEqual({ summary: 'Authentication', statusCategory: 'done' });
    expect(r.view.requirements['PAY-2']!.statusCategory).toBeNull();
    expect(r.view.artifacts['PAY-10/70003']).toEqual({ issueKey: 'PAY-10', filename: 'run-payments.echolock.json', size: 2347, fetchStatus: 'forbidden' });
    expect(Object.keys(r.view.artifacts)).toHaveLength(3);
  });
});
