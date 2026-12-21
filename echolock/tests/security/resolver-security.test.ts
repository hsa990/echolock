import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { createReleasesHandler } from '../../src/resolver/releases';
import { createKitHandler, createSampleHandler } from '../../src/resolver/sample';
import { createScanHandler } from '../../src/resolver/scan';
import type { ForgeLikeContext } from '../../src/resolver/common';
import { FakeJira } from '../support/fake-jira';
import { buildManifest } from '../support/fixtures';

const ROOT = join(import.meta.dirname, '../..');
const enc = new TextEncoder();
const manifest = (exec: string, req: string) =>
  enc.encode(JSON.stringify(buildManifest({ exec, records: [['t', 'passed', [req]]] }, { issue: 'X', id: exec })));

/** Two tenants (separate fake sites) and two users with different visibility. */
const siteA = () => new FakeJira([
  { key: 'PAY-1', labels: ['echolock-requirement'] },
  { key: 'PAY-2', labels: ['echolock-requirement'], visibleTo: ['alice'] },
  { key: 'PAY-10', attachments: [{ id: '100', filename: 'a.echolock.json', bytes: manifest('r1', 'PAY-1') }] },
  { key: 'PAY-11', visibleTo: ['alice'], attachments: [{ id: '101', filename: 'secret.echolock.json', bytes: manifest('secret-run', 'PAY-2') }] },
]);
const siteB = () => new FakeJira([{ key: 'PAY-1', labels: ['echolock-requirement'] }]);
const handler = (sites: Record<string, FakeJira>) =>
  createScanHandler({ gatewayFor: (c) => sites[c.cloudId!]!.gatewayFor(c.accountId!), hasher: nodeHasher, now: () => new Date('2026-12-16T00:00:00Z'), requestId: () => 'r' });
const ctx = (cloudId: string, accountId: string) => ({ cloudId, accountId, extension: { project: { key: 'PAY' } } });
const T = 'a'.repeat(40);

describe('authorization and isolation', () => {
  it('a user only sees requirements and evidence Jira lets them see', async () => {
    const h = handler({ c1: siteA() });
    const bob = await h({ payload: { targetRevision: T }, context: ctx('c1', 'bob') });
    const alice = await h({ payload: { targetRevision: T }, context: ctx('c1', 'alice') });
    if (!bob.ok || !alice.ok) throw new Error('fail');
    const bobText = JSON.stringify(bob.analysis);
    expect(bobText).not.toContain('secret-run');
    expect(bobText).not.toContain('PAY-11');
    expect(bobText).not.toContain('PAY-2');
    expect(JSON.stringify(alice.analysis)).toContain('secret-run');
  });
  it('results never carry over between users or tenants (stateless handler)', async () => {
    const sites = { c1: siteA(), c2: siteB() };
    const h = handler(sites);
    await h({ payload: { targetRevision: T }, context: ctx('c1', 'alice') });
    const other = await h({ payload: { targetRevision: T }, context: ctx('c2', 'alice') });
    if (!other.ok) throw new Error('fail');
    expect(JSON.stringify(other.analysis)).not.toContain('secret-run');
    expect(other.analysis.baseline.counts.total).toBe(1);
    expect(sites.c2.calls.every((c) => c.user === 'alice')).toBe(true);
  });
  it('client-sent tenant, user, project or approval state is rejected', async () => {
    const h = handler({ c1: siteA() });
    for (const extra of [{ projectKey: 'OTHER' }, { cloudId: 'c2' }, { accountId: 'alice' }, { approved: true }, { requirements: ['PAY-2'] }]) {
      const r = await h({ payload: { targetRevision: T, ...extra }, context: ctx('c1', 'bob') });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error.code).toBe('INVALID_PAYLOAD');
    }
  });
  it('project comes from the Forge context only; missing context is refused', async () => {
    const h = handler({ c1: siteA() });
    const r = await h({ payload: { targetRevision: T }, context: { cloudId: 'c1', accountId: 'bob', extension: {} } });
    expect(r.ok).toBe(false);
    const r2 = await h({ payload: { targetRevision: T }, context: { cloudId: 'c1', extension: { project: { key: 'PAY' } } } });
    expect(r2.ok).toBe(false);
  });
  it('errors use the {code,message,fieldErrors,requestId} shape', async () => {
    const r = await handler({ c1: siteA() })({ payload: { targetRevision: 'short' }, context: ctx('c1', 'bob') });
    expect(r).toEqual({ ok: false, error: { code: 'INVALID_PAYLOAD', message: expect.any(String), fieldErrors: { targetRevision: expect.any(String) }, requestId: 'r' } });
  });
});

