/** Session activity: snapshots, comparisons, a bounded log and plain-language explanations of engine results. */
import { cmp } from '../engine/analyze';
import type { Analysis, EvidenceUnit, Status, Transition } from '../engine/types';
import { listNames, lostSupport, quoteTests, shortRevision } from './advice';
import { cmpKey, uniqSorted, withdrawalOf } from './topology';
import type { ActivityEvent, Reassessment, Snapshot } from './types';

export type NewActivityEvent = Omit<ActivityEvent, 'seq'>;
export interface EventContext {
  /** ISO timestamp supplied by the caller. */
  at: string;
  mode: ActivityEvent['mode'];
  scopeLabel: string;
}

const UNCHANGED = 'Nothing in Jira changed.';
const PARTIAL = ' The scan was incomplete, so results are partial.';
const plural = (n: number, one: string, many: string): string => (n === 1 ? one : many);

/** Current numbers, or the numbers during a simulated withdrawal. Unknown origins give the baseline. */
export function snapshotOf(analysis: Analysis, withdrawnOrigin: string | null): Snapshot {
  const { counts, coveragePercent } = analysis.baseline;
  const withdrawal = withdrawalOf(analysis, withdrawnOrigin);
  // Withheld for a partial scan, which must not read as assurance.
  const resiliencePercent = analysis.scan.complete ? analysis.resilience.n1ResiliencePercent : null;
  if (!withdrawal) return { pass: counts.pass, total: counts.total, coveragePercent, resiliencePercent };
  const pass = withdrawal.after.filter((r) => r.status === 'PASS').length;
  return {
    pass,
    total: counts.total,
    coveragePercent: counts.total ? Math.round((pass / counts.total) * 1000) / 10 : null,
    // N-1 resilience is a property of the baseline. The engine does not compute it for a withdrawn state.
    resiliencePercent: null,
  };
}

/**
 * Every requirement whose status differs after the withdrawal. This can include UNKNOWN to FAIL,
 * so use the engine's blast radius, not this length, to count lost support.
 */
export function transitionsFor(analysis: Analysis, originKey: string): Transition[] {
  const after = new Map((withdrawalOf(analysis, originKey)?.after ?? []).map((r) => [r.key, r.status]));
  return changesBetween(new Map(analysis.baseline.requirements.map((r) => [r.key, r.status])), after);
}

function changesBetween(before: ReadonlyMap<string, Status>, after: ReadonlyMap<string, Status>): Transition[] {
  const out: Transition[] = [];
  for (const key of [...before.keys()].sort(cmpKey)) {
    const b = before.get(key)!;
    const a = after.get(key);
    if (a !== undefined && a !== b) out.push({ key, before: b, after: a });
  }
  return out;
}

/** All attachments the engine processed, including rejected files and duplicate copies. */
function artifactsOf(analysis: Analysis): Set<string> {
  const refs = new Set([...analysis.origins.flatMap((o) => o.attachments), ...analysis.units.flatMap((u) => u.sources)]);
  for (const f of analysis.findings) {
    if (f.code === 'INVALID_MANIFEST' || f.code === 'DUPLICATE_ARTIFACT') refs.add(f.target.replace(/^att:/, ''));
  }
  return refs;
}

const missingFrom = (xs: Iterable<string>, other: ReadonlySet<string>): string[] => uniqSorted([...xs].filter((x) => !other.has(x)));

