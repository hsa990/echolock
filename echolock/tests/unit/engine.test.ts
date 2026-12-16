import { describe, expect, it } from 'vitest';
import { analyze, EngineInputError, evaluate, normalize, simulateWithdrawal } from '../../src/engine';
import type { ScanInput, Status } from '../../src/engine/types';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { loadAllScenarios } from '../support/fixtures';
import { randomScenario, rng } from '../support/random';

const scenarios = Object.fromEntries(loadAllScenarios().map((s) => [s.id, s]));
const RANK: Record<Status, number> = { FAIL: 0, UNKNOWN: 1, PASS: 2 };

describe('required Phase 0 outcomes', () => {
  it('Scenario A: 3/3 supported, worst withdrawal 3/3, resilience 0%', () => {
    const a = analyze(scenarios.S01!.input, nodeHasher);
    expect(a.baseline.counts.pass).toBe(3);
    expect(a.resilience.maxBlastRadius).toEqual({ count: 3, denominator: 3, percent: 100 });
    expect(a.resilience.n1ResiliencePercent).toBe(0);
    expect(a.baseline.coveragePercent).toBe(100);
  });
  it('Scenario B: 3/3 supported, worst withdrawal 1/3, resilience ≈ 66.7%', () => {
    const a = analyze(scenarios.S02!.input, nodeHasher);
    expect(a.resilience.maxBlastRadius).toEqual({ count: 1, denominator: 3, percent: 33.3 });
    expect(a.resilience.n1ResiliencePercent).toBe(66.7);
    expect(a.resilience.worstOrigins).toEqual(['ci:demo#r1', 'ci:demo#r2', 'ci:demo#r3']);
  });
  it('Scenario C: 3/3 supported, worst withdrawal 0/3, resilience 100%', () => {
    const a = analyze(scenarios.S03!.input, nodeHasher);
    expect(a.resilience.maxBlastRadius).toEqual({ count: 0, denominator: 3, percent: 0 });
    expect(a.resilience.n1ResiliencePercent).toBe(100);
    expect(a.resilience.worstOrigins).toEqual([]);
  });
  it('resilience is unavailable, not 0 or 100, without baseline support', () => {
    for (const id of ['S07', 'S11', 'S16', 'S17', 'S24']) {
      const a = analyze(scenarios[id]!.input, nodeHasher);
      expect(a.resilience.available, id).toBe(false);
      expect(a.resilience.n1ResiliencePercent, id).toBeNull();
      expect(a.resilience.unavailableReason, id).toBeTruthy();
    }
  });
});

describe('monotonicity (property, 400 seeded random scenarios)', () => {
  it('withdrawing any single origin never improves any requirement', () => {
    for (let seed = 1; seed <= 400; seed++) {
      const a = analyze(randomScenario(seed), nodeHasher);
      const base = new Map(a.baseline.requirements.map((r) => [r.key, r.status]));
      for (const w of a.withdrawals) for (const r of w.after) {
        expect(RANK[r.status], `seed ${seed} ${w.originKey} ${r.key}`).toBeLessThanOrEqual(RANK[base.get(r.key)!]);
      }
    }
  });
  it('withdrawing any set of origins never improves any requirement', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const input = randomScenario(seed);
      const n = normalize(input, nodeHasher);
      const base = evaluate(n.requirements, n.units, n.scanComplete);
      const r = rng(seed * 7);
      const excluded = new Set(n.origins.filter(() => r() < 0.5));
      const after = evaluate(n.requirements, n.units, n.scanComplete, excluded);
      after.forEach((x, i) => expect(RANK[x.status]).toBeLessThanOrEqual(RANK[base[i]!.status]));
    }
  });
  it('blast radius transitions are exactly baseline PASS → FAIL/UNKNOWN', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const a = analyze(randomScenario(seed), nodeHasher);
      for (const w of a.withdrawals) {
        expect(w.blastRadius.count).toBe(w.toFail.length + w.toUnknown.length);
        for (const k of [...w.toFail, ...w.toUnknown]) expect(a.baseline.requirements.find((r) => r.key === k)!.status).toBe('PASS');
        expect(new Set([...w.toFail, ...w.toUnknown]).size).toBe(w.blastRadius.count);
      }
    }
  });
});

