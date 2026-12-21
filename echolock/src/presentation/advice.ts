/** Deterministic next steps derived from engine findings and units. Nothing here changes or predicts a status. */
import type { ScanView } from '../contracts';
import { cmp } from '../engine/analyze';
import type { Analysis, EvidenceUnit, FetchStatus, Finding, FindingCode, UnitState } from '../engine/types';
import { cmpKey, uniqKeys, uniqSorted } from './topology';
import type { Recommendation } from './types';

type UncertainReason = Extract<UnitState, { kind: 'uncertain' }>['reason'];
type Context = {
  analysis: Analysis;
  /** Units that reference at least one in-scope requirement. */
  units: EvidenceUnit[];
  status: Map<string, string>;
  /** testKey of every result, other than skipped, at the target revision. */
  current: Set<string>;
};
const testKey = (testId: string, requirement: string): string => `${requirement} ${testId}`;

const LIST_CAP = 3;
const NAME_CAP = 120;

/** "a, b and c", or "a, b, c and 2 more". */
export function listNames(names: readonly string[]): string {
  const shown = names.slice(0, LIST_CAP);
  const rest = names.length - shown.length;
  if (rest > 0) return `${shown.join(', ')} and ${rest} more`;
  return shown.length < 2 ? shown.join('') : `${shown.slice(0, -1).join(', ')} and ${shown.at(-1)}`;
}
/** Test names come from uploaded files: keep them on one line and bounded. */
export function quoteTests(testIds: readonly string[]): string {
  return listNames(
    testIds.map((t) => {
      const line = t.replace(/\s+/g, ' ');
      return `"${line.length > NAME_CAP ? `${line.slice(0, NAME_CAP)}...` : line}"`;
    }),
  );
}
/** Shows "run.echolock.json on PAY-4" where the engine writes the attachment ref "PAY-4/10001". Display only. */
export function nameFiles(text: string, artifacts: ScanView['artifacts']): string {
  return text.replace(/\b[A-Z][A-Z0-9_]{0,9}-\d{1,9}\/\d{1,18}\b/g, (ref) => {
    if (!Object.hasOwn(artifacts, ref)) return ref;
    const f = artifacts[ref]!;
    return `${f.filename.replace(/\s+/g, ' ')} on ${f.issueKey}`;
  });
}
export const shortRevision = (rev: string | null): string => (rev ? rev.slice(0, 12) : 'the target revision');
const plural = (n: number, one: string, many: string): string => (n === 1 ? one : many);
/** "1 of 3 supported requirements loses support" */
export const lostSupport = (count: number, denominator: number): string =>
  `${count} of ${denominator} supported ${plural(denominator, 'requirement', 'requirements')} ${plural(count, 'loses', 'lose')} support`;

function gather(ctx: Context, units: readonly EvidenceUnit[], keep: (key: string) => boolean = () => true) {
  const relevant = units.filter((u) => u.requirements.some((k) => ctx.status.has(k) && keep(k)));
  const origins = uniqSorted(relevant.flatMap((u) => u.originKeys));
  return {
    units: relevant,
    requirements: uniqKeys(relevant.flatMap((u) => u.requirements).filter((k) => ctx.status.has(k) && keep(k))),
    tests: uniqSorted(relevant.map((u) => u.testId)),
    sources: uniqSorted(relevant.flatMap((u) => u.sources)),
    originKey: origins.length === 1 ? origins[0]! : null,
  };
}

function groupBy<T>(items: readonly T[], keyOf: (item: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) groups.set(keyOf(item), [...(groups.get(keyOf(item)) ?? []), item]);
  return [...groups.entries()].sort((a, b) => cmp(a[0], b[0]));
}

const findingsOf = (ctx: Context, code: FindingCode): Finding[] => ctx.analysis.findings.filter((f) => f.code === code);
const uncertainUnits = (ctx: Context, reason: UncertainReason) => ctx.units.filter((u) => u.state.kind === 'uncertain' && u.state.reason === reason);
const attachmentRef = (target: string): string => target.replace(/^att:/, '');

