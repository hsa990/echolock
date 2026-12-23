# ECHOLOCK Phase 0 — Validation report

> Phase 0 record, 16 December 2026, kept as written. `static/validation-ui` is now `static/app`. See the
> [README](../README.md) for the current state.
> Items marked BLOCKED here for lack of a login or site were later tried: see [LIVE_VALIDATION.md](LIVE_VALIDATION.md).

Date: 2026-12-16 · Environment: macOS arm64, Node v26.14.0, npm 11.21.3 · Repo: `CODEGEIST/` (git; see history)
Status vocabulary: **PASS** executed and met criteria · **FAIL** executed and did not · **BLOCKED** prerequisite
unavailable · **NOT RUN** not executed.

## 1. Environment inspection (brief §4)

| Item | Result | Evidence |
|---|---|---|
| Repository | `CODEGEIST/` was empty and not a git repo; initialised; no other repository touched | `git log` |
| Node / npm | v26.14.0 / 11.21.3 | `node -v`, `npm -v` |
| Forge CLI | Not installed globally. Installed locally `@forge/cli@16.1.0` (devDependency). CLI warns: "Forge CLI supports Node.js 22.x or 24.x" | `npx forge --version` |
| Forge authentication | **Not logged in** | `npx forge whoami` → "Error: Not logged in. Run forge login, or set the FORGE_EMAIL and FORGE_API_TOKEN environment variables…" |
| Jira development sites | **Unknown / none available to the agent** | requires a human Atlassian login |
| Can install/distribute | **BLOCKED** (needs login, `forge register`, a site) | — |
| Jira APIs and permissions | Verified from current docs only (`research/FORGE_DOCS_REVIEW.md`); not exercised live | — |

## 2. What was built

| Deliverable (brief §17) | Path | State |
|---|---|---|
| 1. Executable deterministic engine | `src/engine/` | Done |
| 2. Real demo test suite + evidence generator | `demo/payment-service/`, `demo/evidence-generator/` | Done (node:test, 12 tests) |
| 3. Documented evidence schema | `src/schemas/evidence-v1.ts`, `ARCHITECTURE.md` | Done |
| 4. Minimal Forge proof of concept | `manifest.yml`, `src/resolver/`, `src/adapters/jira.ts`, `static/validation-ui/` | Code done; **not deployed** (BLOCKED) |
| 5. Automated tests + independently defined fixtures | `tests/`, `fixtures/scenarios/` (32), `fixtures/evidence/generated/` (A–H) | Done — fixtures predefined but **not independent of the author** (see §6) |
| 6. Competitor research | `research/COMPETITORS.md`, `RESEARCH.md` | Done (public sources) |
| 7. Architecture | `ARCHITECTURE.md` | Done |
| 8. Threat model | `THREAT_MODEL.md` | Done |
| 9. Benchmark + performance | `results/benchmark.json`, `results/performance.json` | Done (local) |
| 10. Validation report | this file | Done |
| 11. Reproduction instructions | `../README.md` | Done |
| 12. Go/no-go decision | `DECISION.md` | Done |

Order of work is visible in git: schema + policy + all 32 fixture expectations were committed (`e05fca0`) **before**
any engine code (`852f4b1`).

The repository history was rewritten on 23 December 2026 to clean up commit messages and drop two local settings files.
Commit order, authors and dates did not change, but every commit ID did. Recorded evidence was not edited, so it keeps
the original revision IDs:

| Revision in the evidence | Same commit today |
|---|---|
| `49dea1b130f6` | `4852b0fb73c3` |
| `5e778ba8047b` | `aa2cb37a4bc8` |
| `803c8743c1d6` | `8265342fda59` |

## 3. Test results

