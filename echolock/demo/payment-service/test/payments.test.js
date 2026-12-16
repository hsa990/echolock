import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePayment } from '../src/payments.js';

const ok = { amountMinor: 12_500, currency: 'SAR', reference: 'ORD-2026-0001' };
test('payments: a valid payment is accepted', () => assert.deepEqual(validatePayment(ok), { ok: true }));
test('payments: fractional amounts are rejected, not rounded', () => {
  assert.equal(validatePayment({ ...ok, amountMinor: 125.5 }).ok, false);
});
test('payments: zero, negative and over-limit amounts are rejected', () => {
  for (const amountMinor of [0, -1, 10_000_001]) assert.equal(validatePayment({ ...ok, amountMinor }).ok, false);
});
test('payments: unsupported currency and bad references are rejected', () => {
  assert.deepEqual(validatePayment({ ...ok, currency: 'XXX', reference: 'a b' }).errors, ['unsupported currency', 'invalid reference']);
});
test('payments: a missing body is rejected', () => {
  assert.deepEqual(validatePayment(null), { ok: false, errors: ['body must be an object'] });
});
