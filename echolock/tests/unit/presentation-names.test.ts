import { describe, expect, it } from 'vitest';
import { nameFiles } from '../../src/presentation';

const file = (issueKey: string, filename: string) => ({ issueKey, filename, size: 1, fetchStatus: 'ok' as const });

describe('file names in advice', () => {
  const artifacts = { 'PAY-9/1': file('PAY-9', 'a.echolock.json'), 'PAY-9/10': file('PAY-9', "b $& $' \n.echolock.json"), 'PAY-19/1': file('PAY-19', 'c.echolock.json') };
  it('replaces each ref with its file name and work item', () => {
    expect(nameFiles('Replace PAY-9/1 and PAY-19/1.', artifacts)).toBe('Replace a.echolock.json on PAY-9 and c.echolock.json on PAY-19.');
  });
  it('does not match a ref inside a longer one, and inserts names literally on one line', () => {
    expect(nameFiles('PAY-9/10', artifacts)).toBe("b $& $' .echolock.json on PAY-9");
  });
  it('leaves refs it does not know, and inherited names, alone', () => {
    expect(nameFiles('PAY-9/2 constructor toString', artifacts)).toBe('PAY-9/2 constructor toString');
  });
});
