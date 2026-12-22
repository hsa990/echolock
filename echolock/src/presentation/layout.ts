/** Deterministic three-column layout: HTML nodes positioned in px, edges as SVG cubic beziers. No DOM, no randomness. */
import { cmp } from '../engine/analyze';
import { cmpKey } from './topology';
import type { Topology, TopologyEdge } from './types';

export interface LayoutOptions {
  width: number;
  originH: number;
  evidenceH: number;
  requirementH: number;
  /** Vertical space between nodes in one column. */
  gap: number;
  colWidth: number;
}
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Layout {
  height: number;
  nodes: Record<string, Box>;
  edges: Record<string, { path: string }>;
}

const round = (n: number): number => Math.round(n * 100) / 100;

function pushTo<T>(map: Map<string, T[]>, key: string, value: T): void {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

/** Order ids by the mean position of their neighbours on the right. Nodes without neighbours go last. */
function byBarycentre(ids: readonly string[], outgoing: ReadonlyMap<string, TopologyEdge[]>, rightOrder: readonly string[]): string[] {
  const position = new Map(rightOrder.map((id, i) => [id, i]));
  const weight = new Map<string, number>();
  for (const id of ids) {
    const ps = (outgoing.get(id) ?? []).flatMap((e) => position.get(e.to) ?? []);
    weight.set(id, ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : rightOrder.length);
  }
  return [...ids].sort((a, b) => weight.get(a)! - weight.get(b)! || cmp(a, b));
}

export function layoutTopology(topology: Topology, options: LayoutOptions): Layout {
  const { gap, colWidth } = options;
  // Below three column widths the graph overflows to the right instead of overlapping its own columns.
  const width = Math.max(options.width, 3 * colWidth);
  const outgoing = new Map<string, TopologyEdge[]>();
  const incoming = new Map<string, TopologyEdge[]>();
  for (const e of topology.edges) {
    pushTo(outgoing, e.from, e);
    pushTo(incoming, e.to, e);
  }

  const requirements = [...topology.requirements].sort((a, b) => cmpKey(a.key, b.key)).map((n) => n.id);
  const evidence = byBarycentre(topology.evidence.map((n) => n.id), outgoing, requirements);
  const origins = byBarycentre(topology.origins.map((n) => n.id), outgoing, evidence);

  const columns = [
    { ids: origins, x: 0, h: options.originH },
    { ids: evidence, x: (width - colWidth) / 2, h: options.evidenceH },
    { ids: requirements, x: width - colWidth, h: options.requirementH },
  ];
  const columnHeight = (n: number, h: number) => (n ? n * h + (n - 1) * gap : 0);
  const height = Math.max(...columns.map((c) => columnHeight(c.ids.length, c.h)));

  const nodes: Record<string, Box> = {};
  for (const c of columns) {
    const top = (height - columnHeight(c.ids.length, c.h)) / 2;
    c.ids.forEach((id, i) => {
      nodes[id] = { x: round(c.x), y: round(top + i * (c.h + gap)), w: colWidth, h: c.h };
    });
  }

  // Ports follow the vertical order of the far end, so edges leaving one node do not cross each other.
  const portsOf = (groups: ReadonlyMap<string, TopologyEdge[]>, far: 'from' | 'to'): Map<string, number> => {
    const ports = new Map<string, number>();
    for (const [id, list] of groups) {
      const box = nodes[id];
      if (!box) continue;
      const sorted = [...list].sort((a, b) => (nodes[a[far]]?.y ?? 0) - (nodes[b[far]]?.y ?? 0) || cmp(a.id, b.id));
      sorted.forEach((e, i) => ports.set(e.id, round(box.y + (box.h * (i + 1)) / (sorted.length + 1))));
    }
    return ports;
  };
  const startY = portsOf(outgoing, 'to');
  const endY = portsOf(incoming, 'from');

  const edges: Record<string, { path: string }> = {};
  for (const e of topology.edges) {
    const from = nodes[e.from];
    const to = nodes[e.to];
    const y1 = startY.get(e.id);
    const y2 = endY.get(e.id);
    if (!from || !to || y1 === undefined || y2 === undefined) continue;
    const x1 = round(from.x + from.w);
    const x2 = to.x;
    const mid = round((x1 + x2) / 2);
    edges[e.id] = { path: `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}` };
  }
  return { height: round(height), nodes, edges };
}
