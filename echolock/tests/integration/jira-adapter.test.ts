import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_BUDGET } from '../../src/adapters/jira';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { createScanHandler } from '../../src/resolver/scan';
import { FakeJira, type FakeIssue } from '../support/fake-jira';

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
});
