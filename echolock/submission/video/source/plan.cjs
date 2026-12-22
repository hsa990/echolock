/* Builds plan.json (the resolved edit) and the SRT. Env: WORK, VOICE (folder with the narration WAVs). */
const fs = require('fs'), path = require('path'); const { WORK, VOICE } = process.env;
const takes = {}; for (const t of fs.readdirSync(path.join(WORK, 'takes'))) { const f = path.join(WORK, 'takes', t, 'log.json'); if (fs.existsSync(f)) takes[t] = JSON.parse(fs.readFileSync(f)); }
const nar = JSON.parse(fs.readFileSync(path.join(__dirname, 'narration.json'))), dur = JSON.parse(fs.readFileSync(path.join(VOICE, 'durations.json')));
const plan = require('./timeline.cjs')(nar, dur, takes);
for (const [i, s] of plan.scenes.entries()) {
  const n = plan.scenes[i + 1], bad = (what, a) => console.error(`${what} in scene ${i} ${s.take}`, JSON.stringify(a.map((r) => r.map((v) => +v.toFixed(2)))));
  if (n && Math.abs(n.from - s.to) > .01) throw new Error(`gap after scene ${i}`);
  if (s.beats?.some((b, j) => j && (b[0] <= s.beats[j - 1][0] || b[1] < s.beats[j - 1][1]))) bad('beats out of order', s.beats);
  if (s.cam?.some((c, j) => j && c[0] <= s.cam[j - 1][0])) bad('camera out of order', s.cam);
}
fs.writeFileSync(path.join(WORK, 'plan.json'), JSON.stringify({ ...plan, takes }));
const p = (v, n = 2) => String(v).padStart(n, '0');
const T = (x) => { const ms = Math.round(x * 1000); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
fs.writeFileSync(path.join(WORK, 'subtitles.srt'), plan.captions.map((c, i) => `${i + 1}\n${T(c[0])} --> ${T(c[1])}\n${c[2]}\n`).join('\n'));
console.log('total', plan.total); console.log(Object.entries(plan.at).map(([k, v]) => `${k} ${Math.floor(v / 60)}:${(v % 60).toFixed(1).padStart(4, '0')}`).join('  '));
if (process.argv[2]) plan.captions.forEach((c) => console.log(c[2].length, c[2]));
