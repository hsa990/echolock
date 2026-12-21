import { useMemo } from 'react';
import type { Analysis, WithdrawalResult } from '../../../../src/engine/types';
import type { ScanView } from '../../../../src/contracts';
import type { Recommendation, Topology } from '../../../../src/presentation/types';
import { cmpKey, describeTransition } from '../../../../src/presentation';
import { coverageReading, headline, plural, resilienceReading, shortExec, shortOrigin, shortSha, type Reading } from '../format';
import { Graph } from './Graph';
import { Empty, focusSoon, IssueLink, IssueList, Notice, StatusMark } from './ui';

function Dial({ label, r, was }: { label: string; r: Reading; was?: string }) {
  return (
    <div className={`dial tone-${r.tone}`}>
      <dt>{label}</dt>
      <dd>{was && <><s>{was}</s><span className="arrow" aria-label="changes to">→</span></>}<b>{r.value}</b></dd>
      <dd className="dial-note">{r.note}</dd>
    </div>
  );
}

/** The gap between coverage and resilience is the product, so they sit side by side at the same size. */
export function Readout({ a, name, sim }: { a: Analysis; name: string; sim: WithdrawalResult | null }) {
  const cov = coverageReading(a);
  // "Loses 0 of 3" would be the withheld resilience in another form.
  const max = a.scan.complete ? a.resilience.maxBlastRadius : null;
  const res = resilienceReading(a);
  const critical = a.withdrawals.filter((w) => w.blastRadius.count > 0).length;
  const left = sim ? sim.after.filter((r) => r.status === 'PASS').length : 0;
  const total = a.baseline.counts.total;
  const provenance = a.findings.filter((f) => ['PROVENANCE_CONFLICT', 'UNRESOLVED_PROVENANCE', 'AUTHENTICATION_CLAIM_UNVERIFIED', 'CONTRADICTORY_METADATA'].includes(f.code)).length;
  // Rejected files are not evidence under the policy, but a file nobody could read must not hide behind "Complete".
  const rejected = new Set(a.findings.filter((f) => f.code === 'INVALID_MANIFEST').map((f) => f.target)).size;
  return (
    <section className="readout" aria-label="Evidence health">
      <p className="headline">
        {sim
          ? sim.blastRadius.count
            ? `${plural(sim.blastRadius.count, 'requirement loses', 'requirements lose')} support when this execution is withdrawn.`
            : a.scan.complete ? 'Every supported requirement keeps its support without this execution.' : 'In the data that could be read, no requirement loses support.'
          : headline(a)}
      </p>
      <dl className="dials">
        <Dial label={sim ? 'Supported requirements' : 'Baseline coverage'} was={sim ? `${a.baseline.counts.pass}/${total}` : undefined}
          r={sim ? { value: `${left}/${total}`, note: 'still supported in this simulation', tone: sim.blastRadius.count ? 'bad' : a.scan.complete ? 'good' : 'muted' } : cov} />
        <Dial label="N−1 evidence resilience" r={sim && res.value !== 'N/A' ? { ...res, note: 'baseline value, not recalculated in a simulation' } : res} />
      </dl>
      <dl className="facts">
        <div><dt>Release</dt><dd>{name}</dd></div>
        <div><dt>Worst withdrawal</dt><dd>{max ? `Loses ${max.count} of ${max.denominator}` : 'N/A'}</dd></div>
        <div><dt>Executions</dt><dd>{a.origins.length}{a.origins.length > 0 && <span> ({critical} critical{a.scan.complete ? '' : ' so far'})</span>}</dd></div>
        <div><dt>Scan</dt><dd className={a.scan.complete && !rejected ? '' : 'warn'}>{a.scan.complete ? 'Complete' : 'Incomplete'}{rejected > 0 && `, ${plural(rejected, 'file')} rejected`}</dd></div>
        <div><dt>Provenance</dt><dd className={provenance ? 'warn' : ''}>{provenance ? plural(provenance, 'warning') : 'Declared, not verified'}</dd></div>
        <div><dt>Target revision</dt><dd className="mono" title={a.targetRevision ?? undefined}>{shortSha(a.targetRevision)}</dd></div>
      </dl>
    </section>
  );
}

