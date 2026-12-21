#!/usr/bin/env node
/**
 * Converts one JUnit XML report (Vitest, Jest, pytest, Maven Surefire, Playwright, node:test ...) into one
 * echolock.evidence/v1 manifest. No dependencies.
 *
 *   node tools/junit-to-echolock.mjs report.xml --map requirements.json --out run.echolock.json
 *
 * Run it in the same CI job that ran the tests: origin and revision are taken from that job's environment.
 * Failure messages and test output are never copied into the manifest.
 */
import { createHash } from 'node:crypto';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

/** Copies of the schema limits (src/schemas/evidence-v1.ts). A unit test keeps them equal. */
export const LIMITS = {
  maxManifestBytes: 512 * 1024,
  maxRecordsPerManifest: 2000,
  maxRequirementsPerRecord: 50,
  maxStringLength: 512,
  maxWarningsPerManifest: 100,
};
export const MAX_XML_BYTES = 10 * 1024 * 1024;
const MAX_XML_DEPTH = 64;
const MAX_XML_ELEMENTS = 200_000;
const MAX_DURATION_MS = 86_400_000;

const ISSUE_KEY_RE = /^[A-Z][A-Z0-9_]{0,9}-[1-9][0-9]{0,8}$/;
const PROJECT_KEY_RE = /^[A-Z][A-Z0-9_]{0,9}$/;
const GIT_SHA_RE = /^[0-9a-f]{40}$/;
const IDENT_RE = /^[A-Za-z0-9._:/@+-]{1,200}$/;
const ORIGIN_TYPES = ['ci-run', 'local-run', 'manual', 'unknown'];
const ENVIRONMENTS = ['controlled-test', 'ci', 'unspecified'];

const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const clip = (s) => (s.length > LIMITS.maxStringLength ? `${s.slice(0, LIMITS.maxStringLength - 3)}...` : s);

// --- XML ---------------------------------------------------------------------------------------------------------

const NAME = /[A-Za-z_][\w.:-]*/y;
const ATTR = /\s+([A-Za-z_][\w.:-]*)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/y;
const TAG_END = /\s*(\/?)>/y;
const PREDEFINED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

function codePoint(n) {
  const valid = n === 9 || n === 10 || n === 13 || (n >= 0x20 && n <= 0xd7ff) || (n >= 0xe000 && n <= 0xfffd) || (n >= 0x10000 && n <= 0x10ffff);
  if (!valid) throw new Error('invalid XML: character reference out of range');
  return String.fromCodePoint(n);
}

function decodeAttribute(raw) {
  return raw.replace(/[\t\r\n]/g, ' ').replace(/&(?:#(\d{1,7});|#x([0-9a-fA-F]{1,6});|(amp|lt|gt|quot|apos);)?/g, (_, dec, hex, name) => {
    if (dec) return codePoint(Number.parseInt(dec, 10));
    if (hex) return codePoint(Number.parseInt(hex, 16));
    if (name) return PREDEFINED[name];
    throw new Error('invalid XML: only the five predefined and numeric entities are supported');
  });
}

/**
 * Minimal reader: elements and attributes only. Text and CDATA are skipped. DOCTYPE and every other declaration are
 * rejected, so no entity can be defined and nothing external can be loaded.
 */
