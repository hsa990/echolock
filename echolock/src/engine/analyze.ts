/**
 * ECHOLOCK deterministic engine: normalisation, evaluation, Evidence Fault Injection.
 * Pure functions only. Rules are specified in validation/TEST_PLAN.md §2.
 */
import { GIT_SHA_RE, ISSUE_KEY_RE, LIMITS, type EvidenceManifestV1 } from '../schemas/evidence-v1';
import { parseManifest } from './parse';
import type {
  Analysis,
  EvidenceUnit,
  Finding,
  FindingCode,
  Hasher,
  OriginSummary,
  Remediation,
  RequirementEvaluation,
  ScanInput,
  Status,
  UnitState,
  WithdrawalResult,
} from './types';

export const ENGINE_VERSION = '0.1.0';
export const POLICY = {
  id: 'fail-dominant/v2',
  description:
    'A requirement is supported when at least one usable evidence unit references it and no failing evidence at the ' +
    'target revision references it. Usable = passed, at the target revision, with a resolved recorded origin and ' +
    'consistent metadata. Failures are fixed at baseline: withdrawing an origin never hides a failure.',
};

export class EngineInputError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'EngineInputError';
  }
}

/** Code-point string comparison: locale-independent and deterministic. */
export const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const uniqSorted = (xs: Iterable<string>): string[] => [...new Set(xs)].sort(cmp);

interface ParsedManifest {
  ref: string; // ISSUE/ID
  manifest: EvidenceManifestV1;
  declaredOrigin: string | null;
  originKeys: string[]; // after conflict resolution
  contradictions: string[];
  claimedAuthenticated: boolean;
  unresolved: boolean;
}

export interface NormalizedScan {
  scanComplete: boolean;
  requirements: string[];
  units: EvidenceUnit[];
  manifests: ParsedManifest[];
  origins: string[];
  findings: Finding[];
  attachmentsSeen: number;
  manifestsRejected: number;
  duplicateArtifacts: number;
}

const SEVERITY: Record<FindingCode, Finding['severity']> = {
  SCAN_INCOMPLETE: 'critical',
  PROVENANCE_CONFLICT: 'critical',
  CONTRADICTORY_METADATA: 'critical',
  RESULT_CONFLICT: 'critical',
  FAILED_EVIDENCE: 'critical',
  CRITICAL_ORIGIN: 'warning',
  SINGLE_ORIGIN_DEPENDENCY: 'warning',
  STALE_EVIDENCE: 'warning',
  UNRESOLVED_PROVENANCE: 'warning',
  INVALID_MANIFEST: 'warning',
  NO_EVIDENCE: 'warning',
  REVISION_UNCHECKED: 'warning',
  AUTHENTICATION_CLAIM_UNVERIFIED: 'warning',
  UNMAPPED_REQUIREMENT: 'warning',
  DUPLICATE_ARTIFACT: 'info',
  SHARED_ORIGIN_ARTIFACTS: 'info',
};
const SEV_RANK = { critical: 0, warning: 1, info: 2 } as const;

function finding(code: FindingCode, target: string, message: string, related?: string[]): Finding {
  const f: Finding = { code, severity: SEVERITY[code], target, message };
  if (related && related.length) f.related = uniqSorted(related);
  return f;
}

function validateInput(input: ScanInput): void {
  if (Number.isNaN(Date.parse(input.evaluatedAt))) {
    throw new EngineInputError('INVALID_EVALUATED_AT', 'evaluatedAt must be an ISO timestamp');
  }
  if (input.targetRevision !== null && !GIT_SHA_RE.test(input.targetRevision)) {
    throw new EngineInputError('INVALID_TARGET_REVISION', 'targetRevision must be a full 40-hex git SHA or null');
  }
  if (input.requirements.length > LIMITS.maxRequirementsPerScan) {
    throw new EngineInputError('TOO_MANY_REQUIREMENTS', `at most ${LIMITS.maxRequirementsPerScan} requirements per scan`);
  }
  for (const r of input.requirements) {
    if (!ISSUE_KEY_RE.test(r.key)) throw new EngineInputError('INVALID_REQUIREMENT_KEY', 'invalid requirement key');
  }
}

