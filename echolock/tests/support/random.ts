/** Seeded PRNG (mulberry32) and random scenario generator for property tests. */
import type { ScanInput } from '../../src/engine/types';
import { buildManifest, EVALUATED_AT, REV } from './fixtures';

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomScenario(seed: number, opts: { reqs?: number; manifests?: number; recordsPer?: number } = {}): ScanInput {
  const r = rng(seed);
  const pick = <T,>(xs: T[]) => xs[Math.floor(r() * xs.length)]!;
  const nReq = opts.reqs ?? 2 + Math.floor(r() * 6);
  const reqs = Array.from({ length: nReq }, (_, i) => `REQ-${i + 1}`);
  const nMan = opts.manifests ?? 1 + Math.floor(r() * 6);
  const enc = new TextEncoder();
  const attachments: ScanInput['attachments'] = [];
  for (let m = 0; m < nMan; m++) {
    const recs = Array.from({ length: opts.recordsPer ?? 1 + Math.floor(r() * 5) }, (_, i) => [
      `t${Math.floor(r() * 8)}`,
      pick(['passed', 'passed', 'passed', 'failed', 'skipped', 'error']),
      reqs.filter(() => r() < 0.35),
    ]);
    const sh = {
      ns: r() < 0.08 ? null : pick(['ci:a', 'ci:b']),
      exec: `run-${Math.floor(r() * 4)}`,
      rev: pick(['A', 'A', 'A', 'B', null]),
      prov: pick(['declared', 'declared', 'declared', 'unknown', 'authenticated']),
      source: r() < 0.2 ? pick(['X', 'Y']) : undefined,
      manifestId: `m${m}-${Math.floor(r() * 2)}`,
      records: recs,
    };
    const id = String(30000 + m);
    attachments.push({
      issueKey: `EV-${1 + (m % 3)}`,
      attachmentId: id,
      filename: `${id}.echolock.json`,
      size: 0,
      fetchStatus: 'ok',
      bytes: enc.encode(JSON.stringify(buildManifest(sh, { issue: 'EV', id }))),
    });
  }
  return {
    scope: { kind: 'project', key: 'REQ' },
    targetRevision: REV.A!,
    requirements: reqs.map((key) => ({ key })),
    attachments,
    access: { complete: r() < 0.85, problems: [] },
    evaluatedAt: EVALUATED_AT,
  };
}