export function parseXml(bytes) {
  if (bytes.byteLength > MAX_XML_BYTES) throw new Error(`XML is larger than ${MAX_XML_BYTES} bytes`);
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new Error('XML is not valid UTF-8');
  }
  const stack = [];
  let root = null;
  let count = 0;
  let pos = 0;
  const skipPast = (marker, from) => {
    const end = text.indexOf(marker, from);
    if (end < 0) throw new Error(`invalid XML: missing ${marker}`);
    return end + marker.length;
  };
  const match = (re, at) => {
    re.lastIndex = at;
    return re.exec(text);
  };

  for (;;) {
    const lt = text.indexOf('<', pos);
    if (!stack.length && text.slice(pos, lt < 0 ? undefined : lt).trim()) throw new Error('invalid XML: text outside the root element');
    if (lt < 0) break;
    if (text.startsWith('<!--', lt)) pos = skipPast('-->', lt + 4);
    else if (text.startsWith('<?', lt)) pos = skipPast('?>', lt + 2);
    else if (stack.length && text.startsWith('<![CDATA[', lt)) pos = skipPast(']]>', lt + 9);
    else if (text.startsWith('<!', lt)) throw new Error('XML declarations such as DOCTYPE and ENTITY are not allowed');
    else if (text[lt + 1] === '/') {
      const name = match(NAME, lt + 2)?.[0];
      const end = name && match(TAG_END, lt + 2 + name.length);
      if (!end || end[1] || stack.pop()?.name !== name) throw new Error('invalid XML: mismatched closing tag');
      pos = TAG_END.lastIndex;
    } else {
      const name = match(NAME, lt + 1)?.[0];
      if (!name) throw new Error('invalid XML: malformed tag');
      if (++count > MAX_XML_ELEMENTS) throw new Error(`XML has more than ${MAX_XML_ELEMENTS} elements`);
      const attrs = new Map();
      pos = lt + 1 + name.length;
      for (let m = match(ATTR, pos); m; m = match(ATTR, pos)) {
        if (attrs.has(m[1])) throw new Error(`invalid XML: duplicate attribute ${clip(m[1])}`);
        attrs.set(m[1], decodeAttribute(m[2] ?? m[3]));
        pos = ATTR.lastIndex;
      }
      const end = match(TAG_END, pos);
      if (!end) throw new Error(`invalid XML: malformed <${clip(name)}> tag`);
      pos = TAG_END.lastIndex;
      const element = { name, attrs, children: [] };
      if (stack.length) stack.at(-1).children.push(element);
      else if (root) throw new Error('invalid XML: more than one root element');
      else root = element;
      if (!end[1] && stack.push(element) > MAX_XML_DEPTH) throw new Error(`XML is nested deeper than ${MAX_XML_DEPTH}`);
    }
  }
  if (stack.length || !root) throw new Error('invalid XML: document is incomplete');
  return root;
}

// --- JUnit -------------------------------------------------------------------------------------------------------

/** Seconds, with optional thousands separators as written by some Surefire versions. */
function toMs(value) {
  if (!value || !/^(\d+|\d{1,3}(,\d{3})+)(\.\d+)?(e-?\d{1,2})?$/i.test(value)) return null;
  const ms = Math.round(Number(value.replaceAll(',', '')) * 1000);
  return ms <= MAX_DURATION_MS ? ms : null;
}

/** Only timestamps that state their zone are usable; a bare local time would have to be guessed. */
function toEpoch(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:?\d{2})$/.test(value)) return null;
  const ms = Date.parse(value.replace(/([+-]\d{2})(\d{2})$/, '$1:$2'));
  return Number.isNaN(ms) ? null : ms;
}

/** Values some runners write in status="" or result="" (GoogleTest writes status="run" result="completed"). */
const STATES = {
  failed: ['failed', 'failure', 'fail', 'failing'],
  error: ['error', 'errored', 'broken'],
  skipped: ['skipped', 'notrun', 'disabled', 'ignored', 'pending', 'todo', 'suppressed'],
  passed: ['', 'passed', 'pass', 'success', 'successful', 'ok', 'run', 'completed'],
};

/** Anything that is not clearly a pass is not reported as one. An unknown state gives no support, like a skipped test. */
function resultOf(testcase) {
  const has = (name) => testcase.children.some((c) => c.name === name);
  const states = ['status', 'result'].map((name) => (testcase.attrs.get(name) ?? '').trim().toLowerCase());
  const is = (result) => states.some((s) => STATES[result].includes(s));
  if (has('failure') || is('failed')) return { result: 'failed' };
  if (has('error') || is('error')) return { result: 'error' };
  if (has('skipped') || is('skipped')) return { result: 'skipped' };
  const unknown = states.find((s) => !STATES.passed.includes(s));
  return unknown === undefined ? { result: 'passed' } : { result: 'skipped', unknown };
}
const WORST_FIRST = ['failed', 'error', 'skipped', 'passed'];