interface LabProps {
  a: Analysis; view: ScanView; live: boolean; topology: Topology; sim: WithdrawalResult | null; next: Recommendation | null; onFindings: () => void;
  selected: string | null; onSelect: (id: string | null) => void; onWithdraw: (o: string | null) => void;
}

export function Lab(p: LabProps) {
  const { a, view, live, topology, sim, onSelect, onWithdraw } = p;
  if (a.baseline.counts.total === 0 && !a.scan.complete) {
    return <Empty title="No requirements could be read"><p>The scan is incomplete, so some may exist. The Evidence tab lists what could not be read.</p></Empty>;
  }
  if (a.baseline.counts.total === 0) {
    return <Empty title="No verification requirements in this scope"><p>Add the label <code>echolock-requirement</code> to the work items that must be verified, and give them this release as their Fix version. The Setup tab walks through it.</p></Empty>;
  }
  return (
    <div className="lab">
      {sim && (
        <Notice quiet tone="info" title="Simulation" action={<button type="button" className="primary" onClick={() => { onWithdraw(null); focusSoon('.graph-scroll'); }}>Restore baseline</button>}>
          Execution <span className="mono">{shortOrigin(sim.originKey)}</span> is withdrawn from the model only. Nothing in Jira has changed.
        </Notice>
      )}
      <div className="lab-grid">
        <Graph complete={a.scan.complete} topology={topology} view={view} selected={p.selected} onSelect={onSelect} onWithdraw={onWithdraw} />
        <Inspector {...p} />
      </div>
      <BeforeAfter a={a} view={view} live={live} sim={sim} onSelect={onSelect} />
    </div>
  );
}

const JIRA_STATUS = { done: 'Done', indeterminate: 'In progress', new: 'To do' } as const;
const jiraStatus = (c: keyof typeof JIRA_STATUS | null | undefined) => (c ? JIRA_STATUS[c] : 'Unknown');

