# ECHOLOCK — Phase 0 validation workspace

*Stress-test your proof before you ship.* A Jira (Forge) app that measures how much of a release's verification
evidence depends on a single recorded execution origin, using **Evidence Fault Injection**: it counterfactually
withdraws one origin at a time and deterministically re-evaluates which requirements lose support. Read-only.

> **Phase 0 status: validation only.** Verdict REWORK (conditional), see [`validation/DECISION.md`](validation/DECISION.md).
> Live Forge deployment is BLOCKED pending a human `forge login`.

ECHOLOCK evaluates *policy satisfaction for recorded evidence*. It does not establish software safety, regulatory
compliance or evidence authenticity. Provenance is declared, not cryptographically verified.

## Layout

```
manifest.yml                 Forge manifest (jira:projectPage, read:jira-work only, no egress)
src/schemas/                 echolock.evidence/v1 strict schema + limits
src/engine/                  pure deterministic engine (no Forge/React imports)
src/adapters/                read-only Jira gateway (pagination, budgets, retries) + SHA-256
src/resolver/                Forge resolver (context-only tenancy) + testable core
static/validation-ui/        Custom UI (React); `--mode preview-local` runs the engine in-browser on demo evidence
demo/payment-service/        harmless demo service with real node:test suites (controlled test environment)
demo/evidence-generator/     runs the suites, writes manifests; builds scenarios A–H
fixtures/scenarios/          32 predefined benchmark scenarios (expectations written before the engine)
fixtures/evidence/generated/ manifests + raw runner events from real executions (A–H)
tests/                       unit, integration, security, performance, benchmark
validation/                  RESEARCH, ARCHITECTURE, THREAT_MODEL, TEST_PLAN, VALIDATION_REPORT, DECISION, results/
```

## Reproduce locally (no Atlassian account needed)

Requires Node 22+ (validated on Node 26.14) and git.

```bash
cd echolock && npm ci
```

```bash
npm test
```

```bash
npx tsc --noEmit
```

```bash
cd demo/payment-service && node --test test/
```

Regenerate real evidence (needs a clean git tree for `demo/payment-service`; writes `fixtures/evidence/generated/`):

```bash
node demo/evidence-generator/build-scenarios.mjs
```

One ad-hoc manifest:

```bash
node demo/evidence-generator/generate.mjs --suites auth,payments --out /tmp/run.echolock.json
```

Local UI preview with the real engine (clearly bannered "LOCAL PREVIEW — not connected to Jira"):

```bash
npx vite --config static/validation-ui/vite.config.ts --mode preview-local
```

Then open http://localhost:5178, pick a scenario, press **Withdraw** on an origin, then **Restore baseline**.

Outputs: `validation/results/test-run.txt`, `benchmark.json`, `performance.json`, `demo-tests.txt`, UI screenshots.

## Live (BLOCKED — human steps)

1. Use Node 24 (the Forge CLI warns on Node 26): `nvm install 24 && nvm use 24`.
2. Create an API token at id.atlassian.com → Security → API tokens, then run `npx forge login`.
3. Get a Jira Cloud developer site (Forge "getting started" docs link a free developer site).
4. `npx forge register` (replaces the placeholder `app.id` in `manifest.yml`).
5. `npx vite build --config static/validation-ui/vite.config.ts`
6. `npx forge lint && npx forge deploy`
7. `npx forge install --product jira --site <your-site>.atlassian.net`
8. Seed a test project with key `PAY`: issues PAY-1, PAY-2, PAY-3 labelled `echolock-requirement`; one or more
   evidence issues with the `*.echolock.json` files from a folder in `fixtures/evidence/generated/` attached. If the
   real issue keys differ, edit `demo/evidence-generator/requirements.map.json` and regenerate.
9. Open the project → **ECHOLOCK** page, paste the `targetRevision` from that folder's `scenario.json`, **Scan project**.
10. Record scan time (shown under "Scan completeness"), then repeat with a user who cannot see one evidence issue.

## Evidence manifest (`*.echolock.json`)

See `src/schemas/evidence-v1.ts`. Minimum example:

```json
{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "run-2026-12-16-01",
  "environment": "ci",
  "producer": { "namespace": "ci:github/acme/payments" },
  "execution": { "id": "1234567890", "originType": "ci-run", "provenanceStatus": "declared",
                 "startedAt": "2026-12-16T09:00:00Z", "finishedAt": "2026-12-16T09:04:00Z" },
  "subject": { "revision": "5e778ba8047b0fca9c7466d8541f512396cb1850" },
  "records": [
    { "evidenceId": "e1", "testId": "auth.session.expiry", "result": "passed",
      "executedAt": "2026-12-16T09:01:00Z", "requirements": ["PAY-1"] }
  ]
}
```
