import { describe, expect, it } from 'vitest';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { analyze } from '../../src/engine';
import type { Analysis } from '../../src/engine/types';
import {
  analysisCompleted, append, baselineRestored, describeTransition, evidenceReassessed, reassess, scanFailed, snapshotOf, transitionsFor,
  withdrawalSimulated, type ActivityEvent,
} from '../../src/presentation';
import { loadAllScenarios } from '../support/fixtures';
import { randomScenario } from '../support/random';

const scenarios = loadAllScenarios();
const fixture = (id: string): Analysis => analyze(scenarios.find((s) => s.id === id)!.input, nodeHasher);
const base = { at: '2026-12-22T00:00:00Z', mode: 'sample' as const, scopeLabel: 'Payments 2.4' };
const R1 = 'ci:demo#r1';

describe('snapshots and transitions', () => {
  it('uses the engine numbers at baseline and the withdrawal result during simulation', () => {
    const a = fixture('S01');
    expect(snapshotOf(a, null)).toEqual({ pass: 3, total: 3, coveragePercent: 100, resiliencePercent: 0 });
    expect(snapshotOf(a, R1)).toEqual({ pass: 0, total: 3, coveragePercent: 0, resiliencePercent: null });
    expect(snapshotOf(a, 'nope#1')).toEqual(snapshotOf(a, null));
    expect(snapshotOf(fixture('S17'), null).coveragePercent).toBeNull();
  });
  it('withholds resilience for an incomplete scan and says that results are partial', () => {
    const input = scenarios.find((s) => s.id === 'S01')!.input;
    const partial = analyze({ ...input, access: { complete: false, problems: [{ kind: 'attachment', ref: 'PAY-9/1', status: 'forbidden' }] } }, nodeHasher);
    const whole = fixture('S01');
    expect(partial.baseline.counts.pass).toBeGreaterThan(0);
    expect(snapshotOf(partial, null).resiliencePercent).toBeNull();
    expect(analysisCompleted(base, partial).detail).toContain('N-1 resilience not available');
    expect(withdrawalSimulated(base, partial, R1).detail).toContain('results are partial');
    expect(baselineRestored(base, partial, R1).detail).toContain('results are partial');
    expect(evidenceReassessed(base, partial, whole).detail).toContain('not directly comparable');
    expect(reassess(partial, whole).comparable).toBe(false);
    expect(reassess(whole, whole).comparable).toBe(true);
  });
  it('reports requirements added or removed between two scans', () => {
    const input = scenarios.find((s) => s.id === 'S01')!.input;
    const more = analyze({ ...input, requirements: [...input.requirements, { ...input.requirements[0]!, key: 'PAY-77' }] }, nodeHasher);
    const whole = fixture('S01');
    expect(reassess(whole, more)).toMatchObject({ requirementsAdded: ['PAY-77'], requirementsRemoved: [], changes: [] });
    expect(reassess(more, whole)).toMatchObject({ requirementsAdded: [], requirementsRemoved: ['PAY-77'] });
  });
  it('lists status changes and nothing for an unknown origin', () => {
    const a = fixture('S01');
    expect(transitionsFor(a, R1)).toEqual(['PAY-1', 'PAY-2', 'PAY-3'].map((key) => ({ key, before: 'PASS', after: 'FAIL' })));
    expect(transitionsFor(a, 'nope#1')).toEqual([]);
  });
  it('agrees with the engine on random scenarios', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const a = analyze(randomScenario(seed), nodeHasher);
      for (const w of a.withdrawals) {
        const lost = transitionsFor(a, w.originKey).filter((t) => t.before === 'PASS').map((t) => t.key);
        expect(lost.sort()).toEqual([...w.toFail, ...w.toUnknown].sort());
        expect(snapshotOf(a, w.originKey).pass).toBe(a.baseline.counts.pass - w.blastRadius.count);
        for (const r of w.after) {
          const text = describeTransition(a, r.key, w.originKey);
          const before = a.baseline.requirements.find((b) => b.key === r.key)!.status;
          expect(text.startsWith(before === r.status ? `${r.key} stays ${r.status}.` : `${r.key} changes from ${before} to ${r.status}.`)).toBe(true);
        }
      }
    }
  });
});