/** " PAY-1 is UNKNOWN now." for the listed requirements that lack support, or an empty string. */
function supportNote(ctx: Context, requirements: readonly string[]): string {
  const missing = requirements.filter((k) => ctx.status.get(k) !== 'PASS');
  return missing.length ? ` ${listNames(missing)} ${plural(missing.length, 'has', 'have')} no support now.` : '';
}
/** An uncertain failure holds a requirement at UNKNOWN even when other evidence passes. */
function failureNote(units: readonly EvidenceUnit[]): string {
  return units.some((u) => u.result === 'failed' || u.result === 'error')
    ? ' At least one of these results is a failure, so other passing evidence cannot give PASS until this is resolved.'
    : '';
}

/** A result for the same test and requirement already exists at the target revision. */
function hasCurrentResult(ctx: Context, unit: EvidenceUnit, key: string): boolean {
  return ctx.current.has(testKey(unit.testId, key));
}

function failingTests(ctx: Context): Recommendation[] {
  const failing = ctx.units.filter((u) => u.state.kind === 'not_usable' && (u.state.reason === 'FAILED' || u.state.reason === 'ERROR'));
  return groupBy(failing, (u) => u.originKeys.join('+')).map(([group, units]) => {
    const g = gather(ctx, units);
    const n = g.tests.length;
    const results = new Set(units.map((u) => u.result));
    const verb = results.size > 1 ? 'failed or errored' : results.has('error') ? 'errored' : 'failed';
    return {
      id: `FAILED_EVIDENCE:${group}`,
      priority: 1,
      finding: 'FAILED_EVIDENCE',
      requirements: g.requirements,
      originKey: g.originKey,
      tests: g.tests,
      title: `Fix ${plural(n, 'the failing test', `${n} failing tests`)} for ${listNames(g.requirements)}`,
      why: `${quoteTests(g.tests)} ${verb} at ${shortRevision(ctx.analysis.targetRevision)}. A recorded failure keeps ${listNames(g.requirements)} at FAIL even when other tests pass.`,
      action: `Fix the cause and rerun ${quoteTests(g.tests)}. If the fix is a new commit, set that commit as the target revision and rerun the other tests there too.`,
      limitation: 'A passing rerun at the same revision is recorded as a result conflict, not as a pass. ECHOLOCK reads the result and does not diagnose the cause.',
    };
  });
}

function staleEvidence(ctx: Context): Recommendation[] {
  const rev = shortRevision(ctx.analysis.targetRevision);
  const stale = ctx.units.filter((u) => u.state.kind === 'not_usable' && u.state.reason === 'STALE');
  return [true, false].flatMap((blocking): Recommendation[] => {
    const wanted = (u: EvidenceUnit, k: string) => ctx.status.has(k) && (ctx.status.get(k) !== 'PASS') === blocking && !hasCurrentResult(ctx, u, k);
    const units = stale.filter((u) => u.requirements.some((k) => wanted(u, k)));
    if (!units.length) return [];
    const requirements = uniqKeys(units.flatMap((u) => u.requirements.filter((k) => wanted(u, k))));
    const { tests, originKey } = gather(ctx, units);
    return [
      {
        id: `STALE_EVIDENCE:${blocking ? 'blocking' : 'supported'}`,
        priority: blocking ? 1 : 3,
        finding: 'STALE_EVIDENCE',
        requirements,
        originKey,
        tests,
        title: `Generate evidence for ${listNames(requirements)} at ${rev}`,
        why: `The recorded results for ${quoteTests(tests)} are for another revision, so they do not count for ${rev}.${blocking ? supportNote(ctx, requirements) : ` Other evidence supports ${listNames(requirements)} now.`}`,
        action: `Run ${quoteTests(tests)} at ${rev} and attach the new evidence file.`,
        limitation: 'Only a passing result at the target revision adds support. Results from another revision are never carried over.',
      },
    ];
  });
}

