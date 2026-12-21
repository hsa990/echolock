import { describe, expect, it } from 'vitest';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { analyze } from '../../src/engine';
import type { Analysis } from '../../src/engine/types';
import { buildRecommendations, listNames, type Recommendation } from '../../src/presentation';
import { buildManifest, loadAllScenarios, REV } from '../support/fixtures';
import { randomScenario } from '../support/random';

const scenarios = loadAllScenarios();
const fixture = (id: string): Analysis => analyze(scenarios.find((s) => s.id === id)!.input, nodeHasher);
const recs = (id: string) => buildRecommendations(fixture(id));
const one = (id: string, finding: string): Recommendation => {
  const found = recs(id).filter((r) => r.finding === finding);
  expect(found).toHaveLength(1);
  return found[0]!;
};
const textOf = (r: Recommendation) => [r.title, r.why, r.action, r.limitation];
const SHORT = REV.A!.slice(0, 12);

function checkAll(a: Analysis): Recommendation[] {
  const out = buildRecommendations(a);
  expect(new Set(out.map((r) => r.id)).size).toBe(out.length);
  expect(out.map((r) => r.priority)).toEqual(out.map((r) => r.priority).sort());
  const status = new Map(a.baseline.requirements.map((r) => [r.key, r.status]));
  const known = new Set(a.units.map((u) => u.testId));
  for (const r of out) {
    for (const k of r.requirements) expect(status.has(k)).toBe(true);
    for (const t of r.tests) expect(known.has(t)).toBe(true);
    if (r.originKey !== null) expect(a.origins.map((o) => o.originKey)).toContain(r.originKey);
    for (const text of textOf(r)) {
      expect(text).toMatch(/^\S.*\S$/);
      expect(text).not.toMatch(/[!\u2013\u2014]|undefined|null|NaN| {2}|\.\.(?!\.)/);
      expect(text).not.toMatch(/independen|\bfixed\b|guarantee|\bsafe\b|proves?\b/i);
    }
  }
  // Every requirement without support, and every requirement one origin can take down, has a next step.
  const covered = new Set(out.flatMap((r) => r.requirements));
  for (const [k, s] of status) if (s !== 'PASS') expect(covered, `${k} ${s}`).toContain(k);
  for (const w of a.withdrawals) for (const k of [...w.toFail, ...w.toUnknown]) {
    expect(out.some((r) => r.priority === 3 && r.requirements.includes(k) && /CRITICAL_ORIGIN|SINGLE_ORIGIN/.test(r.finding))).toBe(true);
  }
  return out;
}

