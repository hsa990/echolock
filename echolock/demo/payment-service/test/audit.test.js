import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AuditLog } from '../src/audit.js';

test('audit: every payment decision produces an entry with a correlation ID', () => {
  const log = new AuditLog();
  const e = log.append({ actor: 'svc-payments', action: 'payment.accepted', correlationId: 'corr-1', at: '2026-12-16T09:00:00Z' });
  assert.equal(e.correlationId, 'corr-1');
  assert.equal(e.seq, 1);
});
test('audit: the log is hash-chained and verifiable', () => {
  const log = new AuditLog();
  log.append({ actor: 'a', action: 'x', correlationId: 'c1', at: 't1' });
  log.append({ actor: 'a', action: 'y', correlationId: 'c2', at: 't2' });
  assert.equal(log.verify(), true);
  assert.equal(log.entries()[1].prev, log.entries()[0].hash);
});
test('audit: entries are immutable', () => {
  const log = new AuditLog();
  const e = log.append({ actor: 'a', action: 'x', correlationId: 'c', at: 't' });
  assert.throws(() => { e.action = 'tampered'; }, TypeError);
});