/** Stable across runs, so that the same test in two executions is recognised as the same test. */
function testIdOf(attrs, suiteName) {
  const name = attrs.get('name') || '(unnamed test)';
  const file = attrs.get('file')?.split(/[\\/]/).at(-1);
  // node:test writes classname="test" for every test, which identifies nothing.
  const classname = attrs.get('classname') === 'test' ? '' : attrs.get('classname');
  const owner = classname || file || suiteName;
  const id = owner && owner !== name ? `${owner}::${name}` : name;
  return id.length <= LIMITS.maxStringLength ? id : `${id.slice(0, 480)}~${sha256(id).slice(0, 16)}`;
}

function readSuites(root) {
  if (root.name !== 'testsuites' && root.name !== 'testsuite') throw new Error('not a JUnit report: root element must be <testsuites> or <testsuite>');
  const cases = [];
  const spans = [];
  const warnings = [];
  const unknownStates = new Set();
  let flaky = 0;

  /** Returns how many non-passing tests were found, and how many more the report announces without listing them. */
  function visit(suite, names, inherited) {
    const name = suite.attrs.get('name') ?? '';
    const path = name ? [...names, name] : names;
    const own = toEpoch(suite.attrs.get('timestamp'));
    const startMs = own ?? inherited;
    if (own !== null) spans.push({ startMs: own, durationMs: toMs(suite.attrs.get('time')) ?? 0 });
    let bad = 0;
    let missing = 0;
    for (const child of suite.children) {
      if (child.name === 'testsuite') {
        const inner = visit(child, path, startMs);
        bad += inner.bad;
        missing += inner.missing;
      } else if (child.name === 'testcase') {
        const { result, unknown } = resultOf(child);
        if (unknown !== undefined) unknownStates.add(unknown);
        if (result === 'failed' || result === 'error') bad++;
        if (child.children.some((c) => c.name === 'flakyFailure' || c.name === 'flakyError')) flaky++;
        cases.push({
          testId: testIdOf(child.attrs, name),
          result,
          startMs,
          durationMs: toMs(child.attrs.get('time')),
          names: [...path, child.attrs.get('classname') ?? '', child.attrs.get('name') ?? '', child.attrs.get('file') ?? ''],
        });
      }
    }
    const count = (attr) => (/^\d{1,9}$/.test(suite.attrs.get(attr) ?? '') ? Number(suite.attrs.get(attr)) : 0);
    // Some runners report a crash outside any test as a child of the suite itself.
    const outside = suite.children.filter((c) => c.name === 'failure' || c.name === 'error').length;
    const unlisted = Math.max(count('failures') + count('errors') - bad, missing + outside);
    if (unlisted > missing) {
      warnings.push(`Suite "${name || '(unnamed)'}" reports ${unlisted} more failure(s) or error(s) than it lists as tests. They are NOT in this manifest; check the report.`);
      missing = unlisted;
    }
    return { bad, missing };
  }
  visit(root, [], null);
  for (const s of unknownStates) warnings.push(`Test state "${s}" is not known. Tests with it are recorded as skipped, so they give no support.`);
  if (flaky) warnings.push(`${flaky} test(s) passed only after a retry; the final result is recorded.`);
  return { cases, spans, warnings };
}

/** Keys written in square brackets: "[PAY-1] login works" or "[PAY-1, PAY-2]". Bare text such as SHA-256 is ignored. */
export function bracketedKeys(text, projects = null) {
  const keys = [];
  for (const [, inner] of text.matchAll(/\[([^[\]]*)\]/g)) {
    for (const k of inner.split(/[\s,;]+/)) {
      if (ISSUE_KEY_RE.test(k) && (!projects || projects.includes(k.slice(0, k.lastIndexOf('-'))))) keys.push(k);
    }
  }
  return keys;
}

