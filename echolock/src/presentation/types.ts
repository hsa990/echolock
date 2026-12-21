/** View-model types. Everything here is derived from an engine Analysis; nothing here decides a status. */
import type { FindingCode, Status, Transition } from '../engine/types';

export type EvidenceTone = 'usable' | 'failing' | 'uncertain' | 'stale' | 'skipped';

export interface OriginNode {
  id: string; // `origin:${originKey}` or `origin:unresolved`
  layer: 'origin';
  /** null for the single synthetic "Unresolved origin" node, which cannot be withdrawn. */
  originKey: string | null;
  namespace: string;
  executionId: string;
  originType: string;
  withdrawn: boolean;
  /** Withdrawing it removes support from at least one requirement (engine withdrawal result, count >= 1). */
  critical: boolean;
  /** One of resilience.worstOrigins. */
  worst: boolean;
  blast: { count: number; denominator: number };
  /** Baseline-supported requirements this origin contributes to. */
  supports: string[];
  /** Supports 2 or more requirements. */
  shared: boolean;
  attachments: string[];
}
/** Tests with the same origins, requirements, sources and state, grouped so the graph stays readable. */
export interface EvidenceNode {
  id: string;
  layer: 'evidence';
  tone: EvidenceTone;
  /** Engine state reason (FAILED, STALE, RESULT_CONFLICT, ...) or null when usable. */
  reason: string | null;
  testIds: string[];
  sources: string[];
  originKeys: string[];
  requirements: string[];
  withdrawn: boolean;
}
export interface RequirementNode {
  id: string; // `req:${key}`
  layer: 'requirement';
  key: string;
  /** Status currently displayed: after withdrawal if simulating, otherwise baseline. */
  status: Status;
  baseline: Status;
  /** PASS at baseline, not PASS now. */
  affected: boolean;
  reasons: string[];
  supportingOrigins: string[];
}
export interface TopologyEdge {
  id: string;
  from: string;
  to: string;
  tone: EvidenceTone;
  withdrawn: boolean;
}
export interface Topology {
  origins: OriginNode[];
  evidence: EvidenceNode[];
  requirements: RequirementNode[];
  edges: TopologyEdge[];
}

export interface Recommendation {
  id: string;
  /** 1 = blocks support now, 2 = unresolved uncertainty, 3 = resilience improvement. */
  priority: 1 | 2 | 3;
  finding: FindingCode;
  requirements: string[];
  originKey: string | null;
  tests: string[];
  title: string;
  why: string;
  action: string;
  limitation: string;
}

export interface Snapshot {
  pass: number;
  total: number;
  coveragePercent: number | null;
  resiliencePercent: number | null;
}
export type ActivityKind = 'ANALYSIS_COMPLETED' | 'EVIDENCE_REASSESSED' | 'WITHDRAWAL_SIMULATED' | 'BASELINE_RESTORED' | 'SCAN_FAILED';
export interface ActivityEvent {
  seq: number;
  at: string; // ISO, supplied by the caller
  kind: ActivityKind;
  mode: 'live' | 'sample';
  /** True when the event is counterfactual and nothing real changed. */
  simulation: boolean;
  scopeLabel: string;
  policyId: string | null;
  originKey: string | null;
  affected: Transition[];
  before: Snapshot | null;
  after: Snapshot | null;
  detail: string;
}
export interface Reassessment {
  before: Snapshot;
  after: Snapshot;
  changes: Transition[];
  originsAdded: string[];
  originsRemoved: string[];
  artifactsAdded: string[];
  requirementsAdded: string[];
  requirementsRemoved: string[];
  /** False when either scan was incomplete: a difference may only reflect what could be read. */
  comparable: boolean;
}