function skippedTests(ctx: Context): Recommendation[] {
  const skipped = ctx.units.filter((u) => u.state.kind === 'not_usable' && u.state.reason === 'SKIPPED');
  const wanted = (u: EvidenceUnit, k: string) => ctx.status.has(k) && ctx.status.get(k) !== 'PASS' && !hasCurrentResult(ctx, u, k);
  const units = skipped.filter((u) => u.requirements.some((k) => wanted(u, k)));
  if (!units.length) return [];
  const requirements = uniqKeys(units.flatMap((u) => u.requirements.filter((k) => wanted(u, k))));
  const { tests, originKey } = gather(ctx, units);
  return [
    {
      id: 'NO_EVIDENCE:skipped',
      priority: requirements.some((k) => ctx.status.get(k) === 'FAIL') ? 1 : 2,
      finding: 'NO_EVIDENCE',
      requirements,
      originKey,
      tests,
      title: `Run the skipped ${plural(tests.length, 'test', 'tests')} for ${listNames(requirements)}`,
      why: `${quoteTests(tests)} ${plural(tests.length, 'was', 'were')} skipped. A skipped test gives no support.`,
      action: `Enable ${quoteTests(tests)}, run at ${shortRevision(ctx.analysis.targetRevision)} and attach the new evidence file.`,
      limitation: 'ECHOLOCK does not know why a test was skipped.',
    },
  ];
}

/** One item per set of requirements that fall together. Origins that claim the same evidence share one item. */
function concentration(ctx: Context): Recommendation[] {
  const rev = shortRevision(ctx.analysis.targetRevision);
  const critical = ctx.analysis.withdrawals
    .filter((w) => w.blastRadius.count > 0)
    .map((w) => {
      const lost = uniqKeys([...w.toFail, ...w.toUnknown]);
      const lostSet = new Set(lost);
      const usable = ctx.units.filter((u) => u.state.kind === 'usable' && u.originKeys.includes(w.originKey));
      return { originKey: w.originKey, blast: w.blastRadius, lost, tests: gather(ctx, usable, (k) => lostSet.has(k)).tests };
    });
  return groupBy(critical, (c) => JSON.stringify([c.lost, c.tests])).map(([, group]) => {
    const { lost, tests, blast } = group[0]!;
    const origins = uniqSorted(group.map((c) => c.originKey));
    const finding = lost.length > 1 ? 'CRITICAL_ORIGIN' : 'SINGLE_ORIGIN_DEPENDENCY';
    return {
      id: `${finding}:${origins.join('+')}`,
      priority: 3,
      finding,
      requirements: lost,
      originKey: origins.length === 1 ? origins[0]! : null,
      tests,
      title: `Add separately generated evidence for ${listNames(lost)}`,
      why: `If ${origins.length > 1 ? 'any one of ' : ''}${listNames(origins)} is withdrawn, ${lostSupport(blast.count, blast.denominator)}.`,
      action: `Run ${quoteTests(tests)} at ${rev} in a separate execution and attach that evidence file. Then check whether the executions share a test suite, pipeline, environment or credentials.`,
      limitation: 'ECHOLOCK compares recorded executions only. Separate executions can still share a common cause of failure.',
    };
  });
}

function missingProvenance(ctx: Context): Recommendation[] {
  const g = gather(ctx, uncertainUnits(ctx, 'UNRESOLVED_PROVENANCE'));
  if (!g.units.length) return [];
  return [
    {
      id: 'UNRESOLVED_PROVENANCE:all',
      priority: 2,
      finding: 'UNRESOLVED_PROVENANCE',
      requirements: g.requirements,
      originKey: null,
      tests: g.tests,
      title: `Record where the evidence for ${listNames(g.requirements)} came from`,
      why: `${listNames(g.sources)} ${plural(g.sources.length, 'does', 'do')} not identify the execution that produced ${quoteTests(g.tests)}, so the results stay uncertain.${supportNote(ctx, g.requirements)}${failureNote(g.units)}`,
      action: `Generate a new evidence file from the actual run with its producer namespace, execution ID and declared provenance status. Use it to replace ${listNames(g.sources)}.`,
      limitation: 'Recorded provenance is declared by the producer. ECHOLOCK does not verify it.',
    },
  ];
}

