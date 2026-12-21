import { useEffect, useMemo, useState } from 'react';
import { invoke, router } from '@forge/bridge';
import type { Analysis, RequirementEvaluation, Status, WithdrawalResult } from '../../../src/engine/types';
import { PreviewControls } from './PreviewControls';

type ScanResponse =
  | { ok: true; analysis: Analysis; stats: { requests: number; retries: number; elapsedMs: number; engineMs: number } }
  | { ok: false; error: { code: string; message: string; requestId: string } };

const SHA_RE = /^[0-9a-f]{40}$/;

function StatusLabel({ status }: { status: Status }) {
  return (
    <span className={`status status-${status.toLowerCase()}`}>
      <span className="dot" aria-hidden="true" />
      {status}
    </span>
  );
}

function IssueLink({ k }: { k: string }) {
  return (
    <a href={`/browse/${k}`} className="mono" onClick={(e) => { e.preventDefault(); void router.open(`/browse/${k}`); }}>
      {k}
    </a>
  );
}

export function App() {
  const [revision, setRevision] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResponse | null>(null);
  const [withdrawn, setWithdrawn] = useState<string | null>(null);
  const [clientMs, setClientMs] = useState<number | null>(null);
  const [previewNonce, setPreviewNonce] = useState(0);

  const revisionValid = revision === '' || SHA_RE.test(revision);

  async function scan() {
    setLoading(true);
    setWithdrawn(null);
    const t0 = performance.now();
    try {
      const r = (await invoke('scan', { targetRevision: revision === '' ? null : revision })) as ScanResponse;
      setResult(r);
    } catch (e) {
      setResult({ ok: false, error: { code: 'INVOKE_FAILED', message: e instanceof Error ? e.message : 'Scan failed', requestId: '-' } });
    } finally {
      setClientMs(Math.round(performance.now() - t0));
      setLoading(false);
    }
  }

  const analysis = result?.ok ? result.analysis : null;
  const simulation: WithdrawalResult | null = useMemo(
    () => (analysis && withdrawn ? analysis.withdrawals.find((w) => w.originKey === withdrawn) ?? null : null),
    [analysis, withdrawn],
  );

  useEffect(() => {
    if (__PREVIEW__ && previewNonce > 0) void scan();
  }, [previewNonce]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="page">
      {__PREVIEW__ && <PreviewControls onScenario={(rev) => { setResult(null); setRevision(rev); setPreviewNonce((n) => n + 1); }} />}
      <header className="head">
        <div>
          <h1>ECHOLOCK <span className="tag">Phase 0 validation build</span></h1>
          <p className="sub">Stress-test the evidence behind a release decision. Read-only: nothing in Jira is changed.</p>
        </div>
      </header>

      <section className="panel" aria-labelledby="scope-h">
        <h2 id="scope-h">Scope</h2>
        <form className="scope" onSubmit={(e) => { e.preventDefault(); if (revisionValid) void scan(); }}>
          <label htmlFor="rev">Target revision (full 40-character git SHA)</label>
          <div className="row">
            <input id="rev" className="mono" value={revision} onChange={(e) => setRevision(e.target.value.trim())} placeholder="e.g. 5e778ba8047b0fca9c7466d8541f512396cb1850" aria-invalid={!revisionValid} aria-describedby="rev-help" spellCheck={false} />
            <button type="submit" className="primary" disabled={loading || !revisionValid}>{loading ? 'Scanning…' : 'Scan project'}</button>
          </div>
          <p id="rev-help" className="help">{revisionValid ? 'Leave empty to scan without revision matching (all evidence becomes UNKNOWN).' : 'Enter all 40 hex characters, or leave empty.'}</p>
        </form>
      </section>

      {result && !result.ok && (
        <div className="banner danger" role="alert">
          <strong>{result.error.code}</strong>: {result.error.message} <span className="muted">(request {result.error.requestId})</span>
        </div>
      )}

      {analysis && (
        <>
          {!analysis.scan.complete && (
            <div className="banner danger" role="alert">
              <strong>Incomplete scan.</strong> Some Jira data in scope could not be read ({analysis.scan.problems.length} problem{analysis.scan.problems.length === 1 ? '' : 's'}). Requirements without usable evidence are shown as UNKNOWN, not FAIL.
            </div>
          )}
          <Summary analysis={analysis} />
          <Origins analysis={analysis} withdrawn={withdrawn} onWithdraw={setWithdrawn} />
          <div aria-live="polite" className="sr-live">
            {simulation && (
              <div className="banner info">
                <span>
                  <strong>Simulating withdrawal of <span className="mono">{simulation.originKey}</span>.</strong> Counterfactual only — no Jira data changed.{' '}
                  {simulation.blastRadius.count} of {simulation.blastRadius.denominator} supported requirements lose support ({simulation.toFail.length} → FAIL, {simulation.toUnknown.length} → UNKNOWN).
                </span>
                <button type="button" onClick={() => setWithdrawn(null)}>Restore baseline</button>
              </div>
            )}
          </div>
          <Requirements analysis={analysis} simulation={simulation} />
          <Findings analysis={analysis} />
          <Remediation analysis={analysis} />
          <Completeness analysis={analysis} stats={result?.ok ? result.stats : null} clientMs={clientMs} />
        </>
      )}
    </main>
  );
}