/** Compares two analyses of the same scope and target revision. Requirements present in only one of them have no transition. */
export function reassess(prev: Analysis, next: Analysis): Reassessment {
  const statuses = (a: Analysis) => new Map(a.baseline.requirements.map((r) => [r.key, r.status]));
  const prevOrigins = new Set(prev.origins.map((o) => o.originKey));
  const nextOrigins = new Set(next.origins.map((o) => o.originKey));
  const prevKeys = new Set(statuses(prev).keys());
  const nextKeys = new Set(statuses(next).keys());
  return {
    before: snapshotOf(prev, null),
    after: snapshotOf(next, null),
    changes: changesBetween(statuses(prev), statuses(next)),
    originsAdded: missingFrom(nextOrigins, prevOrigins),
    originsRemoved: missingFrom(prevOrigins, nextOrigins),
    artifactsAdded: missingFrom(artifactsOf(next), artifactsOf(prev)),
    requirementsAdded: missingFrom(nextKeys, prevKeys),
    requirementsRemoved: missingFrom(prevKeys, nextKeys),
    comparable: prev.scan.complete && next.scan.complete,
  };
}

/** Newest first. The newest event always stays, so seq keeps increasing after old events are dropped. */
export function append(log: readonly ActivityEvent[], event: NewActivityEvent, max = 50): ActivityEvent[] {
  return [{ ...event, seq: (log[0]?.seq ?? 0) + 1 }, ...log].slice(0, Math.max(1, max));
}

const supported = (s: Snapshot): string => `${s.pass} of ${s.total} ${plural(s.total, 'requirement', 'requirements')} supported`;

function event(ctx: EventContext, rest: Omit<NewActivityEvent, keyof EventContext>): NewActivityEvent {
  return { at: ctx.at, mode: ctx.mode, scopeLabel: ctx.scopeLabel, ...rest };
}

export function analysisCompleted(ctx: EventContext, analysis: Analysis): NewActivityEvent {
  const after = snapshotOf(analysis, null);
  const at = analysis.targetRevision ? ` at ${shortRevision(analysis.targetRevision)}` : ', no target revision set';
  const resilience = after.resiliencePercent === null ? 'N-1 resilience not available' : `N-1 resilience ${after.resiliencePercent}%`;
  return event(ctx, {
    kind: 'ANALYSIS_COMPLETED',
    simulation: false,
    policyId: analysis.policy.id,
    originKey: null,
    affected: [],
    before: null,
    after,
    detail: `${supported(after)}${at}. ${resilience}.${analysis.scan.complete ? '' : PARTIAL}`,
  });
}

export function evidenceReassessed(ctx: EventContext, prev: Analysis, next: Analysis): NewActivityEvent {
  const change = reassess(prev, next);
  const added = change.artifactsAdded.length;
  const moves = change.changes.length ? listNames(change.changes.map((c) => `${c.key} ${c.before} to ${c.after}`)) : 'No requirement status changed';
  return event(ctx, {
    kind: 'EVIDENCE_REASSESSED',
    simulation: false,
    policyId: next.policy.id,
    originKey: null,
    affected: change.changes,
    before: change.before,
    after: change.after,
    detail:
      `${change.before.pass} of ${change.before.total} supported before, ${change.after.pass} of ${change.after.total} now. ${moves}.` +
      `${added ? ` ${added} ${plural(added, 'attachment', 'attachments')} added.` : ''}${next.scan.complete ? '' : PARTIAL}${prev.scan.complete ? '' : ' The earlier scan was incomplete, so the two are not directly comparable.'}`,
  });
}

export function withdrawalSimulated(ctx: EventContext, analysis: Analysis, originKey: string): NewActivityEvent {
  const withdrawal = withdrawalOf(analysis, originKey);
  if (!withdrawal) throw new RangeError('origin is not part of this analysis');
  const { count, denominator } = withdrawal.blastRadius;
  return event(ctx, {
    kind: 'WITHDRAWAL_SIMULATED',
    simulation: true,
    policyId: analysis.policy.id,
    originKey,
    affected: transitionsFor(analysis, originKey),
    before: snapshotOf(analysis, null),
    after: snapshotOf(analysis, originKey),
    detail: `Simulated withdrawal of ${originKey}: ${lostSupport(count, denominator)}.${analysis.scan.complete ? '' : PARTIAL} ${UNCHANGED}`,
  });
}

