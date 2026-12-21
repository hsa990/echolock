import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { nodeHasher } from '../../src/adapters/node-hasher';
import { analyze } from '../../src/engine';
import type { Analysis, ScanInput } from '../../src/engine/types';
import { buildTopology, cmpKey, connectedIds, layoutTopology, originId, requirementId, uniqKeys, UNRESOLVED_ORIGIN_ID, type Layout, type Topology } from '../../src/presentation';
import { loadAllScenarios } from '../support/fixtures';
import { randomScenario, rng } from '../support/random';

const GENERATED = join(import.meta.dirname, '../../fixtures/evidence/generated');
function generated(name: string): Analysis {
  const dir = join(GENERATED, readdirSync(GENERATED).find((d) => d.startsWith(`${name}-`))!);
  const meta = JSON.parse(readFileSync(join(dir, 'scenario.json'), 'utf8'));
  return analyze(
    {
      scope: { kind: 'project', key: 'PAY' },
      targetRevision: meta.targetRevision,
      requirements: meta.requirements.map((key: string) => ({ key })),
      attachments: meta.attachments.map((a: { issueKey: string; attachmentId: string; file: string }) => {
        const bytes = new Uint8Array(readFileSync(join(dir, a.file)));
        return { issueKey: a.issueKey, attachmentId: a.attachmentId, filename: a.file, size: bytes.byteLength, fetchStatus: 'ok', bytes };
      }),
      access: { complete: true, problems: [] },
      evaluatedAt: new Date(Date.now()).toISOString(),
    },
    nodeHasher,
  );
}
const scenarios = loadAllScenarios();
const fixture = (id: string): Analysis => analyze(scenarios.find((s) => s.id === id)!.input, nodeHasher);
const statuses = (t: Topology) => t.requirements.map((r) => r.status);
const OPTIONS = { width: 1000, originH: 80, evidenceH: 50, requirementH: 64, gap: 12, colWidth: 260 };

/** Invariants that must hold for every analysis and every withdrawal. */
function checkTopology(a: Analysis, withdrawn: string | null): Topology {
  const t = buildTopology(a, withdrawn);
  const w = a.withdrawals.find((x) => x.originKey === withdrawn);
  const shown = w?.after ?? a.baseline.requirements;
  expect(t.requirements.map((r) => [r.key, r.status, r.reasons])).toEqual(shown.map((r) => [r.key, r.status, r.reasons]));
  expect(t.requirements.map((r) => r.baseline)).toEqual(a.baseline.requirements.map((r) => r.status));
  expect(t.requirements.filter((r) => r.affected).map((r) => r.key).sort()).toEqual(w ? [...w.toFail, ...w.toUnknown].sort() : []);

  const ids = [...t.origins, ...t.evidence, ...t.requirements].map((n) => n.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(t.edges.map((e) => e.id)).size).toBe(t.edges.length);
  const layerOf = new Map([...t.origins, ...t.evidence, ...t.requirements].map((n) => [n.id, n.layer]));
  for (const e of t.edges) {
    const pair = `${layerOf.get(e.from)}->${layerOf.get(e.to)}`;
    expect(['origin->evidence', 'evidence->requirement']).toContain(pair);
  }

  // Grouping neither drops nor invents a test, and every unit's origin and requirement links are drawn.
  const scope = new Set(t.requirements.map((r) => r.key));
  const edgeIds = new Set(t.edges.map((e) => e.id));
  for (const u of a.units) {
    const reqs = u.requirements.filter((k) => scope.has(k));
    const reason = u.state.kind === 'usable' ? null : u.state.reason;
    const nodes = t.evidence.filter(
      (n) =>
        n.testIds.includes(u.testId) && n.reason === reason &&
        String(n.originKeys) === String(u.originKeys) && String(n.sources) === String(u.sources) && String(n.requirements) === String(reqs),
    );
    expect(nodes).toHaveLength(1);
    const node = nodes[0]!;
    expect(node.withdrawn).toBe(withdrawn !== null && u.originKeys.includes(withdrawn));
    for (const o of u.originKeys.length ? u.originKeys.map(originId) : [UNRESOLVED_ORIGIN_ID]) expect(edgeIds).toContain(`${o}->${node.id}`);
    for (const k of reqs) expect(edgeIds).toContain(`${node.id}->${requirementId(k)}`);
  }
  expect(t.origins.filter((o) => o.withdrawn).map((o) => o.originKey)).toEqual(w ? [withdrawn] : []);
  return t;
}