describe('reassess', () => {
  it('reports changed requirements, origins and attachments', () => {
    const scenario = scenarios.find((s) => s.id === 'S03')!;
    const next = analyze(scenario.input, nodeHasher);
    const prev = analyze({ ...scenario.input, attachments: scenario.input.attachments.slice(0, 1) }, nodeHasher);
    const r = reassess(prev, next);
    expect(r.changes).toEqual([]);
    expect([r.before.resiliencePercent, r.after.resiliencePercent]).toEqual([0, 100]);
    expect(r.originsAdded).toHaveLength(1);
    expect(r.originsRemoved).toEqual([]);
    expect(r.artifactsAdded).toHaveLength(1);
    expect(reassess(next, prev).originsRemoved).toEqual(r.originsAdded);
    expect(evidenceReassessed(base, prev, next).detail).toBe('3 of 3 supported before, 3 of 3 now. No requirement status changed. 1 attachment added.');
  });
  it('counts a duplicate copy as an added attachment without a status change', () => {
    const scenario = scenarios.find((s) => s.id === 'S04')!;
    const prev = analyze({ ...scenario.input, attachments: scenario.input.attachments.slice(0, 1) }, nodeHasher);
    const r = reassess(prev, analyze(scenario.input, nodeHasher));
    expect([r.artifactsAdded.length, r.changes.length, r.originsAdded.length]).toEqual([1, 0, 0]);
  });
});

describe('activity log', () => {
  it('is bounded, newest first, and seq keeps increasing', () => {
    let log: ActivityEvent[] = [];
    for (let i = 0; i < 7; i++) log = append(log, scanFailed(base, { code: `E${i}` }), 3);
    expect(log.map((e) => e.seq)).toEqual([7, 6, 5]);
    const frozen = Object.freeze([...log]);
    expect(append(frozen, scanFailed(base, { code: 'X' }), 3).map((e) => e.seq)).toEqual([8, 7, 6]);
  });
  it('builds accurate one-line events and marks simulations', () => {
    const a = fixture('S01');
    const events = [
      analysisCompleted(base, a),
      withdrawalSimulated(base, a, R1),
      baselineRestored(base, a, R1),
      scanFailed(base, { code: 'FORBIDDEN' }),
    ];
    expect(events.map((e) => [e.kind, e.simulation])).toEqual([
      ['ANALYSIS_COMPLETED', false], ['WITHDRAWAL_SIMULATED', true], ['BASELINE_RESTORED', true], ['SCAN_FAILED', false],
    ]);
    for (const e of events) {
      expect(e.detail).not.toMatch(/[\n!\u2014]/);
      expect(e.detail.includes('Nothing in Jira changed.')).toBe(e.simulation);
    }
    expect(events[0]!.detail).toBe('3 of 3 requirements supported at aaaaaaaaaaaa. N-1 resilience 0%.');
    expect(events[1]!.detail).toContain('3 of 3 supported requirements lose support');
    expect(events[1]!.affected).toHaveLength(3);
    expect(events[2]!.after).toEqual(events[0]!.after);
    expect(() => withdrawalSimulated(base, a, 'nope#1')).toThrow(RangeError);
  });
  it('flags a partial scan', () => {
    expect(analysisCompleted(base, fixture('S20')).detail).toContain('results are partial');
  });
});

describe('describeTransition', () => {
  it('names the withdrawn tests and says when nothing is left', () => {
    expect(describeTransition(fixture('S01'), 'PAY-1', R1)).toBe(
      'PAY-1 changes from PASS to FAIL. Withdrawn with ci:demo#r1: "auth.session" (usable). No evidence is left for PAY-1.',
    );
  });
  it('names what still supports an unchanged requirement', () => {
    const a = fixture('S03');
    const text = describeTransition(a, 'PAY-1', a.origins[0]!.originKey);
    expect(text).toContain('PAY-1 stays PASS.');
    expect(text).toContain('Still recorded: "auth.session" (usable).');
  });
  it('explains that a failure is never hidden', () => {
    const a = fixture('S34');
    const failed = a.baseline.requirements.find((r) => r.reasons.includes('FAILING_EVIDENCE'))!;
    for (const o of a.origins) expect(describeTransition(a, failed.key, o.originKey)).toContain('never hides a failure');
  });
  it('handles conflicting origins, unknown keys and unknown origins', () => {
    const a = fixture('S13');
    const [first, second] = a.origins.map((o) => o.originKey);
    expect(describeTransition(a, 'PAY-1', first!)).toContain(`${second} claims the same source artifact`);
    const unread = fixture('S20');
    expect(describeTransition(unread, 'PAY-3', unread.origins[0]!.originKey)).toBe(
      'PAY-3 stays UNKNOWN. No evidence for PAY-3 was found. The scan was incomplete, so the result is UNKNOWN and not FAIL.',
    );
    expect(describeTransition(a, 'NOPE-1', first!)).toContain('no result for NOPE-1');
    expect(describeTransition(a, 'PAY-1', 'nope#1')).toContain('no result for PAY-1');
  });
});
