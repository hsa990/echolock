/** Adoption tooling: the JUnit converter, the documented example, and the pure or mocked parts of the demo seeder. */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { analyze, parseManifest } from '../../src/engine';
import { LIMITS } from '../../src/schemas/evidence-v1';
import * as junit from '../../tools/junit-to-echolock.mjs';
import * as seeder from '../../tools/seed-demo.mjs';

const ROOT = join(import.meta.dirname, '../..');
const fixture = (name: string) => readFileSync(join(ROOT, 'fixtures/junit', name));
const bytes = (s: string) => new TextEncoder().encode(s);
const REV = 'a'.repeat(40);
const MTIME = Date.parse('2026-12-21T22:00:00Z');
const KNOWN = { mtimeMs: MTIME, fileName: 'junit.xml', namespace: 'ci:github/acme/payments/ci/test', executionId: '42-1', revision: REV };
const convert = (xml: Uint8Array | string, extra: Partial<Parameters<typeof junit.convertJUnit>[0]> = {}) =>
  junit.convertJUnit({ ...KNOWN, xml: typeof xml === 'string' ? bytes(xml) : xml, ...extra });
const suite = (cases: string, attrs = '') => `<testsuite name="s" ${attrs}>${cases}</testsuite>`;

function analyzeManifests(manifests: unknown[], requirements = ['PAY-1', 'PAY-2', 'PAY-3'], targetRevision = REV) {
  return analyze(
    {
      scope: { kind: 'project', key: 'PAY' },
      targetRevision,
      requirements: requirements.map((key) => ({ key })),
      attachments: manifests.map((m, i) => {
        const b = bytes(junit.serialize(m));
        return { issueKey: 'PAY-9', attachmentId: String(i + 1), filename: `${i}.echolock.json`, size: b.byteLength, fetchStatus: 'ok', bytes: b };
      }),
      access: { complete: true, problems: [] },
      evaluatedAt: '2026-12-21T22:00:00Z',
    },
    nodeHasher,
  );
}
const statuses = (a: ReturnType<typeof analyze>) => Object.fromEntries(a.baseline.requirements.map((r) => [r.key, r.status]));

describe('JUnit converter: real runner output', () => {
  it('converts Vitest output with keys in names into a manifest the engine passes', () => {
    const { manifest, warnings } = convert(fixture('vitest-passed.xml'));
    expect(warnings).toEqual([]);
    expect(parseManifest(bytes(junit.serialize(manifest)))).toMatchObject({ ok: true });
    expect(manifest.execution.startedAt).toBe('2026-12-21T21:38:33.274Z');
    expect(manifest.sourceArtifact?.digest).toBe(`sha256:${nodeHasher.sha256Hex(fixture('vitest-passed.xml'))}`);
    expect(manifest.records.map((r) => r.testId)).toContain('test/auth.test.js::[PAY-1] Authentication and session validation > refuses "<script>" & other invalid user ids');

    const a = analyzeManifests([manifest]);
    expect(statuses(a)).toEqual({ 'PAY-1': 'PASS', 'PAY-2': 'PASS', 'PAY-3': 'PASS' });
    expect(a.origins.map((o) => o.originKey)).toEqual(['ci:github/acme/payments/ci/test#42-1']);
    expect(a.findings.map((f) => f.code)).not.toContain('CONTRADICTORY_METADATA');
  });

  it('reports a failing test as failed and never copies its message', () => {
    const { manifest } = convert(fixture('vitest-failed.xml'));
    expect(statuses(analyzeManifests([manifest]))).toEqual({ 'PAY-1': 'PASS', 'PAY-2': 'PASS', 'PAY-3': 'FAIL' });
    expect(junit.serialize(manifest)).not.toContain('AssertionError');
  });

  it('converts node:test output with a map file, using the file time because the report has none', () => {
    const map = JSON.parse(fixture('node-test.map.json').toString());
    const { manifest } = convert(fixture('node-test.xml'), { map });
    expect(manifest.execution).toMatchObject({ startedAt: '2026-12-21T22:00:00.000Z', finishedAt: '2026-12-21T22:00:00.000Z' });
    expect(manifest.limitations.join()).toContain('file modification time');
    expect(manifest.records[0]!.testId).toMatch(/^audit\.test\.js::audit: every payment/);
    expect(junit.serialize(manifest)).not.toContain('/work/');
    expect(analyzeManifests([manifest]).baseline.counts.pass).toBe(3);
  });
});