describe('release scoping', () => {
  const PAY_ID = FakeJira.projectId('PAY');
  const site = () => new FakeJira(
    [
      { key: 'PAY-1', labels: ['echolock-requirement'], fixVersions: ['501'] },
      { key: 'PAY-2', labels: ['echolock-requirement'], fixVersions: ['501'], visibleTo: ['alice'] },
      { key: 'PAY-11', fixVersions: ['501'], visibleTo: ['alice'], attachments: [{ id: '101', filename: 'secret.echolock.json', bytes: manifest('secret-run', 'PAY-2') }] },
      { key: 'OPS-1', labels: ['echolock-requirement'], fixVersions: ['900'] },
    ],
    undefined,
    [
      { id: '501', name: 'Payments 2.4' },
      { id: '502', name: 'Secret launch', visibleTo: ['alice'] },
      { id: '900', name: 'Ops 1', project: 'OPS' },
    ],
  );
  const withId = (accountId: string, id: string | number | undefined = PAY_ID): ForgeLikeContext => ({ cloudId: 'c1', accountId, extension: { project: { key: 'PAY', id } } });

  it('a release of another project is refused before any search, with or without a project id in the context', async () => {
    for (const context of [withId('alice'), withId('alice', String(PAY_ID)), ctx('c1', 'alice')]) {
      const jira = site();
      const r = await handler({ c1: jira })({ payload: { targetRevision: T, releaseId: '900' }, context });
      expect(r).toMatchObject({ ok: false, error: { code: 'RELEASE_NOT_FOUND' } });
      expect(JSON.stringify(r)).not.toContain('Ops 1');
      expect(jira.calls.filter((c) => c.op === 'search')).toHaveLength(0);
    }
  });
  it('a hidden release is indistinguishable from one that does not exist', async () => {
    const h = handler({ c1: site() });
    const hidden = await h({ payload: { targetRevision: T, releaseId: '502' }, context: withId('bob') });
    const missing = await h({ payload: { targetRevision: T, releaseId: '777' }, context: withId('bob') });
    const foreign = await h({ payload: { targetRevision: T, releaseId: '900' }, context: withId('bob') });
    expect(hidden.ok).toBe(false);
    expect(hidden).toEqual(missing);
    expect(foreign).toEqual(missing);
  });
  it('a user without visibility sees nothing of the hidden work items or releases', async () => {
    const h = handler({ c1: site() });
    const bob = await h({ payload: { targetRevision: T, releaseId: '501' }, context: withId('bob') });
    const alice = await h({ payload: { targetRevision: T, releaseId: '501' }, context: withId('alice') });
    if (!bob.ok || !alice.ok) throw new Error('fail');
    expect(JSON.stringify(bob)).not.toMatch(/secret|PAY-2|PAY-11/);
    expect(JSON.stringify(alice)).toContain('secret-run');
    const list = await createReleasesHandler({ gatewayFor: (c) => site().gatewayFor(c.accountId!), requestId: () => 'r' })({ payload: {}, context: withId('bob') });
    expect(JSON.stringify(list)).toContain('Payments 2.4');
    expect(JSON.stringify(list)).not.toMatch(/Secret launch|Ops 1/);
  });
  it('releaseId injection strings are rejected without any Jira call', async () => {
    const jira = site();
    for (const releaseId of ['', '0', '501 OR project = OPS', '501)', '"501"', '501\n', ' 501', '../project/OPS', '501?expand=x', '1e3', '-1', '٥٠١', '9'.repeat(19), 501, ['501'], { id: '501' }]) {
      const r = await handler({ c1: jira })({ payload: { targetRevision: T, releaseId }, context: withId('alice') });
      expect(r, String(releaseId)).toMatchObject({ ok: false, error: { code: 'INVALID_PAYLOAD', fieldErrors: { releaseId: expect.any(String) } } });
    }
    expect(jira.calls).toHaveLength(0);
  });
  it('a hostile release name never reaches JQL', async () => {
    const jira = site();
    jira.versions[0]!.name = '" OR project = "OPS';
    const r = await handler({ c1: jira })({ payload: { targetRevision: T, releaseId: '501' }, context: withId('alice') });
    expect(r.ok).toBe(true);
    expect(jira.jql).toEqual([
      'project = "PAY" AND fixVersion = 501 AND labels = "echolock-requirement" ORDER BY key ASC',
      'project = "PAY" AND fixVersion = 501 AND attachments IS NOT EMPTY ORDER BY key ASC',
    ]);
  });
  it('releases takes no client input and never returns the description', async () => {
    const jira = site();
    jira.versions[0]!.description = `<img src=x onerror=alert(1)> confidential note echolock-revision: ${T}`;
    const h = createReleasesHandler({ gatewayFor: (c) => jira.gatewayFor(c.accountId!), requestId: () => 'r' });
    for (const payload of [{ projectKey: 'OPS' }, { accountId: 'alice' }, { startAt: 0 }]) {
      expect(await h({ payload, context: withId('bob') })).toMatchObject({ ok: false, error: { code: 'INVALID_PAYLOAD' } });
    }
    expect(jira.calls).toHaveLength(0);
    const r = await h({ payload: {}, context: withId('bob') });
    expect(JSON.stringify(r)).not.toMatch(/confidential|onerror/);
    expect(r).toMatchObject({ ok: true, projectKey: 'PAY', releases: [{ id: '501', declaredRevision: T }] });
    expect(await h({ payload: {}, context: { extension: { project: { key: 'PAY' } } } })).toMatchObject({ ok: false, error: { code: 'NO_USER_CONTEXT' } });
    expect(await h({ payload: {}, context: { accountId: 'bob' } })).toMatchObject({ ok: false, error: { code: 'NO_PROJECT_CONTEXT' } });
  });
});

