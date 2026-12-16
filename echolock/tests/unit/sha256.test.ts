import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { sha256Hex } from '../../static/validation-ui/src/preview/sha256';
import { rng } from '../support/random';

describe('preview SHA-256', () => {
  it('matches node:crypto on edge lengths and random inputs', () => {
    const r = rng(42);
    const lengths = [0, 1, 55, 56, 63, 64, 65, 119, 120, 1000, 100_000];
    for (const n of lengths) {
      const b = Uint8Array.from({ length: n }, () => Math.floor(r() * 256));
      expect(sha256Hex(b)).toBe(createHash('sha256').update(b).digest('hex'));
    }
  });
});
