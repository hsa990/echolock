/**
 * ECHOLOCK evidence manifest schema, version 1.
 *
 * A manifest is a small JSON file (`*.echolock.json`) attached to a Jira work item.
 * It records the results of ONE recorded execution (one producer namespace + one
 * execution ID) of a test suite against ONE subject revision.
 *
 * Provenance vocabulary (deliberately conservative):
 *  - "declared":      the manifest says where it came from. Nobody verified it.
 *  - "authenticated": provenance verified cryptographically (signature / attestation).
 *                     Phase 0 has NO verifier, so a manifest that *claims* "authenticated"
 *                     is downgraded to "declared" and a finding is raised.
 *  - "unknown":       no usable origin information.
 *
 * Different origin IDs do NOT imply statistical or organisational independence.
 * The only resilience dimension modelled in Phase 0 is the recorded execution origin.
 */
import { z } from 'zod';

export const SCHEMA_VERSION = 'echolock.evidence/v1' as const;

/** Hard limits applied before and during parsing. */
export const LIMITS = {
  maxManifestBytes: 512 * 1024,
  maxRecordsPerManifest: 2000,
  maxRequirementsPerRecord: 50,
  maxJsonDepth: 12,
  maxStringLength: 512,
  maxWarningsPerManifest: 100,
  maxAttachmentsPerScan: 200,
  maxTotalRecordsPerScan: 20000,
  maxRequirementsPerScan: 1000,
  /** Clock skew tolerated between an execution timestamp and the evaluation time. */
  futureSkewMs: 5 * 60 * 1000,
} as const;

/** Jira issue key, e.g. PAY-12. Used for explicit requirement identifiers. */
export const ISSUE_KEY_RE = /^[A-Z][A-Z0-9_]{0,9}-[1-9][0-9]{0,8}$/;
/** Full 40-hex git commit SHA. Abbreviated SHAs are rejected (ambiguous). */
export const GIT_SHA_RE = /^[0-9a-f]{40}$/;
/** sha256:<64 hex>. */
export const DIGEST_RE = /^sha256:[0-9a-f]{64}$/;
/** Namespace / ID charset: no whitespace, no control characters, no markup. */
const IDENT_RE = /^[A-Za-z0-9._:/@+-]{1,200}$/;
/** RFC 3339 UTC timestamp with Z suffix. */
const UTC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?Z$/;

const boundedText = z.string().max(LIMITS.maxStringLength);
const ident = z.string().regex(IDENT_RE, 'invalid identifier characters or length');
const utc = z
  .string()
  .regex(UTC_RE, 'timestamp must be RFC 3339 UTC with Z suffix')
  .refine((s) => !Number.isNaN(Date.parse(s)), 'unparseable timestamp');

export const TestResult = z.enum(['passed', 'failed', 'error', 'skipped']);
export const OriginType = z.enum(['ci-run', 'local-run', 'manual', 'unknown']);
export const ProvenanceStatus = z.enum(['declared', 'authenticated', 'unknown']);
export const Environment = z.enum(['controlled-test', 'ci', 'unspecified']);

export const EvidenceRecordV1 = z
  .object({
    evidenceId: ident,
    testId: z.string().min(1).max(LIMITS.maxStringLength),
    result: TestResult,
    executedAt: utc,
    requirements: z
      .array(z.string().regex(ISSUE_KEY_RE, 'requirement must be a Jira issue key'))
      .max(LIMITS.maxRequirementsPerRecord),
    durationMs: z.number().int().nonnegative().max(86_400_000).optional(),
  })
  .strict();

export const EvidenceManifestV1 = z
  .object({
    schemaVersion: z.literal(SCHEMA_VERSION),
    manifestId: ident,
    environment: Environment,
    producer: z
      .object({
        /** Recorded producer namespace, e.g. "ci:github/acme/payments". null = unknown. */
        namespace: ident.nullable().optional(),
        tool: boundedText.optional(),
        toolVersion: boundedText.optional(),
      })
      .strict(),
    execution: z
      .object({
        /** Recorded execution ID, e.g. a CI run ID. null = unknown. */
        id: ident.nullable().optional(),
        originType: OriginType,
        provenanceStatus: ProvenanceStatus,
        startedAt: utc,
        finishedAt: utc,
      })
      .strict(),
    subject: z
      .object({
        repository: boundedText.optional(),
        revision: z.string().regex(GIT_SHA_RE, 'revision must be a full 40-hex git SHA').nullable(),
        artifactDigest: z.string().regex(DIGEST_RE).nullable().optional(),
      })
      .strict(),
    /** The raw runner output this manifest was derived from (declared, not verified). */
    sourceArtifact: z
      .object({ name: boundedText, digest: z.string().regex(DIGEST_RE) })
      .strict()
      .nullable()
      .optional(),
    records: z.array(EvidenceRecordV1).min(1).max(LIMITS.maxRecordsPerManifest),
    parserWarnings: z.array(boundedText).max(LIMITS.maxWarningsPerManifest).default([]),
    limitations: z.array(boundedText).max(LIMITS.maxWarningsPerManifest).default([]),
  })
  .strict();

export type EvidenceManifestV1 = z.infer<typeof EvidenceManifestV1>;
export type EvidenceRecordV1 = z.infer<typeof EvidenceRecordV1>;
export type TestResult = z.infer<typeof TestResult>;

/**
 * Attachments are only treated as manifests when named like this. Text may follow ".echolock" after a space, "(", "-"
 * or "_", because Jira and browsers rename a second file with the same name to "run.echolock (1).json".
 */
export const MANIFEST_FILENAME_RE = /\.echolock(?:[ (_-][^.]*)?\.json$/i;