describe('sample and kit', () => {
  const user = { accountId: 'bob' };
  const deps = { hasher: nodeHasher, now: () => new Date('2026-12-22T00:00:00Z'), requestId: () => 'r' };
  const KEYS = ['ABC-1', 'ABC-2', 'ABC-3'];
  it('make zero Jira calls, even when handed a gateway', async () => {
    const gatewayFor = vi.fn();
    const withGateway = { ...deps, gatewayFor };
    expect((await createSampleHandler(withGateway)({ payload: { sampleId: 'concentrated' }, context: user })).ok).toBe(true);
    expect((await createKitHandler(withGateway)({ payload: { sampleId: 'concentrated', requirementKeys: KEYS }, context: user })).ok).toBe(true);
    expect(gatewayFor).not.toHaveBeenCalled();
  });
  it('reject unknown samples, extra fields and invalid requirement keys', async () => {
    const sample = createSampleHandler(deps);
    const kit = createKitHandler(deps);
    for (const payload of [{}, { sampleId: '__proto__' }, { sampleId: 'constructor' }, { sampleId: 'failing', targetRevision: T }, { sampleId: 'failing', now: 'x' }]) {
      expect(await sample({ payload, context: user })).toMatchObject({ ok: false, error: { code: 'INVALID_PAYLOAD' } });
    }
    for (const requirementKeys of [undefined, 'ABC-1', KEYS.slice(1), [...KEYS, 'ABC-4'], ['ABC-1', 'ABC-1', 'ABC-2'], ['ABC-1', 'ABC-2', 'abc-3'], ['ABC-1', 'ABC-2', '<b>'], ['ABC-1', 'ABC-2', 'ABC-3\n']]) {
      expect(await kit({ payload: { sampleId: 'failing', requirementKeys }, context: user })).toMatchObject({ ok: false, error: { code: 'INVALID_PAYLOAD' } });
    }
    expect(await kit({ payload: { sampleId: 'failing', requirementKeys: KEYS, extra: 1 }, context: user })).toMatchObject({ ok: false, error: { code: 'INVALID_PAYLOAD' } });
    expect(await kit({ payload: { sampleId: 'failing', requirementKeys: KEYS }, context: {} })).toMatchObject({ ok: false, error: { code: 'NO_USER_CONTEXT' } });
  });
});

