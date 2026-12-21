/**
 * Resolver logic, independent of Forge so it can be tested.
 * Tenant, user and project come ONLY from the Forge invocation context.
 * The client may send only a target revision and a release id, and the id is checked against the context project.
 */
import { z } from 'zod';
import { analyze } from '../engine';
import type { Hasher, ScanInput } from '../engine/types';
import type { ScanResponse, ScanView } from '../contracts';
import { collectProjectScan, RELEASE_ID_RE, type Budget, type Clock, type JiraGateway } from '../adapters/jira';
import { defineHandler, Refusal, requireProject, type ForgeLikeContext, type ResolverRequest } from './common';

export type { ScanResponse } from '../contracts';
export type { ForgeLikeContext } from './common';

export const ScanPayload = z
  .object({
    targetRevision: z.string().regex(/^[0-9a-f]{40}$/).nullable(),
    releaseId: z.string().regex(RELEASE_ID_RE).nullish(),
  })
  .strict();

/** Forge drops an invoke response over 5 MB, which the user would see as an unexplained failure. */
const MAX_RESPONSE_BYTES = 5_000_000;

export interface GatewayDeps {
  /** Must return a gateway acting AS THE CURRENT USER. Created per invocation: no shared state. */
  gatewayFor(context: ForgeLikeContext): JiraGateway;
  requestId(): string;
  budget?: Budget;
  clock?: Clock;
}
export interface ScanDeps extends GatewayDeps {
  hasher: Hasher;
  now(): Date;
}

function viewOf(input: ScanInput, release: ScanView['release']): ScanView {
  return {
    release,
    requirements: Object.fromEntries(input.requirements.map((r) => [r.key, { summary: r.summary ?? '', statusCategory: r.jiraStatusCategory ?? null }])),
    artifacts: Object.fromEntries(
      input.attachments.map(({ issueKey, attachmentId, filename, size, fetchStatus }) => [`${issueKey}/${attachmentId}`, { issueKey, filename, size, fetchStatus }]),
    ),
  };
}

export function createScanHandler(deps: ScanDeps): (req: ResolverRequest) => Promise<ScanResponse> {
  return defineHandler(
    deps,
    ScanPayload,
    'Only targetRevision (a full 40-hex git SHA or null) and releaseId (a Jira version id or null) are accepted.',
    async ({ targetRevision, releaseId }, context): Promise<ScanResponse> => {
      const project = requireProject(context);
      const { input, release, stats } = await collectProjectScan(deps.gatewayFor(context), {
        projectKey: project.key,
        projectId: project.id,
        releaseId: releaseId ?? null,
        targetRevision,
        evaluatedAt: deps.now().toISOString(),
        budget: deps.budget,
        clock: deps.clock,
      });
      const t0 = performance.now();
      const analysis = analyze(input, deps.hasher);
      const engineMs = Math.round((performance.now() - t0) * 10) / 10;
      const response: ScanResponse = { ok: true, mode: 'live', analysis, view: viewOf(input, release), stats: { ...stats, engineMs } };
      if (new TextEncoder().encode(JSON.stringify(response)).byteLength > MAX_RESPONSE_BYTES) {
        throw new Refusal('RESULT_TOO_LARGE', 'The result for this scope is too large for Jira to return. Choose a release with less evidence.');
      }
      return response;
    },
  );
}