function provenanceConflicts(ctx: Context): Recommendation[] {
  const originsOf = (f: Finding) => uniqSorted((f.related ?? []).flatMap((r) => (r.startsWith('origin:') ? [r.slice('origin:'.length)] : [])));
  return groupBy(findingsOf(ctx, 'PROVENANCE_CONFLICT'), (f) => originsOf(f).join('+')).map(([group, findings]) => {
    const origins = originsOf(findings[0]!);
    const refs = uniqSorted(findings.flatMap((f) => (f.related ?? []).filter((r) => r.startsWith('att:')).map(attachmentRef)));
    const g = gather(ctx, ctx.units.filter((u) => u.originKeys.join('+') === group));
    return {
      id: `PROVENANCE_CONFLICT:${group}`,
      priority: 2,
      finding: 'PROVENANCE_CONFLICT',
      requirements: g.requirements,
      originKey: null,
      tests: g.tests,
      title: `Resolve the conflicting origin of ${listNames(refs)}`,
      why: `${listNames(origins)} claim the same source artifact. The evidence counts once and is lost if any one of them is withdrawn.`,
      action: `Find out which execution produced the source artifact, then replace the incorrect evidence file among ${listNames(refs)}.`,
      limitation: 'ECHOLOCK cannot tell which claim is correct, because provenance is declared and not verified.',
    };
  });
}

function resultConflicts(ctx: Context): Recommendation[] {
  const g = gather(ctx, uncertainUnits(ctx, 'RESULT_CONFLICT'));
  if (!g.units.length) return [];
  const rev = shortRevision(ctx.analysis.targetRevision);
  return [
    {
      id: 'RESULT_CONFLICT:all',
      priority: 2,
      finding: 'RESULT_CONFLICT',
      requirements: g.requirements,
      originKey: g.originKey,
      tests: g.tests,
      title: `Investigate conflicting results for ${listNames(g.requirements)}`,
      why: `${quoteTests(g.tests)} ${plural(g.tests.length, 'has', 'each have')} both passing and failing results at ${rev}. Neither result counts as support.${supportNote(ctx, g.requirements)}`,
      action: `Compare the results in ${listNames(g.sources)} and find out why they differ. If the fix is a new commit, set it as the target revision and rerun there.`,
      limitation: 'More runs at the same revision do not clear the conflict. ECHOLOCK does not decide which result is right.',
    },
  ];
}

function contradictoryMetadata(ctx: Context): Recommendation[] {
  const g = gather(ctx, uncertainUnits(ctx, 'CONTRADICTORY_METADATA'));
  if (!g.units.length) return [];
  const messages = findingsOf(ctx, 'CONTRADICTORY_METADATA').filter((f) => g.sources.includes(attachmentRef(f.target))).map((f) => f.message);
  const detail =
    messages.length === 1 && messages[0]!.length <= 240
      ? messages[0]!
      : `The timestamps, evidence IDs or results in ${listNames(g.sources)} contradict each other.`;
  return [
    {
      id: 'CONTRADICTORY_METADATA:all',
      priority: 2,
      finding: 'CONTRADICTORY_METADATA',
      requirements: g.requirements,
      originKey: g.originKey,
      tests: g.tests,
      title: `Correct the contradictory metadata in ${listNames(g.sources)}`,
      why: `${detail} None of its results count as support.${supportNote(ctx, g.requirements)}${failureNote(g.units)}`,
      action: `Check the clock and settings of the tool that wrote ${listNames(g.sources)}, then replace ${plural(g.sources.length, 'it with a newly generated evidence file', 'them with newly generated evidence files')}.`,
      limitation: 'ECHOLOCK detects the contradiction and cannot tell which value is correct.',
    },
  ];
}

function missingEvidence(ctx: Context): Recommendation[] {
  const requirements = ctx.analysis.baseline.requirements.filter((r) => r.reasons.includes('NO_EVIDENCE')).map((r) => r.key).sort(cmpKey);
  if (!requirements.length) return [];
  const { complete } = ctx.analysis.scan;
  const has = plural(requirements.length, 'has', 'have');
  return [
    {
      id: 'NO_EVIDENCE:none',
      priority: complete ? 1 : 2,
      finding: 'NO_EVIDENCE',
      requirements,
      originKey: null,
      tests: [],
      title: `Add evidence for ${listNames(requirements)}`,
      why: complete
        ? `${listNames(requirements)} ${has} no recorded test result in scope.`
        : `${listNames(requirements)} ${has} no recorded test result in the data that could be read. The scan was incomplete, so evidence may exist elsewhere.`,
      action: `${complete ? 'Map' : 'Complete the scan first. If evidence is still missing, map'} at least one test to each requirement, run it at ${shortRevision(ctx.analysis.targetRevision)} and attach the evidence file.`,
      limitation: 'ECHOLOCK reads echolock.evidence/v1 evidence files only. Tests recorded elsewhere are not visible to it.',
    },
  ];
}

