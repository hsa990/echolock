import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { SAMPLE_IDS, SAMPLE_REVISION, SAMPLES, type SampleId } from '../../src/contracts';
import { analyze } from '../../src/engine';
import { buildKit, runSample, sampleFiles } from '../../src/sample';
import { EvidenceManifestV1 } from '../../src/schemas/evidence-v1';

const GEN = join(import.meta.dirname, '../../fixtures/evidence/generated');
const DIRS: Record<SampleId, string> = { concentrated: 'A-single-origin', distributed: 'B-three-origins', redundant: 'C-redundant', failing: 'G-failed' };
const RESILIENCE: Record<SampleId, number> = { concentrated: 0, distributed: 66.7, redundant: 100, failing: 0 };
const NOW = new Date('2026-12-22T00:00:00Z');

describe.each(SAMPLE_IDS)('sample %s', (id) => {
  const dir = join(GEN, DIRS[id]);
  const meta = JSON.parse(readFileSync(join(dir, 'scenario.json'), 'utf8'));

  it('reproduces the generated manifests byte for byte', () => {
    const files = sampleFiles(id);
    expect(files.map((f) => f.filename)).toEqual(meta.attachments.map((a: any) => a.file));
    for (const f of files) expect(Buffer.from(f.content).equals(readFileSync(join(dir, f.filename))), f.filename).toBe(true);
  });
  it('runs the engine on them and labels the result as a sample', () => {
    const r = runSample(id, nodeHasher, NOW);
    expect(r.mode).toBe('sample');
    expect(r.view.release!.name).toBe(SAMPLES[id].release);
    expect(r.analysis.scope).toEqual({ kind: 'version', key: 'PAY', label: SAMPLES[id].release });
    expect(r.analysis.evaluatedAt).toBe(NOW.toISOString());
    expect(r.analysis.scan).toMatchObject({ complete: true, manifestsRejected: 0, manifestsParsed: meta.attachments.length });
    expect(r.analysis.resilience.n1ResiliencePercent).toBe(RESILIENCE[id]);
    expect(r.analysis.baseline.counts).toMatchObject(id === 'failing' ? { pass: 2, fail: 1 } : { pass: 3, fail: 0 });
    expect(r.stats.requests).toBe(0);
    expect(Object.keys(r.view.artifacts)).toEqual(meta.attachments.map((a: any) => `${a.issueKey}/${a.attachmentId}`));
  });
  // The second key set overlaps PAY-1..3, so a one-after-the-other replacement would corrupt it.
  it.each([[['ABC-7', 'ABC-8', 'X_1-900']], [['PAY-2', 'PAY-3', 'PAY-1']]])('kit for %j stays valid and gives the same resilience', (keys) => {
    const kit = buildKit(id, keys);
    expect(kit.targetRevision).toBe(meta.targetRevision);
    expect(kit.targetRevision).toBe(SAMPLE_REVISION);
    const originals = sampleFiles(id);
    kit.files.forEach((f, i) => {
      const before = EvidenceManifestV1.parse(JSON.parse(originals[i]!.content));
      const after = EvidenceManifestV1.parse(JSON.parse(f.content));
      const note = `Requirement keys remapped for a sample project: PAY-1→${keys[0]}, PAY-2→${keys[1]}, PAY-3→${keys[2]}`;
      expect(f.filename).toBe(originals[i]!.filename);
      expect(after).toEqual({
        ...before,
        records: before.records.map((r) => ({ ...r, requirements: r.requirements.map((k) => keys[Number(k.slice(4)) - 1]) })),
        limitations: [...before.limitations, note],
      });
    });
    const analysis = analyze(
      {
        scope: { kind: 'project', key: 'ABC' },
        targetRevision: kit.targetRevision,
        requirements: keys.map((key) => ({ key })),
        attachments: kit.files.map((f, i) => {
          const bytes = new TextEncoder().encode(f.content);
          return { issueKey: 'ABC-10', attachmentId: String(i + 1), filename: f.filename, size: bytes.byteLength, fetchStatus: 'ok', bytes };
        }),
        access: { complete: true, problems: [] },
        evaluatedAt: NOW.toISOString(),
      },
      nodeHasher,
    );
    const base = runSample(id, nodeHasher, NOW).analysis;
    expect(analysis.resilience.n1ResiliencePercent).toBe(RESILIENCE[id]);
    expect(analysis.origins.map((o) => o.originKey)).toEqual(base.origins.map((o) => o.originKey));
    const status = (a: typeof base, key: string) => a.baseline.requirements.find((r) => r.key === key)!.status;
    keys.forEach((key, i) => expect(status(analysis, key)).toBe(status(base, `PAY-${i + 1}`)));
  });
  it('building a kit does not change the sample', () => {
    const before = JSON.stringify(sampleFiles(id));
    buildKit(id, ['ABC-1', 'ABC-2', 'ABC-3']);
    expect(JSON.stringify(sampleFiles(id))).toBe(before);
  });
});
