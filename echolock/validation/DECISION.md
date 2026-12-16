# ECHOLOCK Phase 0 — Go / no-go decision

**Recommended verdict: REWORK (conditional). Not GO, not PIVOT.**

GO requires real Forge integration, real evidence ingestion, successful deterministic stress testing, defensible
differentiation and the mandatory acceptance criteria. Two of those are not met:

| GO condition | Met? | Basis |
|---|---|---|
| Real Forge integration | **No — BLOCKED** | Code complete and unit/integration tested against a fake Jira, but never deployed: the Forge CLI is not logged in and no Jira site is available to the agent. |
| Real evidence ingestion | Yes (locally) | 8 scenarios from real `node:test` executions with real execution IDs, UTC timestamps and git revisions, including a real stale run at a previous commit and a real failing test. Not yet ingested from Jira attachments. |
| Deterministic stress testing | Yes | 244 tests pass; monotonicity over 400 random scenarios; byte-identical repeat output; 100 × 500 in 15–31 ms (median). |
| Defensible differentiation | Yes, with known weak points | No direct equivalent found in public sources. Weak points: self-declared provenance, and "Xray coverage with a filter". |
| Mandatory acceptance criteria | **No** | "Zero security-critical false PASS" fails in user terms (policy v1 masks a failing audit test, real scenario G). Live < 15 s scan BLOCKED. |

Why not PIVOT: the core mechanism works as specified, no competitor does it in Jira, and the failures are fixable
in the policy and by running the live spike. Nothing found invalidates the concept.

## Required changes before GO (in order)

1. **Unblock live validation (human action, ~1 h).** Install Node 24; `npx forge login` with an Atlassian API token;
   create or choose a Jira Cloud developer site; `forge register`; `forge deploy`; `forge install`. Seed a project
   (README §Live) and record: live scan time (< 15 s target), 403/404 behaviour with a restricted user, the
   `asUser` consent prompt, and a second-site install.
2. **Adopt policy v2 (fail-dominant at the target revision)** so a failing mapped test can never sit under a PASS.
   Update the affected fixture expectations *before* changing the engine, and keep withdrawal monotone (failure taint
   fixed at baseline).
3. **State the provenance limit in the product.** "Origins are declared, not verified" in the UI and the pitch, with
   signed-attestation support named as future work. Never claim independence.
4. **Independent check.** Someone other than the author writes ≥ 10 blind scenarios from `TEST_PLAN.md` §2 and one
   person installs and runs the flagship experiment without help.
5. **Demo that answers the "Xray with a filter" attack:** coverage 100 % / resilience 0 % (scenario A) next to
   coverage 100 % / resilience 100 % (scenario C), plus the duplicate-copy case where attachment counting says 100 %.

## Schedule risk

Deadline: **Tue 22 Dec 2026, 12:00 PT = 23:00 Saudi time** (6 days). Items 1–2 fit in one day. Rovo, issue panel,
release/version scoping and premium UI are not justified until item 1 passes.

## Stop

Phase 0 ends here. No production implementation, premium UI, bonus-prize integration or submission preparation has
been started. Waiting for explicit human authorisation.