Command: `npm test` (Vitest 3.2.7) → **11 files, 268 tests, 268 passed, 0 failed** (`results/test-run.txt`).
Demo service: `node --test test/` → **12 passed, 0 failed** (`results/demo-tests.txt`).
Typecheck: `npx tsc --noEmit` → clean. Mutation check: flipping one fixture expectation fails 1 test; disabling
the provenance-conflict rule fails 4 S13 tests; disabling the v2 failure ceiling fails 15 tests; letting a
withdrawal recompute (and so hide) failures fails 3 tests (all reverted).

### 3.1 Required coverage (brief §13)

| Requirement | Status | Evidence |
|---|---|---|
| Valid manifest parsing | PASS | `safe-json-schema.test.ts`; all generated manifests parse |
| Invalid manifest rejection | PASS | 11 schema tests; S18 (malformed), S19 (unknown field, wrong version, short SHA) |
| Exact-byte duplicates | PASS | S04, S28, generated D |
| Common recorded origin grouping | PASS | S05, S06, generated E, "re-serialised copies" unit test |
| Conflicting provenance | PASS | S13, generated H |
| Missing provenance | PASS | S11, S12, S14, generated H |
| Stale revision | PASS | S07, S08, generated F (real run at previous commit via git worktree) |
| Failed evidence | PASS (policy v2, §5) | S09, S10, S29, S33–S36, generated G; property test over 400 random scenarios and every withdrawal |
| Concentrated evidence | PASS | S01, generated A |
| Distributed evidence | PASS | S02, generated B |
| Redundant evidence | PASS | S03, generated C |
| Zero supported requirements | PASS | S16 (no evidence), S17 (no requirements) |
| Unauthorized Jira records | PASS (mock) · BLOCKED (live) | `resolver-security.test.ts` |
| API failures and incomplete scans | PASS (mock) · BLOCKED (live) | `jira-adapter.test.ts`: 401/403/404/500/503, 429 retry + give-up, timeout, page cap, request budget, partial pages |
| Repeatability | PASS | byte-identical output ×50; order-independence ×50 |
| Restoration after simulation | PASS | unit test (no mutation of input/baseline/units) + UI preview (Restore clears column, banner and pressed state) |
| Input size restrictions | PASS | 512 KiB cap, 200-attachment cap, 2000 records/manifest, depth 12, 200 000-deep nesting rejected < 1 s |
| Tenant and user isolation | PASS (mock + static) · BLOCKED (second live site) | two fake sites × two users; strict payload; no storage |
| Scenario A: 3/3, worst 3/3, 0 % | PASS | S01 + generated A |
| Scenario B: 3/3, worst 1/3, ≈ 66.7 % | PASS | S02 + generated B (66.7) |
| Scenario C: 3/3, worst 0/3, 100 % | PASS | S03 + generated C |
| Monotonicity | PASS | 400 random scenarios × every single-origin withdrawal, 200 × random origin sets; 902 withdrawals, 544 transitions exercised (non-vacuous) |
| ≥ 24 predefined scenarios, expectations first | PASS | 36 scenarios; v1 set committed before the engine, v2 changes committed before the v2 engine change (`58892f8`) |

### 3.2 Acceptance targets (brief §14)

| Target | Status | Measured |
|---|---|---|
| All required correctness tests passing | PASS | 268/268 + 12/12 |
| Zero security-critical false PASS | PASS (after policy v2) | Was FAIL under v1 (real scenario G: PAY-3 PASS with a failing audit test). Under v2: 0 false PASS on 36 scenarios; generated G now gives PAY-3 FAIL; property test: no requirement is PASS while consistent failing evidence references it, at baseline or after any withdrawal (§5). |
| Zero unauthorized disclosures | PASS (mock) · BLOCKED (live) | hidden issue/attachment never appears in another user's result |
| ≥ 95 % precision and recall | PASS (with caveat §6) | 131 TP, 0 FP, 0 FN over 16 finding codes → 100 % / 100 % |
| < 1 s local engine, 100 req × 500 records | PASS | median 15–33.4 ms, max 30.9–68.2 ms across 6 recorded runs (latest in `results/performance.json`) |
| Stress 1000 req × 20 000 records (reported) | info | median 0.6–1.1 s, max ~1.9 s |
| < 15 s small live Jira release scan | **BLOCKED** | no Forge login / site |
| Zero external AI API requirements | PASS | static test: no fetch/URLs/LLM SDKs in engine, adapter, resolver |
| No destructive operations | PASS | static test: no `asApp`, no PUT/DELETE/PATCH, single POST to `/search/jql`; scope `read:jira-work` only |

