/** Expands the fixture shorthand (fixtures/scenarios/README.md) into engine input. Test-only. */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ScanInput } from '../../src/engine/types';

export const REV: Record<string, string> = { A: 'a'.repeat(40), B: 'b'.repeat(40) };
export const EVALUATED_AT = '2026-12-16T00:00:00Z';
const enc = new TextEncoder();
export const symDigest = (name: string) => `sha256:${createHash('sha256').update(`source:${name}`).digest('hex')}`;

const ALL3 = [
  ['auth.session', 'passed', ['PAY-1']],
  ['pay.validate', 'passed', ['PAY-2']],
  ['audit.log', 'passed', ['PAY-3']],
];

export interface Scenario {
  id: string;
  title: string;
  category: string;
  file: string;
  input: ScanInput;
  expected: {
    baseline: Record<string, 'PASS' | 'FAIL' | 'UNKNOWN'>;
    origins: number;
    maxBlast?: { count: number; denominator: number };
    resilience?: number | null;
    withdraw?: Record<string, { toFail: string[]; toUnknown: string[] }>;
    findings: string[];
  };
  raw: any;
}

export function buildManifest(sh: any, ctx: { issue: string; id: string }): unknown {
  const records = (sh.records === 'ALL3' || sh.records === undefined ? ALL3 : sh.records).map((r: any[], i: number) => ({
    evidenceId: `${ctx.id}-e${i + 1}`,
    testId: r[0],
    result: r[1],
    executedAt: r[3] ?? '2026-12-10T10:01:00Z',
    requirements: r[2],
  }));
  const rev = sh.rev === undefined ? 'A' : sh.rev;
  const m: any = {
    schemaVersion: sh.schemaVersion ?? 'echolock.evidence/v1',
    manifestId: sh.manifestId ?? `m-${ctx.issue}-${ctx.id}`,
    environment: 'controlled-test',
    producer: { namespace: sh.ns === undefined ? 'ci:demo' : sh.ns, tool: 'fixture' },
    execution: {
      id: sh.exec === undefined ? 'r1' : sh.exec,
      originType: sh.originType ?? 'ci-run',
      provenanceStatus: sh.prov ?? 'declared',
      startedAt: sh.started ?? '2026-12-10T10:00:00Z',
      finishedAt: sh.finished ?? '2026-12-10T10:05:00Z',
    },
    subject: { repository: 'demo/payment-service', revision: rev === null ? null : (REV[rev] ?? rev) },
    records,
    parserWarnings: [],
    limitations: [],
  };
  if (sh.source) m.sourceArtifact = { name: 'junit.xml', digest: symDigest(sh.source) };
  if (sh.extra) Object.assign(m, sh.extra);
  return m;
}

export function loadScenario(file: string): Scenario {
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  const bytesList: (Uint8Array | undefined)[] = [];
  const attachments = (raw.attachments as any[]).map((a, idx) => {
    let bytes: Uint8Array | undefined;
    if (a.fetch && a.fetch !== 'ok') bytes = undefined;
    else if (a.copyOf !== undefined) bytes = bytesList[a.copyOf]!.slice();
    else if (a.raw !== undefined) bytes = enc.encode(a.raw);
    else bytes = enc.encode(JSON.stringify(buildManifest(a.manifest, { issue: a.issue, id: a.id }), null, 2));
    bytesList[idx] = bytes;
    return {
      issueKey: a.issue,
      attachmentId: a.id,
      filename: `${a.id}.echolock.json`,
      size: bytes?.byteLength ?? 0,
      fetchStatus: (a.fetch ?? 'ok') as any,
      ...(bytes ? { bytes } : {}),
    };
  });
  const reqKeys: string[] = raw.requirements ?? ['PAY-1', 'PAY-2', 'PAY-3'];
  const target = raw.targetRevision === undefined ? 'A' : raw.targetRevision;
  const input: ScanInput = {
    scope: { kind: 'project', key: 'PAY' },
    targetRevision: target === null ? null : REV[target]!,
    requirements: reqKeys.map((key) => ({ key, jiraStatusCategory: 'done' as const })),
    attachments,
    access: raw.access ?? { complete: true, problems: [] },
    evaluatedAt: EVALUATED_AT,
  };
  const findings = (raw.expected.findings as string[]).map((f) => f.replace(/\{([A-Z])\}/g, (_, n) => symDigest(n)));
  return { id: raw.id, title: raw.title, category: raw.category, file, input, expected: { ...raw.expected, findings }, raw };
}

export function loadAllScenarios(dir = join(import.meta.dirname, '../../fixtures/scenarios')): Scenario[] {
  return readdirSync(dir)
    .filter((f) => /^S\d+.*\.json$/.test(f))
    .sort()
    .map((f) => loadScenario(join(dir, f)));
}
