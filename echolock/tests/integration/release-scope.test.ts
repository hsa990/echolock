import { describe, expect, it } from 'vitest';
import { DEFAULT_BUDGET } from '../../src/adapters/jira';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { createReleasesHandler, parseDeclaredRevision } from '../../src/resolver/releases';
import { createScanHandler } from '../../src/resolver/scan';
import { sampleFiles } from '../../src/sample';
import { FakeJira, type FakeIssue, type FakeVersion } from '../support/fake-jira';

const TARGET = '803c8743c1d676dba88a1e843a85dad93e8dcca5';
const enc = new TextEncoder();
const evidence = (key: string, sample: 'concentrated' | 'distributed', version: string): FakeIssue => ({
  key,
  fixVersions: [version],
  attachments: sampleFiles(sample).map((f) => ({ id: f.attachmentId, filename: f.filename, bytes: enc.encode(f.content) })),
});
const VERSIONS: FakeVersion[] = [
  { id: '502', name: 'Payments 2.5', description: `echolock-revision: ${TARGET}`, releaseDate: '2026-12-20' },
  { id: '501', name: 'Payments 2.4', released: true },
];
/** The three requirements are in both releases; each release has its own evidence. */
const project = () =>
  new FakeJira(
    [
      ...['PAY-1', 'PAY-2', 'PAY-3'].map((key) => ({ key, labels: ['echolock-requirement'], fixVersions: ['501', '502'] })),
      { key: 'PAY-4', labels: ['echolock-requirement'] },
      evidence('PAY-10', 'concentrated', '501'),
      evidence('PAY-20', 'distributed', '502'),
    ],
    undefined,
    VERSIONS.map((v) => ({ ...v })),
  );
const context = { accountId: 'u', extension: { project: { key: 'PAY', id: String(FakeJira.projectId('PAY')) } } };
const deps = (jira: FakeJira, budget = { ...DEFAULT_BUDGET, requestTimeoutMs: 100 }) => ({
  gatewayFor: () => jira.gatewayFor('u'), hasher: nodeHasher, now: () => new Date(), requestId: () => 'r', budget,
});
const scan = async (jira: FakeJira, payload: object, ctx: typeof context | { accountId: string; extension: { project: { key: string } } } = context) =>
  createScanHandler(deps(jira))({ payload: { targetRevision: TARGET, ...payload }, context: ctx });

describe('scan scoped to one release', () => {
  it('uses only the requirements and evidence of that release', async () => {
    const jira = project();
    const concentrated = await scan(jira, { releaseId: '501' });
    const distributed = await scan(jira, { releaseId: '502' });
    if (!concentrated.ok || !distributed.ok) throw new Error('fail');
    expect(concentrated.analysis.scope).toEqual({ kind: 'version', key: 'PAY', label: 'Payments 2.4' });
    expect(concentrated.view.release).toEqual({ id: '501', name: 'Payments 2.4' });
    expect(concentrated.analysis.scan.complete).toBe(true);
    expect(concentrated.analysis.baseline.counts).toMatchObject({ pass: 3, total: 3 });
    expect(concentrated.analysis.resilience.n1ResiliencePercent).toBe(0);
    expect(concentrated.stats.requests).toBe(1 + 2 + 1);
    expect(distributed.analysis.resilience.n1ResiliencePercent).toBe(66.7);
    expect(Object.keys(distributed.view.artifacts).every((ref) => ref.startsWith('PAY-20/'))).toBe(true);
  });
  it('without a release the queries are unchanged and cover the whole project', async () => {
    for (const payload of [{}, { releaseId: null }]) {
      const jira = project();
      const r = await scan(jira, payload);
      if (!r.ok) throw new Error('fail');
      expect(jira.jql).toEqual([
        'project = "PAY" AND labels = "echolock-requirement" ORDER BY key ASC',
        'project = "PAY" AND attachments IS NOT EMPTY ORDER BY key ASC',
      ]);
      expect(jira.calls.some((c) => c.op.startsWith('version'))).toBe(false);
      expect(r.analysis.scope).toEqual({ kind: 'project', key: 'PAY' });
      expect(r.analysis.baseline.counts.total).toBe(4);
    }
  });
  it('without a project id in the context, membership is confirmed in the version list', async () => {
    const jira = project();
    const r = await scan(jira, { releaseId: '501' }, { accountId: 'u', extension: { project: { key: 'PAY' } } });
    expect(r.ok).toBe(true);
    expect(jira.calls.filter((c) => c.op === 'versions')).toHaveLength(1);
  });
  it('fails closed when Jira cannot confirm the release', async () => {
    for (const failure of [[401], [403], [404], [500, 500, 500], [429, 429, 429], ['hang' as const]]) {
      const jira = project();
      jira.failures.set('version:501', failure);
      const r = await scan(jira, { releaseId: '501' });
      expect(r, String(failure)).toMatchObject({ ok: false, error: { code: 'RELEASE_NOT_FOUND' } });
      expect(jira.calls.filter((c) => c.op === 'search')).toHaveLength(0);
    }
  });
  it('a version NAMED with the digits of the id cannot smuggle in its work items', async () => {
    const jira = project();
    jira.versions.push({ id: '777', name: '501' });
    jira.issues.push({ key: 'PAY-30', labels: ['echolock-requirement'], fixVersions: ['777'] }, evidence('PAY-31', 'distributed', '777'));
    jira.numericNameWins = true;
    const r = await scan(jira, { releaseId: '501' });
    if (!r.ok) throw new Error('fail');
    expect(r.analysis.baseline.counts.total).toBe(0);
    expect(r.view.artifacts).toEqual({});
    expect(r.analysis.scan.complete).toBe(false);
    expect(r.analysis.scan.problems.map((p) => p.ref)).toEqual(['requirements', 'evidence']);
  });
});

