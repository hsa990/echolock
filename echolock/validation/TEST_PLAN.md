# ECHOLOCK Phase 0 — Test plan

Status vocabulary for every test in the validation report: **PASS** (executed, met criteria), **FAIL**
(executed, did not meet criteria), **BLOCKED** (prerequisite unavailable), **NOT RUN** (not executed).

## 1. What is under test

1. The deterministic engine (`src/engine`): parsing, normalisation, evaluation, withdrawal, metrics, findings, remediation.
2. The evidence generator (`demo/evidence-generator`) driven by a real test runner (`node:test`) over the demo payment service.
3. The Forge adapter and resolver (`src/adapters`, `src/resolver`): Jira request handling, pagination, budgets, error mapping.
4. The live Forge integration on a Jira Cloud development site (BLOCKED until the Forge CLI is authenticated).

## 2. Policy v2 (the rules the fixtures encode)

Policy id `fail-dominant/v2`: *a requirement is supported when at least one usable evidence unit references it
**and no failing evidence at the target revision references it**.*

History: Phase 0 started with `positive-evidence/v1` (usable support only). Real scenario G showed v1 reporting PASS
for a requirement while one of its mapped tests failed, so v2 was adopted on 2026-12-16 (see VALIDATION_REPORT §5).
The v2 fixture changes were committed before the engine change.

### 2.1 Evidence unit state (first matching rule wins)

| # | Condition | State |
|---|-----------|-------|
| 1 | Manifest has contradictory metadata (finishedAt < startedAt; a record executedAt outside [startedAt, finishedAt]; any timestamp later than evaluatedAt + 5 min; duplicate evidenceId; same testId with two different results in one manifest) | uncertain `CONTRADICTORY_METADATA` |
| 2 | Producer namespace missing, execution ID missing, or provenanceStatus `unknown` | uncertain `UNRESOLVED_PROVENANCE` |
| 3 | Scope has no target revision, or manifest has no subject revision | uncertain `REVISION_UNCHECKED` |
| 4 | Manifest revision ≠ target revision | not usable `STALE` |
| 5 | Result failed / error / skipped | not usable `FAILED` / `ERROR` / `SKIPPED` |
| 6 | Among units that reached rule 5 or 7, the same testId at the same revision has both a passed and a failed/error result | uncertain `RESULT_CONFLICT` (both sides) |
| 7 | Otherwise | usable |