function Inspector({ a, view, live, topology, next, selected, onSelect, onWithdraw, onFindings }: LabProps) {
  const ranked = useMemo(() => [...a.withdrawals].sort((x, y) => y.blastRadius.count - x.blastRadius.count), [a]);
  const origin = topology.origins.find((n) => n.id === selected);
  const evidence = topology.evidence.find((n) => n.id === selected);
  const req = topology.requirements.find((n) => n.id === selected);
  const close = <button type="button" className="quiet" onClick={() => { onSelect(null); focusSoon('.inspector h3'); }}>Close</button>;

  if (origin) {
    return (
      <aside className="inspector" aria-label="Selected execution">
        <header><h3 tabIndex={-1}>Execution</h3>{close}</header>
        {origin.originKey === null ? <p>These evidence files do not record an execution id, so their evidence stays UNKNOWN and cannot support a requirement.</p> : (
          <>
            <dl className="kv">
              <dt>Execution id</dt><dd className="mono wrap">{origin.executionId}</dd>
              <dt>Producer</dt><dd className="mono wrap">{origin.namespace}</dd>
              <dt>Type</dt><dd>{origin.originType}</dd>
              <dt>Evidence files</dt><dd>{origin.attachments.map((r) => <div key={r}><span className="mono wrap">{view.artifacts[r]?.filename ?? r}</span></div>)}</dd>
              <dt>Supports</dt><dd>{origin.supports.length ? <IssueList keys={origin.supports} live={live} /> : 'No supported requirement'}</dd>
            </dl>
            <p className={origin.blast.count ? 'callout bad' : 'callout'}>
              {origin.blast.count ? `Withdrawing this execution removes support from ${origin.blast.count} of ${origin.blast.denominator} supported requirements.` : a.scan.complete ? 'Every supported requirement keeps its support without this execution.' : 'In the data that could be read, no requirement loses support without this execution.'}
            </p>
            <button type="button" className={origin.withdrawn ? 'primary' : 'primary danger'} onClick={() => onWithdraw(origin.withdrawn ? null : origin.originKey)}>{origin.withdrawn ? 'Restore baseline' : 'Simulate withdrawal'}</button>
            <p className="fine">The execution is declared by the evidence file and is not cryptographically verified. Separate executions can still share a pipeline, test suite or infrastructure.</p>
          </>
        )}
      </aside>
    );
  }
  if (evidence) {
    return (
      <aside className="inspector" aria-label="Selected evidence">
        <header><h3 tabIndex={-1}>Evidence</h3>{close}</header>
        <dl className="kv">
          <dt>State</dt><dd>{evidence.tone === 'usable' ? 'Usable' : `${evidence.tone[0]!.toUpperCase()}${evidence.tone.slice(1)} (${evidence.reason})`}</dd>
          <dt>From</dt><dd>{evidence.sources.map((r) => <div key={r}><span className="mono wrap">{view.artifacts[r]?.filename ?? r}</span> on <IssueLink k={r.split('/')[0]!} live={live} /></div>)}</dd>
          <dt>Execution</dt><dd className="mono wrap">{evidence.originKeys.map((o) => shortOrigin(o)).join(', ') || 'Unresolved'}</dd>
          <dt>References</dt><dd>{evidence.requirements.length ? <IssueList keys={evidence.requirements} live={live} /> : 'Nothing in scope'}</dd>
        </dl>
        <h4>{plural(evidence.testIds.length, 'test')}</h4>
        <ul className="tests">{evidence.testIds.map((t) => <li key={t}>{t}</li>)}</ul>
      </aside>
    );
  }
  if (req) {
    return (
      <aside className="inspector" aria-label="Selected requirement">
        <header><h3 tabIndex={-1}><IssueLink k={req.key} live={live} /></h3>{close}</header>
        <p>{view.requirements[req.key]?.summary}</p>
        <dl className="kv">
          <dt>Baseline</dt><dd><StatusMark status={req.baseline} /></dd>
          {req.affected && <><dt>Simulated</dt><dd><StatusMark status={req.status} /></dd></>}
          <dt>Jira status</dt><dd>{jiraStatus(view.requirements[req.key]?.statusCategory)} <span className="fine">(not used by the policy)</span></dd>
          <dt>Supported by</dt><dd className="mono wrap">{req.supportingOrigins.map((o) => shortOrigin(o)).join(', ') || 'No execution'}</dd>
          {req.reasons.length > 0 && <><dt>Reason codes</dt><dd className="mono wrap">{req.reasons.map((r) => (r.startsWith('WITHDRAWN:') ? `WITHDRAWN ${shortOrigin(r)}` : r)).join(', ')}</dd></>}
        </dl>
      </aside>
    );
  }
  return (
    <aside className="inspector" aria-label="Executions by impact">
      <header><h3 tabIndex={-1}>Which execution matters most?</h3></header>
      {ranked.length > 0 && <p>Withdraw one to see which requirements lose support.</p>}
      {ranked.length === 0 ? <p className="callout">{a.scan.complete ? 'No recorded execution can be withdrawn. Evidence without a producer and execution id cannot support a requirement.' : 'No execution was read. The scan is incomplete, so some may exist that ECHOLOCK could not see.'}</p> : (
        <ol className="ranked">
          {ranked.map((w) => {
            const id = `origin:${w.originKey}`;
            const on = topology.origins.find((o) => o.id === id)?.withdrawn ?? false;
            const pct = w.blastRadius.percent ?? 0;
            return (
              <li key={w.originKey} className={on ? 'on' : ''}>
                <button type="button" className="link mono" title={w.originKey} onClick={() => { onSelect(id); focusSoon('.inspector h3'); }}>{shortExec(w.originKey.slice(w.originKey.lastIndexOf('#') + 1))}</button>
                <span className="bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
                <span className="num">{w.blastRadius.count}/{w.blastRadius.denominator}</span>
                <button type="button" className={on ? 'mini on' : 'mini'} aria-label={`${on ? 'Restore' : 'Withdraw'} execution ${shortOrigin(w.originKey)}`} onClick={() => onWithdraw(on ? null : w.originKey)}>{on ? 'Restore' : 'Withdraw'}</button>
              </li>
            );
          })}
        </ol>
      )}
      {next && (
        <div className="next">
          <h4>Suggested next step</h4>
          <p>{next.title}</p>
          <button type="button" className="link" onClick={onFindings}>See why and how</button>
        </div>
      )}
      <details className="fine">
        <summary>What resilience means here</summary>
        <p>It is the share of supported requirements that keep their support when the most damaging single execution is withdrawn. It is not a probability, and it says nothing about safety, security or compliance.</p>
      </details>
    </aside>
  );
}

