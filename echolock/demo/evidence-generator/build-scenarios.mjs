#!/usr/bin/env node
/**
 * Builds validation scenarios A–H from REAL executions of the demo test suites.
 * Output: echolock/fixtures/evidence/generated/<scenario>/ (manifests, raw runner events, scenario.json).
 * Scenarios D (byte copy) and H-conflict (altered provenance) are DERIVED from real manifests and say so.
 */
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdirSync, rmSync, writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildManifest, DEFAULT_SERVICE_DIR, gitRevision, runSuites } from './generate.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, '../../fixtures/evidence/generated');
const NS = 'local:echolock-demo/payment-service';
const REQUIREMENTS = ['PAY-1', 'PAY-2', 'PAY-3'];

const head = gitRevision(DEFAULT_SERVICE_DIR);
if (head.dirty) {
  console.error('Refusing to build: the demo service has uncommitted changes, so evidence could not be tied to a revision.');
  process.exit(1);
}
rmSync(OUT, { recursive: true, force: true });
let nextId = 70001;

function execute({ suites, env, serviceDir = DEFAULT_SERVICE_DIR, omitExecutionId = false, limitations = [] }) {
  const run = runSuites({ serviceDir, suites, env });
  const { rev, dirty } = gitRevision(serviceDir);
  const executionId = randomUUID();
  return { run, manifest: buildManifest(run, { namespace: NS, executionId, revision: rev, dirty, omitExecutionId, limitations }), executionId, rev };
}

function write(scenario, description, items, extra = {}) {
  const dir = join(OUT, scenario);
  mkdirSync(dir, { recursive: true });
  const attachments = items.map(({ issueKey, name, text, raw }) => {
    const attachmentId = String(nextId++);
    const file = `${name}.echolock.json`;
    writeFileSync(join(dir, file), text);
    if (raw) writeFileSync(join(dir, `${name}.events.jsonl`), raw);
    return { issueKey, attachmentId, file };
  });
  writeFileSync(join(dir, 'scenario.json'), JSON.stringify({
    scenario, description, environment: 'controlled-test', targetRevision: head.rev, requirements: REQUIREMENTS, attachments, ...extra,
  }, null, 2) + '\n');
  console.log(`${scenario}: ${attachments.length} attachment(s)`);
}
const text = (m) => JSON.stringify(m, null, 2) + '\n';

// A — one execution supports all three requirements.
const a = execute({ suites: ['auth', 'payments', 'audit'] });
write('A-single-origin', 'One execution source supports all three requirements.', [{ issueKey: 'PAY-10', name: 'run-all', text: text(a.manifest), raw: a.run.raw }]);

// B — three executions, one suite each.
const b = ['auth', 'payments', 'audit'].map((s) => ({ s, ...execute({ suites: [s] }) }));
write('B-three-origins', 'Three separate executions, each supporting one requirement.', b.map((x) => ({ issueKey: 'PAY-10', name: `run-${x.s}`, text: text(x.manifest), raw: x.run.raw })));

// C — two full executions.
const c = [execute({ suites: ['auth', 'payments', 'audit'] }), execute({ suites: ['auth', 'payments', 'audit'] })];
write('C-redundant', 'Two usable execution sources per requirement.', c.map((x, i) => ({ issueKey: 'PAY-10', name: `run-all-${i + 1}`, text: text(x.manifest), raw: x.run.raw })));

// D — identical artifact copies (derived: exact byte copy of a real manifest on a second work item).
const d = execute({ suites: ['auth', 'payments', 'audit'] });
write('D-identical-copies', 'Identical artifact copies attached to two work items (exact byte copy).', [
  { issueKey: 'PAY-10', name: 'run-all', text: text(d.manifest), raw: d.run.raw },
  { issueKey: 'PAY-11', name: 'run-all-copy', text: text(d.manifest) },
]);

