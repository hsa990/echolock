import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Analysis } from '../../../../src/engine/types';
import type { ScanView } from '../../../../src/contracts';
import type { EvidenceNode, OriginNode, RequirementNode, Topology } from '../../../../src/presentation/types';
import { connectedIds, layoutTopology } from '../../../../src/presentation';
import { plural, shortExec } from '../format';
import { StatusMark } from './ui';

const GAP = 18;
const SIZES = { originH: 104, evidenceH: 66, requirementH: 78 };
const TONE_TEXT = { usable: 'passed', failing: 'failed', uncertain: 'uncertain', stale: 'for another revision', skipped: 'skipped' } as const;

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWidth(Math.floor(el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

function evidenceLabel(n: EvidenceNode) {
  if (n.tone === 'uncertain') return `${plural(n.testIds.length, 'test')}, ${(n.reason ?? 'uncertain').toLowerCase().replace(/_/g, ' ')}`;
  return `${plural(n.testIds.length, 'test')} ${TONE_TEXT[n.tone]}`;
}

interface Props {
  topology: Topology;
  /** False for a partial scan: nothing may then be called safe. */
  complete: boolean;
  view: ScanView;
  selected: string | null;
  onSelect: (id: string | null) => void;
  onWithdraw: (originKey: string | null) => void;
}

export function Graph({ topology, complete, view, selected, onSelect, onWithdraw }: Props) {
  const [ref, width] = useWidth();
  const [zoom, setZoom] = useState(1);
  const colWidth = width >= 900 ? 240 : 204;
  const canvasW = Math.max(width - 2, colWidth * 3 + 150);
  const layout = useMemo(() => layoutTopology(topology, { ...SIZES, width: canvasW, gap: GAP, colWidth }), [topology, canvasW, colWidth]);
  const fit = width > 0 ? Math.min(1, (width - 2) / canvasW, 620 / layout.height) : 1;
  // Start readable and let the workspace scroll. "Fit" shrinks further, on request.
  const initial = width > 0 ? Math.max(0.85, Math.min(1, (width - 2) / canvasW)) : 1;
  useEffect(() => setZoom(initial), [initial]);
  // DOM order follows the visual order, so Tab moves down each column.
  const byY = (a: { id: string }, b: { id: string }) => (layout.nodes[a.id]?.y ?? 0) - (layout.nodes[b.id]?.y ?? 0);
  const lit = useMemo(() => (selected ? connectedIds(topology, selected) : null), [topology, selected]);
  const dim = (id: string) => (lit && !lit.has(id) ? ' dim' : '');
  const box = (id: string) => {
    const b = layout.nodes[id];
    return b ? { left: b.x, top: b.y, width: b.w, height: b.h } : { display: 'none' };
  };
  const pick = (id: string) => onSelect(selected === id ? null : id);

  return (
    <div className="graph">
      <div className="graph-tools" role="group" aria-label="Graph view">
        <button type="button" className="icon" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.15).toFixed(2)))}>−</button>
        <button type="button" className="quiet" onClick={() => setZoom(Math.max(0.5, fit))}>Fit</button>
        <button type="button" className="icon" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}>+</button>
      </div>
      <div className="graph-scroll" ref={ref} tabIndex={0} role="region" aria-label="Evidence dependency graph. Executions on the left, evidence in the middle, requirements on the right.">
        {width > 0 && (
          <div className="graph-head" style={{ width: canvasW * zoom, gridTemplateColumns: `repeat(3, ${colWidth * zoom}px)` }} aria-hidden="true">
            <span>Executions</span><span>Evidence</span><span>Requirements</span>
          </div>
        )}
        {width > 0 && (
          <div className="graph-size" style={{ width: canvasW * zoom, height: layout.height * zoom }}>
            <div className="graph-canvas" style={{ width: canvasW, height: layout.height, transform: `scale(${zoom})` }}>
              <svg className="edges" width={canvasW} height={layout.height} aria-hidden="true">
                {topology.edges.map((e) => {
                  const a = layout.nodes[e.from];
                  const b = layout.nodes[e.to];
                  const path = layout.edges[e.id]?.path;
                  if (!a || !b || !path) return null;
                  const nums = path.match(/-?[\d.]+/g)!.map(Number);
                  const mid = { x: (nums[0]! + nums.at(-2)!) / 2, y: (nums[1]! + nums.at(-1)!) / 2 };
                  return (
                    <g key={e.id} className={`edge edge-${e.tone}${e.withdrawn ? ' withdrawn' : ''}${dim(e.id)}`}>
                      <path d={path} />
                      {e.withdrawn && <path className="cut" d={`M${mid.x - 4} ${mid.y - 4}l8 8m0-8l-8 8`} />}
                    </g>
                  );
                })}
              </svg>
              {[...topology.origins].sort(byY).map((n) => <Origin key={n.id} complete={complete} n={n} style={box(n.id)} cls={dim(n.id)} selected={selected === n.id} onPick={() => pick(n.id)} onWithdraw={onWithdraw} />)}
              {[...topology.evidence].sort(byY).map((n) => (
                <button key={n.id} type="button" className={`node evidence tone-${n.tone}${n.withdrawn ? ' withdrawn' : ''}${dim(n.id)}`} style={box(n.id)} aria-pressed={selected === n.id} onClick={() => pick(n.id)}
                  aria-label={`Evidence: ${evidenceLabel(n)}${n.withdrawn ? ', withdrawn' : ''}. From ${n.sources.map((s) => view.artifacts[s]?.filename ?? s).join(', ')}. References ${n.requirements.join(', ') || 'no requirement in scope'}.`}>
                  <span className="node-title">{evidenceLabel(n)}</span>
                  <span className="node-sub mono">{view.artifacts[n.sources[0]!]?.filename ?? n.sources[0]}{n.sources.length > 1 ? ` +${n.sources.length - 1}` : ''}</span>
                </button>
              ))}
              {topology.requirements.map((n) => <Requirement key={n.id} n={n} summary={view.requirements[n.key]?.summary ?? ''} style={box(n.id)} cls={dim(n.id)} selected={selected === n.id} onPick={() => pick(n.id)} />)}
            </div>
          </div>
        )}
      </div>
      <ul className="legend" aria-label="Legend">
        <li><i className="k k-usable" />Usable</li>
        <li><i className="k k-failing" />Failing</li>
        <li><i className="k k-uncertain" />Uncertain</li>
        <li><i className="k k-stale" />Stale or skipped</li>
        <li><i className="k k-withdrawn" />Withdrawn in simulation</li>
      </ul>
    </div>
  );
}