function checkMap(map) {
  if (!map || typeof map !== 'object' || Array.isArray(map)) throw new Error('map file must be a JSON object: {"<text or classname>": ["PAY-1"]}');
  const entries = Object.entries(map).filter(([k]) => k !== '_comment');
  for (const [text, keys] of entries) {
    if (!text || !Array.isArray(keys) || !keys.length || !keys.every((k) => typeof k === 'string' && ISSUE_KEY_RE.test(k))) {
      throw new Error(`map entry "${clip(text)}" must be a list of Jira issue keys such as ["PAY-1"]`);
    }
  }
  return entries;
}

// --- Provenance --------------------------------------------------------------------------------------------------

/** Values GitHub Actions recorded for this job. Anything absent stays null: it is never made up. */
export function provenanceFromEnv(env) {
  const { GITHUB_REPOSITORY: repo, GITHUB_WORKFLOW: workflow, GITHUB_JOB: job, GITHUB_RUN_ID: run, GITHUB_RUN_ATTEMPT: attempt, GITHUB_SHA: sha } = env;
  return {
    // Workflow names may contain spaces; the schema's identifiers may not.
    namespace: repo && workflow && job ? `ci:github/${repo}/${workflow}/${job}`.replace(/[^A-Za-z0-9._:/@+-]/g, '-') : null,
    executionId: run && attempt ? `${run}-${attempt}` : null,
    revision: sha || null,
    repository: repo || null,
    // On pull_request events GITHUB_SHA is a temporary merge commit, not the commit under review.
    mergeCommit: Boolean(sha) && /^pull_request/.test(env.GITHUB_EVENT_NAME ?? ''),
  };
}

// --- Conversion --------------------------------------------------------------------------------------------------

function timing(cases, spans, mtimeMs) {
  const at = (ms) => new Date(ms).toISOString();
  const start = Math.min(...spans.map((s) => s.startMs));
  const consistent = cases.every((c) => c.startMs !== null) && spans.every((s) => s.startMs <= mtimeMs);
  if (!consistent) {
    const t = at(mtimeMs);
    return {
      startedAt: t,
      finishedAt: t,
      executedAt: () => t,
      note: 'Timestamps: the report has no usable time with a time zone for every suite, so its file modification time is used.',
    };
  }
  // Suite times can add up parallel tests; the report cannot have been written before the run ended.
  const finish = Math.max(...spans.map((s) => Math.max(s.startMs, Math.min(s.startMs + s.durationMs, mtimeMs))));
  return {
    startedAt: at(start),
    finishedAt: at(finish),
    executedAt: (c) => at(c.startMs),
    note: 'Timestamps: executedAt is the start time of the suite that contains the test.',
  };
}

