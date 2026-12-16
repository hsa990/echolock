# Demo payment service (controlled test environment)

A deliberately small, harmless service whose only purpose is to produce **real test results** for ECHOLOCK
validation. It processes no real payments, holds no real data and has no network access.

| Suite | File | Requirement (default mapping) |
|---|---|---|
| Authentication and session validation | `test/auth.test.js` | PAY-1 |
| Payment input validation | `test/payments.test.js` | PAY-2 |
| Audit-log generation | `test/audit.test.js` | PAY-3 |

`DEMO_INJECT_DEFECT=audit` makes the audit log drop the correlation ID, so the audit suite genuinely fails
(used for scenario G).
