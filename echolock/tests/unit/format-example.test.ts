import { expect, it } from 'vitest';
import { parseManifest } from '../../src/engine';
import { evidenceExample } from '../../src/sample/format-example';

it('the evidence example shown in Setup is valid schema v1', () => {
  const r = parseManifest(new TextEncoder().encode(evidenceExample('KAN-1', 'a'.repeat(40))));
  expect(r.ok, r.ok ? '' : r.error).toBe(true);
});