### 3.3 Forge / live

| Step | Status | Notes |
|---|---|---|
| `forge lint` | BLOCKED | requires login ("Not logged in") |
| `forge register` / `deploy` / `install` | BLOCKED | requires login and a Jira site |
| Live scan latency, asUser consent flow, real 403/429 | BLOCKED | |
| Second site install + isolation | BLOCKED | |
| Production UI build (`vite build`) | PASS | `static/validation-ui/build` (Forge resource path) |
| UI in local preview, real engine in browser | PASS | `results/ui-preview-B-*.jpg`, `results/ui-preview-G-policy-v2.jpg` |
| Accessibility audit (axe) | NOT RUN | semantics checked by hand only: labelled input, `th scope`, `aria-pressed`, `aria-live`, status as dot + text |
| Rovo spike (brief §16) | NOT RUN | gated on live validation, which is blocked |
| Independent tester | NOT RUN | none available |

## 4. Benchmark and reference comparison (`results/benchmark.json`)

Ground truth = the hand-written fixture expectations (policy v2). Requirement statuses: 107 across 36 scenarios.

| Method | False PASS | False non-PASS | Agree |
|---|---|---|---|
| ECHOLOCK engine | **0** | 0 | 107 |
| Completion count (Jira status = done) | 41 | 0 | 66 |
| Evidence presence (any reference) | 32 | 0 | 75 |
| Freshness (passed at target revision) | 21 | 0 | 86 |

Origin-concentration findings (`CRITICAL_ORIGIN`, `SINGLE_ORIGIN_DEPENDENCY`): 84 expected; reference methods
detect 0 by construction (they have no notion of origin).

"Count attachments as sources" N−1 versus expected resilience: **wrong in 9 of 27** comparable scenarios — byte
copies (S04, S28: 100 % instead of 0 %), split artifacts of one run (S05, S06), provenance conflict (S13),
unresolved/contradictory evidence (S10, S12, S23), and a failure-blocked requirement counted as supported (S34). This is the quantitative answer to "isn't this just counting
attachments?".

## 5. Defect found by real evidence — RESOLVED by policy v2

Generated scenario G (`DEMO_INJECT_DEFECT=audit`): the audit suite has three tests mapped to PAY-3; one genuinely
fails ("every payment decision produces an entry with a correlation ID"), two pass. Policy `positive-evidence/v1`
(mandated by the brief: "at least one usable evidence record per requirement") reports **PAY-3 PASS** and only
raises a `FAILED_EVIDENCE` finding. The fixture benchmark did not catch this because the fixtures encode the same
policy (S09 maps the failing test as the *only* PAY-3 record).

**Resolution (approved by the user on 2026-12-16, implemented as `fail-dominant/v2`):** a failing (`failed`/`error`)
unit with resolved origin, consistent metadata and the target revision sets a **FAIL ceiling** on every requirement it
references; an uncertain failing unit (result conflict, unresolved provenance, unchecked revision, contradictory
metadata) sets an **UNKNOWN ceiling**; stale failures set none. Ceilings are computed once over the baseline and held
fixed during withdrawal, so withdrawing the origin that failed cannot hide the failure and withdrawal stays monotone
(property tests still pass). Spec: `TEST_PLAN.md` §2.3; code: `failureCeilings` in `src/engine/analyze.ts`.

