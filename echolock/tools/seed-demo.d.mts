import type { EvidenceManifestV1 } from '../src/schemas/evidence-v1';

export type Request = (method: string, path: string, body?: { json?: unknown; form?: FormData }) => Promise<any>;
export interface PlannedRelease {
  name: string;
  description: string;
  evidenceSummary: string;
  files: { filename: string; manifest: EvidenceManifestV1 }[];
}
export const REQUIREMENTS: { sourceKey: string; summary: string }[];
export function planSeed(evidenceDir?: string): PlannedRelease[];
export function remapManifest(manifest: EvidenceManifestV1, keyMap: Map<string, string>): EvidenceManifestV1;
export function parseSite(value: string): string;
export function createClient(options: { site: string; email: string; token: string; fetchImpl?: typeof fetch }): Request;
export function seed(options: { request: Request; projectKey: string; plan: PlannedRelease[]; log(line: string): void }): Promise<void>;
export function addEvidence(options: {
  request: Request;
  projectKey: string;
  releaseName: string;
  filename: string;
  manifest: EvidenceManifestV1;
  log(line: string): void;
}): Promise<void>;
export function main(argv: string[], env: Record<string, string | undefined>): Promise<number>;