export function baselineRestored(ctx: EventContext, analysis: Analysis, originKey: string): NewActivityEvent {
  const after = snapshotOf(analysis, null);
  return event(ctx, {
    kind: 'BASELINE_RESTORED',
    simulation: true,
    policyId: analysis.policy.id,
    originKey,
    affected: transitionsFor(analysis, originKey).map((t) => ({ key: t.key, before: t.after, after: t.before })),
    before: snapshotOf(analysis, originKey),
    after,
    detail: `Ended the simulated withdrawal of ${originKey}. Baseline shown again: ${supported(after)}.${analysis.scan.complete ? '' : PARTIAL} ${UNCHANGED}`,
  });
}

export function scanFailed(ctx: EventContext, error: { code: string }): NewActivityEvent {
  return event(ctx, {
    kind: 'SCAN_FAILED',
    simulation: false,
    policyId: null,
    originKey: null,
    affected: [],
    before: null,
    after: null,
    detail: `The scan failed with ${error.code} and produced no result.`,
  });
}

const STATE_TEXT: Record<string, string> = {
  FAILED: 'failed',
  ERROR: 'errored',
  SKIPPED: 'skipped',
  STALE: 'for another revision',
  UNRESOLVED_PROVENANCE: 'origin not recorded',
  CONTRADICTORY_METADATA: 'contradictory metadata',
  RESULT_CONFLICT: 'conflicting results',
  REVISION_UNCHECKED: 'revision not checked',
};

/** "a" and "b" (usable); "c" (failed) */
function describeUnits(units: readonly EvidenceUnit[]): string {
  const groups = new Map<string, string[]>();
  for (const u of units) {
    const label = u.state.kind === 'usable' ? 'usable' : (STATE_TEXT[u.state.reason] ?? u.state.reason);
    groups.set(label, [...(groups.get(label) ?? []), u.testId]);
  }
  return [...groups.entries()]
    .sort((a, b) => cmp(a[0], b[0]))
    .map(([label, tests]) => `${quoteTests(uniqSorted(tests))} (${label})`)
    .join('; ');
}

/** Why one requirement does or does not change when an origin is withdrawn, using engine data only. */
export function describeTransition(analysis: Analysis, key: string, originKey: string): string {
  const before = analysis.baseline.requirements.find((r) => r.key === key);
  const after = withdrawalOf(analysis, originKey)?.after.find((r) => r.key === key);
  if (!before || !after) return `This analysis has no result for ${key} with ${originKey} withdrawn.`;

  const units = analysis.units.filter((u) => u.requirements.includes(key));
  const lost = units.filter((u) => u.originKeys.includes(originKey));
  const left = units.filter((u) => !u.originKeys.includes(originKey));
  const out = [before.status === after.status ? `${key} stays ${after.status}.` : `${key} changes from ${before.status} to ${after.status}.`];
  if (!lost.length) out.push(units.length ? `No evidence for ${key} came from ${originKey}.` : `No evidence for ${key} was found.`);
  else {
    out.push(`Withdrawn with ${originKey}: ${describeUnits(lost)}.`);
    const coClaimed = uniqSorted(lost.flatMap((u) => u.originKeys).filter((o) => o !== originKey));
    if (coClaimed.length) out.push(`${listNames(coClaimed)} ${plural(coClaimed.length, 'claims', 'claim')} the same source artifact, so the evidence counts once and is lost for all of them.`);
  }
  if (left.length) out.push(`Still recorded: ${describeUnits(left)}.`);
  else if (lost.length) out.push(`No evidence is left for ${key}.`);
  if (after.reasons.includes('FAILING_EVIDENCE')) out.push('A failure recorded at baseline still counts, because withdrawing an origin never hides a failure.');
  if (after.reasons.includes('POSSIBLE_FAILING_EVIDENCE')) out.push('A possible failure is unresolved, so the passing evidence cannot give PASS.');
  if (after.reasons.includes('SCAN_INCOMPLETE')) out.push('The scan was incomplete, so the result is UNKNOWN and not FAIL.');
  return out.join(' ');
}
