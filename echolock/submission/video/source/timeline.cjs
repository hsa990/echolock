/* The edit. Everything is anchored to the narration, so changing a line moves the picture with it.
 * A(id) = when a segment starts, E(id) = when it ends, S(id, n) = when its nth sentence starts.
 * Footage beats are [video time, time in the take]: the take holds, then plays at normal speed so that it lands on the beat.
 * Cameras are [video time, centre x, centre y, width] in page pixels of the recording (1440 x 1120). */
const FAILS = 'FAIL here means no evidence is left, not a failed test';
module.exports = function build(narration, dur, takes, target = 272) {
  const pre = { n01: 1.0, n02: .6, n03: 1.7, n04: 1.9, n05: .9, n06: 1.0, n07: 1.5, n08: 2.4, n09: 1.2, n10: .8, n11: 1.1, n12: 1.1, n13: 1.2, n14: 1.2, n15: 2.6, n16: 2.4, n17: 2.4, n18: 1.7, n19: 1.4, n20: 1.5, n21: 1.9, n22: .9, n23: 1.2, n24: 1.8, n25: 1.1, n26: 1.7, n27: 1.4 };
  const tail = 4.6, speech = narration.reduce((a, s) => a + dur[s.id].dur, 0), gaps = Object.values(pre).reduce((a, b) => a + b, 0);
  const k = (target - tail - speech) / gaps; let t = 0; const at = {};
  for (const s of narration) { t += pre[s.id] * k; at[s.id] = t; t += dur[s.id].dur; }
  const total = +(t + tail).toFixed(2), A = (i) => at[i], E = (i) => at[i] + dur[i].dur, S = (i, n) => at[i] + dur[i].sentences[n][0], SE = (i, n) => at[i] + dur[i].sentences[n][1];
  const m = (take, mark) => takes[take].marks[mark] - takes[take].marks.start;
  const TOP = 416, F = 1440;
  const s = [];
  const film = (take, from, to, beats, cam, extra = {}) => s.push({ kind: 'film', take, from, to, beats, cam, ...extra });
  const card = (kind, from, to, cue = {}) => s.push({ kind, from, to, cue });

  const lab = (take) => (mark, plus = 0) => m(take, mark) + plus, rect = (take, k) => takes[take].rects[k];
  let c;

  card('hook', 0, A('n03') - .9, { ticks: S('n01', 1), risk: A('n02') + 1.0, zero: S('n02', 1) - 1.9 });
  card('brand', A('n03') - .9, A('n04') - .9, { tag: S('n03', 1) });
  c = lab('releases');
  film('releases', A('n04') - .9, A('n05') - .4, [[A('n04') - .9, .2], [S('n04', 1) - .1, c('at24')]],
    [[A('n04') - .9, 720, TOP, F], [A('n04') + 1.2, 720, TOP, F], [S('n04', 1) + .4, 470, 470, 940]], { focus: [[S('n04', 1) + .9, A('n05') - .7, 14, 588, 760, 80]] });
  card('count', A('n05') - .4, A('n06') - .5, { doubt: S('n05', 1), merge: S('n05', 2) + .5 });
  film('releases', A('n06') - .5, A('n07') - .5, [[A('n06') - .5, 5.6], [A('n06') + .3, c('more')], [A('n06') + 1.2, c('opened')], [A('n06') + 2.4, c('ready')]],
    [[A('n06') - .5, 720, TOP, F], [A('n06') + 1.4, 720, TOP, F], [A('n06') + 2.8, 620, 430, 1240]], { title: [S('n06', 1) + .55, A('n07') - .7, 'Evidence Fault Injection', 'Take away one test run. See what still stands.', S('n06', 2)] });
  c = lab('withdraw');
  film('withdraw', A('n07') - .5, S('n11', 2) - .15, [[A('n07') - .5, .1], [A('n07') + .9, c('chosen')], [A('n07') + 2.2, c('analyze')], [A('n07') + 4.4, c('result')], [A('n08') + .7, c('coverage')], [S('n08', 1) + 1.0, c('resilience')],
      [S('n09', 1) + .5, c('node')], [E('n10') - .2, c('hover')], [A('n11') + .2, c('withdrawn')], [A('n11') + 1.3, c('withdrawn', 1.1)]],
    [[A('n07') - .5, 620, 430, 1240], [A('n07') + 2.4, 720, TOP, F], [A('n07') + 4.2, 720, TOP, F], [A('n07') + 6.4, 720, 700, F], [A('n08') - .6, 720, 640, F], [A('n08') + .7, 1142, 412, 590], [E('n08') + .1, 1142, 412, 590], [A('n09') + 1.4, 560, 800, 1120], [E('n09') + .1, 560, 800, 1120], [A('n10') + 1.2, 720, 700, F], [A('n11') + 2.6, 720, 700, F], [A('n11') + 3.9, 570, 850, 1140]],
    { focus: [[A('n08') + .8, S('n08', 1) - .1, 935, 340, 205, 130], [S('n08', 1) + .3, E('n08') + .1, 1145, 340, 240, 130], [A('n11') + .6, A('n11') + 2.8, 935, 340, 205, 130]],
      label: [[A('n09') + 1.6, E('n09') + .2, 'Each execution is one test run'], [A('n11') + 3.5, Infinity, FAILS]] });
  film('why', S('n11', 2) - .15, A('n12') - .2, [[S('n11', 2) - .15, 1.6], [S('n11', 2) + .7, m('why', 'scrolled')]], [[S('n11', 2) - .15, 720, 700, F], [S('n11', 2) + 1.2, 945, 810, 990]], { label: [[-Infinity, A('n12') - .4, FAILS]] });
  film('withdraw', A('n12') - .2, A('n13') - .5, [[A('n12') - .2, c('withdrawn', 1.2)], [E('n12'), c('withdrawn', 4.2)]], [[A('n12') - .2, 720, TOP + 120, F], [A('n12') + 1.6, 470, 705, 940]], { focus: [[A('n12') + 1.0, E('n12') + .1, 20, 620, 760, 72]] });
  film('restore', A('n13') - .5, E('n13') - 1.0, [[A('n13') - .5, 0], [S('n13', 1) + .4, m('restore', 'restored')], [E('n13') - 1.5, m('restore', 'setup')]], [[A('n13') - .5, 720, TOP + 120, F], [S('n13', 1) + 1.6, 720, TOP + 120, F], [E('n13') - 1.2, 620, 640, 1240]]);
  film('kit', E('n13') - 1.0, S('n14', 1) + 1.3, [[E('n13') - 1.0, .1], [A('n14') + 1.9, m('kit', 'prepare')], [A('n14') + 2.9, m('kit', 'files')], [S('n14', 1) + .5, m('kit', 'download')]], [[E('n13') - 1.0, 620, 640, 1240], [A('n14') + .4, 467, 690, 934]], { focus: [[A('n14') + 3.1, S('n14', 1) + 1.2, 66, 772, 832, 56]] });
  c = lab('attach');
  film('attach', S('n14', 1) + 1.3, A('n15') - .4, [[S('n14', 1) + 1.3, .9], [S('n14', 1) + 2.4, c('add')], [S('n14', 1) + 3.1, c('attached')], [E('n14') + .7, c('added', 1.6)]], [[S('n14', 1) + 1.3, 452, 300, 904], [E('n14') + .1, 452, 306, 904], [E('n14') + 1.2, 400, 330, 800]], { focus: [[E('n14') + .7, A('n15') - .3, 20, 282, 350, 180]] });
  // The payoff: the app's own figure changes from 0% to 100% as the voice says it.
  c = lab('reassess');
  film('reassess', A('n15') - .4, S('n16', 1) + 2.3, [[A('n15') - .4, .2], [E('n15') - .3, c('reassess')], [A('n16') + 1.5, c('result')], [A('n16') + 2.5, c('result', 1.0)]],
    [[A('n15') - .4, 720, TOP, F], [E('n15') + .2, 720, TOP, F], [E('n15') + 1.5, 1090, 446, 700], [A('n16') + 1.8, 1090, 446, 700], [A('n16') + 2.7, 720, TOP, F]], { chime: A('n16') + 1.6, focus: [[A('n16') + 2.3, S('n16', 1) + .3, 20, 336, 1400, 66, 1145, 420, 240, 136], [S('n16', 1), Infinity, 20, 336, 1400, 66, 935, 420, 450, 136]], label: [[A('n16') + 2.3, S('n16', 1) + 2.5, 'Resilience 0% \u2192 100%. Coverage unchanged.']] });
  c = lab('either');
  film('either', S('n16', 1) + 2.3, A('n17') - .3, [[S('n16', 1) + 2.3, .2], [S('n16', 1) + 3.3, c('first')], [S('n16', 1) + 4.4, c('first', 1.1)], [S('n16', 1) + 5.7, c('second')], [S('n16', 1) + 6.8, c('second', 1.1)]],
    [[S('n16', 1) + 2.3, 720, 640, F], [A('n17') - .3, 720, 650, F]], { label: [[S('n16', 1) + 3.6, S('n16', 1) + 5.6, 'First run withdrawn: still 3 of 3'], [S('n16', 1) + 6.0, Infinity, 'Second run withdrawn: still 3 of 3']] });
  film('note', A('n17') - .3, A('n18') - .6, [[A('n17') - .3, 0], [A('n18') - .6, 6]], [[A('n17') - .3, 900, 640, 1080], [A('n17') + .9, 1130, 730, 620], [E('n17') - 4.6, 1130, 730, 620], [S('n17', 1) + 1.3, 560, 760, 1120]], { focus: [[A('n17') + .6, S('n17', 1) - .2, ...rect('note', 'note')]] });
  c = lab('compare'); const R = (...k) => k.flatMap((x) => rect('compare', x));
  film('compare', A('n18') - .6, A('n19') - .4, [[A('n18') - .6, .7], [A('n18') + .4, c('tab')], [A('n18') + 1.1, c('picked')], [A('n18') + 1.8, c('result', .8)]], [[A('n18') - .6, 720, 640, F], [A('n18') + .4, 720, 752, F]],
    { focus: [[S('n18', 1) - .1, S('n18', 2) - .1, ...R('acov', 'bcov')], [S('n18', 2) - .1, A('n19') - .3, ...R('ares', 'bres')]] });
  film('findings', A('n19') - .4, A('n20') - .5, [[A('n19') - .4, 4.4], [A('n19') + .3, m('findings', 'findings')], [A('n19') + 1.5, m('findings', 'findings') + 1.2]], [[A('n19') - .4, 720, 700, F], [A('n19') + 1.6, 575, 770, 1150]]);
  c = lab('failing'); const cut = S('n20', 3) - .15;
  film('failing', A('n20') - .5, cut, [[A('n20') - .5, .1], [A('n20') + 1.0, c('chosen')], [A('n20') + 2.0, c('analyze')], [A('n20') + 3.3, c('result')], [A('n20') + 4.4, c('result', 1.1)], [S('n20', 2) + .5, c('withdrawn')], [S('n20', 2) + 1.2, c('withdrawn', 1.1)], [S('n20', 2) + 2.0, c('scrolled')]],
    [[A('n20') - .5, 720, TOP, F], [A('n20') + 3.4, 720, TOP, F], [S('n20', 1) - .2, 640, 800, 1240], [S('n20', 2) + 1.2, 640, 803, 1240], [S('n20', 2) + 2.2, 720, 752, F]], { focus: [[S('n20', 1) + .1, S('n20', 2) - .1, 432, 848, 250, 72, 830, 892, 252, 90], [S('n20', 2) + 1.9, Infinity, ...rect('failing', 'row')]], label: [[S('n20', 2) + 1.7, Infinity, 'Withdrawing a run never hides a failure']] });
  film('failing', cut, A('n21') - .8, [[cut, c('result', 1.2)], [A('n21'), c('result', 4)]], [[cut, 560, 834, 1120], [A('n21') - .8, 560, 834, 1080]], { focus: [[cut + .2, Infinity, 428, 838, 260, 185, 830, 892, 252, 90]], label: [[cut + .2, Infinity, '2 tests passed, 1 failed: PAY-11 is still FAIL']] });
  card('arch', A('n21') - .8, A('n23') - .5, { steps: [S('n21', 1), S('n21', 1) + 3.6, S('n21', 2), S('n21', 3), S('n21', 4), SE('n21', 4) - 1.6], chips: [0, 1, 2, 3].map((n) => S('n22', n)) });
  card('proof', A('n23') - .5, A('n24') - .9, { a: A('n23') - .2, b: A('n23') + 3.6, c: A('n23') + 6.2 });
  const d24 = dur.n24.dur, r = [.20, .37, .47, .62, .80].map((f) => A('n24') + f * d24);
  card('people', A('n24') - .9, A('n25') - .5, { r });
  c = lab('closing');
  film('closing', A('n25') - .5, A('n26') - .5, [[A('n25') - .5, 0], [S('n25', 1) + 2.0, c('node')], [S('n25', 1) + 3.4, c('node', 1.4)]], [[A('n25') - .5, 720, 640, F], [S('n25', 1) - .4, 720, 660, 1400], [S('n25', 1) + 2.8, 560, 800, 1120]], { focus: [[S('n25', 1) + 3.2, Infinity, 38, 778, 250, 122]] });
  card('close', A('n26') - .5, A('n27') - .8, { l: [0, 1, 2].map((n) => S('n26', n)) });
  card('end', A('n27') - .8, total, { tag: S('n27', 1), rest: E('n27') + .2 });
  for (const x of s) for (const k of ['focus', 'label']) for (const e of x[k] ?? []) { if (e[0] === -Infinity) e[0] = x.from - 9; if (e[1] === Infinity) e[1] = x.to + 9; } // carries on over the cut

  // Captions: one line at a time, split at natural pauses, timed by length within the spoken sentence.
  const captions = [];
  for (const seg of narration) seg.text.split(/(?<=[.?!])\s+/).forEach((sent, n) => {
    const words = sent.split(' '), parts = Math.ceil(sent.length / 74), out = []; let cur = '';
    for (const w of words) { const lim = sent.length / parts; if (cur && ((cur + ' ' + w).length > 84 || (cur.length >= lim * .78 && /,$/.test(cur) && parts > 1) || cur.length > lim * 1.08)) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } out.push(cur);
    const t0 = S(seg.id, n), t1 = SE(seg.id, n), L = out.join('').length; let x = t0;
    out.forEach((c, i) => { const y = x + (t1 - t0) * c.length / L; captions.push([+x.toFixed(3), +(i === out.length - 1 ? t1 + .18 : y).toFixed(3), c]); x = y; }); });
  for (let i = 1; i < captions.length; i++) if (captions[i - 1][1] > captions[i][0] - .02) captions[i - 1][1] = +(captions[i][0] - .02).toFixed(3);
  return { fps: 30, total, at, scenes: s, captions };
};
