#!/usr/bin/env node
/**
 * Optional: creates the ECHOLOCK demo data on a Jira Cloud site that YOU own. No dependencies.
 *
 *   node tools/seed-demo.mjs --project PAY             # dry run: prints the plan, no network calls
 *   node tools/seed-demo.mjs --project PAY --apply     # creates it
 *
 * Credentials come from JIRA_SITE, JIRA_EMAIL and JIRA_API_TOKEN, or are asked for. The token is not echoed, printed or
 * written to disk. The script only reads, creates and attaches. It never edits or deletes anything.
 */
import { readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const EVIDENCE_DIR = join(import.meta.dirname, '../fixtures/evidence/generated');
const PROJECT_KEY_RE = /^[A-Z][A-Z0-9_]{0,9}$/;
const REQUIREMENT_LABEL = 'echolock-requirement';
const EVIDENCE_LABEL = 'echolock-demo-evidence';

/** Keys used by the generated manifests, and the work item created for each. */
export const REQUIREMENTS = [
  { sourceKey: 'PAY-1', summary: 'Authentication and session validation' },
  { sourceKey: 'PAY-2', summary: 'Payment input validation' },
  { sourceKey: 'PAY-3', summary: 'Audit-log generation' },
];
const RELEASES = [
  { name: 'Payments 2.4', scenario: 'A-single-origin' },
  { name: 'Payments 2.5', scenario: 'B-three-origins' },
  { name: 'Payments 2.6', scenario: 'C-redundant' },
];

export function planSeed(evidenceDir = EVIDENCE_DIR) {
  return RELEASES.map(({ name, scenario }) => {
    const dir = join(evidenceDir, scenario);
    const { targetRevision, attachments } = JSON.parse(readFileSync(join(dir, 'scenario.json'), 'utf8'));
    return {
      name,
      description: `echolock-revision: ${targetRevision}`,
      evidenceSummary: `Verification evidence for ${name}`,
      files: attachments.map(({ file }) => ({ filename: file, manifest: JSON.parse(readFileSync(join(dir, file), 'utf8')) })),
    };
  });
}

/** Copy of a manifest that points at the created work items. Results, origin and revision stay as recorded. */
export function remapManifest(manifest, keyMap) {
  const copy = structuredClone(manifest);
  for (const record of copy.records) {
    record.requirements = record.requirements.map((key) => {
      const to = keyMap.get(key);
      if (!to) throw new Error(`no work item for requirement ${key}`);
      return to;
    });
  }
  const pairs = [...keyMap].map(([from, to]) => `${from} to ${to}`).join(', ');
  copy.limitations = [...(copy.limitations ?? []), `Requirement keys were remapped for this demo project: ${pairs}. Test results, origin and revision are unchanged.`];
  return copy;
}

/** Only Jira Cloud over HTTPS, so the token cannot be sent anywhere else. */
export function parseSite(value) {
  let url;
  try {
    url = new URL(value.includes('://') ? value : `https://${value}`);
  } catch {
    throw new Error('site must look like https://your-site.atlassian.net');
  }
  const plain = !url.username && !url.password && !url.port && url.pathname === '/' && !url.search && !url.hash;
  if (url.protocol !== 'https:' || !plain || !/^[a-z0-9][a-z0-9-]*\.atlassian\.net$/.test(url.hostname)) {
    throw new Error('site must look like https://your-site.atlassian.net');
  }
  return url.origin;
}

export function createClient({ site, email, token, fetchImpl = fetch }) {
  const origin = parseSite(site);
  const authorization = `Basic ${Buffer.from(`${email}:${token}`).toString('base64')}`;
  return async function request(method, path, { json, form } = {}) {
    const res = await fetchImpl(`${origin}${path}`, {
      method,
      redirect: 'error',
      signal: AbortSignal.timeout(30_000),
      headers: {
        Accept: 'application/json',
        Authorization: authorization,
        ...(json ? { 'Content-Type': 'application/json' } : {}),
        ...(form ? { 'X-Atlassian-Token': 'no-check' } : {}),
      },
      ...(json ? { body: JSON.stringify(json) } : form ? { body: form } : {}),
    });
    const body = await res.json().catch(() => null);
    if (!res.ok) {
      const reasons = [...(body?.errorMessages ?? []), ...Object.entries(body?.errors ?? {}).map(([k, v]) => `${k}: ${v}`)];
      throw new Error(`Jira answered HTTP ${res.status} to ${method} ${path.split('?')[0]}${reasons.length ? ` (${reasons.join('; ').slice(0, 300)})` : ''}`);
    }
    return body;
  };
}

const paragraph = (text) => ({ type: 'doc', version: 1, content: [{ type: 'paragraph', content: [{ type: 'text', text }] }] });

/** Task if the project has it, otherwise the first type that is not a subtask. Fails before anything is written. */
async function pickIssueType(request, projectKey) {
  const base = `/rest/api/3/issue/createmeta/${projectKey}/issuetypes`;
  const { issueTypes = [] } = await request('GET', base);
  const usable = issueTypes.filter((t) => !t.subtask);
  const type = usable.find((t) => t.name === 'Task') ?? usable[0];
  if (!type) throw new Error(`you cannot create work items in ${projectKey}`);
  const { fields = [], total = 0 } = await request('GET', `${base}/${type.id}?maxResults=200`);
  const missing = ['labels', 'fixVersions'].filter((id) => !fields.some((f) => f.fieldId === id));
  if (missing.length && fields.length >= total) {
    throw new Error(`the create form for "${type.name}" in ${projectKey} has no ${missing.join(' or ')} field. Add it in project settings, then run again. Nothing was created`);
  }
  return type;
}

async function attach(request, issueKey, filename, manifest) {
  const form = new FormData();
  form.append('file', new Blob([`${JSON.stringify(manifest, null, 2)}\n`], { type: 'application/json' }), filename);
  await request('POST', `/rest/api/3/issue/${issueKey}/attachments`, { form });
}

export async function seed({ request, projectKey, plan, log }) {
  const project = await request('GET', `/rest/api/3/project/${projectKey}`);
  const existing = new Set((await request('GET', `/rest/api/3/project/${projectKey}/versions`)).map((v) => v.name));
  const todo = plan.filter(({ name }) => {
    if (existing.has(name)) log(`skipped "${name}": a release with this name already exists. It was not checked or changed.`);
    return !existing.has(name);
  });
  if (!todo.length) return;
  const type = await pickIssueType(request, projectKey);

  for (const release of todo) {
    const created = [];
    try {
      const version = await request('POST', '/rest/api/3/version', {
        json: { name: release.name, description: release.description, projectId: Number(project.id), released: false },
      });
      created.push(`release "${release.name}"`);
      const createIssue = async (summary, label, description) => {
        const { key } = await request('POST', '/rest/api/3/issue', {
          json: {
            fields: {
              project: { key: projectKey },
              issuetype: { id: type.id },
              summary,
              labels: [label],
              fixVersions: [{ id: version.id }],
              description: paragraph(description),
            },
          },
        });
        created.push(key);
        return key;
      };
      const keyMap = new Map();
      for (const { sourceKey, summary } of REQUIREMENTS) {
        keyMap.set(sourceKey, await createIssue(summary, REQUIREMENT_LABEL, 'ECHOLOCK demo: a verification requirement for this release.'));
      }
      const evidenceKey = await createIssue(release.evidenceSummary, EVIDENCE_LABEL, 'ECHOLOCK demo: evidence from a controlled demo service. Not production evidence.');
      for (const { filename, manifest } of release.files) {
        await attach(request, evidenceKey, filename, remapManifest(manifest, keyMap));
        created.push(`${filename} on ${evidenceKey}`);
      }
      log(`created "${release.name}": requirements ${[...keyMap.values()].join(', ')}; evidence ${evidenceKey} (${release.files.length} file${release.files.length === 1 ? '' : 's'})`);
    } catch (e) {
      if (created.length) log(`"${release.name}" is incomplete. Created so far: ${created.join(', ')}. Remove these in Jira before you run this again, because an existing release is skipped.`);
      throw e;
    }
  }
}

/** Attaches one more generated manifest to the evidence work item of a release this script created. */
export async function addEvidence({ request, projectKey, releaseName, filename, manifest, log }) {
  const version = (await request('GET', `/rest/api/3/project/${projectKey}/versions`)).find((v) => v.name === releaseName);
  if (!version) throw new Error(`no release named "${releaseName}" in ${projectKey}`);
  const { issues } = await request('POST', '/rest/api/3/search/jql', {
    json: {
      jql: `project = "${projectKey}" AND fixVersion = ${Number(version.id)} AND labels IN ("${REQUIREMENT_LABEL}", "${EVIDENCE_LABEL}") ORDER BY key ASC`,
      fields: ['summary', 'labels', 'attachment'],
      maxResults: 100,
    },
  });
  const only = (what, test) => {
    const found = issues.filter(test);
    if (found.length !== 1) throw new Error(`expected exactly one ${what} in "${releaseName}", found ${found.length}`);
    return found[0];
  };
  const keyMap = new Map(
    REQUIREMENTS.map(({ sourceKey, summary }) => [
      sourceKey,
      only(`requirement "${summary}"`, (i) => i.fields.labels.includes(REQUIREMENT_LABEL) && i.fields.summary === summary).key,
    ]),
  );
  const evidence = only('evidence work item', (i) => i.fields.labels.includes(EVIDENCE_LABEL));
  if ((evidence.fields.attachment ?? []).some((a) => a.filename === filename)) {
    log(`skipped: ${evidence.key} already has ${filename}`);
    return;
  }
  if (!version.description?.includes(manifest.subject.revision)) log(`warning: "${releaseName}" does not declare revision ${manifest.subject.revision}, so this evidence will not count for it.`);
  await attach(request, evidence.key, filename, remapManifest(manifest, keyMap));
  log(`attached ${filename} to ${evidence.key}. Scan "${releaseName}" again in ECHOLOCK to reassess it.`);
}

// --- CLI ---------------------------------------------------------------------------------------------------------

function askHidden(question) {
  return new Promise((done, fail) => {
    const { stdin, stdout } = process;
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.setEncoding('utf8');
    stdin.resume();
    let value = '';
    const finish = (settle, result) => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.off('data', onData);
      stdout.write('\n');
      settle(result);
    };
    const onData = (chunk) => {
      for (const c of chunk) {
        if (c === '\r' || c === '\n') return finish(done, value.trim());
        if (c === '\u0003') return finish(fail, new Error('cancelled'));
        if (c === '\u007f' || c === '\b') value = value.slice(0, -1);
        else value += c;
      }
    };
    stdin.on('data', onData);
  });
}

