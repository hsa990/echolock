# ECHOLOCK Phase 0 — Architecture

```
Jira Cloud (user's permissions)                     Forge (Atlassian-hosted, no egress)
┌──────────────────────────────┐   asUser()   ┌───────────────────────────────────────────────┐
│ issues labelled               │◄────────────│ src/resolver/index.ts  (only file using @forge/api)
│   echolock-requirement        │  read-only  │   └─ createScanHandler  src/resolver/scan.ts   │
│ issues with *.echolock.json   │             │        • tenant/user/project from Forge context │
│   attachments                 │             │        • payload: revision, releaseId (strict)  │
└──────────────────────────────┘             │   └─ collectProjectScan src/adapters/jira.ts    │
                                              │        • 4 read ops: search, attachment,        │
                                              │          project versions, version              │
                                              │        • pagination, budgets, retries, timeouts │
                                              │   └─ analyze()          src/engine/ (pure)      │
                                              └───────────────▲───────────────────────────────┘
                                                              │ invoke('scan')
                                              ┌───────────────┴───────────────────────────────┐
                                              │ Custom UI (React) static/app          │
                                              │  jira:projectPage — summary, origins, withdraw, │
                                              │  before/after, findings, remediation, limits    │
                                              └───────────────────────────────────────────────┘
```

## Layers

| Layer | Path | Depends on | Notes |
|---|---|---|---|
| Schema | `src/schemas/evidence-v1.ts` | zod | Strict manifest schema v1 and limits. Unknown fields rejected. |
| Engine | `src/engine/` | schema only | Pure, deterministic, no I/O, no clock (evaluatedAt injected), hasher injected. Runs in Node and the browser. |
| Adapter | `src/adapters/jira.ts`, `node-hasher.ts` | engine types | Read-only gateway interface; mocked in tests. |
| Resolver | `src/resolver/scan.ts`, `index.ts` | adapter, engine, @forge/* | Testable core + thin Forge binding. Stateless per invocation. |
| UI | `static/app/` | @forge/bridge, React | Production build → `build/` (Forge resource). `--mode preview-local` swaps the bridge for an in-browser mock that runs the real engine on generated evidence; never deployed. |
| Demo | `demo/payment-service`, `demo/evidence-generator` | node:test | Real executions → real manifests (controlled test environment). |

No separate backend service, no database, no storage scope (nothing is persisted), no external calls.

## Engine pipeline (`src/engine/analyze.ts`)

1. **validateInput** — target revision (40-hex or null), requirement keys, limits.
2. **normalize** — per attachment: fetch status → size limit → SHA-256 over exact bytes → byte-duplicate check →
   strict parse (UTF-8, depth, prototype keys, schema) → origin resolution (`namespace#executionId`; missing → unresolved)
   → contradiction checks → provenance-conflict union by declared source digest → evidence units (rules 1–5) →
   unit de-duplication → baseline result conflicts (rule 6).
3. **evaluate(requirements, units, complete, excludedOrigins)** — PASS / UNKNOWN / FAIL per TEST_PLAN §2.3, then the
   policy v2 failure ceilings (`failureCeilings`, computed once from the baseline units and held fixed).
4. **simulateWithdrawal** — evaluate with one origin excluded; transitions split into `toFail` / `toUnknown`.
5. **analyze** — baseline, every single-origin withdrawal, N−1 resilience (or *unavailable*), findings, remediation,
   limitations. All arrays sorted by code-point order → byte-identical output for identical input.

Complexity: O(origins × units) for the sweep. Measured 16.7 ms median for 100 requirements × 500 records and
~1.1 s for 1000 × 20 000 (`results/performance.json`).

## Simulation and restore

All single-origin withdrawals are computed by the engine in the same resolver call. The UI selects one (simulate)
or clears the selection (restore). Nothing is written anywhere; restore is a UI state change back to the baseline
object, which the engine never mutates (tested).

## Data contract

`echolock.evidence/v1` (see `src/schemas/evidence-v1.ts`): schemaVersion, manifestId, environment, producer
{namespace, tool, toolVersion}, execution {id, originType, provenanceStatus, startedAt, finishedAt}, subject
{repository, revision, artifactDigest}, sourceArtifact {name, digest}, records[{evidenceId, testId, result,
executedAt, requirements[], durationMs}], parserWarnings[], limitations[]. Jira issue ID, attachment ID and the
artifact SHA-256 are added by the adapter/engine, not trusted from the file.

## Known architectural limits

- Requirements = issues labelled `echolock-requirement` in the chosen release (Fix version) or the whole project;
  evidence = `*.echolock.json` attachments on any issue in the same scope.
- Target revision is read from the release description (`echolock-revision: <sha>`) or typed per scan; not stored.
- Requirements the user cannot see are absent, not reported (Jira does not reveal them).
- Engine runs in the resolver (25 s limit, 5 MB response). Moving it to the browser is possible (pure engine,
  verified sync SHA-256) if live latency requires it.
- Only `jira:projectPage` is declared; the issue panel was deferred to keep the spike minimal.