// E — different artifacts derived from the same execution (split by suite, same execution ID).
const e = execute({ suites: ['auth', 'payments', 'audit'] });
const split = (pred, label) => ({ ...e.manifest, manifestId: randomUUID(), records: e.manifest.records.filter(pred), limitations: [...e.manifest.limitations, `Split view (${label}) of execution ${e.executionId}.`] });
write('E-same-execution-artifacts', 'Different artifacts derived from the same execution.', [
  { issueKey: 'PAY-10', name: 'run-auth-payments-view', text: text(split((r) => !r.testId.startsWith('audit.'), 'auth+payments')), raw: e.run.raw },
  { issueKey: 'PAY-12', name: 'run-audit-view', text: text(split((r) => r.testId.startsWith('audit.'), 'audit')) },
]);

// F — stale evidence: real execution at the previous commit of the demo service (git worktree).
const previous = execFileSync('git', ['-C', DEFAULT_SERVICE_DIR, 'log', '-n', '2', '--format=%H', '--', '.'], { encoding: 'utf8' }).trim().split('\n')[1];
const wt = mkdtempSync(join(tmpdir(), 'echolock-wt-'));
execFileSync('git', ['-C', DEFAULT_SERVICE_DIR, 'worktree', 'add', '--detach', wt, previous], { stdio: 'ignore' });
try {
  const repoRoot = execFileSync('git', ['-C', DEFAULT_SERVICE_DIR, 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
  const rel = resolve(DEFAULT_SERVICE_DIR).slice(repoRoot.length + 1);
  const f = execute({ suites: ['auth', 'payments', 'audit'], serviceDir: join(wt, rel) });
  const fCur = execute({ suites: ['auth', 'payments'] });
  write('F-stale', `Audit evidence only exists for the previous revision ${previous.slice(0, 12)}; auth and payments were re-run at the target.`, [
    { issueKey: 'PAY-10', name: 'run-all-previous-rev', text: text(f.manifest), raw: f.run.raw },
    { issueKey: 'PAY-10', name: 'run-auth-payments-current', text: text(fCur.manifest), raw: fCur.run.raw },
  ], { previousRevision: previous });
} finally {
  execFileSync('git', ['-C', DEFAULT_SERVICE_DIR, 'worktree', 'remove', '--force', wt], { stdio: 'ignore' });
}

// G — a genuinely failing test (harmless injected defect in the audit log).
const g = execute({ suites: ['auth', 'payments', 'audit'], env: { DEMO_INJECT_DEFECT: 'audit' }, limitations: ['Run with DEMO_INJECT_DEFECT=audit (controlled defect).'] });
write('G-failed', 'A failed test result (audit correlation ID missing).', [{ issueKey: 'PAY-10', name: 'run-all-defect', text: text(g.manifest), raw: g.run.raw }]);

// H — missing and conflicting origin information.
const h1 = execute({ suites: ['auth', 'payments', 'audit'], omitExecutionId: true, limitations: ['Producer did not record an execution ID.'] });
const h2 = execute({ suites: ['auth', 'payments', 'audit'] });
const spoof = { ...h2.manifest, manifestId: randomUUID(), producer: { ...h2.manifest.producer, namespace: 'ci:spoofed/payment-service' }, execution: { ...h2.manifest.execution, id: randomUUID() },
  limitations: [...h2.manifest.limitations, 'DERIVED FOR VALIDATION: provenance deliberately altered; same source artifact digest as another manifest.'] };
write('H-missing-and-conflicting-origin', 'One manifest without an execution ID; two manifests claiming the same source artifact with different origins.', [
  { issueKey: 'PAY-10', name: 'run-no-execution-id', text: text(h1.manifest), raw: h1.run.raw },
  { issueKey: 'PAY-10', name: 'run-real', text: text(h2.manifest), raw: h2.run.raw },
  { issueKey: 'PAY-13', name: 'run-spoofed-origin', text: text(spoof) },
]);

writeFileSync(join(OUT, 'README.md'), `# Generated evidence (controlled test environment)\n\nBuilt by \`demo/evidence-generator/build-scenarios.mjs\` at ${new Date().toISOString()} from real \`node:test\` executions of the demo payment service at revision \`${head.rev}\`.\nNot production evidence and not customer data. Scenarios D and H contain derived manifests, labelled in their \`limitations\`.\n`);
