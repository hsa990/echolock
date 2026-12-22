# AGENTS.md — ECHOLOCK shared project context

This file is the shared context for everyone working in this repository.
`CONTRIBUTING.md` has the step-by-step workflow.

## Project

**ECHOLOCK**: *Stress-test your proof before you ship.* It is a read-only Jira app built on Atlassian Forge,
entered by team **SYNTRA** in **Atlassian Codegeist 2026**, category *Apps for Software Teams*.

- **Submission deadline:** Tue 22 Dec 2026, 12:00 PT (23:00 Saudi time). Checked against the official rules page on 22 Dec 2026.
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
| Tests | 502 Vitest tests, plus 12 demo `node:test` tests, all passing locally on Node 24 |
| Product implementation | Built and checked in the local preview: stress lab, release comparison, findings, evidence, activity, setup |
| Live Forge validation | Installed on one Jira Cloud site (**development**, 2.7.0). All 12 live checks passed on 22 Dec 2026: `echolock/validation/LIVE_VALIDATION.md`, which also lists what was not covered |
| Production | Deployed on 22 Dec 2026 from commit `86acfe2` as production version 2.0.0 (the same code as development 2.7.0). Installed on our own site with the Forge CLI and checked there. Also installed from the sharing link on a second site of ours, where the judge steps passed. Nobody outside our organization has installed it yet |
| Demo video | Finished on 22 Dec 2026, recorded on the production app: `echolock/submission/video/README.md`. Public on YouTube: https://www.youtube.com/watch?v=oyKPt8Qv9d0 |
| Devpost entry | Submitted on 22 Dec 2026, Apps for Software Teams, no bonus prize: https://devpost.com/software/echolock-evidence-resilience-for-jira. It can be edited until the deadline |
| Execution | Solo: Hisham Albaiti owns every area and deliverable. See "Responsibilities" |

## Repository layout

The git root holds the shared docs. The app lives in `echolock/`. Run all npm commands from `echolock/`.

```
AGENTS.md, CONTRIBUTING.md   shared rules (this file)
.github/                                CI workflow, CODEOWNERS, PR template
echolock/
  manifest.yml                 Forge manifest (jira:projectPage, read:jira-work only, no egress)
  src/schemas/                 echolock.evidence/v1 strict schema and limits
  src/engine/                  pure deterministic engine (no Forge or React imports)
  src/adapters/                read-only Jira gateway (pagination, budgets, retries) and SHA-256
  src/resolver/                Forge resolver: releases, scan, sample, kit (tenancy from context only)
  src/presentation/            graph, layout, advice and activity, derived from engine output only
  src/sample/                  sample releases and downloadable kits from real demo runs
  tools/                       JUnit converter and demo seeder
  docs/, submission/           judge onboarding, deployment, Devpost text, video script
  static/app/        Custom UI (React and Vite); --mode preview-local runs the engine in the browser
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
npm test               # full Vitest suite
npm run build          # production Custom UI build -> static/app/build
npm run test:demo      # demo payment-service node:test suites (12 tests)
```

There is no linter configured yet. `npm run typecheck` is the static check CI runs.

## Responsibilities

Since 22 December 2026 the project runs in **solo mode**: **Hisham Albaiti** (`hsa990`) owns every path, decision and
deliverable. Nothing waits for another person's work or approval. `it3x` keeps repository access, and
any contribution from them is preserved and credited.

Changes still go through a branch and a pull request with passing CI.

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

## Notes for contributors

- Read this file and `CONTRIBUTING.md` before changing anything.
- Never push to `main`, force-push or rewrite published history. Open a PR.
- Run `npm run typecheck && npm test` from `echolock/` before proposing a commit, and report failures verbatim.
- Deploying to production, sharing the installation link and submitting to Devpost need Hisham's explicit go-ahead.
