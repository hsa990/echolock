/** Wire contracts between the Forge resolver and the Custom UI. Types and constants only: no logic, no I/O. */
import type { Analysis, FetchStatus } from './engine/types';

export interface ErrorResponse {
  ok: false;
  error: { code: string; message: string; fieldErrors?: Record<string, string>; requestId: string };
}

/** One Jira version ("release") of the current project, as visible to the current user. */
export interface ReleaseInfo {
  id: string;
  name: string;
  released: boolean;
  archived: boolean;
  releaseDate: string | null;
  /** The full git SHA declared in the version description as `echolock-revision: <40 hex>`. Never guessed. */
  declaredRevision: string | null;
  revisionProblem: 'none_declared' | 'ambiguous' | null;
}
/** resolver 'releases', payload {} */
export type ReleasesResponse = { ok: true; projectKey: string; releases: ReleaseInfo[]; complete: boolean } | ErrorResponse;

export interface ScanStats {
  requests: number;
  retries: number;
  elapsedMs: number;
  requirementPages: number;
  evidencePages: number;
  engineMs: number;
}
/** Display data for ids that appear in the analysis. Never used to compute a result. */
export interface ScanView {
  release: { id: string; name: string } | null;
  requirements: Record<string, { summary: string; statusCategory: 'new' | 'indeterminate' | 'done' | null }>;
  /** Keyed by attachment ref "ISSUE-1/10001". */
  artifacts: Record<string, { issueKey: string; filename: string; size: number; fetchStatus: FetchStatus }>;
}
/** resolver 'scan', payload { targetRevision: sha|null, releaseId?: string|null }; resolver 'sample', payload { sampleId } */
export type ScanResponse =
  | { ok: true; mode: 'live' | 'sample'; analysis: Analysis; view: ScanView; stats: ScanStats }
  | ErrorResponse;

export const SAMPLE_IDS = ['concentrated', 'distributed', 'redundant', 'failing'] as const;
export type SampleId = (typeof SAMPLE_IDS)[number];
export const SAMPLES: Record<SampleId, { release: string; title: string; description: string }> = {
  concentrated: { release: 'Payments 2.4', title: 'Concentrated', description: 'One execution supports all three requirements.' },
  distributed: { release: 'Payments 2.5', title: 'Distributed', description: 'Three executions, one per requirement.' },
  redundant: { release: 'Payments 2.6', title: 'Redundant', description: 'Two executions, each covering every requirement.' },
  failing: { release: 'Payments 2.7-rc', title: 'Failing test', description: 'One audit test fails at the target revision.' },
};

/** The revision that every sample and starter file was recorded for (checked by tests/unit/sample.test.ts). */
export const SAMPLE_REVISION = '803c8743c1d676dba88a1e843a85dad93e8dcca5';

/** resolver 'kit', payload { sampleId, requirementKeys: [auth, payments, audit] } */
export type KitResponse =
  | { ok: true; targetRevision: string; files: { filename: string; content: string }[] }
  | ErrorResponse;
