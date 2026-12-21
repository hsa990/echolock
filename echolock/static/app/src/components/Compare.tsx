import { useMemo } from 'react';
import type { ReleaseInfo, ScanResponse } from '../../../../src/contracts';
import { SAMPLE_IDS, SAMPLES } from '../../../../src/contracts';
import { buildTopology } from '../../../../src/presentation';
import { coverageReading, headline, plural, resilienceReading } from '../format';
import { MiniGraph } from './Graph';
import { Empty, Notice } from './ui';

export type OkScan = Extract<ScanResponse, { ok: true }>;

interface Props {
  live: boolean;
  releases: ReleaseInfo[];
  currentId: string;
  current: OkScan;
  other: ScanResponse | null;
  otherId: string;
  busy: boolean;
  onPick: (id: string) => void;
  onOpen: (id: string) => void;
}

export function Compare({ live, releases, currentId, current, other, otherId, busy, onPick, onOpen }: Props) {
  const options = live ? releases.map((r) => ({ id: r.id, name: r.name })) : SAMPLE_IDS.map((id) => ({ id: id as string, name: SAMPLES[id].release }));
  const rest = options.filter((o) => o.id !== currentId);
  const sameCoverage = other?.ok && other.analysis.scan.complete && current.analysis.scan.complete
    && other.analysis.baseline.coveragePercent !== null && other.analysis.baseline.coveragePercent === current.analysis.baseline.coveragePercent
    && other.analysis.resilience.n1ResiliencePercent !== current.analysis.resilience.n1ResiliencePercent;
  return (
    <section aria-labelledby="cmp-h">
      <header className="cmp-head">
        <h2 id="cmp-h">Compare two releases</h2>
        <label>Compare with
          <select value={otherId} disabled={rest.length === 0} onChange={(e) => onPick(e.target.value)}>
            <option value="" disabled>{rest.length ? 'Choose a release' : 'No other release'}</option>
            {rest.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        </label>
      </header>
      {sameCoverage && <p className="cmp-lead">Same coverage. Different resilience.</p>}
      {other && !other.ok && <Notice tone="danger" title="That release could not be analyzed">{other.error.message}</Notice>}
      <div className="cmp">
        <Side scan={current} />
        {busy ? <div className="cmp-side skeleton" aria-busy="true"><span className="sr-only">Analyzing the second release</span></div>
          : other?.ok ? <Side scan={other} onOpen={() => onOpen(otherId)} />
          : <Empty title="Pick a second release"><p>Releases can look equally ready on a checklist and still rest on very different evidence.</p></Empty>}
      </div>
    </section>
  );
}

function Side({ scan, onOpen }: { scan: OkScan; onOpen?: () => void }) {
  const a = scan.analysis;
  const topology = useMemo(() => buildTopology(a, null), [a]);
  const cov = coverageReading(a);
  const res = resilienceReading(a);
  const max = a.scan.complete ? a.resilience.maxBlastRadius : null;
  return (
    <article className="cmp-side">
      <header><h3>{scan.view.release?.name ?? `Project ${a.scope.key}`}</h3>{onOpen ? <button type="button" onClick={onOpen}>Open in stress lab</button> : <span className="tag">Current</span>}</header>
      <dl className="dials small">
        <div className={`dial tone-${cov.tone}`}><dt>Baseline coverage</dt><dd><b>{cov.value}</b></dd></div>
        <div className={`dial tone-${res.tone}`}><dt>N−1 evidence resilience</dt><dd><b>{res.value}</b></dd></div>
      </dl>
      {a.units.length > 0 && <MiniGraph topology={topology} analysis={a} />}
      <p>{headline(a)}</p>
      <p className="fine">{plural(a.origins.length, 'recorded execution')}. Worst withdrawal {max ? `removes support from ${max.count} of ${max.denominator}` : 'not available'}.</p>
    </article>
  );
}