describe('determinism and restoration', () => {
  it('same input gives byte-identical output', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const input = randomScenario(seed);
      expect(JSON.stringify(analyze(input, nodeHasher))).toBe(JSON.stringify(analyze(input, nodeHasher)));
    }
  });
  it('attachment and requirement order does not change the result', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const input = randomScenario(seed);
      const shuffled: ScanInput = { ...input, attachments: [...input.attachments].reverse(), requirements: [...input.requirements].reverse() };
      expect(JSON.stringify(analyze(shuffled, nodeHasher))).toBe(JSON.stringify(analyze(input, nodeHasher)));
    }
  });
  it('simulation does not mutate the input or the baseline (restore = baseline)', () => {
    const input = scenarios.S26!.input;
    const inputSnapshot = JSON.stringify(input, (_, v) => (v instanceof Uint8Array ? Array.from(v) : v));
    const n = normalize(input, nodeHasher);
    const base = evaluate(n.requirements, n.units, n.scanComplete);
    const baseSnapshot = JSON.stringify(base);
    const unitsSnapshot = JSON.stringify(n.units);
    const w = simulateWithdrawal(n, base, 'ci:demo#r1');
    expect(w.toFail).toEqual(['PAY-3']);
    expect(JSON.stringify(base)).toBe(baseSnapshot);
    expect(JSON.stringify(n.units)).toBe(unitsSnapshot);
    expect(JSON.stringify(input, (_, v) => (v instanceof Uint8Array ? Array.from(v) : v))).toBe(inputSnapshot);
    expect(JSON.stringify(evaluate(n.requirements, n.units, n.scanComplete))).toBe(baseSnapshot);
  });
});

describe('normalisation details', () => {
  it('re-serialised copies (different bytes, same origin) are not duplicates but add no origin', () => {
    const s = scenarios.S01!.input;
    const att = s.attachments[0]!;
    const reformatted = new TextEncoder().encode(JSON.stringify(JSON.parse(new TextDecoder().decode(att.bytes))));
    const a = analyze({ ...s, attachments: [att, { ...att, attachmentId: '29999', bytes: reformatted }] }, nodeHasher);
    expect(a.scan.duplicateArtifacts).toBe(0);
    expect(a.origins.length).toBe(1);
    expect(a.resilience.n1ResiliencePercent).toBe(0);
    expect(a.findings.some((f) => f.code === 'SHARED_ORIGIN_ARTIFACTS')).toBe(true);
  });
  it('authenticated claims are reported as declared', () => {
    const a = analyze(scenarios.S15!.input, nodeHasher);
    expect(a.origins[0]!.provenanceStatus).toBe('declared');
  });
  it('remediation names the origin and the exact tests to re-execute', () => {
    const a = analyze(scenarios.S26!.input, nodeHasher);
    expect(a.remediation).toEqual([
      expect.objectContaining({ requirement: 'PAY-3', originKey: 'ci:demo#r1', action: 'REEXECUTE_IN_SEPARATE_ORIGIN', tests: ['audit.log'] }),
    ]);
  });
  it('remediation for stale, failed, unresolved and missing evidence', () => {
    expect(analyze(scenarios.S07!.input, nodeHasher).remediation.map((r) => r.action)).toEqual(Array(3).fill('RERUN_AT_TARGET_REVISION'));
    expect(analyze(scenarios.S09!.input, nodeHasher).remediation.find((r) => r.requirement === 'PAY-3')!.action).toBe('FIX_FAILING_TEST');
    expect(analyze(scenarios.S11!.input, nodeHasher).remediation.every((r) => r.action === 'RESOLVE_PROVENANCE')).toBe(true);
    expect(analyze(scenarios.S16!.input, nodeHasher).remediation.every((r) => r.action === 'ADD_EVIDENCE')).toBe(true);
  });
  it('rejects invalid engine input with typed errors', () => {
    const s = scenarios.S01!.input;
    expect(() => analyze({ ...s, targetRevision: 'abc' }, nodeHasher)).toThrow(EngineInputError);
    expect(() => analyze({ ...s, evaluatedAt: 'yesterday' }, nodeHasher)).toThrow(EngineInputError);
    expect(() => analyze({ ...s, requirements: [{ key: 'not a key' }] }, nodeHasher)).toThrow(EngineInputError);
  });
});
