/** Sample analysis and downloadable kit. These handlers have no gateway, so they cannot call Jira. */
import { z } from 'zod';
import { SAMPLE_IDS, type KitResponse, type ScanResponse } from '../contracts';
import type { Hasher } from '../engine/types';
import { buildKit, runSample } from '../sample';
import { ISSUE_KEY_RE } from '../schemas/evidence-v1';
import { defineHandler, requireUser, type ResolverRequest } from './common';

const SamplePayload = z.object({ sampleId: z.enum(SAMPLE_IDS) }).strict();
const KitPayload = z
  .object({
    sampleId: z.enum(SAMPLE_IDS),
    requirementKeys: z
      .array(z.string().regex(ISSUE_KEY_RE, 'must be a Jira issue key'))
      .length(3)
      .refine((keys) => new Set(keys).size === keys.length, 'keys must be distinct'),
  })
  .strict();

export function createSampleHandler(deps: { hasher: Hasher; now(): Date; requestId(): string }): (req: ResolverRequest) => Promise<ScanResponse> {
  return defineHandler(deps, SamplePayload, 'Only a known sampleId is accepted.', ({ sampleId }) => runSample(sampleId, deps.hasher, deps.now()));
}

export function createKitHandler(deps: { requestId(): string }): (req: ResolverRequest) => Promise<KitResponse> {
  return defineHandler(deps, KitPayload, 'Only a known sampleId and three different Jira issue keys are accepted.', ({ sampleId, requirementKeys }, context) => {
    requireUser(context);
    return buildKit(sampleId, requirementKeys);
  });
}