function contradictionsOf(m: EvidenceManifestV1, evaluatedAtMs: number): string[] {
  const out: string[] = [];
  const started = Date.parse(m.execution.startedAt);
  const finished = Date.parse(m.execution.finishedAt);
  const limit = evaluatedAtMs + LIMITS.futureSkewMs;
  if (finished < started) out.push('execution finished before it started');
  if (started > limit || finished > limit) out.push('execution timestamp is in the future');
  const ids = new Set<string>();
  const resultsByTest = new Map<string, string>();
  for (const r of m.records) {
    const at = Date.parse(r.executedAt);
    if (at > limit) out.push(`record ${r.evidenceId} executedAt is in the future`);
    if (at < started || at > finished) out.push(`record ${r.evidenceId} executedAt is outside the execution window`);
    if (ids.has(r.evidenceId)) out.push(`duplicate evidenceId ${r.evidenceId}`);
    ids.add(r.evidenceId);
    const prev = resultsByTest.get(r.testId);
    if (prev !== undefined && prev !== r.result) out.push(`test ${r.testId} has conflicting results in one manifest`);
    resultsByTest.set(r.testId, r.result);
  }
  return uniqSorted(out);
}

/** Step 1: fingerprint, parse, de-duplicate and normalise attachments into evidence units. */
export function normalize(input: ScanInput, hasher: Hasher): NormalizedScan {
  validateInput(input);
  const findings: Finding[] = [];
  const evaluatedAtMs = Date.parse(input.evaluatedAt);
  const requirements = uniqSorted(input.requirements.map((r) => r.key));
  const reqSet = new Set(requirements);
  let scanComplete = input.access.complete;

  const attachments = [...input.attachments].sort((a, b) =>
    cmp(`${a.issueKey}/${a.attachmentId}`, `${b.issueKey}/${b.attachmentId}`),
  );
  if (attachments.length > LIMITS.maxAttachmentsPerScan) scanComplete = false;

  const byDigest = new Map<string, string>();
  const manifests: ParsedManifest[] = [];
  let manifestsRejected = 0;
  let duplicateArtifacts = 0;
  let totalRecords = 0;

  for (const att of attachments.slice(0, LIMITS.maxAttachmentsPerScan)) {
    const ref = `${att.issueKey}/${att.attachmentId}`;
    if (att.fetchStatus === 'too_large' || (att.bytes && att.bytes.byteLength > LIMITS.maxManifestBytes)) {
      manifestsRejected++;
      findings.push(finding('INVALID_MANIFEST', `att:${ref}`, `Attachment ${ref} exceeds the ${LIMITS.maxManifestBytes}-byte manifest limit and was not evaluated.`));
      continue;
    }
    if (att.fetchStatus !== 'ok' || !att.bytes) {
      scanComplete = false; // never trust an access report that contradicts the items
      continue;
    }
    const digest = `sha256:${hasher.sha256Hex(att.bytes)}`;
    const canonical = byDigest.get(digest);
    if (canonical) {
      duplicateArtifacts++;
      findings.push(
        finding('DUPLICATE_ARTIFACT', `att:${ref}`, `Attachment ${ref} is a byte-identical copy of ${canonical}; it adds no evidence.`, [`att:${canonical}`]),
      );
      continue;
    }
    byDigest.set(digest, ref);
    const parsed = parseManifest(att.bytes);
    if (!parsed.ok) {
      manifestsRejected++;
      findings.push(finding('INVALID_MANIFEST', `att:${ref}`, `Attachment ${ref} was rejected: ${parsed.error}.`));
      continue;
    }
    const m = parsed.value;
    if (totalRecords + m.records.length > LIMITS.maxTotalRecordsPerScan) {
      scanComplete = false;
      continue;
    }
    totalRecords += m.records.length;
    const ns = m.producer.namespace ?? null;
    const exec = m.execution.id ?? null;
    const unresolved = !ns || !exec || m.execution.provenanceStatus === 'unknown';
    const declaredOrigin = unresolved ? null : `${ns}#${exec}`;
    manifests.push({
      ref,
      manifest: m,
      declaredOrigin,
      originKeys: declaredOrigin ? [declaredOrigin] : [],
      contradictions: contradictionsOf(m, evaluatedAtMs),
      claimedAuthenticated: m.execution.provenanceStatus === 'authenticated',
      unresolved,
    });
  }

  // Provenance conflicts: same declared source digest, different resolved origins.
  const bySource = new Map<string, ParsedManifest[]>();
  for (const pm of manifests) {
    const d = pm.manifest.sourceArtifact?.digest;
    if (!d) continue;
    const list = bySource.get(d) ?? [];
    list.push(pm);
    bySource.set(d, list);
  }
  for (const [digest, group] of [...bySource.entries()].sort((a, b) => cmp(a[0], b[0]))) {
    const origins = uniqSorted(group.flatMap((g) => (g.declaredOrigin ? [g.declaredOrigin] : [])));
    if (origins.length < 2) continue;
    for (const g of group) if (g.declaredOrigin) g.originKeys = origins;
    findings.push(
      finding(
        'PROVENANCE_CONFLICT',
        `digest:${digest}`,
        `Source artifact ${digest.slice(0, 19)}… is claimed by ${origins.length} different origins. Its evidence is counted once and is lost if any claimed origin is withdrawn.`,
        [...origins.map((o) => `origin:${o}`), ...group.map((g) => `att:${g.ref}`)],
      ),
    );
  }

  // Per-manifest findings and raw units (rules 1–5).
  if (input.targetRevision === null) {
    findings.push(finding('REVISION_UNCHECKED', 'scope', 'No target revision is configured, so no evidence can be matched to the release being decided.'));
  }
  const unitsByKey = new Map<string, EvidenceUnit>();
  const declaredOriginArtifacts = new Map<string, string[]>();
  const unmapped = new Set<string>();

  for (const pm of manifests) {
    const m = pm.manifest;
    const rev = m.subject.revision;
    if (pm.declaredOrigin) {
      const l = declaredOriginArtifacts.get(pm.declaredOrigin) ?? [];
      l.push(pm.ref);
      declaredOriginArtifacts.set(pm.declaredOrigin, l);
    }
    if (pm.contradictions.length) {
      findings.push(finding('CONTRADICTORY_METADATA', `att:${pm.ref}`, `Manifest ${pm.ref} has contradictory metadata: ${pm.contradictions.join('; ')}.`));
    }
    if (pm.unresolved) {
      findings.push(finding('UNRESOLVED_PROVENANCE', `att:${pm.ref}`, `Manifest ${pm.ref} has no resolvable recorded origin (namespace, execution ID or provenance status missing). Its evidence stays UNKNOWN.`));
    }
    if (pm.claimedAuthenticated) {
      findings.push(finding('AUTHENTICATION_CLAIM_UNVERIFIED', `att:${pm.ref}`, `Manifest ${pm.ref} claims authenticated provenance; Phase 0 cannot verify signatures, so it is treated as declared.`));
    }
    if (input.targetRevision !== null && rev === null) {
      findings.push(finding('REVISION_UNCHECKED', `att:${pm.ref}`, `Manifest ${pm.ref} does not state a subject revision.`));
    }
    if (input.targetRevision !== null && rev !== null && rev !== input.targetRevision) {
      findings.push(finding('STALE_EVIDENCE', `att:${pm.ref}`, `Manifest ${pm.ref} is for revision ${rev.slice(0, 12)}, not the target ${input.targetRevision.slice(0, 12)}.`));
    }

    for (const r of m.records) {
      for (const k of r.requirements) if (!reqSet.has(k)) unmapped.add(k);
      let state: UnitState;
      if (pm.contradictions.length) state = { kind: 'uncertain', reason: 'CONTRADICTORY_METADATA' };
      else if (pm.unresolved) state = { kind: 'uncertain', reason: 'UNRESOLVED_PROVENANCE' };
      else if (input.targetRevision === null || rev === null) state = { kind: 'uncertain', reason: 'REVISION_UNCHECKED' };
      else if (rev !== input.targetRevision) state = { kind: 'not_usable', reason: 'STALE' };
      else if (r.result === 'failed') state = { kind: 'not_usable', reason: 'FAILED' };
      else if (r.result === 'error') state = { kind: 'not_usable', reason: 'ERROR' };
      else if (r.result === 'skipped') state = { kind: 'not_usable', reason: 'SKIPPED' };
      else state = { kind: 'usable' };

      const stateTag = state.kind === 'usable' ? 'usable' : `${state.kind}:${state.reason}`;
      const originTag = pm.originKeys.length ? pm.originKeys.join('+') : `unresolved@${pm.ref}`;
      const key = [originTag, r.testId, rev ?? 'none', r.result, stateTag].join('|');
      const existing = unitsByKey.get(key);
      if (existing) {
        existing.requirements = uniqSorted([...existing.requirements, ...r.requirements]);
        existing.sources = uniqSorted([...existing.sources, pm.ref]);
        existing.evidenceIds = uniqSorted([...existing.evidenceIds, r.evidenceId]);
      } else {
        unitsByKey.set(key, {
          unitId: key,
          testId: r.testId,
          result: r.result,
          revision: rev,
          originKeys: [...pm.originKeys],
          requirements: uniqSorted(r.requirements),
          sources: [pm.ref],
          evidenceIds: [r.evidenceId],
          state,
        });
      }
    }
  }

  const units = [...unitsByKey.values()].sort((a, b) => cmp(a.unitId, b.unitId));

  // Rule 6: result conflicts across origins at the same revision (fixed at baseline).
  const byTestRev = new Map<string, EvidenceUnit[]>();
  for (const u of units) {
    const eligible = u.state.kind === 'usable' || (u.state.kind === 'not_usable' && (u.state.reason === 'FAILED' || u.state.reason === 'ERROR'));
    if (!eligible) continue;
    const k = `${u.testId}\u0000${u.revision}`;
    const l = byTestRev.get(k) ?? [];
    l.push(u);
    byTestRev.set(k, l);
  }
  const conflictTests = new Set<string>();
  for (const group of byTestRev.values()) {
    const passed = group.some((u) => u.result === 'passed');
    const failed = group.some((u) => u.result === 'failed' || u.result === 'error');
    if (passed && failed) {
      for (const u of group) u.state = { kind: 'uncertain', reason: 'RESULT_CONFLICT' };
      conflictTests.add(group[0]!.testId);
    }
  }
  for (const t of uniqSorted(conflictTests)) {
    findings.push(finding('RESULT_CONFLICT', `test:${t}`, `Test "${t}" both passed and failed at the same revision; its evidence is UNKNOWN until the conflict is resolved.`));
  }

  for (const u of units) {
    if (u.result === 'failed' || u.result === 'error') {
      findings.push(finding('FAILED_EVIDENCE', `att:${u.sources[0]}#${u.testId}`, `Test "${u.testId}" ${u.result === 'error' ? 'errored' : 'failed'} (${u.sources[0]}).`, u.requirements));
    }
  }
  for (const [origin, refs] of declaredOriginArtifacts) {
    if (refs.length >= 2) {
      findings.push(finding('SHARED_ORIGIN_ARTIFACTS', `origin:${origin}`, `${refs.length} different artifacts come from the same recorded execution ${origin}; together they count as one origin.`, refs.map((r) => `att:${r}`)));
    }
  }
  for (const k of uniqSorted(unmapped)) {
    findings.push(finding('UNMAPPED_REQUIREMENT', `ref:${k}`, `Evidence references ${k}, which is not a verification requirement in this scope (or is not visible to you).`));
  }
  if (!scanComplete) {
    findings.push(finding('SCAN_INCOMPLETE', 'scope', 'Some Jira data in scope could not be read. Requirements without usable evidence are UNKNOWN, not FAIL.'));
  }

  const origins = uniqSorted([...units.flatMap((u) => u.originKeys), ...manifests.flatMap((m) => (m.declaredOrigin ? [m.declaredOrigin] : []))]);

  return {
    scanComplete,
    requirements,
    units,
    manifests,
    origins,
    findings,
    attachmentsSeen: input.attachments.length,
    manifestsRejected,
    duplicateArtifacts,
  };
}

