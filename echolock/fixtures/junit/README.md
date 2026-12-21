# JUnit XML samples

Used by `tests/unit/junit-converter.test.ts`. Controlled test data, not production evidence.

| File | Origin |
|---|---|
| `vitest-passed.xml` | Real output of Vitest 3 (`--reporter=junit`) for a small suite over `demo/payment-service` |
| `vitest-failed.xml` | Same suite, run with the demo defect on (`DEMO_INJECT_DEFECT=audit`) |
| `node-test.xml` | Real output of `node --test --test-reporter=junit` in `demo/payment-service` (Node 24) |
| `pytest-layout.xml` | **Written by hand** in the layout pytest produces; pytest was not run |
| `surefire-layout.xml` | **Written by hand** in the layout Maven Surefire produces; Maven was not run |

In the real files, host names and absolute paths were replaced. Nothing else was changed.
