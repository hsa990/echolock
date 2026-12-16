import { describe, expect, it } from 'vitest';
import { analyze } from '../../src/engine';
import { LIMITS } from '../../src/schemas/evidence-v1';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { buildManifest, loadAllScenarios } from '../support/fixtures';
import { randomScenario } from '../support/random';
import type { ScanInput } from '../../src/engine/types';

const enc = new TextEncoder();
const base = loadAllScenarios().find((s) => s.id === 'S01')!.input;
const withAttachment = (bytes: Uint8Array, extra: Partial<ScanInput> = {}): ScanInput => ({
  ...base,
  attachments: [{ issueKey: 'PAY-10', attachmentId: '1', filename: '1.echolock.json', size: bytes.byteLength, fetchStatus: 'ok', bytes }],
  ...extra,
});

describe('untrusted attachment handling', () => {
  it('prototype pollution payloads are rejected and do not pollute', () => {
    const payload = '{"schemaVersion":"echolock.evidence/v1","__proto__":{"polluted":true}}';
    const a = analyze(withAttachment(enc.encode(payload)), nodeHasher);
    expect(a.findings.map((f) => f.code)).toContain('INVALID_MANIFEST');
    expect(({} as any).polluted).toBeUndefined();
  });
  it('deeply nested input is rejected quickly without a stack overflow', () => {
    const deep = '['.repeat(200_000) + ']'.repeat(200_000);
    const t0 = performance.now();
    const a = analyze(withAttachment(enc.encode(deep)), nodeHasher);
    expect(performance.now() - t0).toBeLessThan(1000);
    expect(a.scan.manifestsRejected).toBe(1);
  });
  it('over-size manifests are rejected before parsing', () => {
    const big = enc.encode(' '.repeat(LIMITS.maxManifestBytes + 1));
    const a = analyze(withAttachment(big), nodeHasher);
    expect(a.findings[0]!.code).toBe('INVALID_MANIFEST');
    expect(a.findings.find((f) => f.code === 'INVALID_MANIFEST')!.message).toMatch(/exceeds/);
  });
  it('adapter-refused large attachments are rejected inputs, not silently skipped', () => {
    const a = analyze({ ...base, attachments: [{ issueKey: 'PAY-10', attachmentId: '9', filename: 'x.echolock.json', size: 9e9, fetchStatus: 'too_large' }] }, nodeHasher);
    expect(a.findings.map((f) => f.code)).toContain('INVALID_MANIFEST');
  });
  it('binary garbage is rejected', () => {
    const a = analyze(withAttachment(new Uint8Array([0, 159, 146, 150, 255])), nodeHasher);
    expect(a.scan.manifestsRejected).toBe(1);
  });
  it('untrusted free text (testId) is carried as data, never interpreted', () => {
    const m: any = buildManifest({}, { issue: 'PAY-10', id: '1' });
    m.records[0].testId = '<img src=x onerror=alert(1)>';
    const a = analyze(withAttachment(enc.encode(JSON.stringify(m))), nodeHasher);
    expect(a.units.some((u) => u.testId === '<img src=x onerror=alert(1)>')).toBe(true); // UI must render as text
  });
  it('more than the attachment budget makes the scan incomplete rather than silently truncated', () => {
    const one = base.attachments[0]!;
    const many = Array.from({ length: LIMITS.maxAttachmentsPerScan + 1 }, (_, i) => ({ ...one, attachmentId: String(40000 + i) }));
    const a = analyze({ ...base, attachments: many }, nodeHasher);
    expect(a.scan.complete).toBe(false);
    expect(a.findings.map((f) => f.code)).toContain('SCAN_INCOMPLETE');
  });
});

describe('no false PASS', () => {
  it('a requirement is never PASS without a usable unit (400 random scenarios)', () => {
    for (let seed = 1; seed <= 400; seed++) {
      const a = analyze(randomScenario(seed), nodeHasher);
      for (const r of a.baseline.requirements) {
        if (r.status !== 'PASS') continue;
        const usable = a.units.filter((u) => u.requirements.includes(r.key) && u.state.kind === 'usable');
        expect(usable.length).toBeGreaterThan(0);
        for (const u of usable) {
          expect(u.result).toBe('passed');
          expect(u.revision).toBe('a'.repeat(40));
          expect(u.originKeys.length).toBeGreaterThan(0);
        }
      }
    }
  });
  it('spoofed "authenticated" provenance never upgrades trust', () => {
    const s = loadAllScenarios().find((x) => x.id === 'S15')!;
    const a = analyze(s.input, nodeHasher);
    expect(a.origins.every((o) => o.provenanceStatus === 'declared')).toBe(true);
  });
  it('an incomplete scan reports FAIL only on confirmed failing evidence (missing data could hold support, never cancel a failure)', () => {
    let failingFails = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const input = { ...randomScenario(seed), access: { complete: false, problems: [] } };
      const a = analyze(input, nodeHasher);
      for (const r of a.baseline.requirements) if (r.status === 'FAIL') { expect(r.reasons).toContain('FAILING_EVIDENCE'); failingFails++; }
      for (const w of a.withdrawals) for (const r of w.after) if (r.status === 'FAIL') expect(r.reasons).toContain('FAILING_EVIDENCE');
      for (const w of a.withdrawals) expect(w.toFail).toEqual([]);
    }
    expect(failingFails).toBeGreaterThan(0); // non-vacuous
  });
});

describe('policy v2: failing evidence dominates', () => {
  it('no requirement is PASS while a consistent failing unit at the target references it (400 random scenarios, every withdrawal)', () => {
    for (let seed = 1; seed <= 400; seed++) {
      const a = analyze(randomScenario(seed), nodeHasher);
      const failing = (key: string) =>
        a.units.some((u) => u.requirements.includes(key) && (u.result === 'failed' || u.result === 'error') && u.revision === 'a'.repeat(40) && u.originKeys.length > 0 && u.state.kind === 'not_usable');
      for (const r of a.baseline.requirements) if (failing(r.key)) expect(r.status, `seed ${seed} ${r.key}`).toBe('FAIL');
      for (const w of a.withdrawals) for (const r of w.after) if (failing(r.key)) expect(r.status, `seed ${seed} ${w.originKey} ${r.key}`).toBe('FAIL');
    }
  });
});