export type Ceiling = 'FAIL' | 'UNKNOWN';

/**
 * Policy v2 failure ceilings, computed from the FULL (baseline) unit set and held fixed during withdrawal.
 * FAIL: a failed/error unit with resolved origin, consistent metadata and the target revision (state not_usable FAILED/ERROR).
 * UNKNOWN: a failed/error unit that is uncertain (result conflict, unresolved, unchecked revision, contradictory).
 * Stale failures set no ceiling.
 */
export function failureCeilings(units: readonly EvidenceUnit[]): Map<string, Ceiling> {
  const out = new Map<string, Ceiling>();
  for (const u of units) {
    if (u.result !== 'failed' && u.result !== 'error') continue;
    let c: Ceiling | null = null;
    if (u.state.kind === 'not_usable' && (u.state.reason === 'FAILED' || u.state.reason === 'ERROR')) c = 'FAIL';
    else if (u.state.kind === 'uncertain') c = 'UNKNOWN';
    if (!c) continue;
    for (const k of u.requirements) if (out.get(k) !== 'FAIL') out.set(k, c);
  }
  return out;
}

/**
 * Step 2: evaluate every requirement over the units not belonging to any excluded origin.
 * `units` must always be the full baseline set; withdrawal is expressed only through `excludedOrigins`.
 */
