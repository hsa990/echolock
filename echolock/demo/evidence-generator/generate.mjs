#!/usr/bin/env node
/**
 * ECHOLOCK evidence generator (controlled test environment).
 * Runs the demo test suites with node:test, captures the real results and writes an
 * echolock.evidence/v1 manifest. Execution IDs, timestamps and git revisions are real.
 */
import { spawnSync, execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const DEFAULT_SERVICE_DIR = resolve(HERE, '../payment-service');
const SUITE_FILES = { auth: 'auth.test.js', payments: 'payments.test.js', audit: 'audit.test.js' };

export function gitRevision(dir) {
  const rev = execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const dirty = execFileSync('git', ['-C', dir, 'status', '--porcelain', '--', '.'], { encoding: 'utf8' }).trim() !== '';
  return { rev, dirty };
}

/** Run selected suites in a fresh node:test process. Returns raw reporter output and parsed results. */
export function runSuites({ serviceDir = DEFAULT_SERVICE_DIR, suites = ['auth', 'payments', 'audit'], env = {} } = {}) {
  const files = suites.map((s) => join('test', SUITE_FILES[s]));
  const startedAt = new Date().toISOString();
  const proc = spawnSync(process.execPath, ['--test', `--test-reporter=${join(HERE, 'collect-reporter.mjs')}`, ...files], {
    cwd: serviceDir,
    env: { PATH: process.env.PATH, ...env },
    encoding: 'utf8',
    timeout: 60_000,
  });
  const finishedAt = new Date().toISOString();
  if (proc.error) throw proc.error;
  const raw = proc.stdout;
  const results = raw.split('\n').filter(Boolean).map((l) => JSON.parse(l));
  return { raw, results, startedAt, finishedAt, exitCode: proc.status };
}

export function buildManifest(run, { namespace, executionId, revision, dirty, mapPath = join(HERE, 'requirements.map.json'), repository = 'echolock/demo/payment-service', omitExecutionId = false, limitations = [] }) {
  const map = JSON.parse(readFileSync(mapPath, 'utf8'));
  const rawDigest = `sha256:${createHash('sha256').update(run.raw).digest('hex')}`;
  const records = run.results.map((r, i) => {
    const file = r.file ? basename(r.file) : 'unknown';
    const result = r.skip || r.todo ? 'skipped' : r.event === 'test:pass' ? 'passed' : 'failed';
    return {
      evidenceId: `${executionId.slice(0, 8)}-${String(i + 1).padStart(3, '0')}`,
      testId: `${file}::${r.name}`,
      result,
      executedAt: r.at,
      requirements: map[file] ?? [],
      durationMs: r.durationMs,
    };
  });
  const warnings = [];
  if (dirty) warnings.push('Working tree had uncommitted changes in the service directory; subject revision withheld.');
  return {
    schemaVersion: 'echolock.evidence/v1',
    manifestId: randomUUID(),
    environment: 'controlled-test',
    producer: { namespace, tool: 'echolock-evidence-generator', toolVersion: '0.1.0' },
    execution: {
      id: omitExecutionId ? null : executionId,
      originType: 'local-run',
      provenanceStatus: 'declared',
      startedAt: run.startedAt,
      finishedAt: run.finishedAt,
    },
    subject: { repository, revision: dirty ? null : revision },
    sourceArtifact: { name: 'node-test-events.jsonl', digest: rawDigest },
    records,
    parserWarnings: warnings,
    limitations: ['CONTROLLED TEST ENVIRONMENT: demo service, not production evidence.', ...limitations],
  };
}

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const serviceDir = resolve(arg('service', DEFAULT_SERVICE_DIR));
  const suites = arg('suites', 'auth,payments,audit').split(',');
  const out = resolve(arg('out', join(HERE, 'out', `run-${Date.now()}.echolock.json`)));
  const { rev, dirty } = gitRevision(serviceDir);
  const run = runSuites({ serviceDir, suites });
  const executionId = randomUUID();
  const manifest = buildManifest(run, { namespace: arg('namespace', 'local:echolock-demo/payment-service'), executionId, revision: rev, dirty });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(manifest, null, 2) + '\n');
  writeFileSync(out.replace(/\.echolock\.json$/, '.events.jsonl'), run.raw);
  const passed = manifest.records.filter((r) => r.result === 'passed').length;
  console.log(`wrote ${out}\n  execution ${executionId}\n  revision ${rev}${dirty ? ' (dirty: revision withheld)' : ''}\n  ${passed}/${manifest.records.length} passed`);
}
