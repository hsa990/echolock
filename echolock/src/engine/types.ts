/**
 * Engine contract. The engine is pure: no I/O, no clock, no randomness.
 * Everything time- or environment-dependent is passed in.
 */

export type Status = 'PASS' | 'FAIL' | 'UNKNOWN';

/** Injected so the engine stays runtime-agnostic (Node crypto, WebCrypto, test stub). */
export interface Hasher {
  sha256Hex(bytes: Uint8Array): string;
}

export type FetchStatus =
  | 'ok'
  | 'unauthorized' // 401
  | 'forbidden' // 403
  | 'not_found' // 404
  | 'rate_limited' // 429 after retries
  | 'server_error' // 5xx after retries
  | 'timeout'
  | 'too_large' // refused before download by size limit
  | 'budget_exhausted'; // request budget reached before this item

export interface RequirementInput {
  /** Jira issue key of the verification requirement, e.g. PAY-1. */
  key: string;
  summary?: string;
  /** Jira workflow status, used ONLY by reference baselines (never by the engine policy). */
  jiraStatusCategory?: 'new' | 'indeterminate' | 'done';
}

export interface AttachmentInput {
  issueKey: string;
  attachmentId: string;
  filename: string;
  /** Declared size from Jira metadata (bytes). */
  size: number;
  fetchStatus: FetchStatus;
  /** Present only when fetchStatus === 'ok'. */
  bytes?: Uint8Array;
}

export interface AccessReport {
  /** True only if every page of every query and every in-scope attachment was read. */
  complete: boolean;
  problems: Array<{ kind: 'search' | 'issue' | 'attachment'; ref: string; status: FetchStatus; detail?: string }>;
}

export interface ScanInput {
  scope: { kind: 'project' | 'version' | 'issue'; key: string; label?: string };
  /** Full 40-hex git SHA the release decision is about. null => revision compatibility cannot be checked. */
  targetRevision: string | null;
  requirements: RequirementInput[];
  attachments: AttachmentInput[];
  access: AccessReport;
  /** ISO UTC; injected for determinism. */
  evaluatedAt: string;
}

export type UnitState =
  | { kind: 'usable' }
  | { kind: 'not_usable'; reason: 'FAILED' | 'ERROR' | 'SKIPPED' | 'STALE' }
  | {
      kind: 'uncertain';
      reason: 'UNRESOLVED_PROVENANCE' | 'CONTRADICTORY_METADATA' | 'RESULT_CONFLICT' | 'REVISION_UNCHECKED';
    };

/** One de-duplicated piece of evidence: a test result from a recorded origin. */
export interface EvidenceUnit {
  unitId: string;
  testId: string;
  result: 'passed' | 'failed' | 'error' | 'skipped';
  revision: string | null;
  /** Sorted. Empty when provenance is unresolved. >1 when declared origins conflict. */
  originKeys: string[];
  requirements: string[];
  /** All attachment refs that contributed this unit ("ISSUE-1/10001"), sorted. */
  sources: string[];
  evidenceIds: string[];
  state: UnitState;
}

export interface OriginSummary {
  originKey: string;
  producerNamespace: string;
  executionId: string;
  originType: string;
  provenanceStatus: 'declared' | 'authenticated';
  attachments: string[];
  unitCount: number;
  usableUnitCount: number;
  /** Baseline-PASS requirements for which this origin provides at least one usable unit (sorted). */
  supports: string[];
}

export type FindingCode =
  | 'INVALID_MANIFEST'
  | 'DUPLICATE_ARTIFACT'
  | 'SHARED_ORIGIN_ARTIFACTS'
  | 'PROVENANCE_CONFLICT'
  | 'UNRESOLVED_PROVENANCE'
  | 'AUTHENTICATION_CLAIM_UNVERIFIED'
  | 'CONTRADICTORY_METADATA'
  | 'STALE_EVIDENCE'
  | 'FAILED_EVIDENCE'
  | 'RESULT_CONFLICT'
  | 'REVISION_UNCHECKED'
  | 'UNMAPPED_REQUIREMENT'
  | 'NO_EVIDENCE'
  | 'SCAN_INCOMPLETE'
  | 'SINGLE_ORIGIN_DEPENDENCY'
  | 'CRITICAL_ORIGIN';

export interface Finding {
  code: FindingCode;
  severity: 'critical' | 'warning' | 'info';
  /** Stable target id, e.g. "PAY-1", "origin:ns#exec", "att:PAY-9/10001", "scope". */
  target: string;
  message: string;
  related?: string[];
}

export interface RequirementEvaluation {
  key: string;
  status: Status;
  /** Origins providing usable support (sorted). */
  supportingOrigins: string[];
  usableUnits: number;
  /** Machine-readable reasons for non-PASS, sorted & de-duplicated. */
  reasons: string[];
}

export interface Transition {
  key: string;
  before: Status;
  after: Status;
}

export interface WithdrawalResult {
  originKey: string;
  after: RequirementEvaluation[];
  /** Baseline PASS -> FAIL. */
  toFail: string[];
  /** Baseline PASS -> UNKNOWN. */
  toUnknown: string[];
  blastRadius: { count: number; denominator: number; percent: number | null };
}

export interface Remediation {
  requirement: string;
  originKey: string | null;
  action: 'REEXECUTE_IN_SEPARATE_ORIGIN' | 'RERUN_AT_TARGET_REVISION' | 'FIX_FAILING_TEST' | 'RESOLVE_PROVENANCE' | 'ADD_EVIDENCE' | 'RESTORE_ACCESS' | 'INVESTIGATE_CONFLICT';
  tests: string[];
  message: string;
}

export interface Analysis {
  engineVersion: string;
  policy: { id: string; description: string };
  scope: ScanInput['scope'];
  targetRevision: string | null;
  evaluatedAt: string;
  scan: {
    complete: boolean;
    attachmentsSeen: number;
    manifestsParsed: number;
    manifestsRejected: number;
    duplicateArtifacts: number;
    problems: AccessReport['problems'];
  };
  baseline: {
    requirements: RequirementEvaluation[];
    counts: { pass: number; fail: number; unknown: number; total: number };
    coveragePercent: number | null;
  };
  units: EvidenceUnit[];
  origins: OriginSummary[];
  withdrawals: WithdrawalResult[];
  resilience: {
    available: boolean;
    unavailableReason: string | null;
    worstOrigins: string[];
    maxBlastRadius: { count: number; denominator: number; percent: number } | null;
    n1ResiliencePercent: number | null;
  };
  findings: Finding[];
  remediation: Remediation[];
  limitations: string[];
}