export function evaluate(
  requirements: readonly string[],
  units: readonly EvidenceUnit[],
  scanComplete: boolean,
  excludedOrigins: ReadonlySet<string> = new Set(),
  ceilings: ReadonlyMap<string, Ceiling> = failureCeilings(units),
): RequirementEvaluation[] {
  const byReq = new Map<string, EvidenceUnit[]>();
  for (const u of units) for (const k of u.requirements) {
    const l = byReq.get(k) ?? [];
    l.push(u);
    byReq.set(k, l);
  }
  return [...requirements].sort(cmp).map((key) => {
    const all = byReq.get(key) ?? [];
    const withdrawn = all.filter((u) => u.originKeys.some((o) => excludedOrigins.has(o)));
    const live = all.filter((u) => !u.originKeys.some((o) => excludedOrigins.has(o)));
    const usable = live.filter((u) => u.state.kind === 'usable');
    const reasons = new Set<string>();
    let status: Status;
    if (usable.length) status = 'PASS';
    else {
      for (const u of live) if (u.state.kind !== 'usable') reasons.add(u.state.reason);
      for (const u of withdrawn) for (const o of u.originKeys) if (excludedOrigins.has(o)) reasons.add(`WITHDRAWN:${o}`);
      if (all.length === 0) reasons.add('NO_EVIDENCE');
      if (live.some((u) => u.state.kind === 'uncertain')) status = 'UNKNOWN';
      else if (!scanComplete) {
        status = 'UNKNOWN';
        reasons.add('SCAN_INCOMPLETE');
      } else status = 'FAIL';
    }
    const ceiling = ceilings.get(key);
    if (ceiling === 'FAIL') {
      status = 'FAIL';
      reasons.add('FAILING_EVIDENCE');
    } else if (ceiling === 'UNKNOWN' && status === 'PASS') {
      status = 'UNKNOWN';
      reasons.add('POSSIBLE_FAILING_EVIDENCE');
    }
    return {
      key,
      status,
      // Only a PASS has supporting origins; usable units under a failure ceiling support nothing.
      supportingOrigins: status === 'PASS' ? uniqSorted(usable.flatMap((u) => u.originKeys)) : [],
      usableUnits: usable.length,
      reasons: uniqSorted(reasons),
    };
  });
}