Result conflicts (rule 6) are computed **once over the baseline evidence set** and stay fixed during
withdrawal: withdrawing an origin removes support; it does not erase a known contradiction. This keeps
origin withdrawal monotone (it can never improve a requirement's status).

### 2.2 Normalisation

- **Exact bytes**: attachments with identical SHA-256 are one artifact. The canonical copy is the smallest
  `issueKey/attachmentId` (string order); others raise `DUPLICATE_ARTIFACT` and contribute nothing.
- **Origin** = `producerNamespace#executionId`. Different artifacts with the same origin are one origin group
  (`SHARED_ORIGIN_ARTIFACTS` when ≥2 distinct artifacts).
- **Unit de-duplication**: units with the same origin set, testId, revision and result are merged.
- **Provenance conflict**: when ≥2 canonical manifests declare the same `sourceArtifact.digest` with different
  resolved origins, their units are attributed to the union of those origins (withdrawing ANY of them removes
  the unit — conservative de-duplication) and `PROVENANCE_CONFLICT` is raised.
- A manifest that claims `authenticated` is treated as `declared` (`AUTHENTICATION_CLAIM_UNVERIFIED`).
- Missing origin identifiers are never inferred from other manifests.

### 2.3 Requirement status

For each requirement in scope, over units not withdrawn:
1. any usable unit → **PASS**;
2. else any uncertain unit → **UNKNOWN**;
3. else scan incomplete → **UNKNOWN**;
4. else → **FAIL**.

Then the **failure ceiling** (v2), computed once over the baseline evidence set and held fixed during withdrawal:
- **FAIL ceiling** — some `failed`/`error` unit referencing the requirement has a resolved origin, consistent
  metadata and the target revision, and is not part of a result conflict. Status becomes FAIL (reason `FAILING_EVIDENCE`).
- **UNKNOWN ceiling** — otherwise, some `failed`/`error` unit referencing the requirement is uncertain (result
  conflict, unresolved provenance, unchecked revision or contradictory metadata). Status is at most UNKNOWN
  (reason `POSSIBLE_FAILING_EVIDENCE`).
- Failures at another revision (stale) and skipped tests set no ceiling.

Final status = the lower of (steps 1–4 over live units, ceiling) in the order FAIL < UNKNOWN < PASS. Both parts can
only fall when units are withdrawn, so origin withdrawal stays monotone. Withdrawing the origin that produced a
failure does not hide the failure.

The scan is incomplete if the adapter says so **or** any in-scope attachment has a non-`ok` fetch status other
than `too_large` (the engine does not trust an inconsistent access report). Rejected inputs (invalid or
over-size manifests) are not evidence and do not make the scan incomplete; they raise `INVALID_MANIFEST`.

### 2.4 Evidence Fault Injection metrics

- Withdrawing origin *o* excludes every unit whose origin set contains *o*. Unresolved units have no origin and are never withdrawn.
- Blast radius(*o*) = baseline-PASS requirements that become FAIL (`toFail`) or UNKNOWN (`toUnknown`); percent = count / baseline PASS.
- N−1 resilience = 100 − max blast-radius percent. Reported with baseline coverage. **Unavailable** when there are no baseline PASS requirements or no resolved origins.
- Resilience is a deterministic coverage measure under one failure dimension (recorded execution origin). It is not a probability, not a safety claim and not a compliance claim.

### 2.5 Findings (target formats)

| Code | Target | Rule |
|------|--------|------|
| INVALID_MANIFEST | `att:ISSUE/ID` | manifest-named attachment rejected (size, UTF-8, JSON, schema) |
| DUPLICATE_ARTIFACT | `att:ISSUE/ID` | non-canonical exact-byte copy |
| SHARED_ORIGIN_ARTIFACTS | `origin:NS#EXEC` | ≥2 distinct valid artifacts from one origin |
| PROVENANCE_CONFLICT | `digest:sha256:…` | same declared source digest, different resolved origins |
| UNRESOLVED_PROVENANCE | `att:ISSUE/ID` | rule 2 applies to the manifest |
| AUTHENTICATION_CLAIM_UNVERIFIED | `att:ISSUE/ID` | manifest claims `authenticated` |
| CONTRADICTORY_METADATA | `att:ISSUE/ID` | rule 1 applies to the manifest |
| STALE_EVIDENCE | `att:ISSUE/ID` | manifest revision ≠ target |
| FAILED_EVIDENCE | `att:ISSUE/ID#testId` | a failed/error record (canonical attachment) |
| RESULT_CONFLICT | `test:testId` | rule 6 |
| REVISION_UNCHECKED | `scope` or `att:ISSUE/ID` | no target revision / manifest without revision |
| UNMAPPED_REQUIREMENT | `ref:KEY` | a valid manifest references a key not in scope |
| NO_EVIDENCE | `KEY` | requirement has zero units at baseline |
| SCAN_INCOMPLETE | `scope` | scan incomplete (see 2.3) |
| SINGLE_ORIGIN_DEPENDENCY | `KEY` | baseline PASS requirement lost by withdrawing some single origin |
| CRITICAL_ORIGIN | `origin:NS#EXEC` | origin whose withdrawal has blast radius ≥ 1 |

## 3. Test suites

| Suite | Location | Covers |
|-------|----------|--------|
| Unit | `tests/unit` | safe JSON, schema, fingerprinting, normalisation, evaluation, withdrawal, metrics, monotonicity (property-style), determinism, restoration |
| Integration | `tests/integration` | all fixture scenarios end-to-end; real generator manifests (scenarios A–H) through the engine; adapter with a mocked Jira (pagination, 401/403/404/429/5xx, budgets) |
| Security | `tests/security` | prototype pollution, size limits, deep nesting, markup in identifiers, authentication spoofing, no write methods in adapter, tenant/user isolation of the resolver, no egress in manifest |
| Performance | `tests/performance` | 100 requirements × 500 records < 1 s locally; stress 1000 × 20000 |
| Benchmark | `tests/benchmark` | precision/recall per finding code over ≥ 24 predefined scenarios; comparison with reference methods |

## 4. Reference methods (for the benchmark comparison)

1. **Completion count** — requirement "supported" if its Jira status category is `done` (fixtures default: all done, i.e. what a release dashboard shows).
2. **Evidence presence** — supported if any attachment/record references it, regardless of result, revision or provenance.
3. **Freshness** — supported if any *passed* record at the target revision references it (ignores provenance, duplicates and origin concentration).

Each reference is scored on (a) false PASS against the policy ground truth and (b) ability to emit the
origin-concentration findings (`CRITICAL_ORIGIN`, `SINGLE_ORIGIN_DEPENDENCY`). Because ground truth *is* the
documented policy, this comparison shows what the extra mechanism detects; it does not prove real-world value.

## 5. Acceptance targets (from the Phase 0 brief)

- All required correctness tests pass; zero security-critical false PASS; zero unauthorised disclosure.
- ≥ 95 % precision and recall on the predefined finding benchmark.
- < 1 s local engine time for 100 requirements and 500 evidence records.
- < 15 s for a small live Jira release scan (live; BLOCKED without a Forge login).
- No external AI API, no destructive operations.
