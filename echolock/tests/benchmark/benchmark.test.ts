/**
 * Finding benchmark over the predefined scenarios + comparison with reference methods.
 * Ground truth = hand-written expectations (fixtures/scenarios), i.e. the documented policy.
 */
import { writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { analyze } from '../../src/engine';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { loadAllScenarios, REV, type Scenario } from '../support/fixtures';

type St = 'PASS' | 'FAIL' | 'UNKNOWN';
const scenarios = loadAllScenarios();
const dec = new TextDecoder();

/** Loose reading used by reference methods: any JSON that has records, no validation. */
function looseRecords(s: Scenario) {
  const out: { att: string; result: string; reqs: string[]; rev: string | null }[] = [];
  for (const a of s.input.attachments) {
    if (!a.bytes) continue;
    try {
      const m = JSON.parse(dec.decode(a.bytes));
      for (const r of m.records ?? []) out.push({ att: `${a.issueKey}/${a.attachmentId}`, result: r.result, reqs: r.requirements ?? [], rev: m.subject?.revision ?? null });
    } catch { /* unreadable */ }
  }
  return out;
}

const references: Record<string, (s: Scenario) => Record<string, St>> = {
  'completion-count': (s) => Object.fromEntries(s.input.requirements.map((r) => [r.key, r.jiraStatusCategory === 'done' ? 'PASS' : 'FAIL'])),
  'evidence-presence': (s) => {
    const recs = looseRecords(s);
    return Object.fromEntries(s.input.requirements.map((r) => [r.key, recs.some((x) => x.reqs.includes(r.key)) ? 'PASS' : 'FAIL']));
  },
  freshness: (s) => {
    const recs = looseRecords(s);
    const target = s.input.targetRevision;
    return Object.fromEntries(s.input.requirements.map((r) => [r.key, recs.some((x) => x.reqs.includes(r.key) && x.result === 'passed' && x.rev === target) ? 'PASS' : 'FAIL']));
  },
};

/** "Count attachments as sources": N-1 over attachments using the freshness rule. */
function attachmentCountResilience(s: Scenario): number | null {
  const recs = looseRecords(s).filter((x) => x.result === 'passed' && x.rev === s.input.targetRevision);
  const keys = s.input.requirements.map((r) => r.key);
  const supported = keys.filter((k) => recs.some((x) => x.reqs.includes(k)));
  const atts = [...new Set(recs.map((x) => x.att))];
  if (!supported.length || !atts.length) return null;
  let worst = 0;
  for (const a of atts) worst = Math.max(worst, supported.filter((k) => !recs.some((x) => x.att !== a && x.reqs.includes(k))).length);
  return Math.round((100 - (worst / supported.length) * 100) * 10) / 10;
}

describe('benchmark', () => {
  it('precision and recall per finding code ≥ 95 %, zero false PASS', () => {
    const perCode: Record<string, { tp: number; fp: number; fn: number }> = {};
    const bump = (c: string, k: 'tp' | 'fp' | 'fn') => ((perCode[c] ??= { tp: 0, fp: 0, fn: 0 })[k]++);
    let falsePass = 0;
    let statusMismatch = 0;
    const rows: string[] = [];
    const refStats: Record<string, { falsePass: number; falseNonPass: number; agree: number }> = {};
    let attCountWrong = 0;
    let attCountComparable = 0;
    let concentrationFindingsExpected = 0;

    for (const s of scenarios) {
      const a = analyze(s.input, nodeHasher);
      const got = new Set(a.findings.map((f) => `${f.code}|${f.target}`));
      const exp = new Set(s.expected.findings);
      for (const f of got) bump(f.split('|')[0]!, exp.has(f) ? 'tp' : 'fp');
      for (const f of exp) if (!got.has(f)) bump(f.split('|')[0]!, 'fn');
      concentrationFindingsExpected += [...exp].filter((f) => f.startsWith('CRITICAL_ORIGIN') || f.startsWith('SINGLE_ORIGIN_DEPENDENCY')).length;
      const engineStatus = Object.fromEntries(a.baseline.requirements.map((r) => [r.key, r.status]));
      for (const [k, st] of Object.entries(s.expected.baseline)) {
        if (engineStatus[k] !== st) statusMismatch++;
        if (engineStatus[k] === 'PASS' && st !== 'PASS') falsePass++;
      }
      for (const [name, fn] of Object.entries(references)) {
        const ref = fn(s);
        const st = (refStats[name] ??= { falsePass: 0, falseNonPass: 0, agree: 0 });
        for (const [k, truth] of Object.entries(s.expected.baseline)) {
          if (ref[k] === 'PASS' && truth !== 'PASS') st.falsePass++;
          else if (ref[k] !== 'PASS' && truth === 'PASS') st.falseNonPass++;
          else st.agree++;
        }
      }
      if (typeof s.expected.resilience === 'number') {
        attCountComparable++;
        const naive = attachmentCountResilience(s);
        if (naive !== s.expected.resilience) attCountWrong++;
        rows.push(`| ${s.id} | ${s.expected.resilience} | ${a.resilience.n1ResiliencePercent} | ${naive ?? 'n/a'} |`);
      }
    }

    const codes = Object.keys(perCode).sort();
    const metric = (x: { tp: number; fp: number; fn: number }) => ({
      precision: x.tp + x.fp ? x.tp / (x.tp + x.fp) : 1,
      recall: x.tp + x.fn ? x.tp / (x.tp + x.fn) : 1,
    });
    const totals = codes.reduce((t, c) => ({ tp: t.tp + perCode[c]!.tp, fp: t.fp + perCode[c]!.fp, fn: t.fn + perCode[c]!.fn }), { tp: 0, fp: 0, fn: 0 });
    const report = {
      scenarios: scenarios.length,
      totals: { ...totals, ...metric(totals) },
      perCode: Object.fromEntries(codes.map((c) => [c, { ...perCode[c], ...metric(perCode[c]!) }])),
      requirementStatusMismatches: statusMismatch,
      engineFalsePass: falsePass,
      referenceMethods: refStats,
      referenceConcentrationFindings: { expected: concentrationFindingsExpected, detectedByAnyReference: 0, note: 'Reference methods have no notion of origin, so they cannot emit CRITICAL_ORIGIN or SINGLE_ORIGIN_DEPENDENCY (recall 0 by construction).' },
      attachmentCountResilience: { comparableScenarios: attCountComparable, wrong: attCountWrong, table: ['| Scenario | Expected | ECHOLOCK | Attachment-count N-1 |', '|---|---|---|---|', ...rows] },
    };
    writeFileSync(new URL('../../validation/results/benchmark.json', import.meta.url), JSON.stringify(report, null, 2) + '\n');

    for (const c of codes) {
      const m = metric(perCode[c]!);
      expect(m.precision, `${c} precision`).toBeGreaterThanOrEqual(0.95);
      expect(m.recall, `${c} recall`).toBeGreaterThanOrEqual(0.95);
    }
    expect(falsePass).toBe(0);
    expect(statusMismatch).toBe(0);
  });
});