function uncheckedRevision(ctx: Context): Recommendation[] {
  const g = gather(ctx, uncertainUnits(ctx, 'REVISION_UNCHECKED'));
  const target = ctx.analysis.targetRevision;
  if (target !== null && !g.units.length) return [];
  const base = { id: 'REVISION_UNCHECKED:all', priority: 2, finding: 'REVISION_UNCHECKED', requirements: g.requirements, originKey: g.originKey, tests: g.tests } as const;
  if (target === null) {
    return [
      {
        ...base,
        title: 'Set the target revision',
        why: `No target revision is set, so no result can be matched to the release being decided.${supportNote(ctx, g.requirements)}`,
        action: 'Set the full 40-character git SHA of the release, then scan again.',
        limitation: 'ECHOLOCK does not guess a revision and does not check that the SHA exists in your repository.',
      },
    ];
  }
  return [
    {
      ...base,
      title: `Record the tested revision for ${listNames(g.requirements)}`,
      why: `${listNames(g.sources)} ${plural(g.sources.length, 'does', 'do')} not state which revision was tested, so the results cannot be matched to ${shortRevision(target)}.${supportNote(ctx, g.requirements)}${failureNote(g.units)}`,
      action: `Generate a new evidence file from the actual run with the full git SHA it tested, and use it to replace ${listNames(g.sources)}. If the revision is not known, rerun ${quoteTests(g.tests)} at ${shortRevision(target)}.`,
      limitation: 'The revision is declared by the producer. ECHOLOCK does not verify it against the repository.',
    },
  ];
}

const NEEDS_ACCESS: readonly FetchStatus[] = ['unauthorized', 'forbidden', 'not_found'];

function incompleteScan(ctx: Context): Recommendation[] {
  const { complete, problems } = ctx.analysis.scan;
  if (complete) return [];
  const requirements = ctx.analysis.baseline.requirements.filter((r) => r.reasons.includes('SCAN_INCOMPLETE')).map((r) => r.key).sort(cmpKey);
  const denied = uniqSorted(problems.filter((p) => p.kind !== 'search' && NEEDS_ACCESS.includes(p.status)).map((p) => p.ref));
  const steps = [
    ...(denied.length ? [`Check that you can open ${listNames(denied)} in Jira.`] : []),
    ...(problems.some((p) => p.kind === 'search' && NEEDS_ACCESS.includes(p.status)) ? ['Check that you can browse this project in Jira.'] : []),
    // The engine stops at its own size limits without listing a problem.
    ...(!problems.length || problems.some((p) => p.status === 'budget_exhausted') ? ['Narrow the scope so that it fits in one scan.'] : []),
    'Scan again.',
  ];
  return [
    {
      id: 'SCAN_INCOMPLETE:scope',
      // First, because advice about missing evidence is unreliable until everything has been read.
      priority: 1,
      finding: 'SCAN_INCOMPLETE',
      requirements,
      originKey: null,
      tests: [],
      title: 'Complete the scan',
      why: `Some Jira data in scope could not be read${problems.length ? `: ${listNames(uniqSorted(problems.map((p) => p.ref)))}` : ''}.${requirements.length ? ` ${listNames(requirements)} ${plural(requirements.length, 'is', 'are')} UNKNOWN because evidence may be missing from the scan.` : ''}`,
      action: steps.join(' '),
      limitation: 'All results are partial until the scan is complete. Data that was not read can also contain failures.',
    },
  ];
}

function invalidManifests(ctx: Context): Recommendation[] {
  const findings = findingsOf(ctx, 'INVALID_MANIFEST');
  if (!findings.length) return [];
  const refs = uniqSorted(findings.map((f) => attachmentRef(f.target)));
  const one = findings.length === 1 && findings[0]!.message.length <= 240;
  return [
    {
      id: 'INVALID_MANIFEST:all',
      priority: 2,
      finding: 'INVALID_MANIFEST',
      requirements: [],
      originKey: null,
      tests: [],
      title: `Replace ${plural(refs.length, 'the rejected evidence file', `${refs.length} rejected evidence files`)}`,
      why: one ? findings[0]!.message : `${listNames(refs)} did not match the evidence file format or size limit, so nothing in ${plural(refs.length, 'it', 'them')} was evaluated.`,
      action: `Generate ${plural(refs.length, 'a new evidence file', 'new evidence files')} in the echolock.evidence/v1 format to replace ${listNames(refs)}.`,
      limitation: 'ECHOLOCK cannot tell which requirements a rejected evidence file was meant to cover.',
    },
  ];
}

