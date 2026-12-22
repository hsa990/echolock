# ECHOLOCK

**Stress-test your proof before you ship.** By SYNTRA, for Atlassian Codegeist 2026 (Apps for Software Teams).

A release can show every requirement verified in Jira and still rest on a single test run. ECHOLOCK finds that out.
It withdraws one recorded execution at a time from the evidence attached to a release and shows exactly which
requirements lose support. It runs inside Jira on Atlassian Forge and only reads.

| Release | Coverage | N−1 evidence resilience | Why |
|---|---|---|---|
| Payments 2.4 | 100% | 0% | One execution supports all three requirements |
| Payments 2.5 | 100% | 66.7% | Three executions, one requirement each |
| Payments 2.6 | 100% | 100% | Two executions each cover everything |

These are engine results on real `node:test` runs of a small demo service in a **controlled test environment**. They
are not customer data, and they are not a measure of real-world accuracy.

![Payments 2.4 in Jira: full coverage, zero resilience](submission/screenshots/live/01-stress-lab-baseline.jpg)

## What it does

- **Stress lab.** A dependency graph of executions, evidence and requirements. Withdraw an execution, see every
  PASS → FAIL or PASS → UNKNOWN change with its reason, and restore in one click. Jira is never changed.
- **Compare releases.** Two releases with the same coverage, side by side, with their resilience.
- **Findings.** Specific next steps that name the requirement, the tests, the reason and the limitation.
- **Evidence.** Every file read, how it was used, and what could not be read.
- **Activity.** What you ran in this session. It is not stored.
- **Setup.** Steps for your own project, plus sample evidence files written for your work item keys.

Results come from a deterministic policy, `fail-dominant/v2`. No AI model calculates a status or a score.

## Try it

- In Jira: [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md)
- Evidence format and the JUnit converter: [docs/EVIDENCE_FORMAT.md](docs/EVIDENCE_FORMAT.md)
- Security, privacy and limitations: [docs/SECURITY_AND_LIMITATIONS.md](docs/SECURITY_AND_LIMITATIONS.md), [PRIVACY.md](PRIVACY.md)
- Deployment: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

Without a Jira site, run the same interface, resolver code and engine against an in-memory Jira. Use Node 22 or 24:

```bash
npm ci
npx vite --config static/app/vite.config.ts --mode preview-local
```

Then open http://localhost:5178. The page is labelled as a local preview.

## How it works

```mermaid
flowchart LR
  subgraph Jira["Jira Cloud (your site)"]
    V["Release (Fix version)<br/>declares the target revision"]
    R["Work items labelled<br/>echolock-requirement"]
    A["Attachments<br/>*.echolock.json"]
  end
  subgraph Forge["Atlassian Forge"]
    F["Resolver<br/>asUser(), read:jira-work"]
    P["Strict parsing<br/>size, depth, schema"]
    E["Deterministic engine<br/>fail-dominant/v2"]
    U["Custom UI<br/>graph, stress lab, findings"]
  end
  T["Your test runner"] -->|"JUnit XML converter"| A
  V --> F
  R --> F
  A --> F
  F --> P --> E --> U
```

1. The resolver reads the release's work items and evidence files **as the current user**. It stores nothing.
2. Each file is checked for size, encoding, nesting and a strict schema. Identical copies are counted once.
3. Evidence is usable only if it passed, at the target revision, with a recorded producer and execution id.
4. The engine evaluates every requirement, then evaluates again with each execution withdrawn.

A recorded failure at the target revision keeps its requirement from passing, even if other tests pass, and withdrawing
an execution can never hide it. If Jira refuses or fails to return something, or a scan limit is reached, resilience is
withheld and shown as N/A. A file that is malformed or over 512 KB is rejected, listed and not counted; the figure is still
shown, beside the number of rejected files.

## Tests

```bash
npm run typecheck
npm test
npm run test:demo
npm run build
```

The suites cover the engine, 36 scenarios (32 with expected results
written before the engine, 4 added before the policy v2 change), the Jira adapter
against a fake Jira, security properties, the presentation layer and the tools.

The installed app was also checked by hand in a real Jira Cloud site:
[validation/LIVE_VALIDATION.md](validation/LIVE_VALIDATION.md) has the results and what was not covered.
[validation/VALIDATION_REPORT.md](validation/VALIDATION_REPORT.md) is the earlier Phase 0 record.

## Layout

```
manifest.yml              Forge manifest: one project page, one scope, no egress
src/engine/               pure deterministic engine
src/schemas/              echolock.evidence/v1
src/adapters/             read-only Jira access with budgets and retries
src/resolver/             releases, scan, sample and kit handlers
src/presentation/         graph, layout, recommendations and activity, derived from engine output
src/sample/               sample releases built from real demo runs
static/app/               Custom UI (React)
tools/                    JUnit converter and demo seeder
demo/                     demo payment service and evidence generator
tests/, fixtures/         suites and scenarios
validation/               research, threat model, test plan, report
submission/               Devpost text, video script and screenshots
```

## Evidence manifest (`*.echolock.json`)

Minimum example:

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

## What it does not claim

ECHOLOCK measures whether *recorded* evidence satisfies a policy. It does not prove that software is safe, secure or
compliant. Origins are declared, not cryptographically verified, and two separate executions can still share a
pipeline, a machine or a wrong test. Withdrawing one element at a time is a well-known technique; what ECHOLOCK adds is
applying it to verification evidence in Jira.