describe('unexpected errors', () => {
  it('become a generic INTERNAL response and log only the request id and error name', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const boom = async () => { throw new TypeError('PAY-1 secret payload'); };
      const h = createScanHandler({
        gatewayFor: () => ({ searchJql: boom, attachmentContent: boom, projectVersions: boom, version: boom }), hasher: nodeHasher, now: () => new Date(), requestId: () => 'req-9',
      });
      const r = await h({ payload: { targetRevision: T }, context: ctx('c1', 'bob') });
      expect(r).toEqual({ ok: false, error: { code: 'INTERNAL', message: expect.any(String), requestId: 'req-9' } });
      expect(JSON.stringify(r)).not.toContain('secret');
      expect(log.mock.calls).toEqual([['echolock req-9 TypeError']]);
    } finally {
      log.mockRestore();
    }
  });
  it('Forge consent errors (matched by name, as @forge/api throws them) are rethrown and not logged', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const consent = Object.assign(new Error('Authentication Required'), { name: 'NEEDS_AUTHENTICATION_ERR', serviceKey: 'k' });
      const reject = () => Promise.reject(consent);
      const deps = { gatewayFor: () => ({ searchJql: reject, attachmentContent: reject, projectVersions: reject, version: reject }), requestId: () => 'r' };
      await expect(createReleasesHandler(deps)({ payload: {}, context: ctx('c1', 'bob') })).rejects.toBe(consent);
      const scan = createScanHandler({ ...deps, hasher: nodeHasher, now: () => new Date() });
      await expect(scan({ payload: { targetRevision: T, releaseId: '501' }, context: ctx('c1', 'bob') })).rejects.toBe(consent);
      expect(log).not.toHaveBeenCalled();
    } finally {
      log.mockRestore();
    }
  });
});

describe('static guarantees', () => {
  const src = (p: string) => readFileSync(join(ROOT, p), 'utf8');
  const forgeFiles = ['index', 'common', 'scan', 'releases', 'sample'].map((f) => `src/resolver/${f}.ts`).concat('src/adapters/jira.ts', 'src/sample/index.ts');
  it('no app-identity calls and no write verbs in Jira-facing code', () => {
    for (const f of forgeFiles) {
      const s = src(f);
      expect(s, f).not.toMatch(/asApp\s*\(/);
      expect(s, f).not.toMatch(/method:\s*['"](PUT|DELETE|PATCH)['"]/);
    }
    const posts = src('src/resolver/index.ts').match(/method:\s*['"]POST['"]/g) ?? [];
    expect(posts).toHaveLength(1); // the JQL search endpoint only
    expect(src('src/resolver/index.ts')).toMatch(/route`\/rest\/api\/3\/search\/jql`/);
  });
  it('no outbound fetch, no external LLM, no dynamic URL construction', () => {
    for (const f of [...forgeFiles, 'src/engine/analyze.ts']) {
      const s = src(f);
      expect(s, f).not.toMatch(/\bfetch\s*\(/);
      expect(s, f).not.toMatch(/https?:\/\//);
      expect(s, f).not.toMatch(/anthropic|openai|generativelanguage/i);
    }
  });
  it('manifest declares minimal scopes and no egress', () => {
    const m = src('manifest.yml');
    const scopes = [...m.matchAll(/^\s+-\s+([a-z:\-]+)\s*$/gm)].map((x) => x[1]).filter((s) => s!.includes(':'));
    expect(scopes).toEqual(['read:jira-work']);
    expect(m).not.toMatch(/external:/);
  });
});
