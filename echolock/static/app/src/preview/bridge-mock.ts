/**
 * LOCAL PREVIEW ONLY. Stands in for @forge/bridge so the UI can be exercised without Jira.
 * It runs the REAL resolver handlers and engine against an in-memory Jira double.
 */
import { SAMPLES, type SampleId } from '../../../../src/contracts';
import { createReleasesHandler } from '../../../../src/resolver/releases';
import { createKitHandler, createSampleHandler } from '../../../../src/resolver/sample';
import { createScanHandler } from '../../../../src/resolver/scan';
import { buildKit } from '../../../../src/sample';
import { FakeJira, type FakeIssue } from '../../../../tests/support/fake-jira';
import { sha256Hex } from './sha256';

const enc = new TextEncoder();
const SUMMARIES = ['Authentication and session validation', 'Payment input validation', 'Audit-log generation'];
let nextAttachment = 90001;

function build(): FakeJira {
  const issues: FakeIssue[] = [];
  const versions = (Object.keys(SAMPLES) as SampleId[]).map((id, v) => {
    const versionId = String(10100 + v);
    const keys = SUMMARIES.map((_, i) => `PAY-${v * 10 + i + 1}`);
    const kit = buildKit(id, keys);
    keys.forEach((key, i) => issues.push({ key, summary: SUMMARIES[i], labels: ['echolock-requirement'], statusCategory: 'done', fixVersions: [versionId] }));
    issues.push({ key: `PAY-${v * 10 + 9}`, summary: 'Release evidence', fixVersions: [versionId], attachments: kit.files.map((f) => ({ id: String(nextAttachment++), filename: f.filename, bytes: enc.encode(f.content) })) });
    return { id: versionId, name: SAMPLES[id].release, description: `Preview release.\necholock-revision: ${kit.targetRevision}` };
  });
  versions.push({ id: '10200', name: 'Payments 3.0', description: 'No revision yet' });
  return new FakeJira(issues, undefined, versions);
}
let jira = build();

export const CONDITIONS = {
  normal: 'Normal',
  'second-run': 'Second full run attached to 2.4',
  forbidden: 'One attachment forbidden (403)',
  partial: 'Two readable runs, one forbidden file',
  'rate-limited': 'Rate limited (429)',
  malformed: 'Malformed file in 2.4',
  empty: 'Empty project',
  crash: 'Resolver throws',
} as const;
export type Condition = keyof typeof CONDITIONS;
let condition: Condition = 'normal';

export function setPreviewCondition(c: Condition) {
  condition = c;
  nextAttachment = 90001;
  jira = c === 'empty' ? new FakeJira([]) : build();
  const evidence = jira.issues.find((i) => i.key === 'PAY-9');
  if (c === 'second-run' || c === 'partial') evidence?.attachments?.push({ id: '90999', filename: 'second-run.echolock.json', bytes: enc.encode(buildKit('redundant', ['PAY-1', 'PAY-2', 'PAY-3']).files[1]!.content) });
  if (c === 'partial') evidence?.attachments?.push({ id: '90997', filename: 'private.echolock.json', bytes: enc.encode('{}') });
  if (c === 'malformed') evidence?.attachments?.push({ id: '90998', filename: 'broken.echolock.json', bytes: enc.encode('{"schemaVersion": "echolock.evidence/v1"') });
}

const deps = { gatewayFor: () => jira.gatewayFor('preview'), hasher: { sha256Hex }, now: () => new Date(), requestId: () => 'preview' };
const handlers: Record<string, (r: { payload: unknown; context: never }) => Promise<unknown>> = {
  releases: createReleasesHandler(deps),
  scan: createScanHandler(deps),
  sample: createSampleHandler(deps),
  kit: createKitHandler(deps),
};

export async function invoke(name: string, payload: unknown) {
  await new Promise((r) => setTimeout(r, 250));
  if (condition === 'crash' && name === 'scan') throw new Error('There was an error invoking the function');
  if (condition === 'forbidden') jira.failures.set('att:90001', [403]);
  if (condition === 'partial') jira.failures.set('att:90997', [403]);
  if (condition === 'rate-limited') jira.failures.set('search:evidence:1', [429, 429, 429, 429]);
  const context = { accountId: 'preview', cloudId: 'preview', extension: { project: { key: 'PAY', id: FakeJira.projectId('PAY') } } } as never;
  return handlers[name]!({ payload, context });
}
export const view = {
  theme: { enable: async () => { document.documentElement.dataset.colorMode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } },
};
export const router = { open: async (url: string) => console.info('[preview] router.open', url) };
