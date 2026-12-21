/** Shared resolver plumbing: strict payloads, Forge context checks and the error shape. */
import type { z } from 'zod';
import { EngineInputError } from '../engine';
import type { ErrorResponse } from '../contracts';
import { PROJECT_KEY_RE, ReleaseNotFoundError } from '../adapters/jira';

export interface ForgeLikeContext {
  accountId?: string;
  cloudId?: string;
  extension?: { project?: { id?: string | number; key?: string }; type?: string };
}
export interface ResolverRequest {
  payload: unknown;
  context: ForgeLikeContext;
}

/** An expected refusal, returned to the client as {code, message, fieldErrors, requestId}. */
export class Refusal extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export function requireUser(context: ForgeLikeContext): void {
  if (!context?.accountId) throw new Refusal('NO_USER_CONTEXT', 'ECHOLOCK needs a signed-in Jira user.');
}

export function requireProject(context: ForgeLikeContext): { key: string; id: string | null } {
  requireUser(context);
  const project = context.extension?.project;
  if (typeof project?.key !== 'string' || !PROJECT_KEY_RE.test(project.key)) {
    throw new Refusal('NO_PROJECT_CONTEXT', 'Open ECHOLOCK from a Jira project page.');
  }
  return { key: project.key, id: project.id === undefined || project.id === null ? null : String(project.id) };
}

/** Forge must see its own consent error, otherwise it cannot show the user the consent screen. */
const isConsentError = (e: any): boolean => e?.name === 'NEEDS_AUTHENTICATION_ERR' || e?.code === 'NEEDS_AUTHENTICATION_ERR';

/** Wraps resolver logic with payload validation and error mapping. Logs only the request id and the error name. */
export function defineHandler<S extends z.ZodTypeAny, R>(
  deps: { requestId(): string },
  schema: S,
  accepted: string,
  run: (payload: z.infer<S>, context: ForgeLikeContext) => R | Promise<R>,
) {
  return async (req: ResolverRequest): Promise<R | ErrorResponse> => {
    const requestId = deps.requestId();
    const fail = (code: string, message: string, fieldErrors?: Record<string, string>): ErrorResponse => ({
      ok: false,
      error: { code, message, ...(fieldErrors ? { fieldErrors } : {}), requestId },
    });
    const parsed = schema.safeParse(req.payload ?? {});
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const i of parsed.error.issues) fieldErrors[i.path.join('.') || '(root)'] = i.code === 'unrecognized_keys' ? 'not accepted from the client' : i.message;
      return fail('INVALID_PAYLOAD', accepted, fieldErrors);
    }
    try {
      return await run(parsed.data, req.context);
    } catch (e) {
      if (isConsentError(e)) throw e;
      if (e instanceof ReleaseNotFoundError) return fail('RELEASE_NOT_FOUND', e.message);
      if (e instanceof Refusal || e instanceof EngineInputError) return fail(e.code, e.message);
      console.error(`echolock ${requestId} ${e instanceof Error ? e.name : 'unknown error'}`);
      return fail('INTERNAL', 'ECHOLOCK could not finish this request. Try again.');
    }
  };
}