type NodeProps<T> = { n: T; style: React.CSSProperties; cls: string; selected: boolean; onPick: () => void };

function Origin({ n, style, cls, selected, onPick, onWithdraw, complete }: NodeProps<OriginNode> & { complete: boolean; onWithdraw: (k: string | null) => void }) {
  if (n.originKey === null) {
    return (
      <div className={`node origin unresolved${cls}`} style={style}>
        <button type="button" className="node-main" aria-pressed={selected} onClick={onPick}>
          <span className="node-title">Unresolved execution</span>
          <span className="node-sub">No execution id recorded, so it cannot support a requirement</span>
        </button>
      </div>
    );
  }
  return (
    <div className={`node origin${n.withdrawn ? ' withdrawn' : ''}${n.critical ? ' critical' : ''}${cls}`} style={style}>
      <button type="button" className="node-main" aria-pressed={selected} onClick={onPick}
        aria-label={`Execution ${n.executionId} from ${n.namespace}${n.withdrawn ? ', withdrawn' : ''}. Withdrawing it affects ${n.blast.count} of ${n.blast.denominator} supported requirements.`}>
        <span className="node-title mono" title={n.originKey}>{shortExec(n.executionId)}</span>
        <span className="node-sub mono" title={n.namespace}>{n.namespace}</span>
      </button>
      <div className="node-foot">
        <span className={n.blast.count ? 'blast hot' : 'blast'}>{n.blast.count ? `Holds ${n.blast.count} of ${n.blast.denominator}` : complete ? 'Not critical' : 'None in partial data'}</span>
        <button type="button" className={n.withdrawn ? 'mini on' : 'mini'} aria-label={`${n.withdrawn ? 'Restore' : 'Withdraw'} execution ${shortExec(n.executionId)}`} onClick={() => onWithdraw(n.withdrawn ? null : n.originKey)}>{n.withdrawn ? 'Restore' : 'Withdraw'}</button>
      </div>
    </div>
  );
}

function Requirement({ n, summary, style, cls, selected, onPick }: NodeProps<RequirementNode> & { summary: string }) {
  return (
    <button type="button" className={`node requirement is-${n.status.toLowerCase()}${n.affected ? ' affected' : ''}${cls}`} style={style} aria-pressed={selected} onClick={onPick}
      aria-label={`Requirement ${n.key} ${summary}. ${n.affected ? `Changed from ${n.baseline} to ${n.status} in this simulation.` : `Status ${n.status}.`}`}>
      <span className="node-row"><span className="mono key">{n.key}</span>{n.affected ? <span className="shift"><s>{n.baseline}</s><StatusMark status={n.status} /></span> : <StatusMark status={n.status} />}</span>
      <span className="node-sub two" title={summary}>{summary || 'No summary'}</span>
    </button>
  );
}

/** Non-interactive miniature for the comparison view. Same topology, same layout. */
export function MiniGraph({ topology, analysis }: { topology: Topology; analysis: Analysis }) {
  const W = 420;
  const layout = layoutTopology(topology, { width: W, originH: 34, evidenceH: 14, requirementH: 34, gap: 14, colWidth: 76 });
  const { counts } = analysis.baseline;
  return (
    <svg className="mini-graph" viewBox={`0 0 ${W} ${layout.height}`} role="img" aria-label={`${plural(topology.origins.length, 'execution')} supporting ${counts.pass} of ${counts.total} requirements`}>
      {topology.edges.map((e) => <path key={e.id} className={`edge edge-${e.tone}`} d={layout.edges[e.id]?.path} />)}
      {[...topology.origins, ...topology.evidence, ...topology.requirements].map((n) => {
        const b = layout.nodes[n.id];
        if (!b) return null;
        const tone = n.layer === 'origin' ? (n.critical ? 'critical' : 'calm') : n.layer === 'requirement' ? `is-${n.status.toLowerCase()}` : `tone-${n.tone}`;
        return <g key={n.id} className={`mini ${n.layer} ${tone}`}><rect x={b.x} y={b.y} width={b.w} height={b.h} rx="4" />{n.layer !== 'evidence' && <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 4} textAnchor="middle">{n.layer === 'origin' ? shortExec(n.executionId).slice(0, 8) : n.key}</text>}</g>;
      })}
    </svg>
  );
}
