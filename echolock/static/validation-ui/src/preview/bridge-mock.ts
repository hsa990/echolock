/**
 * LOCAL PREVIEW ONLY. Stands in for @forge/bridge so the UI can be exercised without Jira.
 * It runs the REAL engine on the generated controlled-test evidence (fixtures/evidence/generated).
 */
import { analyze } from '../../../../src/engine';
import { sha256Hex } from './sha256';

const files = import.meta.glob('../../../../fixtures/evidence/generated/*/*.json', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const enc = new TextEncoder();

export const PREVIEW_SCENARIOS = [...new Set(Object.keys(files).map((p) => p.split('/').at(-2)!))].sort();
let current = PREVIEW_SCENARIOS[0]!;
export function setPreviewScenario(name: string) { current = name; }
export function previewTargetRevision(): string {
  return JSON.parse(files[Object.keys(files).find((p) => p.includes(`/${current}/scenario.json`))!]!).targetRevision;
}

export async function invoke(name: string, payload: { targetRevision: string | null }) {
  if (name !== 'scan') throw new Error('unknown resolver');
  const prefix = Object.keys(files).find((p) => p.includes(`/${current}/scenario.json`))!;
  const meta = JSON.parse(files[prefix]!);
  const dir = prefix.slice(0, prefix.lastIndexOf('/'));
  const t0 = performance.now();
  const analysis = analyze({
    scope: { kind: 'project', key: 'PAY', label: `Preview: ${current}` },
    targetRevision: payload.targetRevision,
    requirements: meta.requirements.map((key: string) => ({ key, summary: ({ 'PAY-1': 'Authentication and session validation', 'PAY-2': 'Payment input validation', 'PAY-3': 'Audit-log generation' } as Record<string, string>)[key] })),
    attachments: meta.attachments.map((a: any) => {
      const bytes = enc.encode(files[`${dir}/${a.file}`]!);
      return { issueKey: a.issueKey, attachmentId: a.attachmentId, filename: a.file, size: bytes.byteLength, fetchStatus: 'ok', bytes };
    }),
    access: { complete: true, problems: [] },
    evaluatedAt: new Date().toISOString(),
  }, { sha256Hex });
  return { ok: true, analysis, stats: { requests: 0, retries: 0, elapsedMs: 0, requirementPages: 0, evidencePages: 0, engineMs: Math.round((performance.now() - t0) * 10) / 10 } };
}
export const view = { getContext: async () => ({ accountId: 'preview', extension: { project: { key: 'PAY' } } }) };
export const router = { open: async (url: string) => console.info('[preview] router.open', url) };
