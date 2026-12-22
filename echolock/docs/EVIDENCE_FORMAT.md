# Evidence format: `echolock.evidence/v1`

ECHOLOCK reads small JSON files attached to Jira work items. One file records **one execution** of a set of tests
against **one git commit**. The file name must end in `.echolock.json`; other attachments are ignored.

ECHOLOCK does not verify where a file came from. Everything in it, including its origin, is **declared** by whoever
produced it.

## Smallest useful example

```json
{
  "schemaVersion": "echolock.evidence/v1",
  "manifestId": "payments-run-1042",
  "environment": "ci",
  "producer": { "namespace": "ci:github/acme/payments/ci/test" },
  "execution": {
    "id": "1042-1",
    "originType": "ci-run",
    "provenanceStatus": "declared",
    "startedAt": "2026-12-16T09:00:00Z",
    "finishedAt": "2026-12-16T09:05:00Z"
  },
  "subject": { "revision": "803c8743c1d676dba88a1e843a85dad93e8dcca5" },
  "records": [
    {
      "evidenceId": "1",
      "testId": "auth.test.js::rejects an expired session",
      "result": "passed",
      "executedAt": "2026-12-16T09:01:00Z",
      "requirements": ["PAY-1"]
    }
  ]
}
```

A unit test checks that this example is accepted.

## Fields

Unknown fields are rejected.

| Field | Required | Value |
|---|---|---|
| `schemaVersion` | yes | `echolock.evidence/v1` |
| `manifestId` | yes | identifier ¹ for this file |
| `environment` | yes | `controlled-test`, `ci` or `unspecified` |
| `producer.namespace` | see origin | identifier ¹ of who ran the tests, or `null` if not known |
| `producer.tool`, `producer.toolVersion` | no | text |
| `execution.id` | see origin | identifier ¹ of this one run, or `null` if not known |
| `execution.originType` | yes | `ci-run`, `local-run`, `manual` or `unknown` |
| `execution.provenanceStatus` | yes | `declared` or `unknown`. `authenticated` is accepted but treated as `declared` and flagged, because ECHOLOCK has no way to verify it |
| `execution.startedAt`, `execution.finishedAt` | yes | UTC time ending in `Z` |
| `subject.revision` | yes | full 40-character lowercase git SHA, or `null` if not known |
| `subject.repository` | no | text |
| `subject.artifactDigest` | no | `sha256:` and 64 hex characters, or `null` |
| `sourceArtifact` | no | `{ "name", "digest" }` of the raw test report, or `null` |
| `records` | yes | 1 to 2,000 test results |
| `records[].evidenceId` | yes | identifier ¹, unique within the file |
| `records[].testId` | yes | the test's name, the same in every run |
| `records[].result` | yes | `passed`, `failed`, `error` or `skipped` |
| `records[].executedAt` | yes | UTC time, not before `startedAt` or after `finishedAt` |
| `records[].requirements` | yes | Jira work item keys this test verifies; may be empty |
| `records[].durationMs` | no | whole number, at most 86,400,000 |
| `parserWarnings`, `limitations` | no | up to 100 lines of text each |

¹ 1 to 200 characters from `A-Z a-z 0-9 . _ : / @ + -`.

## Limits

| Limit | Value |
|---|---|
| File size | 512 KiB |
| Records per file | 2,000 |
| Requirements per record | 50 |
| Text length | 512 characters |
| Evidence files per scan | 200 |
| Records per scan | 20,000 |
| Requirements per scan | 1,000 |

A file that breaks the schema or a file limit is not counted, and the scan says so. If a scan limit is reached, the scan
is marked incomplete. A result over 5 MB cannot be returned by Jira, so ECHOLOCK then asks you to choose a release with
less evidence.

## When a result counts

A passed test supports a requirement only when all of these hold:

- `subject.revision` equals the release's target revision;
- the origin is known (next section);
- the times and results in the file do not contradict each other.

A failed or errored test at the target revision keeps its requirement from passing, even if other tests pass.
If one run says a test passed and another says it failed at the same revision, that test's evidence is UNKNOWN.

## How origin identity works

An origin is `producer.namespace` + `#` + `execution.id`. ECHOLOCK withdraws one origin at a time.

- Two files with the same namespace and execution ID are **one** origin, however many files there are.
- A byte-identical copy of a file adds nothing.
- If the namespace or ID is missing, or `provenanceStatus` is `unknown`, the evidence stays UNKNOWN.
- If two files declare the same `sourceArtifact.digest` but different origins, their evidence is lost when either
  origin is withdrawn.

So the execution ID must change on every run and must be the same for all files from one run. Two different origins may
still share a pipeline, a machine or a mistake in the test suite. ECHOLOCK does not model that and does not call
them independent.

## Converting JUnit XML

`tools/junit-to-echolock.mjs` turns one JUnit XML report into one evidence file. It is a single file with no
dependencies and needs Node 22 or later. It is tested on real reports from Vitest and `node:test`, and on hand-written
samples in the layouts of pytest and Maven Surefire. Jest and Playwright write the same kind of report but have not
been tested.

Connect tests to requirements in either way, or both:

- Put the key in square brackets in a test or suite name: `[PAY-1] rejects an expired session`. If other bracketed text
  looks like a key, for example `[SHA-256]`, add `--projects PAY`.
- Pass `--map map.json`. Each entry applies to every test whose suite, class, file or test name contains the text:
  `{ "auth.test.js": ["PAY-1"] }`.

### GitHub Actions

Copy the converter into your repository, for example to `tools/`. Run it in the **same job** as the tests, because it
reads the origin and revision from that job.

```yaml
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with: { node-version: 24 }
      - run: npm ci
      - run: npx vitest run --reporter=default --reporter=junit --outputFile.junit=junit.xml
      - name: Write ECHOLOCK evidence
        if: ${{ !cancelled() }}   # failed tests are evidence too
        run: node tools/junit-to-echolock.mjs junit.xml --out payments-${{ github.run_id }}-${{ github.run_attempt }}.echolock.json
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: echolock-evidence
          path: payments-*.echolock.json
```

Then download the artifact and attach the `.echolock.json` file to a work item in the release. Give each run its own file
name, as above. ECHOLOCK also reads copies that Jira or a browser renamed, such as `payments.echolock (1).json`.

- The origin is `ci:github/<owner>/<repo>/<workflow>/<job>#<run id>-<attempt>`. Different jobs, and re-runs, are
  different origins. All legs of a matrix job are one origin.
- On `pull_request` events GitHub tests a temporary merge commit, which will not match your release. Use a push run.

### Other CI systems

Pass the values yourself:

```bash
node tools/junit-to-echolock.mjs report.xml \
  --namespace ci:gitlab/acme/payments/test --execution-id "$CI_JOB_ID" --revision "$CI_COMMIT_SHA" \
  --origin-type ci-run --environment ci --out "payments-$CI_JOB_ID.echolock.json"
```

If the namespace, execution ID or revision is missing, the converter writes `null` and prints a warning. It does not
guess.

### What the converter does with unclear reports

- Suite start times are used when they include a time zone and are not later than the file. Otherwise the report's
  file modification time is used, and the file says so.
- A test listed more than once is recorded once, with its worst result.
- A test with a status the converter does not know is recorded as skipped, with a warning.
- If a suite announces more failures than it lists, or fails outside its tests, you get a warning.
- Failure messages and test output are not copied.
- Reports over 10 MB, and reports with a DOCTYPE or custom entities, are rejected.