function Summary({ analysis: a }: { analysis: Analysis }) {
  const r = a.resilience;
  return (
    <section className="summary" aria-label="Summary">
      <div className="metric">
        <div className="label">Baseline coverage</div>
        <div className="value">{a.baseline.counts.pass}/{a.baseline.counts.total}</div>
        <div className="note">{a.baseline.coveragePercent === null ? 'No requirements in scope' : `${a.baseline.coveragePercent}% supported · ${a.baseline.counts.fail} FAIL · ${a.baseline.counts.unknown} UNKNOWN`}</div>
      </div>
      <div className="metric">
        <div className="label">N−1 evidence resilience</div>
        <div className="value">{r.available ? `${r.n1ResiliencePercent}%` : 'Unavailable'}</div>
        <div className="note">{r.available ? 'Share of supported requirements that survive the worst single-origin withdrawal' : r.unavailableReason}</div>
      </div>
      <div className="metric">
        <div className="label">Worst single-origin blast radius</div>
        <div className="value">{r.maxBlastRadius ? `${r.maxBlastRadius.count}/${r.maxBlastRadius.denominator}` : '—'}</div>
        <div className="note">{r.worstOrigins.length ? <>Origin{r.worstOrigins.length > 1 ? 's' : ''}: <span className="mono">{r.worstOrigins.join(', ')}</span></> : r.available ? 'No single origin is critical' : '—'}</div>
      </div>
      <div className="metric">
        <div className="label">Recorded origins</div>
        <div className="value">{a.origins.length}</div>
        <div className="note">{a.scan.manifestsParsed} manifests · {a.scan.duplicateArtifacts} duplicate · {a.scan.manifestsRejected} rejected</div>
      </div>
      <p className="disclaimer">Resilience is a deterministic coverage measure under one failure dimension (recorded execution origin). It is not a probability, a safety claim or a compliance claim.</p>
    </section>
  );
}

