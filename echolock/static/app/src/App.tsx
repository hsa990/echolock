import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { view as forgeView } from '@forge/bridge';
import type { ReleaseInfo, SampleId, ScanResponse } from '../../../src/contracts';
import { SAMPLE_IDS, SAMPLES } from '../../../src/contracts';
import { analysisCompleted, append, baselineRestored, buildRecommendations, buildTopology, evidenceReassessed, nameFiles, reassess, scanFailed, withdrawalSimulated } from '../../../src/presentation';
import type { ActivityEvent, Reassessment } from '../../../src/presentation/types';
import { api } from './api';
import { Compare, type OkScan } from './components/Compare';
import { Lab, Readout } from './components/Lab';
import { Activity, Evidence, Findings, NEW_SETUP, Setup, type SetupState } from './components/Tabs';
import { focusSoon, Notice } from './components/ui';
import { headline, plural, shortOrigin } from './format';
import { PreviewControls } from './PreviewControls';

const SHA_RE = /^[0-9a-f]{40}$/;
const WHOLE_PROJECT = 'project';
const TABS = [['lab', 'Stress lab'], ['compare', 'Compare releases'], ['findings', 'Findings'], ['evidence', 'Evidence'], ['activity', 'Activity'], ['setup', 'Setup']] as const;
type Tab = (typeof TABS)[number][0];
type Mode = 'live' | 'sample';
const now = () => new Date().toISOString();
const labelOf = (s: OkScan) => `${s.mode === 'sample' ? 'Sample: ' : ''}${s.view.release?.name ?? `Project ${s.analysis.scope.key}`}`;

