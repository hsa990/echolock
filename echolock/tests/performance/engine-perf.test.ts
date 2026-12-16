import { writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { analyze } from '../../src/engine';
import { nodeHasher } from '../../src/adapters/node-hasher';
import type { ScanInput } from '../../src/engine/types';
import { buildManifest, EVALUATED_AT, REV } from '../support/fixtures';

function synthetic(nReq: number, nRecords: number, nOrigins: number, recordsPerManifest = 20): ScanInput {
  const enc = new TextEncoder();
  const reqs = Array.from({ length: nReq }, (_, i) => `PERF-${i + 1}`);
  const attachments: ScanInput['attachments'] = [];
  const nMan = Math.ceil(nRecords / recordsPerManifest);
  for (let m = 0; m < nMan; m++) {
    const records = Array.from({ length: Math.min(recordsPerManifest, nRecords - m * recordsPerManifest) }, (_, i) => {
      const n = m * recordsPerManifest + i;
      return [`test.${n % (nReq * 3)}`, n % 17 === 0 ? 'failed' : 'passed', [reqs[n % nReq]!, reqs[(n * 7) % nReq]!]];
    });
    const id = String(50000 + m);
    attachments.push({
      issueKey: `EV-${1 + (m % 10)}`, attachmentId: id, filename: `${id}.echolock.json`, size: 0, fetchStatus: 'ok',
      bytes: enc.encode(JSON.stringify(buildManifest({ ns: 'ci:perf', exec: `run-${m % nOrigins}`, manifestId: `pm-${m}`, records }, { issue: 'EV', id }))),
    });
  }
  return { scope: { kind: 'project', key: 'PERF' }, targetRevision: REV.A!, requirements: reqs.map((key) => ({ key })), attachments, access: { complete: true, problems: [] }, evaluatedAt: EVALUATED_AT };
}

function time(input: ScanInput, runs: number) {
  const ms: number[] = [];
  let last;
  for (let i = 0; i < runs; i++) {
    const t0 = performance.now();
    last = analyze(input, nodeHasher);
    ms.push(performance.now() - t0);
  }
  ms.sort((a, b) => a - b);
  return { medianMs: Math.round(ms[Math.floor(runs / 2)]! * 10) / 10, maxMs: Math.round(ms[runs - 1]! * 10) / 10, analysis: last! };
}

describe('local engine performance', () => {
  const results: Record<string, unknown> = { node: process.version, platform: `${process.platform}-${process.arch}`, measuredAt: new Date().toISOString() };
  it('100 requirements × 500 records (10 origins) < 1 s', () => {
    const r = time(synthetic(100, 500, 10), 7);
    results.target_100x500 = { medianMs: r.medianMs, maxMs: r.maxMs, origins: r.analysis.origins.length, units: r.analysis.units.length };
    expect(r.analysis.baseline.counts.total).toBe(100);
    expect(r.maxMs).toBeLessThan(1000);
  });
  it('stress: 1000 requirements × 20000 records (50 origins) — reported', () => {
    const r = time(synthetic(1000, 20000, 50, 200), 3);
    results.stress_1000x20000 = { medianMs: r.medianMs, maxMs: r.maxMs, origins: r.analysis.origins.length, units: r.analysis.units.length };
    expect(r.analysis.baseline.counts.total).toBe(1000);
    writeFileSync(new URL('../../validation/results/performance.json', import.meta.url), JSON.stringify(results, null, 2) + '\n');
  }, 120_000);
});