function percent(count: number, denominator: number): number {
  return Math.round((count / denominator) * 1000) / 10;
}

/** Step 3: counterfactually withdraw one recorded origin and compare to baseline. Read-only. */
export function simulateWithdrawal(
  norm: Pick<NormalizedScan, 'requirements' | 'units' | 'scanComplete'>,
  baseline: readonly RequirementEvaluation[],
  originKey: string,
): WithdrawalResult {
  const after = evaluate(norm.requirements, norm.units, norm.scanComplete, new Set([originKey]));
  const before = new Map(baseline.map((r) => [r.key, r.status]));
  const passKeys = baseline.filter((r) => r.status === 'PASS').map((r) => r.key);
  const toFail: string[] = [];
  const toUnknown: string[] = [];
  for (const r of after) {
    if (before.get(r.key) !== 'PASS') continue;
    if (r.status === 'FAIL') toFail.push(r.key);
    else if (r.status === 'UNKNOWN') toUnknown.push(r.key);
  }
  const count = toFail.length + toUnknown.length;
  return {
    originKey,
    after,
    toFail,
    toUnknown,
    blastRadius: { count, denominator: passKeys.length, percent: passKeys.length ? percent(count, passKeys.length) : null },
  };
}

function shortRev(rev: string | null): string {
  return rev ? rev.slice(0, 12) : 'the target revision';
}

