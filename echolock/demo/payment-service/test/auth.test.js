import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, validateSession } from '../src/auth.js';

const NOW = Date.UTC(2026, 11, 16, 9, 0, 0);
test('auth: a fresh session validates', () => {
  assert.deepEqual(validateSession(createSession('alice', NOW), NOW + 1000), { valid: true, userId: 'alice' });
});
test('auth: an expired session is rejected', () => {
  assert.equal(validateSession(createSession('alice', NOW, 1000), NOW + 1000).reason, 'expired');
});
test('auth: a tampered session is rejected', () => {
  const [p, s] = createSession('alice', NOW).split('.');
  const forged = Buffer.from(JSON.stringify({ sub: 'mallory', exp: NOW + 9e9 })).toString('base64url');
  assert.equal(validateSession(`${forged}.${s}`, NOW).reason, 'bad-signature');
  assert.equal(validateSession(`${p}.${s}.x`, NOW).reason, 'malformed');
});
test('auth: invalid user ids are refused', () => {
  assert.throws(() => createSession('<script>', NOW), TypeError);
});
