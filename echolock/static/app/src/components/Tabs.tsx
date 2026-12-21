import { useState, type Dispatch, type SetStateAction } from 'react';
import type { Analysis } from '../../../../src/engine/types';
import type { ReleaseInfo, SampleId, ScanStats, ScanView } from '../../../../src/contracts';
import type { ActivityEvent, Recommendation } from '../../../../src/presentation/types';
import { SAMPLE_REVISION } from '../../../../src/contracts';
import { nameFiles } from '../../../../src/presentation';
import { evidenceExample } from '../../../../src/sample/format-example';
import { api } from '../api';
import { dateTime, plural, shortOrigin, shortSha, time } from '../format';
import { Empty, IssueLink, IssueList, Notice, StatusMark } from './ui';

const PRIORITY = { 1: 'Blocks support', 2: 'Unresolved', 3: 'Improves resilience' } as const;

export function Findings({ a, recs, artifacts, live, onShow }: { a: Analysis; recs: Recommendation[]; artifacts: ScanView['artifacts']; live: boolean; onShow: (nodeId: string) => void }) {
  return (
    <>
      <section aria-labelledby="rec-h">
        <h2 id="rec-h">What to do next{recs.length > 0 && ` (${recs.length})`}</h2>
        {recs.length === 0 ? <Empty title="Nothing to act on"><p>No finding in this scan needs a follow-up. That covers recorded evidence only.</p></Empty> : (
          <ol className="recs">
            {recs.map((r) => (
              <li key={r.id} className={`p${r.priority}`}>
                <div className="rec-side"><span className="rec-p">{PRIORITY[r.priority]}</span><span className="mono fine">{r.finding}</span></div>
                <div>
                  <h3>{r.title}</h3>
                  {r.requirements.length > 0 && <p className="affects">Affects <IssueList keys={r.requirements} live={live} /></p>}
                  <p>{r.why}</p>
                  <p><strong>Next:</strong> {r.action}</p>
                  <p className="fine">Limitation: {r.limitation}</p>
                </div>
                {(r.originKey || r.requirements[0]) && <button type="button" onClick={() => onShow(r.originKey ? `origin:${r.originKey}` : `req:${r.requirements[0]}`)}>Show in graph<span className="sr-only">: {r.title}</span></button>}
              </li>
            ))}
          </ol>
        )}
        <p className="fine">ECHOLOCK never changes Jira. A gap counts as closed only after new evidence is attached and the release is reassessed.</p>
      </section>
      <section aria-labelledby="find-h">
        <h2 id="find-h">Every rule that was triggered ({a.findings.length})</h2>
        {a.findings.length > 0 && (
          <div className="table-wrap"><table>
            <thead><tr><th scope="col">Severity</th><th scope="col">Finding</th><th scope="col">Detail</th></tr></thead>
            <tbody>{a.findings.map((f, i) => <tr key={`${f.code}${f.target}${i}`}><td className={`sev sev-${f.severity}`}>{f.severity}</td><td className="mono">{f.code}</td><td className="wrap">{nameFiles(f.message, artifacts)}</td></tr>)}</tbody>
          </table></div>
        )}
      </section>
    </>
  );
}