function buildRemediation(
  norm: NormalizedScan,
  baseline: RequirementEvaluation[],
  withdrawals: WithdrawalResult[],
  targetRevision: string | null,
): Remediation[] {
  const out: Remediation[] = [];
  const unitsFor = (key: string) => norm.units.filter((u) => u.requirements.includes(key));
  for (const w of withdrawals) {
    for (const key of [...w.toFail, ...w.toUnknown]) {
      const tests = uniqSorted(unitsFor(key).filter((u) => u.state.kind === 'usable' && u.originKeys.includes(w.originKey)).map((u) => u.testId));
      out.push({
        requirement: key,
        originKey: w.originKey,
        action: 'REEXECUTE_IN_SEPARATE_ORIGIN',
        tests,
        message: `${key} depends on ${w.originKey}. Re-execute ${tests.join(', ')} in a separate recorded execution at ${shortRev(targetRevision)} and attach its manifest. A separate execution may still share the pipeline, test suite and infrastructure; ECHOLOCK only models recorded execution origin.`,
      });
    }
  }
  for (const r of baseline) {
    if (r.status === 'PASS') continue;
    const us = unitsFor(r.key);
    const testsWith = (pred: (u: EvidenceUnit) => boolean) => uniqSorted(us.filter(pred).map((u) => u.testId));
    const push = (action: Remediation['action'], tests: string[], message: string) =>
      out.push({ requirement: r.key, originKey: null, action, tests, message });
    if (r.reasons.includes('NO_EVIDENCE')) push('ADD_EVIDENCE', [], `${r.key} has no evidence. Map at least one test to ${r.key} and attach a manifest from an execution at ${shortRev(targetRevision)}.`);
    const stale = testsWith((u) => u.state.kind === 'not_usable' && u.state.reason === 'STALE');
    if (stale.length) push('RERUN_AT_TARGET_REVISION', stale, `Re-run ${stale.join(', ')} at ${shortRev(targetRevision)}; existing evidence is for an older revision.`);
    const failed = testsWith((u) => u.state.kind === 'not_usable' && (u.state.reason === 'FAILED' || u.state.reason === 'ERROR'));
    if (failed.length) push('FIX_FAILING_TEST', failed, `Fix and re-run ${failed.join(', ')}; the recorded result did not pass.`);
    const unresolved = testsWith((u) => u.state.kind === 'uncertain' && (u.state.reason === 'UNRESOLVED_PROVENANCE' || u.state.reason === 'REVISION_UNCHECKED'));
    if (unresolved.length) push('RESOLVE_PROVENANCE', unresolved, `Record the producer namespace, execution ID and subject revision for ${unresolved.join(', ')} (or configure the scope's target revision).`);
    const conflict = testsWith((u) => u.state.kind === 'uncertain' && (u.state.reason === 'RESULT_CONFLICT' || u.state.reason === 'CONTRADICTORY_METADATA'));
    if (conflict.length) push('INVESTIGATE_CONFLICT', conflict, `Investigate ${conflict.join(', ')}: results or metadata contradict each other.`);
    if (r.reasons.includes('SCAN_INCOMPLETE')) push('RESTORE_ACCESS', [], `Some in-scope Jira data could not be read; re-scan with access to all work items before concluding on ${r.key}.`);
  }
  return out.sort((a, b) => cmp(a.requirement, b.requirement) || cmp(a.action, b.action) || cmp(a.originKey ?? '', b.originKey ?? ''));
}

const STATIC_LIMITATIONS = [
  'Evaluates policy satisfaction for recorded evidence only. It is not a statement of software safety, security, regulatory compliance or evidence authenticity.',
  'The only failure dimension modelled is the recorded execution origin (producer namespace + execution ID). Shared test suites, pipelines, infrastructure, credentials and operators are NOT modelled; different origins are not assumed independent.',
  'Provenance is declared by the manifest producer and is not cryptographically verified in Phase 0.',
  'Resilience is a deterministic coverage measure, not a probability of failure.',
  'Simulation is counterfactual and read-only. No Jira data is changed.',
];