/** Pure: everything that depends on the machine (bytes, file time, environment) is passed in. */
export function convertJUnit({
  xml,
  fileName,
  mtimeMs,
  map = {},
  projects = null,
  namespace = null,
  executionId = null,
  revision = null,
  repository = null,
  originType = 'unknown',
  environment = 'unspecified',
}) {
  for (const [label, value] of [['namespace', namespace], ['execution id', executionId]]) {
    if (value !== null && !IDENT_RE.test(value)) throw new Error(`${label} must be 1-200 characters from A-Z a-z 0-9 . _ : / @ + -`);
  }
  if (revision !== null && !GIT_SHA_RE.test(revision)) throw new Error('revision must be a full 40-character lowercase git SHA');
  if (!ORIGIN_TYPES.includes(originType)) throw new Error(`origin type must be one of ${ORIGIN_TYPES.join(', ')}`);
  if (!ENVIRONMENTS.includes(environment)) throw new Error(`environment must be one of ${ENVIRONMENTS.join(', ')}`);
  if (projects && !projects.every((p) => PROJECT_KEY_RE.test(p))) throw new Error('projects must be Jira project keys such as PAY');

  const mapEntries = checkMap(map);
  const { cases, spans, warnings } = readSuites(parseXml(xml));
  if (!cases.length) throw new Error('the report contains no test cases');

  const usedEntries = new Set();
  const byId = new Map();
  const repeated = new Set();
  for (const c of cases) {
    const haystack = c.names.join('\n');
    const keys = new Set(c.names.flatMap((n) => bracketedKeys(n, projects)));
    for (const [text, mapped] of mapEntries) {
      if (!haystack.includes(text)) continue;
      usedEntries.add(text);
      for (const k of mapped) keys.add(k);
    }
    const previous = byId.get(c.testId);
    if (!previous) {
      byId.set(c.testId, { ...c, requirements: keys });
      continue;
    }
    repeated.add(c.testId);
    for (const k of keys) previous.requirements.add(k);
    if (WORST_FIRST.indexOf(c.result) < WORST_FIRST.indexOf(previous.result)) Object.assign(previous, { result: c.result, startMs: c.startMs, durationMs: c.durationMs });
  }

  if (!namespace || !executionId) warnings.push('Producer namespace or execution ID is not known. The origin is recorded as unknown, so ECHOLOCK will keep this evidence UNKNOWN.');
  if (!revision) warnings.push('Subject revision is not known. ECHOLOCK cannot match this evidence to a release.');
  if (repeated.size) warnings.push(`${repeated.size} test(s) appear more than once in the report. Each is recorded once with its worst result.`);
  for (const [text] of mapEntries) if (!usedEntries.has(text)) warnings.push(`Map entry "${text}" matched no test.`);

  const digest = sha256(xml);
  const time = timing(cases, spans, mtimeMs);
  let tests = [...byId.values()];
  if (!tests.some((t) => t.requirements.size)) {
    throw new Error('no test is mapped to a Jira requirement. Put keys in test names, e.g. "[PAY-1] login works", or pass --map');
  }

  const build = () => ({
    schemaVersion: 'echolock.evidence/v1',
    manifestId: `junit-${sha256([digest, namespace, executionId, revision].join('\n')).slice(0, 32)}`,
    environment,
    producer: { namespace, tool: 'junit-to-echolock', toolVersion: '1.0.0' },
    execution: {
      id: executionId,
      originType,
      provenanceStatus: namespace && executionId ? 'declared' : 'unknown',
      startedAt: time.startedAt,
      finishedAt: time.finishedAt,
    },
    subject: { ...(repository ? { repository: clip(repository) } : {}), revision },
    sourceArtifact: { name: clip(fileName), digest: `sha256:${digest}` },
    records: tests.map((t, i) => {
      if (t.requirements.size > LIMITS.maxRequirementsPerRecord) throw new Error(`test "${clip(t.testId)}" maps to more than ${LIMITS.maxRequirementsPerRecord} requirements`);
      return {
        evidenceId: `${digest.slice(0, 8)}-${String(i + 1).padStart(4, '0')}`,
        testId: t.testId,
        result: t.result,
        executedAt: time.executedAt(t),
        requirements: [...t.requirements].sort(cmp),
        ...(t.durationMs === null ? {} : { durationMs: t.durationMs }),
      };
    }),
    parserWarnings: warnings.slice(0, LIMITS.maxWarningsPerManifest).map(clip),
    limitations: ['Converted from a JUnit XML report. Results, origin and revision are declared, not verified.', time.note],
  });
  const tooBig = (m) => m.records.length > LIMITS.maxRecordsPerManifest || Buffer.byteLength(serialize(m)) > LIMITS.maxManifestBytes;

  let manifest = build();
  if (tooBig(manifest)) {
    const unmapped = tests.filter((t) => !t.requirements.size);
    const failing = unmapped.filter((t) => t.result === 'failed' || t.result === 'error').length;
    tests = tests.filter((t) => t.requirements.size);
    warnings.unshift(`${unmapped.length} test(s) without a requirement were left out to stay within the manifest limits (${failing} of them did not pass).`);
    manifest = build();
    if (tooBig(manifest)) throw new Error('too many mapped tests for one manifest (2000 records, 512 KiB). Split the report, for example by suite');
  }
  return { manifest, warnings };
}

