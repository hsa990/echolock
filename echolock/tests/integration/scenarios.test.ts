import { describe, expect, it } from 'vitest';
import { analyze } from '../../src/engine';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { loadAllScenarios } from '../support/fixtures';

const scenarios = loadAllScenarios();

describe('predefined fixture scenarios', () => {
  it('has at least 24 independent scenarios', () => {
    expect(scenarios.length).toBeGreaterThanOrEqual(24);
    expect(new Set(scenarios.map((s) => s.id)).size).toBe(scenarios.length);
  });

  for (const s of scenarios) {
    describe(`${s.id} ${s.title}`, () => {
      const a = analyze(s.input, nodeHasher);
      it('baseline statuses', () => {
        expect(Object.fromEntries(a.baseline.requirements.map((r) => [r.key, r.status]))).toEqual(s.expected.baseline);
      });
      it('origin count', () => expect(a.origins.length).toBe(s.expected.origins));
      if (s.expected.maxBlast) {
        it('max blast radius', () => {
          expect(a.resilience.maxBlastRadius).toMatchObject(s.expected.maxBlast!);
        });
      }
      if ('resilience' in s.expected) {
        it('N-1 resilience', () => {
          expect(a.resilience.n1ResiliencePercent).toBe(s.expected.resilience ?? null);
          expect(a.resilience.available).toBe(s.expected.resilience !== null);
        });
      }
      for (const [origin, exp] of Object.entries(s.expected.withdraw ?? {})) {
        it(`withdraw ${origin}`, () => {
          const w = a.withdrawals.find((x) => x.originKey === origin);
          expect(w).toBeDefined();
          expect({ toFail: w!.toFail, toUnknown: w!.toUnknown }).toEqual(exp);
        });
      }
      it('findings (exact set)', () => {
        const got = a.findings.map((f) => `${f.code}|${f.target}`).sort();
        expect(got).toEqual([...s.expected.findings].sort());
      });
    });
  }
});