function BeforeAfter({ a, view, live, sim, onSelect }: { a: Analysis; view: ScanView; live: boolean; sim: WithdrawalResult | null; onSelect: (id: string) => void }) {
  const after = new Map((sim?.after ?? []).map((r) => [r.key, r]));
  const kept = sim ? sim.after.filter((r) => r.status === 'PASS').length : null;
  return (
    <section className="before-after" aria-labelledby="ba-h">
      <header>
        <h2 id="ba-h">{sim ? 'Before and after' : 'Baseline'}</h2>
        {sim && <p className="counts"><span>{a.baseline.counts.pass} supported before</span><span>{kept} after</span><span>{sim.toFail.length} PASS to FAIL</span><span>{sim.toUnknown.length} PASS to UNKNOWN</span></p>}
      </header>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">Requirement</th><th scope="col">{sim ? 'Before' : 'Status'}</th>{sim && <th scope="col">After</th>}<th scope="col">{sim ? 'Why' : 'Supported by'}</th></tr></thead>
          <tbody>
            {[...a.baseline.requirements].sort((x, y) => cmpKey(x.key, y.key)).map((r) => {
              const s = after.get(r.key);
              const changed = !!s && s.status !== r.status;
              return (
                <tr key={r.key} className={changed ? 'changed' : ''}>
                  <th scope="row"><IssueLink k={r.key} live={live} /> <button type="button" className="link summary-link" onClick={() => onSelect(`req:${r.key}`)}>{view.requirements[r.key]?.summary || 'Show in graph'}</button></th>
                  <td><StatusMark status={r.status} /></td>
                  {sim && <td>{s && <StatusMark status={s.status} />}</td>}
                  <td className="why">{sim ? describeTransition(a, r.key, sim.originKey) : r.supportingOrigins.length ? <span className="mono">{r.supportingOrigins.map((o) => shortOrigin(o)).join(', ')}</span> : describeBaseline(r.reasons)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const REASON: Record<string, string> = {
  FAILING_EVIDENCE: 'A mapped test fails at the target revision. Passing tests cannot override it.',
  POSSIBLE_FAILING_EVIDENCE: 'A mapped test may have failed, but its origin or revision is uncertain.',
  NO_EVIDENCE: 'No evidence references this requirement.',
  STALE: 'Its evidence is for another revision.',
  SKIPPED: 'Its tests were skipped.',
  RESULT_CONFLICT: 'The same test both passed and failed at this revision.',
  UNRESOLVED_PROVENANCE: 'Its evidence has no resolvable execution id.',
  CONTRADICTORY_METADATA: 'Its evidence contains contradictory metadata.',
  REVISION_UNCHECKED: 'Its evidence cannot be matched to a target revision.',
  SCAN_INCOMPLETE: 'Some Jira data could not be read.',
};
function describeBaseline(reasons: string[]) {
  if (reasons.includes('FAILING_EVIDENCE')) return REASON.FAILING_EVIDENCE;
  if (reasons.includes('SCAN_INCOMPLETE') && reasons.includes('NO_EVIDENCE')) return 'No evidence was found, but some Jira data could not be read.';
  return reasons.map((r) => REASON[r] ?? r).join(' ');
}