Process: the spec, S29's new expectation, four new scenarios (S33 G-pattern, S34 failure in a withdrawn origin, S35
unresolved failure, S36 stale failure) and the generated-G expectation were committed first (`58892f8`, 18 tests
failing against v1), then the engine. Result: generated G now reports PAY-3 **FAIL** with reason
`FAILING_EVIDENCE` and remediation `FIX_FAILING_TEST`.

One v1 invariant changed deliberately: "an incomplete scan never reports FAIL" became "an incomplete scan reports
FAIL only with confirmed failing evidence". Under v2 missing data can add failures but never cancel one, so such a
FAIL is sound.

## 6. Benchmark validity caveats (hostile-judge view)

- **Not independent.** The same agent wrote the policy, the fixtures and the engine. Expectations were committed
  first, and mutation checks show the tests are sensitive, but a shared misunderstanding (like §5) is invisible to
  this benchmark. 100 % here means *conformance to the written policy*, nothing more.
- **Small support per code.** 7 of 16 codes have ≤ 2 positive cases (PROVENANCE_CONFLICT 1, RESULT_CONFLICT 1,
  AUTHENTICATION_CLAIM_UNVERIFIED 1, and four codes with 2). Precision/recall on those is anecdotal.
- **Synthetic distribution.** Fixtures and random scenarios are built by us; no real customer evidence was used
  (by design — none may enter the repo).
- Required next step: a second person writes ≥ 10 blind scenarios from the policy text alone.

## 7. Security findings

| Finding | Severity | Status |
|---|---|---|
| Provenance is self-declared; distinct labels + distinct bytes defeat origin grouping | High (product-claim risk) | Documented; mitigations limited to byte duplicates, source-digest conflicts and downgrading `authenticated`. Needs signed attestations. |
| Policy v1 masked failing tests (§5) | High (misleading metric) | **Resolved** by policy v2 |
| `npm audit --omit=dev`: 12 advisories (7 moderate, 5 high) in transitive deps of `@forge/api` (e.g. `@forge/manifest` → cheerio → css-what; glob; minimatch; prosemirror-view) | Moderate | Not triaged; most are build/manifest tooling, not request-path code. Re-check after SDK updates. |
| Free-text `testId` can contain markup | Low | Rendered as React text; must stay escaped in exports |
| Install scripts of esbuild / iframe-resizer blocked by npm policy | Info | Builds and tests work without them |

No secrets in the repository; evidence and logs contain no local paths or usernames (checked with grep).

## 8. Commercial and workflow validation (brief §15) — analysis only, no user data

No interviews or user feedback exist. The following are the author's assessments, marked **[TO CONFIRM]**.

| Question | Assessment |
|---|---|
| Mapping effort | Requires explicit test → requirement-key mapping in the producer (here a 3-line JSON map). For teams already using Xray/TestWarden traceability the mapping exists elsewhere; an importer would cut effort. [TO CONFIRM] |
| One structured format enough? | For a hackathon demo yes; for a market no — JUnit XML and Xray/TestWarden results would be needed via adapters into schema v1. |
| Is recorded execution origin a useful failure dimension? | Plausible for "one flaky/compromised CI run carries the release" cases. Weak against shared pipelines/test suites (not modelled). [TO CONFIRM] |
| Do users separate policy satisfaction from safety? | The UI states it repeatedly; whether it lands is untested. [TO CONFIRM] |
| Is remediation actionable? | It names the requirement, the origin and the exact tests to re-execute (e.g. "Re-execute audit.log in a separate recorded execution at 5e778ba…"). Concrete, but "separate execution" may still share the pipeline. |
| Reproducible without a developer? | Locally yes (README). Live: needs a site admin to install and seed issues — **not yet tested**. |
| Better than counting attachments? | Yes on the benchmark (9/27 resilience errors and 17–37 false PASS for reference methods), but the benchmark is ours. |

## 9. Remaining blockers

1. Human `forge login` (Atlassian API token), a Jira Cloud developer site, then `forge register`, `deploy`, `install`.
2. Node 24 for the Forge CLI (it warns on Node 26).
3. Independent scenario author / tester.
