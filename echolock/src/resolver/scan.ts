/**
 * Resolver logic, independent of Forge so it can be tested.
 * Tenant, user and project come ONLY from the Forge invocation context.
 * The client may send only a target revision.
 */
import { z } from 'zod';
import { analyze, EngineInputError } from '../engine';
import type { Analysis, Hasher } from '../engine/types';
import { collectProjectScan, type Budget, type Clock, type CollectStats, type JiraGateway } from '../adapters/jira';

export const ScanPayload = z
  .object({ targetRevision: z.string().regex(/^[0-9a-f]{40}$/).nullable() })
  .strict();

export interface ForgeLikeContext {
  accountId?: string;
  cloudId?: string;
  extension?: { project?: { key?: string }; type?: string };
}

export type ScanResponse =
  | { ok: true; analysis: Analysis; stats: CollectStats & { engineMs: number } }
  | { ok: false; error: { code: string; message: string; fieldErrors?: Record<string, string>; requestId: string } };

export interface ScanDeps {
  /** Must return a gateway acting AS THE CURRENT USER. Created per invocation: no shared state. */
  gatewayFor(context: ForgeLikeContext): JiraGateway;
  hasher: Hasher;
  now(): Date;
  requestId(): string;
  budget?: Budget;
  clock?: Clock;
}

export function createScanHandler(deps: ScanDeps) {
  return async function scan(req: { payload: unknown; context: ForgeLikeContext }): Promise<ScanResponse> {
    const requestId = deps.requestId();
    const fail = (code: string, message: string, fieldErrors?: Record<string, string>): ScanResponse => ({
      ok: false,
      error: { code, message, ...(fieldErrors ? { fieldErrors } : {}), requestId },
    });

    const parsed = ScanPayload.safeParse(req.payload ?? {});
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const i of parsed.error.issues) fieldErrors[i.path.join('.') || '(root)'] = i.code === 'unrecognized_keys' ? 'not accepted from the client' : i.message;
      return fail('INVALID_PAYLOAD', 'Only targetRevision (a full 40-hex git SHA or null) is accepted.', fieldErrors);
    }
    const projectKey = req.context?.extension?.project?.key;
    if (!req.context?.accountId) return fail('NO_USER_CONTEXT', 'ECHOLOCK needs a signed-in Jira user.');
    if (typeof projectKey !== 'string' || !/^[A-Z][A-Z0-9_]{0,9}$/.test(projectKey)) {
      return fail('NO_PROJECT_CONTEXT', 'Open ECHOLOCK from a Jira project page.');
    }

    const evaluatedAt = deps.now().toISOString();
    const { input, stats } = await collectProjectScan(deps.gatewayFor(req.context), {
      projectKey,
      targetRevision: parsed.data.targetRevision,
      evaluatedAt,
      ...(deps.budget ? { budget: deps.budget } : {}),
      ...(deps.clock ? { clock: deps.clock } : {}),
    });
    const t0 = performance.now();
    try {
      const analysis = analyze(input, deps.hasher);
      return { ok: true, analysis, stats: { ...stats, engineMs: Math.round((performance.now() - t0) * 10) / 10 } };
    } catch (e) {
      if (e instanceof EngineInputError) return fail(e.code, e.message);
      throw e;
    }
  };
}
