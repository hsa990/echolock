/**
 * Defensive decoding and JSON parsing for untrusted attachment bytes.
 * - strict UTF-8 (invalid sequences are rejected, not replaced)
 * - nesting depth checked BEFORE JSON.parse (no recursion blow-up)
 * - keys that could reach Object.prototype semantics are rejected
 */

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function decodeUtf8Strict(bytes: Uint8Array): Parsed<string> {
  try {
    let text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: false }).decode(bytes);
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    return { ok: true, value: text };
  } catch {
    return { ok: false, error: 'attachment is not valid UTF-8' };
  }
}

/** Max bracket nesting outside of string literals. Linear, no recursion. */
export function maxNestingDepth(text: string): number {
  let depth = 0;
  let max = 0;
  let inString = false;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (inString) {
      if (c === 0x5c /* \ */) i++;
      else if (c === 0x22 /* " */) inString = false;
      continue;
    }
    if (c === 0x22) inString = true;
    else if (c === 0x7b || c === 0x5b) {
      depth++;
      if (depth > max) max = depth;
    } else if (c === 0x7d || c === 0x5d) depth--;
  }
  return max;
}

export function safeJsonParse(text: string, maxDepth: number): Parsed<unknown> {
  if (maxNestingDepth(text) > maxDepth) return { ok: false, error: `JSON nesting deeper than ${maxDepth}` };
  try {
    const value = JSON.parse(text, function reviver(key, v) {
      if (FORBIDDEN_KEYS.has(key)) throw new Error(`forbidden key "${key}"`);
      return v;
    });
    return { ok: true, value };
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'invalid JSON';
    return { ok: false, error: msg.startsWith('forbidden key') ? msg : 'invalid JSON' };
  }
}
