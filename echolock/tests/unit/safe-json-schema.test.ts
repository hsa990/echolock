import { describe, expect, it } from 'vitest';
import { decodeUtf8Strict, maxNestingDepth, parseManifest, safeJsonParse } from '../../src/engine';
import { buildManifest } from '../support/fixtures';

const enc = new TextEncoder();
const valid = () => buildManifest({}, { issue: 'PAY-10', id: '1' }) as any;
const bytes = (o: unknown) => enc.encode(JSON.stringify(o));

describe('safe JSON', () => {
  it('rejects invalid UTF-8 instead of replacing it', () => {
    expect(decodeUtf8Strict(new Uint8Array([0x7b, 0xff, 0x7d])).ok).toBe(false);
  });
  it('strips a UTF-8 BOM', () => {
    const r = decodeUtf8Strict(new Uint8Array([0xef, 0xbb, 0xbf, 0x7b, 0x7d]));
    expect(r).toEqual({ ok: true, value: '{}' });
  });
  it('rejects prototype keys at any depth', () => {
    expect(safeJsonParse('{"a":{"__proto__":{"x":1}}}', 12).ok).toBe(false);
    expect(safeJsonParse('{"constructor":{"prototype":{}}}', 12).ok).toBe(false);
  });
  it('measures nesting without counting brackets inside strings', () => {
    expect(maxNestingDepth('{"a":"[[[[[[[["}')).toBe(1);
    expect(maxNestingDepth('[[[]]]')).toBe(3);
  });
  it('rejects deep nesting before parsing', () => {
    expect(safeJsonParse('['.repeat(13) + ']'.repeat(13), 12).ok).toBe(false);
  });
});

describe('manifest schema v1', () => {
  it('accepts a valid manifest', () => expect(parseManifest(bytes(valid())).ok).toBe(true));
  it('rejects unknown fields (strict)', () => expect(parseManifest(bytes({ ...valid(), trusted: true })).ok).toBe(false));
  it('rejects unknown fields in nested objects', () => {
    const m = valid();
    m.execution.signature = 'x';
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('rejects abbreviated revisions', () => {
    const m = valid();
    m.subject.revision = 'abc1234';
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('rejects non-UTC timestamps', () => {
    const m = valid();
    m.execution.startedAt = '2026-12-10T10:00:00+03:00';
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('rejects requirement identifiers that are not Jira keys', () => {
    const m = valid();
    m.records[0].requirements = ['pay-1'];
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('rejects markup in identifiers', () => {
    const m = valid();
    m.producer.namespace = '<img src=x onerror=alert(1)>';
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('rejects unknown result values', () => {
    const m = valid();
    m.records[0].result = 'mostly-passed';
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('rejects empty record lists and too many records', () => {
    expect(parseManifest(bytes({ ...valid(), records: [] })).ok).toBe(false);
    const m = valid();
    m.records = Array.from({ length: 2001 }, (_, i) => ({ ...m.records[0], evidenceId: `e${i}` }));
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('rejects over-long strings', () => {
    const m = valid();
    m.records[0].testId = 'x'.repeat(513);
    expect(parseManifest(bytes(m)).ok).toBe(false);
  });
  it('accepts explicit null origin fields (unknown provenance is representable)', () => {
    const m = valid();
    m.producer.namespace = null;
    m.execution.id = null;
    expect(parseManifest(bytes(m)).ok).toBe(true);
  });
});