export const serialize = (manifest) => `${JSON.stringify(manifest, null, 2)}\n`;

// --- CLI ---------------------------------------------------------------------------------------------------------

const USAGE = `Usage: node junit-to-echolock.mjs <report.xml> [options]

  --out <file>            output, must end in .echolock.json (default: <report>.echolock.json)
  --map <file>            JSON: {"<text in a suite, class, file or test name>": ["PAY-1"]}
  --projects <A,B>        accept bracketed keys in test names only for these Jira projects
  --namespace <text>      who ran the tests, e.g. ci:gitlab/acme/payments/test
  --execution-id <text>   id of this one run, e.g. a pipeline job id
  --revision <sha>        full 40-character git SHA that was tested
  --repository <text>     repository name, for display
  --origin-type <type>    ${ORIGIN_TYPES.join(' | ')}
  --environment <env>     ${ENVIRONMENTS.join(' | ')}

In GitHub Actions the origin, revision and repository are read from the job environment.`;

export function main(argv, env) {
  const string = { type: 'string' };
  const { values: v, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      out: string, map: string, projects: string, namespace: string, 'execution-id': string, revision: string,
      repository: string, 'origin-type': string, environment: string, help: { type: 'boolean', short: 'h' },
    },
  });
  if (v.help || positionals.length !== 1) {
    console.log(USAGE);
    return v.help ? 0 : 2;
  }
  const input = positionals[0];
  const out = v.out ?? `${basename(input).replace(/\.xml$/i, '')}.echolock.json`;
  if (!/\.echolock\.json$/i.test(out)) throw new Error('--out must end in .echolock.json, otherwise ECHOLOCK ignores the attachment');
  const { size, mtimeMs } = statSync(input);
  if (size > MAX_XML_BYTES) throw new Error(`XML is larger than ${MAX_XML_BYTES} bytes`);

  const ci = provenanceFromEnv(env);
  const { manifest, warnings } = convertJUnit({
    xml: readFileSync(input),
    fileName: basename(input),
    mtimeMs,
    map: v.map ? JSON.parse(readFileSync(v.map, 'utf8')) : {},
    projects: v.projects ? v.projects.split(',').map((p) => p.trim()) : null,
    namespace: v.namespace ?? ci.namespace,
    executionId: v['execution-id'] ?? ci.executionId,
    revision: v.revision ?? ci.revision,
    repository: v.repository ?? ci.repository,
    originType: v['origin-type'] ?? (ci.executionId ? 'ci-run' : 'unknown'),
    environment: v.environment ?? (ci.executionId ? 'ci' : 'unspecified'),
  });
  if (!v.revision && ci.mergeCommit) {
    warnings.push('GITHUB_SHA on a pull_request event is a temporary merge commit, so this evidence will not match a release. Use a run triggered by a push of the commit you will release.');
    manifest.parserWarnings = warnings.slice(0, LIMITS.maxWarningsPerManifest).map(clip);
  }
  writeFileSync(out, serialize(manifest));

  const count = (result) => manifest.records.filter((r) => r.result === result).length;
  console.log(`wrote ${out}`);
  console.log(`  origin       ${manifest.producer.namespace ?? 'unknown'} # ${manifest.execution.id ?? 'unknown'}`);
  console.log(`  revision     ${manifest.subject.revision ?? 'unknown'}`);
  console.log(`  results      ${count('passed')} passed, ${count('failed')} failed, ${count('error')} error, ${count('skipped')} skipped`);
  console.log(`  requirements ${[...new Set(manifest.records.flatMap((r) => r.requirements))].sort(cmp).join(', ')}`);
  for (const w of warnings) console.error(`warning: ${w}`);
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2), process.env);
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : 'conversion failed'}`);
    process.exitCode = 1;
  }
}
