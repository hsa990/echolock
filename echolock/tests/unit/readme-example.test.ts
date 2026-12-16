import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { parseManifest } from '../../src/engine';

it('the README manifest example is valid schema v1', () => {
  const readme = readFileSync(join(import.meta.dirname, '../../README.md'), 'utf8');
  const json = /```json\n([\s\S]*?)```/.exec(readme)![1]!;
  const r = parseManifest(new TextEncoder().encode(json));
  expect(r.ok, r.ok ? '' : r.error).toBe(true);
});
