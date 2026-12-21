import { invoke } from '@forge/bridge';
import type { KitResponse, ReleasesResponse, SampleId, ScanResponse } from '../../../src/contracts';

async function call<T>(name: string, payload: Record<string, unknown>): Promise<T> {
  try {
    return (await invoke(name, payload)) as T;
  } catch (e) {
    const message = e instanceof Error && e.message ? e.message.slice(0, 300) : 'The request did not complete.';
    return { ok: false, error: { code: 'REQUEST_FAILED', message, requestId: 'none' } } as T;
  }
}

export const api = {
  releases: () => call<ReleasesResponse>('releases', {}),
  scan: (releaseId: string | null, targetRevision: string | null) => call<ScanResponse>('scan', { targetRevision, releaseId }),
  sample: (sampleId: SampleId) => call<ScanResponse>('sample', { sampleId }),
  kit: (sampleId: SampleId, requirementKeys: string[]) => call<KitResponse>('kit', { sampleId, requirementKeys }),
};
