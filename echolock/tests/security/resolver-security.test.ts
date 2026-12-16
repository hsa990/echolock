import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { createScanHandler } from '../../src/resolver/scan';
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

describe('static guarantees', () => {
  const src = (p: string) => readFileSync(join(ROOT, p), 'utf8');
  const forgeFiles = ['src/resolver/index.ts', 'src/resolver/scan.ts', 'src/adapters/jira.ts'];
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