function Origins({ analysis: a, withdrawn, onWithdraw }: { analysis: Analysis; withdrawn: string | null; onWithdraw: (o: string | null) => void }) {
  return (
    <section className="panel" aria-labelledby="orig-h">
      <h2 id="orig-h">Recorded evidence origins</h2>
      {a.origins.length === 0 ? <p className="muted">No resolved recorded origins. Evidence without a producer namespace and execution ID cannot be withdrawn or credited.</p> : (
        <table>
          <thead><tr><th scope="col">Origin (namespace#execution)</th><th scope="col">Type</th><th scope="col">Artifacts</th><th scope="col">Supports</th><th scope="col">Blast radius</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead>
          <tbody>
            {a.origins.map((o) => {
              const w = a.withdrawals.find((x) => x.originKey === o.originKey)!;
              const active = withdrawn === o.originKey;
              return (
                <tr key={o.originKey} className={active ? 'active' : ''}>
                  <td className="mono wrap">{o.originKey}<div className="muted small">{o.provenanceStatus} provenance (not verified)</div></td>
                  <td>{o.originType}</td>
                  <td>{o.attachments.length}</td>
                  <td>{o.supports.length ? o.supports.map((k) => <span key={k} className="chip mono">{k}</span>) : <span className="muted">none</span>}</td>
                  <td>{w.blastRadius.count}/{w.blastRadius.denominator}{w.blastRadius.count > 0 && <div className="muted small">{w.toFail.length} → FAIL · {w.toUnknown.length} → UNKNOWN</div>}</td>
                  <td><button type="button" aria-pressed={active} onClick={() => onWithdraw(active ? null : o.originKey)}>{active ? 'Restore' : 'Withdraw'}</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}

function Requirements({ analysis: a, simulation }: { analysis: Analysis; simulation: WithdrawalResult | null }) {
  const after = new Map<string, RequirementEvaluation>((simulation?.after ?? []).map((r) => [r.key, r]));
  return (
    <section className="panel" aria-labelledby="req-h">
      <h2 id="req-h">Verification requirements</h2>
      {a.baseline.requirements.length === 0 ? <p className="muted">No work items labelled <span className="mono">echolock-requirement</span> are visible to you in this project.</p> : (
        <table>
          <thead><tr><th scope="col">Work item</th><th scope="col">Baseline</th>{simulation && <th scope="col">After withdrawal</th>}<th scope="col">Supporting origins</th><th scope="col">Reasons</th></tr></thead>
          <tbody>
            {a.baseline.requirements.map((r) => {
              const s = after.get(r.key);
              const changed = s && s.status !== r.status;
              const shown = s ?? r;
              return (
                <tr key={r.key} className={changed ? 'changed' : ''}>
                  <td><IssueLink k={r.key} /></td>
                  <td><StatusLabel status={r.status} /></td>
                  {simulation && <td>{s && <StatusLabel status={s.status} />}{changed && <span className="sr-only"> (changed)</span>}</td>}
                  <td className="mono small wrap">{shown.supportingOrigins.join(', ') || '—'}</td>
                  <td className="small">{shown.reasons.join(', ') || '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}

function Findings({ analysis: a }: { analysis: Analysis }) {
  return (
    <section className="panel" aria-labelledby="find-h">
      <h2 id="find-h">Findings ({a.findings.length})</h2>
      {a.findings.length === 0 ? <p className="muted">No findings.</p> : (
        <ul className="findings">
          {a.findings.map((f, i) => (
            <li key={`${f.code}-${f.target}-${i}`}>
              <span className={`sev sev-${f.severity}`}><span className="dot" aria-hidden="true" />{f.severity}</span>
              <span className="mono code">{f.code}</span>
              <span>{f.message}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Remediation({ analysis: a }: { analysis: Analysis }) {
  if (!a.remediation.length) return null;
  return (
    <section className="panel" aria-labelledby="rem-h">
      <h2 id="rem-h">Targeted remediation</h2>
      <ol className="remediation">
        {a.remediation.map((r, i) => (
          <li key={i}><IssueLink k={r.requirement} /> <span className="mono small">{r.action}</span> — {r.message}</li>
        ))}
      </ol>
    </section>
  );
}

function Completeness({ analysis: a, stats, clientMs }: { analysis: Analysis; stats: { requests: number; retries: number; elapsedMs: number; engineMs: number } | null; clientMs: number | null }) {
  return (
    <section className="panel" aria-labelledby="comp-h">
      <h2 id="comp-h">Scan completeness and limitations</h2>
      <dl className="facts">
        <div><dt>Scan</dt><dd>{a.scan.complete ? 'Complete' : 'INCOMPLETE'}</dd></div>
        <div><dt>Attachments seen</dt><dd>{a.scan.attachmentsSeen}</dd></div>
        <div><dt>Jira requests</dt><dd>{stats ? `${stats.requests} (${stats.retries} retries)` : '—'}</dd></div>
        <div><dt>Collection time</dt><dd>{stats ? `${stats.elapsedMs} ms` : '—'}</dd></div>
        <div><dt>Engine time</dt><dd>{stats ? `${stats.engineMs} ms` : '—'}</dd></div>
        <div><dt>End-to-end (browser)</dt><dd>{clientMs !== null ? `${clientMs} ms` : '—'}</dd></div>
        <div><dt>Policy</dt><dd className="mono small">{a.policy.id}</dd></div>
        <div><dt>Engine</dt><dd className="mono small">{a.engineVersion}</dd></div>
      </dl>
      {a.scan.problems.length > 0 && (
        <ul className="problems">{a.scan.problems.map((p, i) => <li key={i}><span className="mono">{p.kind} {p.ref}</span>: {p.status}{p.detail ? ` (${p.detail})` : ''}</li>)}</ul>
      )}
      <ul className="limits">{a.limitations.map((l, i) => <li key={i}>{l}</li>)}</ul>
    </section>
  );
}