function checkLayout(t: Topology, options = OPTIONS): Layout {
  const l = layoutTopology(t, options);
  const boxes = (nodes: { id: string }[]) => nodes.map((n) => l.nodes[n.id]!).sort((a, b) => a.y - b.y);
  const columns = [boxes(t.origins), boxes(t.evidence), boxes(t.requirements)];
  for (const col of columns) {
    col.forEach((b, i) => {
      expect(b.y).toBeGreaterThanOrEqual(0);
      expect(b.y + b.h).toBeLessThanOrEqual(l.height + 0.01);
      if (i) expect(b.y).toBeGreaterThanOrEqual(col[i - 1]!.y + col[i - 1]!.h + options.gap - 0.01);
    });
    if (col.length) expect(col[0]!.y + col.at(-1)!.y + col.at(-1)!.h).toBeCloseTo(l.height, 1);
  }
  const [origins, evidence, requirements] = columns as [typeof columns[0], typeof columns[0], typeof columns[0]];
  for (const o of origins) for (const e of evidence) expect(o.x + o.w).toBeLessThanOrEqual(e.x);
  for (const e of evidence) for (const r of requirements) expect(e.x + e.w).toBeLessThanOrEqual(r.x);
  expect(Object.keys(l.edges).sort()).toEqual(t.edges.map((e) => e.id).sort());
  for (const e of t.edges) {
    const n = l.edges[e.id]!.path.match(/-?[\d.]+/g)!.map(Number);
    const from = l.nodes[e.from]!;
    const to = l.nodes[e.to]!;
    expect(n).toHaveLength(8);
    expect(n[0]).toBeCloseTo(from.x + from.w, 1);
    expect(n[6]).toBeCloseTo(to.x, 1);
    expect(n[1]).toBeGreaterThan(from.y);
    expect(n[1]).toBeLessThan(from.y + from.h);
    expect(n[7]).toBeGreaterThan(to.y);
    expect(n[7]).toBeLessThan(to.y + to.h);
  }
  return l;
}

describe('topology: generated scenarios', () => {
  it('A: one shared critical origin; withdrawing it takes all three requirements', () => {
    const a = generated('A');
    const t = checkTopology(a, null);
    expect(t.origins).toHaveLength(1);
    expect(t.origins[0]).toMatchObject({ critical: true, worst: true, shared: true, withdrawn: false, blast: { count: 3, denominator: 3 } });
    const w = checkTopology(a, a.origins[0]!.originKey);
    expect(statuses(w)).toEqual(['FAIL', 'FAIL', 'FAIL']);
    expect(w.requirements.every((r) => r.affected)).toBe(true);
    expect(w.evidence.every((e) => e.withdrawn) && w.edges.every((e) => e.withdrawn)).toBe(true);
  });
  it('B: three origins; withdrawing one leaves the other two requirements supported', () => {
    const a = generated('B');
    expect(checkTopology(a, null).origins.map((o) => [o.critical, o.shared])).toEqual([[true, false], [true, false], [true, false]]);
    const w = checkTopology(a, a.origins[0]!.originKey);
    expect(w.requirements.filter((r) => r.affected)).toHaveLength(1);
    expect(statuses(w).filter((s) => s === 'PASS')).toHaveLength(2);
  });
  it('C: redundant origins; no single withdrawal affects a requirement', () => {
    const a = generated('C');
    for (const o of a.origins) {
      const w = checkTopology(a, o.originKey);
      expect(statuses(w)).toEqual(['PASS', 'PASS', 'PASS']);
      expect(w.origins.some((x) => x.critical || x.worst)).toBe(false);
      expect(w.evidence.some((e) => e.withdrawn)).toBe(true);
    }
  });
  it('G: the failing test is its own node and PAY-3 stays FAIL without counting as affected', () => {
    const a = generated('G');
    const failing = checkTopology(a, null).evidence.filter((e) => e.tone === 'failing');
    expect(failing).toHaveLength(1);
    expect(failing[0]).toMatchObject({ reason: 'FAILED', requirements: ['PAY-3'] });
    const w = checkTopology(a, a.origins[0]!.originKey);
    expect(w.requirements.find((r) => r.key === 'PAY-3')).toMatchObject({ baseline: 'FAIL', status: 'FAIL', affected: false });
  });
});

describe('topology: scenario fixtures', () => {
  it.each(scenarios.map((s) => [s.id, s] as const))('%s holds the invariants for baseline and every withdrawal', (_id, s) => {
    const a = analyze(s.input, nodeHasher);
    for (const o of [null, ...a.origins.map((x) => x.originKey)]) checkLayout(checkTopology(a, o));
  });
  it('unresolved evidence hangs on one synthetic origin that cannot be withdrawn', () => {
    const t = buildTopology(fixture('S11'), null);
    const synthetic = t.origins.filter((o) => o.originKey === null);
    expect(synthetic).toHaveLength(1);
    expect(synthetic[0]).toMatchObject({ id: UNRESOLVED_ORIGIN_ID, critical: false, withdrawn: false });
    expect(t.evidence.every((e) => e.tone === 'uncertain' && e.reason === 'UNRESOLVED_PROVENANCE')).toBe(true);
    expect(buildTopology(fixture('S01'), null).origins.some((o) => o.originKey === null)).toBe(false);
  });
  it('maps stale, skipped and conflicting evidence to its tone', () => {
    const tones = (id: string) => new Set(buildTopology(fixture(id), null).evidence.map((e) => e.tone));
    expect(tones('S07')).toEqual(new Set(['stale']));
    expect(tones('S27')).toContain('skipped');
    const conflict = buildTopology(fixture('S10'), null).evidence.filter((e) => e.reason === 'RESULT_CONFLICT');
    expect(conflict.length).toBeGreaterThan(0);
    expect(conflict.every((e) => e.tone === 'uncertain')).toBe(true);
  });
  it('conflicting provenance: evidence links to every claimed origin and falls with either', () => {
    const a = fixture('S13');
    for (const o of a.origins) {
      const t = checkTopology(a, o.originKey);
      const shared = t.evidence.filter((e) => e.originKeys.length > 1);
      expect(shared.length).toBeGreaterThan(0);
      expect(shared.every((e) => e.withdrawn)).toBe(true);
    }
  });
  it('evidence outside the scope keeps its node but gets no requirement edge', () => {
    const t = buildTopology(fixture('S17'), null);
    expect(t.requirements).toEqual([]);
    expect(t.evidence.length).toBeGreaterThan(0);
    expect(t.edges.every((e) => e.from.startsWith('origin:'))).toBe(true);
  });
  it('an unknown origin is treated as no withdrawal', () => {
    const a = fixture('S01');
    expect(buildTopology(a, 'nope#1')).toEqual(buildTopology(a, null));
  });
});

