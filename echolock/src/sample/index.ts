/**
 * Built-in samples: REAL manifests from executions of the demo service in the controlled test environment
 * (fixtures/evidence/generated), analysed by the same engine as live data. No Jira, no fs: the Forge bundler
 * and Vite both inline the JSON.
 */
import { analyze } from '../engine';
import type { AttachmentInput, Hasher } from '../engine/types';
import type { EvidenceManifestV1 } from '../schemas/evidence-v1';
import { SAMPLES, type KitResponse, type SampleId, type ScanResponse, type ScanView } from '../contracts';
import concentratedMeta from '../../fixtures/evidence/generated/A-single-origin/scenario.json';
import concentratedAll from '../../fixtures/evidence/generated/A-single-origin/run-all.echolock.json';
import distributedMeta from '../../fixtures/evidence/generated/B-three-origins/scenario.json';
import distributedAuth from '../../fixtures/evidence/generated/B-three-origins/run-auth.echolock.json';
import distributedPayments from '../../fixtures/evidence/generated/B-three-origins/run-payments.echolock.json';
import distributedAudit from '../../fixtures/evidence/generated/B-three-origins/run-audit.echolock.json';
import redundantMeta from '../../fixtures/evidence/generated/C-redundant/scenario.json';
import redundantFirst from '../../fixtures/evidence/generated/C-redundant/run-all-1.echolock.json';
import redundantSecond from '../../fixtures/evidence/generated/C-redundant/run-all-2.echolock.json';
import failingMeta from '../../fixtures/evidence/generated/G-failed/scenario.json';
import failingAll from '../../fixtures/evidence/generated/G-failed/run-all-defect.echolock.json';

interface SampleSource {
  meta: { targetRevision: string; attachments: { issueKey: string; attachmentId: string; file: string }[] };
  /** Same order as meta.attachments (checked by tests/unit/sample.test.ts). */
  manifests: EvidenceManifestV1[];
}
const SOURCES: Record<SampleId, SampleSource> = {
  concentrated: { meta: concentratedMeta, manifests: [concentratedAll] as EvidenceManifestV1[] },
  distributed: { meta: distributedMeta, manifests: [distributedAuth, distributedPayments, distributedAudit] as EvidenceManifestV1[] },
  redundant: { meta: redundantMeta, manifests: [redundantFirst, redundantSecond] as EvidenceManifestV1[] },
  failing: { meta: failingMeta, manifests: [failingAll] as EvidenceManifestV1[] },
};

/** Requirement keys used by the demo service's manifests: authentication, payments, audit. */
const SAMPLE_KEYS = ['PAY-1', 'PAY-2', 'PAY-3'] as const;
const REQUIREMENTS: ScanView['requirements'] = {
  'PAY-1': { summary: 'Authentication and session validation', statusCategory: 'done' },
  'PAY-2': { summary: 'Payment input validation', statusCategory: 'done' },
  'PAY-3': { summary: 'Audit-log generation', statusCategory: 'done' },
};

/** Exactly how the evidence generator writes a manifest, so the original bytes (and digests) are reproduced. */
const serialize = (m: EvidenceManifestV1): string => `${JSON.stringify(m, null, 2)}\n`;

export function sampleFiles(sampleId: SampleId): { issueKey: string; attachmentId: string; filename: string; content: string }[] {
  const { meta, manifests } = SOURCES[sampleId];
  return meta.attachments.map(({ issueKey, attachmentId, file }, i) => ({ issueKey, attachmentId, filename: file, content: serialize(manifests[i]!) }));
}

export function runSample(sampleId: SampleId, hasher: Hasher, now: Date): Extract<ScanResponse, { ok: true }> {
  const release = SAMPLES[sampleId].release;
  const attachments: AttachmentInput[] = sampleFiles(sampleId).map(({ content, ...file }) => {
    const bytes = new TextEncoder().encode(content);
    return { ...file, size: bytes.byteLength, fetchStatus: 'ok', bytes };
  });
  const t0 = performance.now();
  const analysis = analyze(
    {
      scope: { kind: 'version', key: 'PAY', label: release },
      targetRevision: SOURCES[sampleId].meta.targetRevision,
      requirements: SAMPLE_KEYS.map((key) => ({ key, summary: REQUIREMENTS[key]!.summary, jiraStatusCategory: 'done' })),
      attachments,
      access: { complete: true, problems: [] },
      evaluatedAt: now.toISOString(),
    },
    hasher,
  );
  const engineMs = Math.round((performance.now() - t0) * 10) / 10;
  return {
    ok: true,
    mode: 'sample',
    analysis,
    view: {
      release: { id: sampleId, name: release },
      requirements: { ...REQUIREMENTS },
      artifacts: Object.fromEntries(
        attachments.map(({ issueKey, attachmentId, filename, size, fetchStatus }) => [`${issueKey}/${attachmentId}`, { issueKey, filename, size, fetchStatus }]),
      ),
    },
    stats: { requests: 0, retries: 0, elapsedMs: 0, requirementPages: 0, evidencePages: 0, engineMs },
  };
}

/** The sample's manifests, remapped to three requirements of a real project. Keys must be valid and distinct. */
export function buildKit(sampleId: SampleId, requirementKeys: readonly string[]): Extract<KitResponse, { ok: true }> {
  const remap = new Map<string, string>(SAMPLE_KEYS.map((key, i) => [key, requirementKeys[i]!]));
  const note = `Requirement keys remapped for a sample project: ${[...remap].map(([from, to]) => `${from}→${to}`).join(', ')}`;
  return {
    ok: true,
    targetRevision: SOURCES[sampleId].meta.targetRevision,
    files: sampleFiles(sampleId).map(({ filename, content }) => {
      const m = JSON.parse(content) as EvidenceManifestV1;
      for (const r of m.records) r.requirements = r.requirements.map((key) => remap.get(key) ?? key);
      m.limitations.push(note);
      return { filename, content: serialize(m) };
    }),
  };
}