describe('buildRecommendations', () => {
  it.each(scenarios.map((s) => [s.id, s] as const))('%s: wording, references and coverage', (_id, s) => {
    checkAll(analyze(s.input, nodeHasher));
  });
  it('holds for random scenarios and ignores attachment order', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const input = randomScenario(seed);
      const out = checkAll(analyze(input, nodeHasher));
      const reversed = analyze({ ...input, attachments: [...input.attachments].reverse() }, nodeHasher);
      expect(buildRecommendations(reversed)).toEqual(out);
    }
  });

  it('groups requirements that depend on one origin', () => {
    const r = one('S01', 'CRITICAL_ORIGIN');
    expect(r).toMatchObject({ priority: 3, originKey: 'ci:demo#r1', requirements: ['PAY-1', 'PAY-2', 'PAY-3'], tests: ['audit.log', 'auth.session', 'pay.validate'] });
    expect(r.why).toContain('3 of 3');
    expect(r.action).toContain(SHORT);
    expect(r.action).toContain('share a test suite');
    expect(recs('S03')).toEqual([]);
  });
  it('keeps one item per origin when origins are distributed', () => {
    const out = recs('S02');
    expect(out.map((r) => r.finding)).toEqual(['SINGLE_ORIGIN_DEPENDENCY', 'SINGLE_ORIGIN_DEPENDENCY', 'SINGLE_ORIGIN_DEPENDENCY']);
    expect(new Set(out.map((r) => r.originKey)).size).toBe(3);
  });
  it('puts a confirmed failure first and names the test', () => {
    const first = recs('S09')[0]!;
    expect(first).toMatchObject({ priority: 1, finding: 'FAILED_EVIDENCE' });
    expect(first.why).toContain(`"${first.tests[0]}" failed at ${SHORT}`);
  });
  it('asks for evidence at the target revision when results are stale', () => {
    const r = one('S07', 'STALE_EVIDENCE');
    expect(r.priority).toBe(1);
    expect(r.title).toContain(SHORT);
    expect(r.requirements).toEqual(['PAY-1', 'PAY-2', 'PAY-3']);
  });
  it.each([
    ['S10', 'RESULT_CONFLICT', 2],
    ['S11', 'UNRESOLVED_PROVENANCE', 2],
    ['S13', 'PROVENANCE_CONFLICT', 2],
    ['S16', 'NO_EVIDENCE', 1],
    ['S18', 'INVALID_MANIFEST', 2],
    ['S20', 'SCAN_INCOMPLETE', 1],
    ['S22', 'CONTRADICTORY_METADATA', 2],
    ['S24', 'REVISION_UNCHECKED', 2],
    ['S25', 'REVISION_UNCHECKED', 2],
    ['S31', 'UNMAPPED_REQUIREMENT', 2],
    ['S04', 'DUPLICATE_ARTIFACT', 3],
  ] as const)('%s: covers %s at priority %i', (id, finding, priority) => {
    expect(one(id, finding).priority).toBe(priority);
  });
  it('asks to complete the scan before suggesting that evidence is missing', () => {
    const base = scenarios.find((x) => x.id === 'S01')!.input;
    const input = { ...base, attachments: [], access: { complete: false, problems: [{ kind: 'attachment' as const, ref: 'PAY-9/1', status: 'forbidden' as const }] } };
    const recs = buildRecommendations(analyze(input, nodeHasher)).map((r) => r.finding);
    expect(recs[0]).toBe('SCAN_INCOMPLETE');
    expect(recs).toContain('NO_EVIDENCE');
  });
  it('names a next step that can work when a search was refused or an engine limit was reached', () => {
    const action = (problems: Analysis['scan']['problems']) =>
      buildRecommendations({ ...fixture('S20'), scan: { ...fixture('S20').scan, complete: false, problems } }).find((r) => r.finding === 'SCAN_INCOMPLETE')!.action;
    expect(action([{ kind: 'search', ref: 'evidence page 1', status: 'forbidden' }])).toBe('Check that you can browse this project in Jira. Scan again.');
    expect(action([])).toBe('Narrow the scope so that it fits in one scan. Scan again.');
  });
  it('stays fast when thousands of results are stale', () => {
    const records = (m: number) => Array.from({ length: 1500 }, (_, i) => [`t${m}.${i}`, 'passed', ['PAY-1']]);
    const attachments = Array.from({ length: 12 }, (_, m) => ({
      issueKey: 'PAY-9', attachmentId: String(100 + m), filename: 'x.echolock.json', size: 0, fetchStatus: 'ok' as const,
      bytes: new TextEncoder().encode(JSON.stringify(buildManifest({ manifestId: `m${m}`, exec: `r${m}`, rev: m % 2 ? 'B' : 'A', records: records(m) }, { issue: 'PAY-9', id: String(m) }))),
    }));
    const a = analyze({ ...scenarios[0]!.input, attachments }, nodeHasher);
    const t0 = performance.now();
    expect(buildRecommendations(a).some((r) => r.finding === 'STALE_EVIDENCE')).toBe(true);
    expect(performance.now() - t0).toBeLessThan(1000);
  });
  it('says that copies do not add resilience', () => {
    expect(one('S28', 'DUPLICATE_ARTIFACT').why).toContain('Adding copies does not add resilience');
  });
  it('caps long lists at three names', () => {
    expect(listNames(['a'])).toBe('a');
    expect(listNames(['a', 'b', 'c'])).toBe('a, b and c');
    expect(listNames(['a', 'b', 'c', 'd', 'e'])).toBe('a, b, c and 2 more');
  });
});
