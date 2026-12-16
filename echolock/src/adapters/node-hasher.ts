import { createHash } from 'node:crypto';
import type { Hasher } from '../engine/types';

/** SHA-256 over the exact attachment bytes (Node / Forge Node runtime). */
export const nodeHasher: Hasher = {
  sha256Hex: (bytes) => createHash('sha256').update(bytes).digest('hex'),
};
