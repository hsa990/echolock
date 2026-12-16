# Benchmark fixture scenarios

Each `Sxx-*.json` file is an independent scenario. **Expected outcomes were written by hand before the
engine existed** (see git history: fixtures are committed in an earlier commit than `src/engine/`).
They encode the documented Phase 0 policy (`validation/TEST_PLAN.md` §2) — so the benchmark measures
*conformance to that policy*, not real-world truth.

## Shorthand (expanded by `tests/support/fixtures.ts`)

- Revisions: `"A"` = target revision `aaaa…a` (40 hex), `"B"` = older revision `bbbb…b`, `null` = none.
- `targetRevision` defaults to `"A"`.
- `requirements` default to `["PAY-1","PAY-2","PAY-3"]`.
- `manifest`: `{ns, exec, rev, prov, originType, started, finished, source, manifestId, records}`
  - `ns`/`exec` may be `null` (unknown).
  - `records` is either `"ALL3"` (auth.session→PAY-1, pay.validate→PAY-2, audit.log→PAY-3, all passed)
    or a list of `[testId, result, [requirements], executedAt?]`.
  - `source`: symbolic source-artifact digest name (e.g. `"X"` → `sha256(X)`); targets may use `{X}`.
- `raw`: literal attachment text (used for malformed input). `copyOf`: index of another attachment whose
  bytes are copied exactly. `fetch`: fetch status if not `ok`.
- `expected.findings`: the COMPLETE set of `CODE|target` findings expected (precision is measured).
- `expected.maxBlast` / `resilience` / `withdraw` only where stated.

Defaults: started `2026-12-10T10:00:00Z`, finished `2026-12-10T10:05:00Z`, executedAt
`2026-12-10T10:01:00Z`, evaluatedAt `2026-12-16T00:00:00Z`, provenance `declared`, originType `ci-run`.