/** Full analysis: baseline, every single-origin withdrawal, N−1 resilience, findings, remediation. */
export function analyze(input: ScanInput, hasher: Hasher): Analysis {
  const norm = normalize(input, hasher);
  const baseline = evaluate(norm.requirements, norm.units, norm.scanComplete);
  const counts = {
    pass: baseline.filter((r) => r.status === 'PASS').length,
    fail: baseline.filter((r) => r.status === 'FAIL').length,
    unknown: baseline.filter((r) => r.status === 'UNKNOWN').length,
    total: baseline.length,
  };
  const withdrawals = norm.origins.map((o) => simulateWithdrawal(norm, baseline, o));
  const baselinePass = new Set(baseline.filter((r) => r.status === 'PASS').map((r) => r.key));

  const findings = [...norm.findings];
  for (const r of baseline) {
    if (!norm.units.some((u) => u.requirements.includes(r.key))) {
      findings.push(finding('NO_EVIDENCE', r.key, `${r.key} has no evidence in scope.`));
    }
  }
  const dependent = new Map<string, string[]>();
  for (const w of withdrawals) {
    if (w.blastRadius.count === 0) continue;
    findings.push(
      finding('CRITICAL_ORIGIN', `origin:${w.originKey}`, `Withdrawing ${w.originKey} removes support from ${w.blastRadius.count} of ${w.blastRadius.denominator} supported requirements.`, [...w.toFail, ...w.toUnknown]),
    );
    for (const k of [...w.toFail, ...w.toUnknown]) dependent.set(k, [...(dependent.get(k) ?? []), w.originKey]);
  }
  for (const [k, origins] of [...dependent.entries()].sort((a, b) => cmp(a[0], b[0]))) {
    findings.push(finding('SINGLE_ORIGIN_DEPENDENCY', k, `${k} loses support if ${origins.length === 1 ? 'origin' : 'any of the origins'} ${origins.join(', ')} is withdrawn.`, origins.map((o) => `origin:${o}`)));
  }
  findings.sort((a, b) => SEV_RANK[a.severity] - SEV_RANK[b.severity] || cmp(a.code, b.code) || cmp(a.target, b.target));

  let resilience: Analysis['resilience'];
  if (counts.pass === 0 || norm.origins.length === 0) {
    resilience = {
      available: false,
      unavailableReason: counts.pass === 0 ? 'No requirement is supported at baseline.' : 'No resolved recorded origins to withdraw.',
      worstOrigins: [],
      maxBlastRadius: null,
      n1ResiliencePercent: null,
    };
  } else {
    const max = Math.max(...withdrawals.map((w) => w.blastRadius.count));
    const maxPct = percent(max, counts.pass);
    resilience = {
      available: true,
      unavailableReason: null,
      worstOrigins: max > 0 ? withdrawals.filter((w) => w.blastRadius.count === max).map((w) => w.originKey) : [],
      maxBlastRadius: { count: max, denominator: counts.pass, percent: maxPct },
      n1ResiliencePercent: Math.round((100 - (max / counts.pass) * 100) * 10) / 10,
    };
  }

  const origins: OriginSummary[] = norm.origins.map((o) => {
    const declaring = norm.manifests.filter((m) => m.declaredOrigin === o);
    const [ns, exec] = [o.slice(0, o.indexOf('#')), o.slice(o.indexOf('#') + 1)];
    const units = norm.units.filter((u) => u.originKeys.includes(o));
    const usable = units.filter((u) => u.state.kind === 'usable');
    const first = declaring[0]?.manifest;
    return {
      originKey: o,
      producerNamespace: ns,
      executionId: exec,
      originType: first?.execution.originType ?? 'unknown',
      provenanceStatus: 'declared',
      attachments: uniqSorted(norm.manifests.filter((m) => m.originKeys.includes(o)).map((m) => m.ref)),
      unitCount: units.length,
      usableUnitCount: usable.length,
      supports: uniqSorted(usable.flatMap((u) => u.requirements).filter((k) => baselinePass.has(k))),
    };
  });

  const limitations = [...STATIC_LIMITATIONS];
  if (!norm.scanComplete) limitations.unshift('This scan is INCOMPLETE: some in-scope Jira data could not be read. Results are partial.');

  return {
    engineVersion: ENGINE_VERSION,
    policy: POLICY,
    scope: input.scope,
    targetRevision: input.targetRevision,
    evaluatedAt: input.evaluatedAt,
    scan: {
      complete: norm.scanComplete,
      attachmentsSeen: norm.attachmentsSeen,
      manifestsParsed: norm.manifests.length,
      manifestsRejected: norm.manifestsRejected,
      duplicateArtifacts: norm.duplicateArtifacts,
      problems: [...input.access.problems],
    },
    baseline: {
      requirements: baseline,
      counts,
      coveragePercent: counts.total ? percent(counts.pass, counts.total) : null,
    },
    units: norm.units,
    origins,
    withdrawals,
    resilience,
    findings,
    remediation: buildRemediation(norm, baseline, withdrawals, input.targetRevision),
    limitations,
  };
}