export function App() {
  const [releases, setReleases] = useState<ReleaseInfo[]>([]);
  const [projectKey, setProjectKey] = useState('');
  const [releaseError, setReleaseError] = useState<string | null>(null);
  const [releasesLoaded, setReleasesLoaded] = useState(false);
  const [mode, setMode] = useState<Mode>('live');
  const [releaseId, setReleaseId] = useState(WHOLE_PROJECT);
  const [revision, setRevision] = useState('');
  const [sampleId, setSampleId] = useState<SampleId>('concentrated');
  const [busy, setBusy] = useState(false);
  const [scan, setScan] = useState<OkScan | null>(null);
  const [scanKey, setScanKey] = useState('');
  const [error, setError] = useState<Extract<ScanResponse, { ok: false }>['error'] | null>(null);
  const [change, setChange] = useState<Reassessment | null>(null);
  const [withdrawn, setWithdrawn] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('lab');
  const [log, setLog] = useState<ActivityEvent[]>([]);
  const [otherId, setOtherId] = useState('');
  const [other, setOther] = useState<ScanResponse | null>(null);
  const [otherBusy, setOtherBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [setup, setSetup] = useState<SetupState>(NEW_SETUP); // kept here so that prepared files survive a tab change
  // Tickets: a response is used only if nothing has replaced or cancelled the request since.
  const latest = useRef(0);
  const otherLatest = useRef(0);
  const scopeChosen = useRef(false);
  const listLatest = useRef(0);
  const form = useRef({ releases, releaseId, revision });
  form.current = { releases, releaseId, revision };

  const clearCompare = useCallback(() => {
    otherLatest.current++;
    setOther(null);
    setOtherId('');
    setOtherBusy(false);
  }, []);
  const clearResults = useCallback(() => {
    setScan(null);
    setChange(null);
    setWithdrawn(null);
    setSelected(null);
    clearCompare();
  }, [clearCompare]);

  const loadReleases = useCallback(async (): Promise<boolean> => {
    const ticket = ++listLatest.current;
    const r = await api.releases();
    if (ticket !== listLatest.current) return false;
    setReleasesLoaded(true);
    if (!r.ok) { setReleaseError(r.error.message); return false; }
    setReleaseError(r.complete ? null : r.releases.length ? 'Some releases could not be read, so this list is incomplete.' : 'The releases in this project could not be read from Jira. You can still analyze the whole project.');
    setReleases(r.releases);
    setProjectKey(r.projectKey);
    const first = r.releases.find((x) => !x.archived && !x.released && x.declaredRevision) ?? r.releases.find((x) => !x.archived);
    // Refreshing the list must not overwrite a scope the user has already chosen.
    if (first && !scopeChosen.current) { setReleaseId(first.id); setRevision(first.declaredRevision ?? ''); return r.complete; }
    // A revision read from Jira follows Jira. One the user typed stays.
    const was = form.current.releases.find((x) => x.id === form.current.releaseId);
    const is = r.releases.find((x) => x.id === form.current.releaseId);
    if (was && is && form.current.revision === (was.declaredRevision ?? '')) setRevision(is.declaredRevision ?? '');
    return r.complete;
  }, []);
  useEffect(() => {
    void forgeView.theme?.enable?.().catch(() => undefined);
    void loadReleases();
    // Releases are created and edited in another Jira tab, so read the list again when the user comes back.
    const onVisible = () => { if (document.visibilityState === 'visible') void loadReleases(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [loadReleases]);

  const revisionOk = revision === '' || SHA_RE.test(revision);
  const release = releases.find((r) => r.id === releaseId);

  /** Resolves to true when this scan succeeded and nothing replaced it. */
  const run = useCallback(async (nextMode: Mode, id: string, rev: string): Promise<boolean> => {
    const ticket = ++latest.current;
    scopeChosen.current = scopeChosen.current || nextMode === 'live';
    // Never leave results from one data source under the label of the other.
    if (scan && scan.mode !== nextMode) clearResults();
    setBusy(true);
    setStatus('Analyzing.');
    setError(null);
    setMode(nextMode);
    const r = nextMode === 'sample' ? await api.sample(id as SampleId) : await api.scan(id === WHOLE_PROJECT ? null : id, rev || null);
    if (ticket !== latest.current) return false; // a newer scan has replaced this one
    setBusy(false);
    setWithdrawn(null);
    setSelected(null);
    const key = `${nextMode}|${id}|${rev}`;
    if (!r.ok) {
      setError(r.error);
      setScan(null);
      setChange(null);
      setStatus('The analysis did not run.');
      setLog((l) => append(l, scanFailed({ at: now(), mode: nextMode, scopeLabel: id === WHOLE_PROJECT ? 'Whole project' : `Release ${id}` }, r.error)));
      return false;
    }
    const again = scan !== null && key === scanKey ? reassess(scan.analysis, r.analysis) : null;
    setChange(again);
    setStatus(`Analysis complete for ${labelOf(r)}. ${headline(r.analysis)}`);
    setScan(r);
    setScanKey(key);
    if (!again) clearCompare();
    const base = { at: now(), mode: r.mode, scopeLabel: labelOf(r) };
    setLog((l) => append(l, again && scan ? evidenceReassessed(base, scan.analysis, r.analysis) : analysisCompleted(base, r.analysis)));
    return true;
  }, [scan, scanKey, clearCompare, clearResults]);

  const withdraw = useCallback((originKey: string | null) => {
    if (!scan || originKey === withdrawn) return;
    const base = { at: now(), mode: scan.mode, scopeLabel: labelOf(scan) };
    if (originKey) setLog((l) => append(l, withdrawalSimulated(base, scan.analysis, originKey)));
    else if (withdrawn) setLog((l) => append(l, baselineRestored(base, scan.analysis, withdrawn)));
    setWithdrawn(originKey);
    const w = originKey ? scan.analysis.withdrawals.find((x) => x.originKey === originKey) : null;
    const lost = w ? [...w.toFail, ...w.toUnknown] : [];
    setStatus(!w ? 'Baseline restored.' : `Execution ${shortOrigin(w.originKey)} withdrawn in the simulation. ${lost.length ? `Lost support: ${lost.join(', ')}.` : scan.analysis.scan.complete ? 'No requirement lost support.' : 'No requirement lost support in the data that could be read.'}`);
  }, [scan, withdrawn]);

  async function pickOther(id: string) {
    const ticket = ++otherLatest.current;
    setOtherId(id);
    setOther(null);
    setOtherBusy(true);
    setStatus('Analyzing the second release.');
    const r = mode === 'sample' ? await api.sample(id as SampleId) : await api.scan(id, releases.find((x) => x.id === id)?.declaredRevision ?? null);
    if (ticket !== otherLatest.current) return;
    setOther(r);
    setOtherBusy(false);
    setStatus(r.ok ? `Comparison ready for ${labelOf(r)}. ${headline(r.analysis)}` : ''); // a failure is announced by its notice
  }
  function openScope(id: string) {
    goTo('lab');
    if (mode === 'sample') { setSampleId(id as SampleId); void run('sample', id, ''); return; }
    const rev = releases.find((r) => r.id === id)?.declaredRevision ?? '';
    setReleaseId(id);
    setRevision(rev);
    void run('live', id, rev);
  }
  async function openSample() {
    setTab('lab');
    setSampleId('concentrated');
    await run('sample', 'concentrated', '');
    focusSoon('#tab-lab');
  }
  function showJiraData(next: Tab = 'lab') {
    latest.current++; // cancels a sample that is still loading
    setBusy(false);
    setStatus('Showing Jira data. Select Analyze to read the release.');
    setError(null);
    clearResults();
    setMode('live');
    setTab(next);
  }
  /** For controls inside a panel: they unmount with it, so focus moves to the tab they opened. */
  function goTo(id: Tab) {
    setTab(id);
    focusSoon(`#tab-${id}`);
  }

  const a = scan?.analysis ?? null;
  const sim = useMemo(() => (a && withdrawn ? a.withdrawals.find((w) => w.originKey === withdrawn) ?? null : null), [a, withdrawn]);
  const topology = useMemo(() => (a ? buildTopology(a, withdrawn) : null), [a, withdrawn]);
  const recs = useMemo(() => {
    if (!scan) return [];
    const named = (text: string) => nameFiles(text, scan.view.artifacts);
    return buildRecommendations(scan.analysis).map((r) => ({ ...r, title: named(r.title), why: named(r.why), action: named(r.action) }));
  }, [scan]);
  function submit() {
    if (busy || (mode === 'live' && !revisionOk)) return;
    const fromSetup = tab === 'setup';
    void (mode === 'sample' ? run('sample', sampleId, '') : run('live', releaseId, revision)).then((ok) => { if (ok && fromSetup) setTab('lab'); });
  }
  const live = scan?.mode === 'live';
  const scopeKey = mode === 'sample' ? `sample|${sampleId}|` : `live|${releaseId}|${revision}`;
  const isRerun = scan !== null && scopeKey === scanKey;

  return (
    <div className="app">
      {__PREVIEW__ && <PreviewControls onReload={() => void loadReleases()} />}
      <header className="top">
        <h1><Logo />ECHOLOCK<span>by SYNTRA</span></h1>
        <div className="modes" role="group" aria-label="Data source">
          <button type="button" aria-pressed={mode === 'live'} onClick={() => { if (mode !== 'live') showJiraData(); }}>Jira data</button>
          <button type="button" aria-pressed={mode === 'sample'} onClick={() => { if (mode !== 'sample') void openSample(); }}>Sample data</button>
        </div>
      </header>

      <p className="sr-only" role="status">{status}</p>
      {(mode === 'sample' || scan?.mode === 'sample') && (
        <div className="sample-strip" role="note"><strong>Sample data.</strong> Real test runs of a demo payment service in a controlled test environment, evaluated by the same engine. Nothing here comes from your Jira project.</div>
      )}

      <form className="scope" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        {mode === 'sample' ? (
          <label className="grow">Release
            <select value={sampleId} onChange={(e) => { const id = e.target.value as SampleId; setSampleId(id); void run('sample', id, ''); }}>
              {SAMPLE_IDS.map((id) => <option key={id} value={id}>{SAMPLES[id].release}: {SAMPLES[id].description}</option>)}
            </select>
          </label>
        ) : (
          <>
            <label>Release
              <select value={releaseId} onChange={(e) => { scopeChosen.current = true; setReleaseId(e.target.value); setRevision(releases.find((r) => r.id === e.target.value)?.declaredRevision ?? ''); }}>
                {releases.map((r) => <option key={r.id} value={r.id}>{r.name}{r.archived ? ' (archived)' : r.released ? ' (released)' : ''}</option>)}
                <option value={WHOLE_PROJECT}>Whole project</option>
              </select>
            </label>
            <label className="grow">Target revision
              <input className="mono" value={revision} onChange={(e) => { scopeChosen.current = true; setRevision(e.target.value.trim().toLowerCase()); }} placeholder="Full 40-character git SHA" spellCheck={false} aria-invalid={!revisionOk} aria-describedby="rev-note" />
            </label>
          </>
        )}
        <button type="submit" className="primary" aria-disabled={busy} disabled={mode === 'live' && !revisionOk}>{busy ? 'Analyzing…' : isRerun ? 'Reassess' : 'Analyze'}</button>
        {mode === 'live' && (
          <div className="scope-note fine">
          <p id="rev-note">
            {!revisionOk ? 'Enter all 40 hexadecimal characters, or clear the field.'
              : revision === '' ? 'Without a revision, evidence cannot be matched to what you are shipping, so it stays UNKNOWN.'
              : release?.declaredRevision === revision ? 'Read from the release description in Jira.'
              : 'Entered by you for this analysis only.'}
          </p>
          <button type="button" className="quiet" onClick={() => { setStatus('Reading the releases again.'); void loadReleases().then((ok) => setStatus(ok ? 'The release list is up to date.' : '')); }}>Refresh releases</button>
          </div>
        )}
      </form>
      {mode === 'live' && releaseError && <Notice tone="warning" title="Releases" action={<button type="button" onClick={() => void loadReleases()}>Try again</button>}>{releaseError}</Notice>}

      {error && (
        <Notice tone="danger" title="The analysis did not run" action={<button type="button" onClick={() => { submit(); focusSoon('.scope .primary'); }}>Try again</button>}>
          {/[.!?]$/.test(error.message) ? error.message : `${error.message}.`} No sample data was substituted. <span className="fine">Code {error.code}, request {error.requestId}</span>
        </Notice>
      )}

      {busy && !scan && <div className="skeleton tall" aria-busy="true"><span className="sr-only">{mode === 'sample' ? 'Loading the sample' : 'Reading work items and evidence from Jira'}</span></div>}

      {!scan && !busy && !error && tab !== 'setup' && <Intro hasReleases={releases.length > 0} loaded={releasesLoaded} unread={releaseError !== null} onSample={() => void openSample()} onSetup={() => goTo('setup')} />}

      {a && scan && topology && (
        <>
          {!a.scan.complete && <Notice tone="danger" title="Incomplete scan">{a.scan.problems.length ? `${plural(a.scan.problems.length, 'item')} could not be read` : 'This scope is larger than one scan can evaluate'}, so resilience is withheld and unsupported requirements show as UNKNOWN. Details are in the Evidence tab.</Notice>}
          {change && <ChangeNote c={change} />}
          {!isRerun && !busy && <Notice tone="warning" title={`Showing results for ${labelOf(scan)}`}>The release or revision above has changed. Select Analyze to load it.</Notice>}
          {/* Simulated figures appear only beside the simulation banner. */}
          <Readout a={a} name={labelOf(scan)} sim={tab === 'lab' ? sim : null} />
        </>
      )}

      {(scan || tab === 'setup') && (
        <>
          <nav className="tabs" role="tablist" aria-label="Views" onKeyDown={(e) => {
            const usable = TABS.map(([id]) => id).filter((id) => scan || id === 'setup');
            const i = usable.indexOf(tab);
            const j = e.key === 'ArrowRight' ? (i + 1) % usable.length : e.key === 'ArrowLeft' ? (i + usable.length - 1) % usable.length : -1;
            if (j < 0) return;
            e.preventDefault();
            goTo(usable[j]!);
          }}>
            {TABS.map(([id, name]) => (
              <button key={id} id={`tab-${id}`} type="button" role="tab" aria-selected={tab === id} aria-controls="panel" tabIndex={tab === id ? 0 : -1} disabled={!scan && id !== 'setup'} onClick={() => setTab(id)}>
                {name}{id === 'findings' && recs.length > 0 && <>{' '}<span className="count">{recs.length}</span></>}
              </button>
            ))}
          </nav>
          <div id="panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className={busy ? 'panel busy' : 'panel'}>
            {tab === 'lab' && a && scan && topology && <Lab a={a} view={scan.view} live={live} topology={topology} sim={sim} next={recs[0] ?? null} onFindings={() => goTo('findings')} selected={selected} onSelect={setSelected} onWithdraw={withdraw} />}
            {tab === 'compare' && scan && <Compare live={live} releases={releases} currentId={scan.view.release?.id ?? WHOLE_PROJECT} current={scan} other={other} otherId={otherId} busy={otherBusy} onPick={(id) => void pickOther(id)} onOpen={openScope} />}
            {tab === 'findings' && a && <Findings a={a} recs={recs} artifacts={scan!.view.artifacts} live={live} onShow={(id) => { setSelected(id); goTo('lab'); }} />}
            {tab === 'evidence' && a && scan && <Evidence a={a} view={scan.view} stats={scan.stats} live={live} />}
            {tab === 'activity' && <Activity log={log} />}
            {tab === 'setup' && <Setup state={setup} onState={setSetup} onJiraData={mode === 'sample' ? () => { showJiraData('setup'); focusSoon('#tab-setup'); } : null} releases={releases} projectKey={projectKey} suggestedKeys={live && a ? a.baseline.requirements.map((r) => r.key) : []} />}
          </div>
        </>
      )}
      <footer className="foot">ECHOLOCK evaluates whether recorded evidence satisfies a policy. It does not prove that software is safe, secure or compliant. Read-only: it never changes Jira.</footer>
    </div>
  );
}

function ChangeNote({ c }: { c: Reassessment }) {
  if (!c.comparable) return <Notice tone="info" title="Reassessed, not comparable">At least one of the two scans was incomplete, so a difference between them may not be a change in the evidence.</Notice>;
  const pct = (n: number | null) => (n === null ? 'N/A' : `${n}%`);
  const cov = (x: Reassessment['before']) => x.coveragePercent ?? 0;
  const res = (x: Reassessment['before']) => x.resiliencePercent ?? 0;
  const lists = [c.changes, c.originsAdded, c.originsRemoved, c.artifactsAdded, c.requirementsAdded, c.requirementsRemoved];
  const same = lists.every((l) => l.length === 0) && cov(c.before) === cov(c.after) && res(c.before) === res(c.after);
  const worse = c.after.pass < c.before.pass || cov(c.after) < cov(c.before) || res(c.after) < res(c.before) || c.changes.some((t) => t.before === 'PASS' || t.after === 'FAIL');
  const better = !worse && (c.after.pass > c.before.pass || cov(c.after) > cov(c.before) || res(c.after) > res(c.before));
  const facts = [
    `Coverage ${c.before.pass}/${c.before.total} → ${c.after.pass}/${c.after.total}`,
    c.requirementsAdded.length && `requirements added: ${c.requirementsAdded.join(', ')}`,
    c.requirementsRemoved.length && `requirements removed: ${c.requirementsRemoved.join(', ')}`,
    c.artifactsAdded.length && `${plural(c.artifactsAdded.length, 'evidence file')} added`,
    `${plural(c.originsAdded.length, 'execution')} added, ${c.originsRemoved.length} removed`,
    ...c.changes.map((t) => `${t.key} ${t.before} → ${t.after}`),
  ].filter(Boolean);
  return (
    <Notice tone={better ? 'good' : worse ? 'warning' : 'info'} title={same ? 'Reassessed: no change' : `Reassessed: resilience ${pct(c.before.resiliencePercent)} → ${pct(c.after.resiliencePercent)}`}>
      {same ? 'The same evidence gives the same result.' : `${facts.join('. ')}.`}
    </Notice>
  );
}

function Intro({ hasReleases, loaded, unread, onSample, onSetup }: { hasReleases: boolean; loaded: boolean; unread: boolean; onSample: () => void; onSetup: () => void }) {
  return (
    <section className="intro">
      <h2>Stress-test your proof before you ship.</h2>
      <p>A release can have every requirement verified and still rest on a single test run. ECHOLOCK withdraws one execution at a time from the evidence in Jira and shows exactly which requirements lose support.</p>
      <div className="intro-actions">
        <button type="button" className="primary" onClick={onSample}>Try it with sample data</button>
        <button type="button" onClick={onSetup}>Set up a release</button>
      </div>
      <p className="fine">{!loaded ? 'Loading the releases in this project…' : hasReleases ? 'Or choose a release above and select Analyze.' : unread ? '' : 'This project has no releases yet. You can still analyze the whole project.'}</p>
    </section>
  );
}

function Logo() {
  return <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="logo"><path d="M4 5h10M4 12h6M4 19h10" /><circle cx="18" cy="5" r="2.4" /><circle cx="18" cy="19" r="2.4" /><path className="gap" d="m15.8 9.8 4.4 4.4m0-4.4-4.4 4.4" /></svg>;
}