async function credentials(env) {
  let { JIRA_SITE: site, JIRA_EMAIL: email, JIRA_API_TOKEN: token } = env;
  if ((!site || !email || !token) && !process.stdin.isTTY) throw new Error('set JIRA_SITE, JIRA_EMAIL and JIRA_API_TOKEN, or run this in a terminal');
  if (!site || !email) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    site ||= (await rl.question('Jira site (https://your-site.atlassian.net): ')).trim();
    email ||= (await rl.question('Atlassian account email: ')).trim();
    rl.close();
  }
  parseSite(site); // before asking for the token
  token ||= await askHidden('API token (not shown): ');
  if (!email || !token) throw new Error('email and API token are required');
  return { site, email, token };
}

const USAGE = `Usage: node tools/seed-demo.mjs --project KEY [--apply]
       node tools/seed-demo.mjs --project KEY --release "Payments 2.4" --add-evidence <file.echolock.json> [--apply]

Without --apply nothing is sent to Jira; the plan is printed. Use only a site and project you own.
--add-evidence attaches one more generated manifest to a release this script created, for example
fixtures/evidence/generated/C-redundant/run-all-2.echolock.json`;

export async function main(argv, env) {
  const { values: v } = parseArgs({
    args: argv,
    options: {
      project: { type: 'string' },
      release: { type: 'string' },
      'add-evidence': { type: 'string' },
      apply: { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (v.help || !v.project || Boolean(v.release) !== Boolean(v['add-evidence'])) {
    console.log(USAGE);
    return v.help ? 0 : 2;
  }
  if (!PROJECT_KEY_RE.test(v.project)) throw new Error('--project must be a Jira project key such as PAY');
  const log = (line) => console.log(line);

  let run;
  if (v.release) {
    const filename = basename(v['add-evidence']);
    if (!/\.echolock\.json$/i.test(filename)) throw new Error('--add-evidence must be a *.echolock.json file');
    const manifest = JSON.parse(readFileSync(v['add-evidence'], 'utf8'));
    log(`Plan for ${v.project}: attach ${filename} (execution ${manifest.execution.id}) to the evidence work item of "${v.release}".`);
    run = (request) => addEvidence({ request, projectKey: v.project, releaseName: v.release, filename, manifest, log });
  } else {
    const plan = planSeed();
    log(`Plan for ${v.project}:`);
    for (const r of plan) {
      log(`  release "${r.name}" (${r.description})`);
      for (const { summary } of REQUIREMENTS) log(`    requirement   ${summary}`);
      log(`    evidence      ${r.evidenceSummary}: ${r.files.map((f) => f.filename).join(', ')}`);
    }
    run = (request) => seed({ request, projectKey: v.project, plan, log });
  }
  if (!v.apply) {
    log('Dry run: nothing was sent to Jira, and existing releases were not checked. Add --apply to do this.');
    return 0;
  }
  await run(createClient(await credentials(env)));
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = await main(process.argv.slice(2), process.env);
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : 'failed'}`);
    process.exitCode = 1;
  }
}