export function Evidence({ a, view, stats, live }: { a: Analysis; view: ScanView; stats: ScanStats; live: boolean }) {
  const byTarget = new Map(a.findings.map((f) => [`${f.code}|${f.target}`, f.message]));
  const refs = Object.keys(view.artifacts).sort();
  return (
    <>
      <section aria-labelledby="art-h">
        <h2 id="art-h">Evidence files ({refs.length})</h2>
        {refs.length === 0 && !a.scan.complete ? <Empty title="No evidence files could be read"><p>The scan is incomplete, so some may exist. See the scan record below.</p></Empty> : refs.length === 0 ? <Empty title="No evidence files found"><p>Attach a file ending in <code>.echolock.json</code> to a work item in this scope. If you have just attached one, wait a moment and choose Reassess: Jira search can lag behind.</p></Empty> : (
          <div className="table-wrap"><table>
            <thead><tr><th scope="col">File</th><th scope="col">Work item</th><th scope="col">Used as</th><th scope="col">Execution</th><th scope="col">Tests</th></tr></thead>
            <tbody>
              {refs.map((ref) => {
                const f = view.artifacts[ref]!;
                const units = a.units.filter((u) => u.sources.includes(ref));
                const dup = byTarget.get(`DUPLICATE_ARTIFACT|att:${ref}`);
                const bad = byTarget.get(`INVALID_MANIFEST|att:${ref}`);
                const origins = a.origins.filter((o) => o.attachments.includes(ref));
                const unread = f.fetchStatus !== 'ok' && f.fetchStatus !== 'too_large';
                const use = unread ? `Not read (${f.fetchStatus.replace(/_/g, ' ')})` : bad ? 'Rejected' : dup ? 'Identical copy, adds nothing' : units.length === 0 ? 'Not evaluated (scan limit)' : byTarget.has(`STALE_EVIDENCE|att:${ref}`) ? 'Another revision' : 'Evaluated';
                return (
                  <tr key={ref}>
                    <th scope="row" className="mono wrap">{f.filename}{bad && <div className="fine">{bad}</div>}</th>
                    <td><IssueLink k={f.issueKey} live={live} /></td>
                    <td>{use}</td>
                    <td className="mono" title={origins.map((o) => o.originKey).join('\n') || undefined}>{origins.length ? origins.map((o) => shortOrigin(o.originKey)).join(', ') : units.length ? 'Unresolved' : ''}</td>
                    <td>{units.length > 0 && <details><summary>{plural(units.length, 'test')}</summary><ul className="tests">{units.map((u) => <li key={u.unitId}><b>{u.result}</b> {u.testId}</li>)}</ul></details>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table></div>
        )}
      </section>
      <section aria-labelledby="scan-h">
        <h2 id="scan-h">Scan record</h2>
        {a.scan.problems.length > 0 && <Notice tone="danger" title={`${plural(a.scan.problems.length, 'item')} could not be read`}><ul>{a.scan.problems.map((p, i) => <li key={i}><span className="mono">{p.kind} {p.ref}</span>: {p.status.replace(/_/g, ' ')}</li>)}</ul></Notice>}
        <dl className="kv wide">
          <dt>Evaluated</dt><dd>{dateTime(a.evaluatedAt)}</dd>
          <dt>Policy</dt><dd><span className="mono">{a.policy.id}</span> {a.policy.description}</dd>
          <dt>Engine</dt><dd className="mono">{a.engineVersion}</dd>
          <dt>Target revision</dt><dd className="mono wrap">{a.targetRevision ?? 'Not set'}</dd>
          <dt>Work done</dt><dd>{live ? `${plural(stats.requests, 'Jira request')}, ${stats.retries} retried, ${stats.elapsedMs} ms collecting, ${stats.engineMs} ms evaluating` : `No Jira requests (sample), ${stats.engineMs} ms evaluating`}</dd>
        </dl>
        <h3>Limits of this analysis</h3>
        <ul className="plain">{a.limitations.map((l) => <li key={l}>{l}</li>)}</ul>
      </section>
    </>
  );
}

const KIND = { ANALYSIS_COMPLETED: 'Analysis completed', EVIDENCE_REASSESSED: 'Evidence reassessed', WITHDRAWAL_SIMULATED: 'Withdrawal simulated', BASELINE_RESTORED: 'Baseline restored', SCAN_FAILED: 'Scan failed' } as const;

export function Activity({ log }: { log: ActivityEvent[] }) {
  return (
    <section aria-labelledby="act-h">
      <h2 id="act-h">Activity in this session</h2>
      <p className="lede">Kept in this browser tab only, up to 50 events. It is not a stored or tamper-proof audit log, and it clears when you leave the page.</p>
      {log.length === 0 ? <Empty title="Nothing yet"><p>Run an analysis to start the trail.</p></Empty> : (
        <ol className="trail">
          {log.map((e) => (
            <li key={e.seq}>
              <time dateTime={e.at}>{time(e.at)}</time>
              <div>
                <p><strong>{KIND[e.kind]}</strong> <span className={e.simulation ? 'tag sim' : 'tag'}>{e.simulation ? 'Simulation' : e.mode === 'sample' ? 'Sample data' : 'Jira data'}</span></p>
                <p>{e.detail}</p>
                {e.affected.length > 0 && <ul className="moves">{e.affected.map((t) => <li key={t.key}><span className="mono">{t.key}</span> <StatusMark status={t.before} /> <span aria-label="to">→</span> <StatusMark status={t.after} /></li>)}</ul>}
                <p className="fine">{e.scopeLabel}{e.policyId && <> · policy <span className="mono">{e.policyId}</span></>}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

const KITS: { id: SampleId; label: string }[] = [
  { id: 'concentrated', label: 'One execution (1 file)' },
  { id: 'distributed', label: 'Three executions (3 files)' },
  { id: 'redundant', label: 'Two full executions (2 files)' },
  { id: 'failing', label: 'A failing test (1 file)' },
];
const KEY_RE = /^[A-Z][A-Z0-9_]{0,9}-[1-9][0-9]{0,8}$/;

export interface SetupState {
  /** null until the user types a key or prepares files. */
  keys: string[] | null;
  kit: SampleId;
  out: { targetRevision: string; files: { filename: string; content: string }[] } | null;
}
export const NEW_SETUP: SetupState = { keys: null, kit: 'redundant', out: null };

interface SetupProps {
  state: SetupState;
  onState: Dispatch<SetStateAction<SetupState>>;
  /** Set while sample data is showing. */
  onJiraData: (() => void) | null;
  releases: ReleaseInfo[];
  projectKey: string;
  suggestedKeys: string[];
}

export function Setup({ state, onState, onJiraData, releases, projectKey, suggestedKeys }: SetupProps) {
  const { kit, out } = state;
  const keys = state.keys ?? [0, 1, 2].map((i) => suggestedKeys[i] ?? '');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const valid = keys.every((k) => KEY_RE.test(k)) && new Set(keys).size === 3;
  const example = evidenceExample(KEY_RE.test(keys[0]!) ? keys[0]! : `${projectKey || 'KEY'}-1`, releases.find((r) => r.declaredRevision)?.declaredRevision ?? '0123456789abcdef0123456789abcdef01234567');
  const NAMES = ['Authentication', 'Payment validation', 'Audit log'];

  async function build() {
    setBusy(true);
    setError(null);
    const r = await api.kit(kit, keys);
    setBusy(false);
    onState({ keys, kit, out: r.ok ? r : null });
    if (!r.ok) setError(r.error.message);
  }
  return (
    <section aria-labelledby="setup-h" className="setup">
      <h2 id="setup-h">Set up a release in {projectKey || 'this project'}</h2>
      <p className="lede">ECHOLOCK only reads Jira, so you create these items yourself. It takes about five minutes.</p>
      {onJiraData && <Notice quiet tone="warning" title="You are viewing sample data" action={<button type="button" onClick={onJiraData}>Switch to Jira data</button>}>Analyze reads the sample, not the release you set up here, until you switch.</Notice>}
      <ol className="steps">
        <li>
          <h3>Create a release</h3>
          <p>In Jira, open Releases and create a version. Its description tells ECHOLOCK which commit you are shipping. To try the sample files from step 3, use the commit they were recorded for:</p>
          <Copy text={`echolock-revision: ${SAMPLE_REVISION}`} />
          <p>For your own evidence, use the full 40-character git SHA that you tested.</p>
          {releases.length > 0 && <p className="fine">Releases visible to you: {releases.slice(0, 6).map((r) => `${r.name} (${r.declaredRevision ? shortSha(r.declaredRevision) : r.revisionProblem === 'ambiguous' ? 'two different revisions declared' : 'no revision declared'})`).join(', ')}</p>}
        </li>
        <li>
          <h3>Mark what must be verified</h3>
          <p>Create or pick the work items that need evidence. Set their Fix version to the release and add this label:</p>
          <Copy text="echolock-requirement" />
        </li>
        <li>
          <h3>Attach evidence</h3>
          <p>Attach one or more <code>.echolock.json</code> files to any work item in the same release. Each file records one test execution, and each test names the work items it verifies.</p>
          <div className="kit">
            <h4>Need files to try it with?</h4>
            <p>These come from real runs of a small demo payment service in a controlled test environment. Enter three of your requirement keys and ECHOLOCK writes them into the files.</p>
            <div className="kit-keys">
              {NAMES.map((n, i) => (
                <label key={n}>{n}<input className="mono" value={keys[i]} placeholder={`${projectKey || 'KEY'}-${i + 1}`} spellCheck={false} disabled={busy} onChange={(e) => onState({ kit, out: null, keys: keys.map((k, j) => (j === i ? e.target.value.trim().toUpperCase() : k)) })} aria-invalid={keys[i] !== '' && !KEY_RE.test(keys[i]!)} /></label>
              ))}
              <label>Evidence set<select value={kit} disabled={busy} onChange={(e) => onState({ ...state, kit: e.target.value as SampleId, out: null })}>{KITS.map((k) => <option key={k.id} value={k.id}>{k.label}</option>)}</select></label>
              <button type="button" className="primary" aria-disabled={busy} disabled={!valid} onClick={() => { if (!busy) void build(); }}>{busy ? 'Preparing…' : 'Prepare files'}</button>
            </div>
            {!valid && <p className="fine">Enter three different work item keys, for example {projectKey || 'PAY'}-1.</p>}
            <p className="sr-only" role="status">{out ? `${plural(out.files.length, 'file')} ready` : ''}</p>
            {error && <Notice tone="danger" title="The files could not be prepared">{error}</Notice>}
            {out && (
              <ul className="files">
                {out.files.map((f) => <FileRow key={f.filename} {...f} />)}
                <li className="fine">Set the release description to <span className="mono">echolock-revision: {out.targetRevision}</span> so the files match the release.</li>
              </ul>
            )}
          </div>
        </li>
        <li>
          <h3>Run the experiment</h3>
          <p>Come back to this page, choose <strong>Jira data</strong> and your release at the top, then Analyze. If the release is not in the list, choose <strong>Refresh releases</strong>. If something else you just added is missing, wait a moment and choose Reassess: Jira search can lag behind.</p>
          <p>With the set <strong>Two full executions</strong>, attach only <code>run-all-1.echolock.json</code> and analyze the release: every requirement is supported, and withdrawing that one execution removes all of it. Keep this page open, attach <code>run-all-2.echolock.json</code> in a second browser tab, then come back and choose Reassess. Resilience changes only if the new evidence is usable.</p>
        </li>
      </ol>
      <h3>Use your own test results</h3>
      <p>Write one file per test run, named <code>anything.echolock.json</code>. Use the same execution id only for results from the same run. Results are <code>passed</code>, <code>failed</code>, <code>error</code> or <code>skipped</code>. Files over 512 KB, with unknown fields or with an abbreviated SHA are rejected.</p>
      <details><summary>Show a minimal evidence file</summary><pre tabIndex={0}>{example}</pre><CopyButton text={example} label="Copy example" /></details>
    </section>
  );
}

function FileRow({ filename, content }: { filename: string; content: string }) {
  function download() {
    const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <li>
      <span className="mono wrap">{filename}</span>
      <button type="button" aria-label={`Download ${filename}`} onClick={download}>Download</button>
      <CopyButton text={content} label="Copy contents" of={filename} />
    </li>
  );
}

function CopyButton({ text, label = 'Copy', of }: { text: string; label?: string; of?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  return (
    <button type="button" onClick={() => {
      navigator.clipboard.writeText(text).then(() => setState('done'), () => setState('failed')).finally(() => setTimeout(() => setState('idle'), 2000));
    }}><span aria-live="polite">{state === 'done' ? 'Copied' : state === 'failed' ? 'Select and copy manually' : label}</span>{of && <span className="sr-only"> of {of}</span>}</button>
  );
}
function Copy({ text }: { text: string }) {
  return <div className="copy"><code>{text}</code><CopyButton text={text} /></div>;
}
