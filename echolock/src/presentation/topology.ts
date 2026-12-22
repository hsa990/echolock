/** Turns an engine Analysis into graph nodes and edges. Statuses are copied from the engine, never recomputed. */
import { cmp } from '../engine/analyze';
import type { Analysis, EvidenceUnit, UnitState, WithdrawalResult } from '../engine/types';
import type { EvidenceNode, EvidenceTone, OriginNode, RequirementNode, Topology, TopologyEdge } from './types';

export const UNRESOLVED_ORIGIN_ID = 'origin:unresolved';
export const originId = (originKey: string): string => `origin:${originKey}`;
export const requirementId = (key: string): string => `req:${key}`;

export const uniqSorted = (xs: Iterable<string>): string[] => [...new Set(xs)].sort(cmp);

/** Orders work item keys the way Jira does, so PAY-9 comes before PAY-10. Display only: the engine keeps its own order. */
export function cmpKey(a: string, b: string): number {
  const x = /^(.+)-(\d+)$/.exec(a);
  const y = /^(.+)-(\d+)$/.exec(b);
  if (!x || !y) return x ? -1 : y ? 1 : cmp(a, b);
  return x[1] === y[1] ? Number(x[2]) - Number(y[2]) || cmp(a, b) : cmp(x[1]!, y[1]!);
}
export const uniqKeys = (xs: Iterable<string>): string[] => [...new Set(xs)].sort(cmpKey);

/** The engine's own result for this withdrawal, or null when the origin is not part of the analysis. */
export function withdrawalOf(analysis: Analysis, originKey: string | null): WithdrawalResult | null {
  return originKey === null ? null : (analysis.withdrawals.find((w) => w.originKey === originKey) ?? null);
}

export function toneOf(state: UnitState): EvidenceTone {
  if (state.kind !== 'not_usable') return state.kind;
  if (state.reason === 'STALE') return 'stale';
  if (state.reason === 'SKIPPED') return 'skipped';
  return 'failing';
}

/** Ids are built from content, so they stay the same across withdrawals and attachment reordering. */
function buildEvidence(units: readonly EvidenceUnit[], inScope: ReadonlySet<string>, withdrawn: string | null): EvidenceNode[] {
  const nodes = new Map<string, EvidenceNode>();
  for (const u of units) {
    const requirements = uniqKeys(u.requirements.filter((k) => inScope.has(k)));
    const reason = u.state.kind === 'usable' ? null : u.state.reason;
    const id = `evidence:${JSON.stringify([u.originKeys, requirements, u.sources, u.state.kind, reason])}`;
    const existing = nodes.get(id);
    if (existing) {
      existing.testIds.push(u.testId);
      continue;
    }
    nodes.set(id, {
      id,
      layer: 'evidence',
      tone: toneOf(u.state),
      reason,
      testIds: [u.testId],
      sources: [...u.sources],
      originKeys: [...u.originKeys],
      requirements,
      withdrawn: withdrawn !== null && u.originKeys.includes(withdrawn),
    });
  }
  for (const n of nodes.values()) n.testIds = uniqSorted(n.testIds);
  return [...nodes.values()].sort((a, b) => cmp(a.id, b.id));
}

function buildOrigins(analysis: Analysis, evidence: readonly EvidenceNode[], withdrawn: string | null): OriginNode[] {
  const worst = new Set(analysis.resilience.worstOrigins);
  const blast = new Map(analysis.withdrawals.map((w) => [w.originKey, w.blastRadius]));
  const denominator = analysis.baseline.counts.pass;
  const nodes = analysis.origins.map((o): OriginNode => {
    const b = blast.get(o.originKey);
    return {
      id: originId(o.originKey),
      layer: 'origin',
      originKey: o.originKey,
      namespace: o.producerNamespace,
      executionId: o.executionId,
      originType: o.originType,
      withdrawn: o.originKey === withdrawn,
      critical: (b?.count ?? 0) >= 1,
      worst: worst.has(o.originKey),
      blast: { count: b?.count ?? 0, denominator: b?.denominator ?? denominator },
      supports: [...o.supports],
      shared: o.supports.length >= 2,
      attachments: [...o.attachments],
    };
  });
  nodes.sort((a, b) => cmp(a.id, b.id));
  const unresolved = evidence.filter((e) => e.originKeys.length === 0);
  if (unresolved.length) {
    nodes.push({
      id: UNRESOLVED_ORIGIN_ID,
      layer: 'origin',
      originKey: null,
      namespace: 'Unresolved origin',
      executionId: '',
      originType: 'unknown',
      withdrawn: false,
      critical: false,
      worst: false,
      blast: { count: 0, denominator },
      supports: [],
      shared: false,
      attachments: uniqSorted(unresolved.flatMap((e) => e.sources)),
    });
  }
  return nodes;
}

function buildRequirements(analysis: Analysis, withdrawal: WithdrawalResult | null): RequirementNode[] {
  const after = new Map((withdrawal?.after ?? []).map((r) => [r.key, r]));
  return analysis.baseline.requirements
    .map((base): RequirementNode => {
      const shown = after.get(base.key) ?? base;
      return {
        id: requirementId(base.key),
        layer: 'requirement',
        key: base.key,
        status: shown.status,
        baseline: base.status,
        affected: base.status === 'PASS' && shown.status !== 'PASS',
        reasons: [...shown.reasons],
        supportingOrigins: [...shown.supportingOrigins],
      };
    })
    .sort((a, b) => cmpKey(a.key, b.key));
}

export function buildTopology(analysis: Analysis, withdrawnOrigin: string | null): Topology {
  const withdrawal = withdrawalOf(analysis, withdrawnOrigin);
  const withdrawn = withdrawal?.originKey ?? null;
  const requirements = buildRequirements(analysis, withdrawal);
  const evidence = buildEvidence(analysis.units, new Set(requirements.map((r) => r.key)), withdrawn);
  const edges: TopologyEdge[] = [];
  const connect = (from: string, to: string, e: EvidenceNode) =>
    edges.push({ id: `${from}->${to}`, from, to, tone: e.tone, withdrawn: e.withdrawn });
  for (const e of evidence) {
    if (e.originKeys.length === 0) connect(UNRESOLVED_ORIGIN_ID, e.id, e);
    for (const o of e.originKeys) connect(originId(o), e.id, e);
    for (const k of e.requirements) connect(e.id, requirementId(k), e);
  }
  edges.sort((a, b) => cmp(a.id, b.id));
  return { origins: buildOrigins(analysis, evidence, withdrawn), evidence, requirements, edges };
}

/**
 * The node itself plus every node and edge strictly upstream or strictly downstream of it.
 * The two walks never mix, so siblings that only share an origin or a requirement stay out.
 */
export function connectedIds(topology: Topology, nodeId: string): Set<string> {
  const known = [...topology.origins, ...topology.evidence, ...topology.requirements].some((n) => n.id === nodeId);
  if (!known) return new Set();
  const out = new Set<string>([nodeId]);
  for (const [near, far] of [['from', 'to'], ['to', 'from']] as const) {
    const byNear = new Map<string, TopologyEdge[]>();
    for (const e of topology.edges) {
      const list = byNear.get(e[near]);
      if (list) list.push(e);
      else byNear.set(e[near], [e]);
    }
    const seen = new Set([nodeId]);
    for (const id of seen) {
      for (const e of byNear.get(id) ?? []) {
        out.add(e.id).add(e[far]);
        seen.add(e[far]);
      }
    }
  }
  return out;
}
