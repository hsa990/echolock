/**
 * Real evidence (node:test executions of the demo service) through the engine.
 * Expectations below were written from the policy before running the engine on these files.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { analyze } from '../../src/engine';
import { nodeHasher } from '../../src/adapters/node-hasher';
import type { Analysis, ScanInput } from '../../src/engine/types';

const DIR = join(import.meta.dirname, '../../fixtures/evidence/generated');
const available = existsSync(DIR);

function load(name: string): { input: ScanInput; meta: any } {
  const dir = join(DIR, readdirSync(DIR).find((d) => d.startsWith(`${name}-`))!);
  const meta = JSON.parse(readFileSync(join(dir, 'scenario.json'), 'utf8'));
  const input: ScanInput = {
    scope: { kind: 'project', key: 'PAY' },
    targetRevision: meta.targetRevision,
    requirements: meta.requirements.map((key: string) => ({ key })),
    attachments: meta.attachments.map((a: any) => {
      const bytes = new Uint8Array(readFileSync(join(dir, a.file)));
      return { issueKey: a.issueKey, attachmentId: a.attachmentId, filename: a.file, size: bytes.byteLength, fetchStatus: 'ok', bytes };
    }),
    access: { complete: true, problems: [] },
    evaluatedAt: new Date(Date.now()).toISOString(),
  };
  return { input, meta };
}
const statuses = (a: Analysis) => Object.fromEntries(a.baseline.requirements.map((r) => [r.key, r.status]));
const codes = (a: Analysis) => a.findings.map((f) => f.code);
const ALL_PASS = { 'PAY-1': 'PASS', 'PAY-2': 'PASS', 'PAY-3': 'PASS' };

describe.skipIf(!available)('real generated evidence (scenarios A–H)', () => {
  it('A: one execution → 3/3 supported, worst withdrawal 3/3, resilience 0 %', () => {
    const a = analyze(load('A').input, nodeHasher);
    expect(statuses(a)).toEqual(ALL_PASS);
    expect(a.origins).toHaveLength(1);
    expect(a.resilience.maxBlastRadius).toMatchObject({ count: 3, denominator: 3 });
    expect(a.resilience.n1ResiliencePercent).toBe(0);
  });
  it('B: three executions → worst withdrawal 1/3, resilience 66.7 %', () => {
    const a = analyze(load('B').input, nodeHasher);
    expect(statuses(a)).toEqual(ALL_PASS);
    expect(a.origins).toHaveLength(3);
    expect(a.resilience.maxBlastRadius).toMatchObject({ count: 1, denominator: 3 });
    expect(a.resilience.n1ResiliencePercent).toBe(66.7);
  });
  it('C: two full executions → worst withdrawal 0/3, resilience 100 %', () => {
    const a = analyze(load('C').input, nodeHasher);
    expect(a.origins).toHaveLength(2);
    expect(a.resilience.n1ResiliencePercent).toBe(100);
    expect(codes(a)).not.toContain('CRITICAL_ORIGIN');
  });
  it('D: identical copy gives no extra credit', () => {
    const a = analyze(load('D').input, nodeHasher);
    expect(a.scan.duplicateArtifacts).toBe(1);
    expect(a.origins).toHaveLength(1);
    expect(a.resilience.n1ResiliencePercent).toBe(0);
    expect(codes(a)).toContain('DUPLICATE_ARTIFACT');
  });
  it('E: different artifacts from one execution are one origin', () => {
    const a = analyze(load('E').input, nodeHasher);
    expect(statuses(a)).toEqual(ALL_PASS);
    expect(a.origins).toHaveLength(1);
    expect(a.resilience.n1ResiliencePercent).toBe(0);
    expect(codes(a)).toContain('SHARED_ORIGIN_ARTIFACTS');
  });
  it('F: audit evidence only at the previous revision → PAY-3 FAIL (stale)', () => {
    const { input, meta } = load('F');
    expect(meta.previousRevision).not.toBe(meta.targetRevision);
    const a = analyze(input, nodeHasher);
    expect(statuses(a)).toEqual({ 'PAY-1': 'PASS', 'PAY-2': 'PASS', 'PAY-3': 'FAIL' });
    expect(codes(a)).toContain('STALE_EVIDENCE');
    expect(a.resilience.n1ResiliencePercent).toBe(0);
    expect(a.remediation.find((r) => r.requirement === 'PAY-3')!.action).toBe('RERUN_AT_TARGET_REVISION');
  });
  it('G: real failing audit test blocks PAY-3 even though two other audit tests passed (policy v2)', () => {
    const a = analyze(load('G').input, nodeHasher);
    const failed = a.findings.filter((f) => f.code === 'FAILED_EVIDENCE');
    expect(failed).toHaveLength(1);
    expect(failed[0]!.target).toMatch(/#audit\.test\.js::audit: every payment decision/);
    expect(statuses(a)).toEqual({ 'PAY-1': 'PASS', 'PAY-2': 'PASS', 'PAY-3': 'FAIL' });
    expect(a.baseline.requirements.find((r) => r.key === 'PAY-3')!.reasons).toContain('FAILING_EVIDENCE');
    expect(a.remediation.find((r) => r.requirement === 'PAY-3')!.action).toBe('FIX_FAILING_TEST');
    expect(a.origins[0]!.supports).toEqual(['PAY-1', 'PAY-2']);
    expect(a.baseline.requirements.find((r) => r.key === 'PAY-3')!.supportingOrigins).toEqual([]);
  });
  it('H: missing execution ID stays UNKNOWN; conflicting origins are conservatively merged', () => {
    const a = analyze(load('H').input, nodeHasher);
    expect(codes(a)).toEqual(expect.arrayContaining(['UNRESOLVED_PROVENANCE', 'PROVENANCE_CONFLICT']));
    expect(a.origins).toHaveLength(2);
    expect(statuses(a)).toEqual(ALL_PASS);
    for (const w of a.withdrawals) expect(w.toUnknown).toEqual(['PAY-1', 'PAY-2', 'PAY-3']);
    expect(a.resilience.n1ResiliencePercent).toBe(0);
  });
});