describe('JUnit converter: other layouts (hand-written samples)', () => {
  it('reads the pytest layout, including a teardown error reported as a second test case', () => {
    const { manifest, warnings } = convert(fixture('pytest-layout.xml'), { projects: ['PAY'] });
    expect(manifest.execution.startedAt).toBe('2026-12-16T09:00:00.123Z');
    expect(manifest.records.map((r) => [r.testId, r.result, r.requirements])).toEqual([
      ['tests.test_auth::test_session[PAY-1]', 'passed', ['PAY-1']],
      ['tests.test_payments.TestLimits::test_over_limit[PAY-2]', 'failed', ['PAY-2']],
      ['tests.test_audit::test_chain[PAY-3]', 'error', ['PAY-3']],
      ['tests.test_audit::test_digest[SHA-256]', 'skipped', []],
    ]);
    expect(warnings).toEqual([expect.stringContaining('more than once')]);
  });

  it('reads the Surefire layout: map by class name, thousands separators, retries, CDATA', () => {
    const { manifest, warnings } = convert(fixture('surefire-layout.xml'), { map: { 'com.example.payments.AuthTest': ['PAY-1'] } });
    expect(manifest.records).toHaveLength(3);
    expect(manifest.records[1]).toMatchObject({ result: 'passed', durationMs: 1_234_400, requirements: ['PAY-1'] });
    expect(warnings).toEqual([expect.stringContaining('after a retry')]);
  });
});

describe('JUnit converter: provenance is never invented', () => {
  const env = {
    GITHUB_REPOSITORY: 'acme/payments', GITHUB_WORKFLOW: 'Build & test', GITHUB_JOB: 'unit', GITHUB_RUN_ID: '77', GITHUB_RUN_ATTEMPT: '2', GITHUB_SHA: REV,
  };
  it('reads GitHub Actions values, and leaves a field null when any part is missing', () => {
    expect(junit.provenanceFromEnv(env)).toEqual({
      namespace: 'ci:github/acme/payments/Build---test/unit', executionId: '77-2', revision: REV, repository: 'acme/payments', mergeCommit: false,
    });
    expect(junit.provenanceFromEnv({ ...env, GITHUB_JOB: '', GITHUB_RUN_ATTEMPT: undefined })).toMatchObject({ namespace: null, executionId: null });
    expect(junit.provenanceFromEnv({ ...env, GITHUB_EVENT_NAME: 'pull_request' }).mergeCommit).toBe(true);
    expect(junit.provenanceFromEnv({})).toMatchObject({ namespace: null, executionId: null, revision: null });
  });

  it('writes unknown provenance with warnings, and the engine then answers UNKNOWN', () => {
    const { manifest, warnings } = convert(fixture('vitest-passed.xml'), { namespace: null, executionId: null, revision: null });
    expect(manifest.producer.namespace).toBeNull();
    expect(manifest.execution).toMatchObject({ id: null, provenanceStatus: 'unknown', originType: 'unknown' });
    expect(manifest.subject.revision).toBeNull();
    expect(warnings).toHaveLength(2);
    expect(statuses(analyzeManifests([manifest]))).toEqual({ 'PAY-1': 'UNKNOWN', 'PAY-2': 'UNKNOWN', 'PAY-3': 'UNKNOWN' });
  });

  it('rejects malformed values instead of repairing them', () => {
    const xml = suite('<testcase name="[PAY-1] t"/>');
    expect(() => convert(xml, { revision: 'abc1234' })).toThrow(/40-character/);
    expect(() => convert(xml, { namespace: 'has space' })).toThrow(/namespace/);
    expect(() => convert(xml, { originType: 'verified' })).toThrow(/origin type/);
  });
});