function duplicateCopies(ctx: Context): Recommendation[] {
  const canonicalOf = (f: Finding) => attachmentRef(f.related?.[0] ?? f.target);
  return groupBy(findingsOf(ctx, 'DUPLICATE_ARTIFACT'), canonicalOf).map(([canonical, findings]) => {
    const copies = uniqSorted(findings.map((f) => attachmentRef(f.target)));
    const g = gather(ctx, ctx.units.filter((u) => u.sources.includes(canonical)));
    return {
      id: `DUPLICATE_ARTIFACT:${canonical}`,
      priority: 3,
      finding: 'DUPLICATE_ARTIFACT',
      requirements: g.requirements,
      originKey: g.originKey,
      tests: g.tests,
      title: `Do not count ${plural(copies.length, 'the copy', 'the copies')} of ${canonical} as extra evidence`,
      why: `${listNames(copies)} ${plural(copies.length, 'is a byte-identical copy', 'are byte-identical copies')} of ${canonical}. Adding copies does not add resilience.`,
      action: `Keep ${canonical} as the record. To add resilience, attach an evidence file from a separate execution.`,
      limitation: 'Only byte-identical files are detected as copies. Different files from one execution still count as one origin.',
    };
  });
}

function unmappedRequirements(ctx: Context): Recommendation[] {
  const keys = uniqKeys(findingsOf(ctx, 'UNMAPPED_REQUIREMENT').map((f) => f.target.replace(/^ref:/, '')));
  if (!keys.length) return [];
  const units = ctx.analysis.units.filter((u) => u.requirements.some((k) => keys.includes(k)));
  const tests = uniqSorted(units.map((u) => u.testId));
  const origins = uniqSorted(units.flatMap((u) => u.originKeys));
  const refer = plural(tests.length, 'refers', 'refer');
  return [
    {
      id: 'UNMAPPED_REQUIREMENT:all',
      priority: 2,
      finding: 'UNMAPPED_REQUIREMENT',
      requirements: [],
      originKey: origins.length === 1 ? origins[0]! : null,
      tests,
      title: `Check the ${plural(keys.length, 'reference', 'references')} to ${listNames(keys)}`,
      why: `${quoteTests(tests)} ${refer} to ${listNames(keys)}, which ${plural(keys.length, 'is not a verification requirement', 'are not verification requirements')} in this scope or not visible to you.`,
      action: `Correct the ${plural(keys.length, 'key', 'keys')} in the evidence file, or add ${listNames(keys)} to the scope as ${plural(keys.length, 'a verification requirement', 'verification requirements')}.`,
      limitation: 'ECHOLOCK cannot tell a wrong key from a work item that you do not have permission to see.',
    },
  ];
}

const RULES = [
  failingTests,
  staleEvidence,
  skippedTests,
  missingEvidence,
  missingProvenance,
  provenanceConflicts,
  resultConflicts,
  contradictoryMetadata,
  uncheckedRevision,
  incompleteScan,
  invalidManifests,
  unmappedRequirements,
  concentration,
  duplicateCopies,
];

export function buildRecommendations(analysis: Analysis): Recommendation[] {
  const status = new Map<string, string>(analysis.baseline.requirements.map((r) => [r.key, r.status]));
  const units = analysis.units.filter((u) => u.requirements.some((k) => status.has(k)));
  const current = new Set(
    units
      .filter((u) => u.revision === analysis.targetRevision && !(u.state.kind === 'not_usable' && u.state.reason === 'SKIPPED'))
      .flatMap((u) => u.requirements.map((k) => testKey(u.testId, k))),
  );
  const ctx: Context = { analysis, status, units, current };
  return RULES.flatMap((rule) => rule(ctx)).sort((a, b) => a.priority - b.priority || cmp(a.id, b.id));
}