describe('connectedIds', () => {
  const t = buildTopology(fixture('S02'), null);
  it('follows one path and leaves siblings out', () => {
    const origin = t.origins[0]!;
    const ids = connectedIds(t, origin.id);
    const evidence = t.evidence.filter((e) => e.originKeys.includes(origin.originKey!));
    for (const e of evidence) {
      expect(ids).toContain(e.id);
      expect(ids).toContain(`${origin.id}->${e.id}`);
      for (const k of e.requirements) expect(ids).toContain(requirementId(k));
    }
    expect(t.origins.filter((o) => ids.has(o.id))).toEqual([origin]);
  });
  it('from evidence, does not reach other evidence of the same origin', () => {
    const shared = buildTopology(fixture('S01'), null);
    expect(shared.evidence.length).toBeGreaterThan(1);
    const ids = connectedIds(shared, shared.evidence[0]!.id);
    expect(shared.evidence.filter((e) => ids.has(e.id))).toHaveLength(1);
    expect(shared.requirements.filter((r) => ids.has(r.id))).toHaveLength(1);
    expect(shared.origins.filter((o) => ids.has(o.id))).toHaveLength(1);
  });
  it('returns nothing for an unknown node', () => expect(connectedIds(t, 'req:NOPE-1').size).toBe(0));
});

describe('layout', () => {
  it('centres shorter columns and joins single edges at the middle', () => {
    const t = buildTopology(fixture('S01'), null);
    const l = checkLayout(t);
    const origin = l.nodes[t.origins[0]!.id]!;
    expect(origin.y + origin.h / 2).toBeCloseTo(l.height / 2, 1);
    const requirement = l.nodes[t.requirements[0]!.id]!;
    const edge = t.edges.find((e) => e.to === t.requirements[0]!.id)!;
    expect(l.edges[edge.id]!.path.endsWith(` ${requirement.y + requirement.h / 2}`)).toBe(true);
  });
  it('fits exactly three columns and overflows instead of overlapping when narrower', () => {
    const t = buildTopology(fixture('S30'), null);
    checkLayout(t, { ...OPTIONS, width: 3 * OPTIONS.colWidth });
    checkLayout(t, { ...OPTIONS, width: 300 });
  });
  it('handles an empty topology', () => {
    expect(layoutTopology({ origins: [], evidence: [], requirements: [], edges: [] }, OPTIONS)).toEqual({ height: 0, nodes: {}, edges: {} });
  });
});

describe('properties over random scenarios', () => {
  const shuffled = (input: ScanInput, seed: number): ScanInput => {
    const r = rng(seed);
    const order = input.attachments.map((a) => ({ a, k: r() })).sort((x, y) => x.k - y.k);
    return { ...input, attachments: order.map((o) => o.a), requirements: [...input.requirements].reverse() };
  };
  it('statuses equal the engine, edges are valid, layout never overlaps, input order does not matter', () => {
    for (let seed = 1; seed <= 80; seed++) {
      const input = randomScenario(seed);
      const a = analyze(input, nodeHasher);
      const b = analyze(shuffled(input, seed + 9000), nodeHasher);
      for (const o of [null, ...a.origins.map((x) => x.originKey)]) {
        const t = checkTopology(a, o);
        const l = checkLayout(t);
        const t2 = buildTopology(b, o);
        expect(t2).toEqual(t);
        expect(layoutTopology(t2, OPTIONS)).toEqual(l);
      }
    }
  }, 30_000);
});

describe('work item key order', () => {
  it('orders numerically within a project and stays a total order', () => {
    expect(['EDGE-10', 'EDGE-9', 'EDGE-11', 'AB-2', 'EDGE-9'].sort(cmpKey)).toEqual(['AB-2', 'EDGE-9', 'EDGE-9', 'EDGE-10', 'EDGE-11']);
    expect(uniqKeys(['PAY-10', 'PAY-2', 'PAY-10'])).toEqual(['PAY-2', 'PAY-10']);
    expect(['PAY-1x', 'PAY-2', 'PAY-10'].sort(cmpKey)).toEqual(['PAY-2', 'PAY-10', 'PAY-1x']);
  });
});