describe('JUnit converter: mapping, times and honesty', () => {
  it('takes only bracketed issue keys', () => {
    expect(junit.bracketedKeys('[PAY-1, PAY-2] hashes with SHA-256 [flaky] [pay-3] [PAY-0]')).toEqual(['PAY-1', 'PAY-2']);
    expect(junit.bracketedKeys('[SHA-256] [PAY-1]', ['PAY'])).toEqual(['PAY-1']);
  });

  it('keys in a suite name apply to every test inside it', () => {
    const { manifest } = convert('<testsuites><testsuite name="[PAY-1] outer"><testsuite name="inner"><testcase name="t"/></testsuite></testsuite></testsuites>');
    expect(manifest.records[0]).toMatchObject({ testId: 'inner::t', requirements: ['PAY-1'] });
  });

  it('fails when nothing is mapped, and warns about map entries that match nothing', () => {
    expect(() => convert(suite('<testcase name="t"/>'))).toThrow(/no test is mapped/);
    expect(convert(suite('<testcase name="t"/>'), { map: { t: ['PAY-1'], gone: ['PAY-2'] } }).warnings).toEqual(['Map entry "gone" matched no test.']);
    expect(() => convert(suite('<testcase name="t"/>'), { map: { t: 'PAY-1' } })).toThrow(/map entry/);
  });

  it('warns when the report announces failures it does not list', () => {
    const { warnings } = convert(suite('<testcase name="[PAY-1] t"/>', 'errors="1"'));
    expect(warnings).toEqual([expect.stringContaining('1 more failure(s) or error(s)')]);
  });

  it('never records a test as passed when its status or result attribute says otherwise', () => {
    const { manifest, warnings } = convert(suite(
      '<testcase name="[PAY-1] a" result="failed"/><testcase name="[PAY-1] b" status="broken"/><testcase name="[PAY-1] c" status="notrun"/>' +
      '<testcase name="[PAY-1] d" status="flummoxed"/><testcase name="[PAY-1] e" status="run" result="completed"/>',
    ));
    expect(manifest.records.map((r) => r.result)).toEqual(['failed', 'error', 'skipped', 'skipped', 'passed']);
    expect(warnings).toEqual([expect.stringContaining('"flummoxed" is not known')]);
  });

  it('warns once when a suite fails outside its tests', () => {
    for (const xml of [
      '<testsuite name="s"><error/><testcase name="[PAY-1] t"/></testsuite>',
      '<testsuites errors="1"><testsuite name="s" errors="1"><error/><testcase name="[PAY-1] t"/></testsuite></testsuites>',
    ]) expect(convert(xml).warnings).toEqual([expect.stringContaining('"s" reports 1 more failure(s) or error(s)')]);
  });

  it.each([
    ['no zone', 'timestamp="2026-12-21T21:00:00" time="5"'],
    ['after the file was written', 'timestamp="2026-12-21T23:00:00Z" time="5"'],
  ])('falls back to the file time when the suite time is unusable (%s)', (_, attrs) => {
    const { manifest } = convert(suite('<testcase name="[PAY-1] t"/>', attrs));
    expect(manifest.records[0]!.executedAt).toBe('2026-12-21T22:00:00.000Z');
    expect(analyzeManifests([manifest], ['PAY-1']).baseline.counts.pass).toBe(1);
  });

  it('caps the end of the run at the file time, because parallel suite times add up', () => {
    const { manifest } = convert(suite('<testcase name="[PAY-1] t"/>', 'timestamp="2026-12-21T21:59:00Z" time="9999"'));
    expect(manifest.execution).toMatchObject({ startedAt: '2026-12-21T21:59:00.000Z', finishedAt: '2026-12-21T22:00:00.000Z' });
  });

  it('keeps to the schema limits: long names stay distinct, unmapped tests are dropped first and counted', () => {
    expect(junit.LIMITS).toEqual(Object.fromEntries(Object.keys(junit.LIMITS).map((k) => [k, LIMITS[k as keyof typeof LIMITS]])));
    const long = 'x'.repeat(600);
    const extra = Array.from({ length: 2000 }, (_, i) => `<testcase name="u${i}">${i ? '' : '<failure/>'}</testcase>`).join('');
    const { manifest, warnings } = convert(suite(`<testcase name="[PAY-1] ${long}a"/><testcase name="[PAY-1] ${long}b"/>${extra}`));
    expect(manifest.records).toHaveLength(2);
    expect(warnings[0]).toMatch(/^2000 test\(s\) without a requirement were left out.*\(1 of them/);
    expect(parseManifest(bytes(junit.serialize(manifest))).ok).toBe(true);
    const mapped = Array.from({ length: 2001 }, (_, i) => `<testcase name="[PAY-1] ${i}"/>`).join('');
    expect(() => convert(suite(mapped))).toThrow(/too many mapped tests/);
  });
});

describe('JUnit converter: XML reader', () => {
  it.each([
    ['DOCTYPE', '<!DOCTYPE x [<!ENTITY a "b">]><testsuite/>', /not allowed/],
    ['DOCTYPE inside the root', '<testsuite><!DOCTYPE x></testsuite>', /not allowed/],
    ['custom entity', '<testsuite name="&a;"/>', /entities/],
    ['bare ampersand', '<testsuite name="a & b"/>', /entities/],
    ['null character reference', '<testsuite name="&#0;"/>', /out of range/],
    ['mismatched tags', '<testsuite><a></b></testsuite>', /mismatched/],
    ['unclosed root', '<testsuite>', /incomplete/],
    ['unquoted attribute', '<testsuite name=a/>', /malformed/],
    ['duplicate attribute', '<testsuite a="1" a="2"/>', /duplicate/],
    ['two roots', '<testsuite/><testsuite/>', /more than one root/],
    ['trailing text', '<testsuite/>x', /outside the root/],
    ['deep nesting', '<a>'.repeat(100), /nested deeper/],
    ['another format', '<html/>', /not a JUnit report/],
  ])('rejects %s', (_, xml, message) => {
    expect(() => convert(xml)).toThrow(message);
  });

  it('rejects oversized and non-UTF-8 input', () => {
    expect(() => junit.parseXml(new Uint8Array(junit.MAX_XML_BYTES + 1))).toThrow(/larger than/);
    expect(() => junit.parseXml(new Uint8Array([0x3c, 0xff]))).toThrow(/UTF-8/);
  });

  it('decodes predefined and numeric entities once, and stays fast on hostile input', () => {
    expect(junit.parseXml(bytes('<a b="&lt;&amp;lt;&#x41;&#66; &gt;"/>')).attrs.get('b')).toBe('<&lt;AB >');
    const t0 = performance.now();
    for (const s of [`<a${' '.repeat(500_000)}`, `<a b="${'&amp;'.repeat(200_000)}`, `<a ${'b'.repeat(500_000)}`]) {
      expect(() => junit.parseXml(bytes(s))).toThrow();
    }
    expect(performance.now() - t0).toBeLessThan(2000);
  });
});

describe('command line', () => {
  const dir = mkdtempSync(join(tmpdir(), 'echolock-tools-'));
  afterAll(() => rmSync(dir, { recursive: true, force: true }));
  const run = (args: string[], env: Record<string, string> = {}) => spawnSync(process.execPath, args, { cwd: ROOT, encoding: 'utf8', env, input: '' });

  it('junit-to-echolock writes a valid manifest from flags', () => {
    const out = join(dir, 'run.echolock.json');
    const r = run(['tools/junit-to-echolock.mjs', 'fixtures/junit/vitest-passed.xml', '--out', out, '--namespace', 'local:me', '--execution-id', 'r1', '--revision', REV]);
    expect(r.stderr).toBe('');
    expect(r.status).toBe(0);
    expect(parseManifest(readFileSync(out)).ok).toBe(true);
    expect(run(['tools/junit-to-echolock.mjs', 'fixtures/junit/vitest-passed.xml', '--out', 'x.json']).status).toBe(1);
  });

  it('seed-demo is a dry run by default and needs credentials to apply', () => {
    const dry = run(['tools/seed-demo.mjs', '--project', 'PAY']);
    expect(dry.status).toBe(0);
    expect(dry.stdout).toContain('Dry run: nothing was sent to Jira');
    const apply = run(['tools/seed-demo.mjs', '--project', 'PAY', '--apply'], { JIRA_API_TOKEN: 'not-a-real-token' });
    expect(apply.status).toBe(1);
    expect(apply.stderr).toContain('set JIRA_SITE');
    expect(apply.stdout + apply.stderr).not.toContain('not-a-real-token');
  });
});

/** In-memory Jira with only the endpoints the seeder uses. Anything else fails the test. */
function fakeJira(initialVersions: { id: string; name: string; description?: string }[] = [], fields = ['labels', 'fixVersions']) {
  const versions = [...initialVersions];
  const issues: { key: string; fields: any }[] = [];
  const writes: string[] = [];
  const files: { issue: string; filename: string; manifest: any }[] = [];
  const fetchImpl = vi.fn(async (url: string, init: any) => {
    const path = url.replace('https://demo.atlassian.net/rest/api/3', '');
    const op = `${init.method} ${path}`;
    const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
    if (op === 'GET /project/PAY') return reply({ id: '10000' });
    if (op === 'GET /project/PAY/versions') return reply(versions);
    if (op === 'GET /issue/createmeta/PAY/issuetypes') return reply({ issueTypes: [{ id: '5', name: 'Sub-task', subtask: true }, { id: '6', name: 'Story', subtask: false }] });
    if (op === 'GET /issue/createmeta/PAY/issuetypes/6?maxResults=200') return reply({ total: fields.length, fields: fields.map((fieldId) => ({ fieldId })) });
    if (op === 'POST /search/jql') {
      const id = /fixVersion = (\d+)/.exec(JSON.parse(init.body).jql)![1];
      return reply({ issues: issues.filter((i) => i.fields.fixVersions[0].id === id) });
    }
    writes.push(op);
    if (op === 'POST /version') {
      const v = { ...JSON.parse(init.body), id: String(100 + versions.length) };
      versions.push(v);
      return reply(v, 201);
    }
    if (op === 'POST /issue') {
      const issue = { key: `PAY-${issues.length + 21}`, fields: { ...JSON.parse(init.body).fields, attachment: [] } };
      issues.push(issue);
      return reply({ key: issue.key }, 201);
    }
    const target = /^POST \/issue\/(PAY-\d+)\/attachments$/.exec(op)?.[1];
    if (!target) return reply({ errorMessages: [`unexpected ${op}`] }, 400);
    const file = init.body.get('file') as File;
    files.push({ issue: target, filename: file.name, manifest: JSON.parse(await file.text()) });
    issues.find((i) => i.key === target)!.fields.attachment.push({ filename: file.name });
    return reply([{}]);
  });
  const request = seeder.createClient({ site: 'demo.atlassian.net', email: 'you@example.com', token: 'not-a-real-token', fetchImpl: fetchImpl as unknown as typeof fetch });
  return { request, fetchImpl, versions, issues, writes, files };
}

describe('demo seeder (mocked Jira; not verified against a live site)', () => {
  const PROJECT_REV = '803c8743c1d676dba88a1e843a85dad93e8dcca5';

  it('accepts only Jira Cloud hosts over HTTPS', () => {
    expect(seeder.parseSite('demo.atlassian.net')).toBe('https://demo.atlassian.net');
    for (const bad of ['http://demo.atlassian.net', 'https://demo.atlassian.net.evil.com', 'https://a@demo.atlassian.net', 'https://demo.atlassian.net:8443', 'https://evil.com/demo.atlassian.net', 'https://a.b.atlassian.net', 'atlassian.net']) {
      expect(() => seeder.parseSite(bad), bad).toThrow(/site must look like/);
    }
  });

  it('creates three releases whose uploaded evidence analyses as designed', async () => {
    const jira = fakeJira();
    const log: string[] = [];
    await seeder.seed({ request: jira.request, projectKey: 'PAY', plan: seeder.planSeed(), log: (l) => log.push(l) });
    expect(jira.versions.map((v) => [v.name, v.description])).toEqual(['2.4', '2.5', '2.6'].map((n) => [`Payments ${n}`, `echolock-revision: ${PROJECT_REV}`]));
    expect(jira.issues).toHaveLength(12);
    expect(jira.issues[0]!.fields).toMatchObject({ issuetype: { id: '6' }, labels: ['echolock-requirement'], summary: 'Authentication and session validation' });

    const maxBlast = jira.versions.map((v) => {
      const inRelease = jira.issues.filter((i) => i.fields.fixVersions[0].id === v.id);
      const keys = inRelease.filter((i) => i.fields.labels[0] === 'echolock-requirement').map((i) => i.key);
      const manifests = jira.files.filter((f) => inRelease.some((i) => i.key === f.issue)).map((f) => f.manifest);
      const a = analyzeManifests(manifests, keys, PROJECT_REV);
      expect(a.baseline.counts).toMatchObject({ pass: 3, total: 3 });
      return a.resilience.maxBlastRadius!.count;
    });
    expect(maxBlast).toEqual([3, 1, 0]);
    expect(jira.files[0]!.manifest.limitations.at(-1)).toContain('PAY-1 to PAY-21');

    for (const [url, init] of jira.fetchImpl.mock.calls) {
      expect(url).toMatch(/^https:\/\/demo\.atlassian\.net\//);
      expect(init).toMatchObject({ redirect: 'error' });
      expect(['GET', 'POST']).toContain(init.method);
    }
    expect(log.join('\n')).not.toMatch(/not-a-real-token|Basic /);
  });

  it('is idempotent by release name and checks the create form before writing', async () => {
    const jira = fakeJira([{ id: '1', name: 'Payments 2.4' }]);
    const log: string[] = [];
    const go = () => seeder.seed({ request: jira.request, projectKey: 'PAY', plan: seeder.planSeed(), log: (l) => log.push(l) });
    await go();
    expect(jira.issues).toHaveLength(8);
    expect(log[0]).toContain('skipped "Payments 2.4"');
    const before = jira.writes.length;
    await go();
    expect(jira.writes).toHaveLength(before);

    const noField = fakeJira([], ['labels']);
    await expect(seeder.seed({ request: noField.request, projectKey: 'PAY', plan: seeder.planSeed(), log: () => {} })).rejects.toThrow(/no fixVersions field/);
    expect(noField.writes).toEqual([]);
  });

  it('adding the second run to 2.4 removes the single-origin dependency, once', async () => {
    const jira = fakeJira();
    const log: string[] = [];
    const plan = seeder.planSeed();
    await seeder.seed({ request: jira.request, projectKey: 'PAY', plan, log: () => {} });
    const second = plan[2]!.files[1]!;
    const add = () => seeder.addEvidence({ request: jira.request, projectKey: 'PAY', releaseName: 'Payments 2.4', ...second, log: (l) => log.push(l) });
    await add();
    const on24 = jira.files.filter((f) => f.issue === 'PAY-24');
    expect(on24.map((f) => f.filename)).toEqual(['run-all.echolock.json', 'run-all-2.echolock.json']);
    const a = analyzeManifests(on24.map((f) => f.manifest), ['PAY-21', 'PAY-22', 'PAY-23'], PROJECT_REV);
    expect(a.resilience.n1ResiliencePercent).toBe(100);
    await add();
    expect(jira.files.filter((f) => f.issue === 'PAY-24')).toHaveLength(2);
    expect(log.at(-1)).toContain('already has run-all-2.echolock.json');
  });

  it('refuses to upload a manifest whose requirement has no work item', () => {
    expect(() => seeder.remapManifest(seeder.planSeed()[0]!.files[0]!.manifest, new Map([['PAY-1', 'X-1']]))).toThrow(/no work item/);
  });
});

it('the example in docs/EVIDENCE_FORMAT.md is a valid manifest that supports its requirement', () => {
  const doc = readFileSync(join(ROOT, 'docs/EVIDENCE_FORMAT.md'), 'utf8');
  const manifest = JSON.parse(/```json\n([\s\S]*?)```/.exec(doc)![1]!);
  expect(statuses(analyzeManifests([manifest], ['PAY-1'], manifest.subject.revision))).toEqual({ 'PAY-1': 'PASS' });
});
