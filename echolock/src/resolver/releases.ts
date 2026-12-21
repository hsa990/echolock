/** Lists the context project's Jira versions as the current user, with the revision each one declares. */
import { z } from 'zod';
import type { ReleaseInfo, ReleasesResponse } from '../contracts';
import { Collector, RELEASE_ID_RE } from '../adapters/jira';
import { defineHandler, requireProject, type ResolverRequest } from './common';
import type { GatewayDeps } from './scan';

const DECLARATION_RE = /(?<![\w-])echolock-revision:/g;
const REVISION_RE = /(?<![\w-])echolock-revision:[ \t]*([0-9a-fA-F]{40})(?![\w-])/g;

/** The description is untrusted text: only a full SHA in the documented form is taken from it, and it is never returned. */
export function parseDeclaredRevision(description: unknown): Pick<ReleaseInfo, 'declaredRevision' | 'revisionProblem'> {
  const text = typeof description === 'string' ? description : '';
  const readable = [...text.matchAll(REVISION_RE)].map((m) => m[1]!.toLowerCase());
  const found = new Set(readable);
  const [only] = found;
  if (only === undefined) return { declaredRevision: null, revisionProblem: 'none_declared' };
  // A second declaration that cannot be read may be the newer one, so the readable one is not simply trusted.
  if (found.size > 1 || [...text.matchAll(DECLARATION_RE)].length > readable.length) return { declaredRevision: null, revisionProblem: 'ambiguous' };
  return { declaredRevision: only, revisionProblem: null };
}

function toReleaseInfo(v: any): ReleaseInfo | null {
  const id = String(v?.id ?? '');
  if (!RELEASE_ID_RE.test(id) || typeof v.name !== 'string') return null;
  return {
    id,
    name: v.name.slice(0, 255),
    released: v.released === true,
    archived: v.archived === true,
    releaseDate: typeof v.releaseDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v.releaseDate) ? v.releaseDate : null,
    ...parseDeclaredRevision(v.description),
  };
}

export function createReleasesHandler(deps: GatewayDeps): (req: ResolverRequest) => Promise<ReleasesResponse> {
  return defineHandler(deps, z.object({}).strict(), 'No input is accepted.', async (_payload, context): Promise<ReleasesResponse> => {
    const { key } = requireProject(context);
    const { versions, complete } = await new Collector(deps.gatewayFor(context), deps.budget, deps.clock).versions(key);
    const releases = new Map<string, ReleaseInfo>();
    for (const v of versions) {
      const info = toReleaseInfo(v);
      if (info) releases.set(info.id, info);
    }
    return { ok: true, projectKey: key, releases: [...releases.values()], complete };
  });
}