describe('release list', () => {
  const list = (jira: FakeJira, budget?: typeof DEFAULT_BUDGET) => createReleasesHandler(deps(jira, budget))({ payload: {}, context });
  it('returns versions in Jira order with their declared revision', async () => {
    expect(await list(project())).toEqual({
      ok: true,
      projectKey: 'PAY',
      complete: true,
      releases: [
        { id: '502', name: 'Payments 2.5', released: false, archived: false, releaseDate: '2026-12-20', declaredRevision: TARGET, revisionProblem: null },
        { id: '501', name: 'Payments 2.4', released: true, archived: false, releaseDate: null, declaredRevision: null, revisionProblem: 'none_declared' },
      ],
    });
  });
  it('pages through all versions, and says so when it could not', async () => {
    const versions = Array.from({ length: 120 }, (_, i) => ({ id: String(1000 + i), name: `v${i}` }));
    const all = await list(new FakeJira([], undefined, versions));
    if (!all.ok) throw new Error('fail');
    expect(all.complete).toBe(true);
    expect(all.releases.map((r) => r.id)).toEqual(versions.map((v) => v.id));

    const capped = await list(new FakeJira([], undefined, versions), { ...DEFAULT_BUDGET, maxPagesPerQuery: 2 });
    expect(capped).toMatchObject({ ok: true, complete: false });
    if (capped.ok) expect(capped.releases).toHaveLength(100);

    const failing = new FakeJira([], undefined, versions);
    failing.failures.set('versions:2', [403]);
    const partial = await list(failing);
    expect(partial).toMatchObject({ ok: true, complete: false });
    if (partial.ok) expect(partial.releases).toHaveLength(50);
  });
});

describe('declared revision', () => {
  const [A, B] = ['a'.repeat(40), 'b'.repeat(40)];
  it.each([
    ['nothing', 'Winter release', null, 'none_declared'],
    ['not a string', undefined, null, 'none_declared'],
    ['lowercase', `Notes. echolock-revision: ${A} more`, A, null],
    ['uppercase, normalised', `echolock-revision: ${A.toUpperCase()}`, A, null],
    ['the same value twice', `echolock-revision: ${A}\necholock-revision: ${A.toUpperCase()}`, A, null],
    ['two values', `echolock-revision: ${A}\necholock-revision: ${B}`, null, 'ambiguous'],
    ['abbreviated SHA', 'echolock-revision: aaaaaaa', null, 'none_declared'],
    ['41 hex characters', `echolock-revision: ${A}a`, null, 'none_declared'],
    ['SHA followed by other word characters', `echolock-revision: ${A}xyz`, null, 'none_declared'],
    ['SHA of a modified tree', `echolock-revision: ${A}-dirty`, null, 'none_declared'],
    ['a second declaration that cannot be read', `echolock-revision: ${A}\necholock-revision: bbbbbbb`, null, 'ambiguous'],
    ['a different label', `not-echolock-revision: ${A}`, null, 'none_declared'],
    ['a SHA without the label', A, null, 'none_declared'],
  ])('%s', (_name, description, declaredRevision, revisionProblem) => {
    expect(parseDeclaredRevision(description)).toEqual({ declaredRevision, revisionProblem });
  });
});
