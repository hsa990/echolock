# AGENTS.md — ECHOLOCK shared project context

This file is the shared context for every person and AI coding agent working in this repository.
`CLAUDE.md` imports it. `CONTRIBUTING.md` has the step-by-step workflow.

## Project

**ECHOLOCK**: *Stress-test your proof before you ship.* It is a read-only Jira app built on Atlassian Forge,
entered by team **SYNTRA** in **Atlassian Codegeist 2026**, category *Apps for Software Teams*.

- **Submission deadline:** Tue 22 Dec 2026, 12:00 PT (23:00 Saudi time). [TO CONFIRM against the official Codegeist rules page before submission.]
- **Flagship feature, Evidence Fault Injection (EFI):** withdraw one recorded evidence origin at a time
  (an origin is a producer namespace plus an execution id). Then deterministically re-evaluate which Jira
  verification requirements lose support. The outputs are a blast radius and an N−1 resilience figure.
- **What it is not:** ECHOLOCK measures policy satisfaction for *recorded* evidence. It does not prove software
  safety, regulatory compliance or evidence authenticity. Provenance is *declared* and not cryptographically
  verified. The demo data comes from a **controlled test environment** and is not customer or production evidence.

## Current state (keep this section current)

| Item | State |
|---|---|
| Phase 0 validation | Complete. Verdict **REWORK (conditional)**: `echolock/validation/DECISION.md` |
| Policy | `fail-dominant/v2`, specified in `echolock/validation/TEST_PLAN.md` §2 |
| Tests | 268 Vitest tests, plus 12 demo `node:test` tests, all passing |
| Live Forge validation | **BLOCKED**. Needs Node 22/24, `npx forge login` with an Atlassian API token, and a Jira developer site |
| Production implementation | Not started. It waits for an explicit go-ahead from the Technical & Product Lead |

## Repository layout

The git root holds the shared docs. The app lives in `echolock/`. Run all npm commands from `echolock/`.

```
AGENTS.md, CLAUDE.md, CONTRIBUTING.md   shared rules (this file)
.github/                                CI workflow, CODEOWNERS, PR template
echolock/
  manifest.yml                 Forge manifest (jira:projectPage, read:jira-work only, no egress)
  src/schemas/                 echolock.evidence/v1 strict schema and limits
  src/engine/                  pure deterministic engine (no Forge or React imports)
  src/adapters/                read-only Jira gateway (pagination, budgets, retries) and SHA-256
  src/resolver/                Forge resolver (tenancy from context only)
  static/validation-ui/        Custom UI (React and Vite); --mode preview-local runs the engine in the browser
  demo/payment-service/        harmless demo service with real node:test suites
  demo/evidence-generator/     runs the suites, writes manifests, builds scenarios A–H
  fixtures/scenarios/          36 benchmark scenarios (expectations are written before engine changes)
  fixtures/evidence/generated/ manifests from real demo executions
  tests/                       unit, integration, security, performance, benchmark, support
  validation/                  research, architecture, threat model, test plan, report, decision, results
```

## Commands (run from `echolock/`)

```bash
npm ci                 # install exactly from package-lock.json
npm run typecheck      # tsc --noEmit
npm test               # full Vitest suite (268 tests)
npm run build          # production Custom UI build -> static/validation-ui/build
npm run test:demo      # demo payment-service node:test suites (12 tests)
```

There is no linter configured yet. `npm run typecheck` is the static check CI runs.

## Responsibilities and file ownership

| Area | Owner | Paths |
|---|---|---|
| Core engine and architecture | **Hisham Albaiti** (`hsa990`), Technical & Product Lead | `echolock/src/engine/`, `echolock/src/schemas/`, `echolock/validation/ARCHITECTURE.md` |
| Forge configuration and backend | Hisham | `echolock/manifest.yml`, `echolock/src/resolver/`, `echolock/src/index.ts` |
| Jira API integration | Hisham | `echolock/src/adapters/` |
| Frontend and premium UI/UX | Hisham | `echolock/static/` |
| Application security | Hisham | `echolock/tests/security/`, `echolock/validation/THREAT_MODEL.md` |
| Rovo integration and deployment | Hisham | future `rovo/` modules in `manifest.yml`, deployment scripts |
| Build tooling and CI | Hisham | `echolock/package*.json`, `tsconfig.json`, `vitest.config.ts`, `.github/workflows/` |
| Engine unit and performance tests | Hisham | `echolock/tests/unit/`, `echolock/tests/performance/` |
| Independent acceptance testing | **Riyadh Barnawi** (`it3x`), Product Validation & Delivery Lead | `echolock/tests/integration/`, `echolock/fixtures/scenarios/` |
| Demonstration scenarios and evidence tooling | Riyadh | `echolock/demo/`, `echolock/fixtures/evidence/` |
| Competitor validation | Riyadh | `echolock/validation/research/COMPETITORS.md` |
| Benchmark verification | Riyadh | `echolock/tests/benchmark/`, `echolock/validation/results/` |
| Judge onboarding and product documentation | Riyadh | `echolock/README.md`, future `docs/` |
| Competition submission and presentation | Riyadh | future `submission/` |
| **Shared** (changes need both owners) | Both | `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `.github/CODEOWNERS`, `echolock/validation/TEST_PLAN.md`, `echolock/validation/VALIDATION_REPORT.md`, `echolock/validation/DECISION.md`, `echolock/validation/RESEARCH.md`, `echolock/validation/research/FORGE_DOCS_REVIEW.md`, `echolock/tests/support/` |

`.github/CODEOWNERS` mirrors this table. Where the two disagree, this table wins. Fix CODEOWNERS in the same PR.

**Do not modify the other owner's paths without coordination.** Coordination means the owner agreed in the PR or
the issue before the change. A reviewer's approval of that PR counts.

## Non-negotiable engineering rules

1. **Determinism.** The engine is a pure function of its inputs. An AI model never computes statuses, scores,
   provenance or affected requirements. Rovo may only explain engine output.
2. **Expectations before engine.** Any change to policy semantics updates `TEST_PLAN.md` §2 and the scenario
   expectations first, in a separate commit that fails against the old engine. The engine change follows.
   Never tune an expectation to hide a defect.
3. **Honest results.** An unexecuted test is never reported as passing. Live validation that has not run is
   reported as BLOCKED, not as done. Never invent user interviews, feedback, references or deadlines. Mark
   unverified claims `[CITATION NEEDED]` or `[TO CONFIRM]`.
4. **Security.** Use minimum scopes (`read:jira-work` today). No destructive Jira calls, no external egress, no
   external LLM and no arbitrary URL fetching. Jira calls run as the user (`api.asUser()`) and never silently as
   the app. Parse safely, enforce schema and size limits, escape untrusted text, and keep processing within budget.
5. **Secrets and data.** Never commit API tokens, `.env` files, Forge credentials, personal credentials or real Jira
   evidence. `.env.example` holds placeholders only. Demo evidence must stay in the controlled test environment.
6. **No novelty claims.** The underlying techniques (counterfactual re-evaluation, N−1 analysis) are not new. The
   claim is the application to Jira verification evidence.

## Notes for AI agents

- Read this file and `CONTRIBUTING.md` before changing anything. Stay inside the owner's paths for the branch you
  are on (`feat/forge-integration` belongs to Hisham, `feat/validation-demo` belongs to Riyadh).
- Never push to `main`, force-push or rewrite published history. Open a PR.
- Run `npm run typecheck && npm test` from `echolock/` before proposing a commit, and report failures verbatim.
- Do not start production, UI or bonus-prize work unless the human you are working for authorized it.
