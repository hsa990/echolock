import type { EvidenceManifestV1 } from '../src/schemas/evidence-v1';

export const LIMITS: {
  maxManifestBytes: number;
  maxRecordsPerManifest: number;
  maxRequirementsPerRecord: number;
  maxStringLength: number;
  maxWarningsPerManifest: number;
};
export const MAX_XML_BYTES: number;
export interface XmlElement {
  name: string;
  attrs: Map<string, string>;
  children: XmlElement[];
}
export function parseXml(bytes: Uint8Array): XmlElement;
export function bracketedKeys(text: string, projects?: string[] | null): string[];
export function provenanceFromEnv(env: Record<string, string | undefined>): {
  namespace: string | null;
  executionId: string | null;
  revision: string | null;
  repository: string | null;
  mergeCommit: boolean;
};
export function convertJUnit(input: {
  xml: Uint8Array;
  fileName: string;
  mtimeMs: number;
  map?: Record<string, unknown>;
  projects?: string[] | null;
  namespace?: string | null;
  executionId?: string | null;
  revision?: string | null;
  repository?: string | null;
  originType?: string;
  environment?: string;
}): { manifest: EvidenceManifestV1; warnings: string[] };
export function serialize(manifest: unknown): string;
export function main(argv: string[], env: Record<string, string | undefined>): number;
