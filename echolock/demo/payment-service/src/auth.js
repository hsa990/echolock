import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

/** Per-process signing key: nothing secret is stored in the repository. */
const KEY = randomBytes(32);
const sign = (payload) => createHmac('sha256', KEY).update(payload).digest('base64url');

export function createSession(userId, nowMs, ttlMs = 15 * 60 * 1000) {
  if (typeof userId !== 'string' || !/^[a-z0-9_-]{3,64}$/.test(userId)) throw new TypeError('invalid user id');
  const payload = Buffer.from(JSON.stringify({ sub: userId, exp: nowMs + ttlMs })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function validateSession(token, nowMs) {
  if (typeof token !== 'string') return { valid: false, reason: 'malformed' };
  const [payload, sig, ...rest] = token.split('.');
  if (!payload || !sig || rest.length) return { valid: false, reason: 'malformed' };
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return { valid: false, reason: 'bad-signature' };
  let claims;
  try { claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')); } catch { return { valid: false, reason: 'malformed' }; }
  if (typeof claims.exp !== 'number' || nowMs >= claims.exp) return { valid: false, reason: 'expired' };
  return { valid: true, userId: claims.sub };
}
