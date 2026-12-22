/* Records real interactions with the installed production app in Jira Cloud.
 * Attaches to a Chrome that is already signed in (remote debugging port) and saves every painted frame with its timestamp,
 * plus the cursor path and clicks, which the compositor draws. Nothing in the page is altered.
 * Env: ECHOLOCK_SITE (https://your-site.atlassian.net), WORK (output folder), CDP (default http://127.0.0.1:9333), PLAYWRIGHT (module path)
 * Usage: node record.cjs TAKE [TAKE...] */
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const SITE = process.env.ECHOLOCK_SITE, WORK = process.env.WORK, W = 1440, H = 1120;
const APP = `${SITE}/jira/software/projects/PAY/apps/6b4d57a0-238a-4a71-96a2-30446be0fe0e/525c54d9-3a3b-4c0b-86ad-55bf3f68c6fc`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ctx, page, cdp, cur = { x: 900, y: 620 }, log = { frames: [], cursor: [], clicks: [], marks: {} }, dir, n;

async function connect(name, url) {
  const b = await chromium.connectOverCDP(process.env.CDP || 'http://127.0.0.1:9333'); ctx = b.contexts()[0];
  page = null; for (const p of ctx.pages()) if ((await p.evaluate(() => window.name).catch(() => '')) === name) page = p;
  if (!page) { page = await ctx.newPage(); await page.evaluate((v) => { window.name = v; }, name); }
  page.setDefaultTimeout(20000); cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: false });
  await page.bringToFront(); if (url) await page.goto(url, { waitUntil: 'domcontentloaded' });
}
async function start(take) {
  dir = path.join(WORK, 'takes', take); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  log = { take, w: W, h: H, frames: [], cursor: [], clicks: [], marks: {}, rects: {} }; n = 0;
  cdp.removeAllListeners('Page.screencastFrame');
  cdp.on('Page.screencastFrame', (f) => { const file = String(n++).padStart(5, '0') + '.jpg';
    log.frames.push([f.metadata.timestamp, file]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    fs.writeFileSync(path.join(dir, file), Buffer.from(f.data, 'base64')); });
  await page.mouse.move(cur.x, cur.y);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 93, maxWidth: W * 2, maxHeight: H * 2, everyNthFrame: 1 });
  // A window smaller than the page can clip the capture after a tab switch: go on only once a full-size frame arrives.
  for (let i = 0; ; i++) { await sleep(600); if (size(log.frames.at(-1)?.[1]) === `${W * 2}x${H * 2}`) break; if (i > 6) throw new Error(`capture is clipped in ${take}`); await cdp.send('Page.stopScreencast'); await cdp.send('Emulation.clearDeviceMetricsOverride'); await sleep(300); await cdp.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: false }); await sleep(500); await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 93, maxWidth: W * 2, maxHeight: H * 2, everyNthFrame: 1 }); }
  await page.evaluate(() => getSelection()?.removeAllRanges()); await snap(); await sleep(400); mark('start');
}
function size(f) { if (!f) return ''; const b = fs.readFileSync(path.join(dir, f)); for (let i = 2; i < b.length;) { const m = b[i + 1], l = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc2) return `${b.readUInt16BE(i + 7)}x${b.readUInt16BE(i + 5)}`; i += 2 + l; } return ''; }
// The screencast can miss the last paint of an animation, so the settled page is also captured as a frame.
async function snap(wait = 0) { await sleep(wait); const ts = now(), f = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93 }); const file = String(n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(path.join(dir, file), Buffer.from(f.data, 'base64')); log.frames.push([ts, file]); }
const now = () => Date.now() / 1000;
const mark = (k) => { log.marks[k] = now(); };
async function stop() { await snap(); mark('end'); log.frames.sort((a, b) => a[0] - b[0]);
  const t = log.marks.start - .5, bad = log.frames.filter(([ts, f]) => ts > t && size(f) !== `${W * 2}x${H * 2}`); if (bad.length) throw new Error(`${log.take}: ${bad.length} clipped frames`); log.frames = log.frames.filter(([ts], i, all) => ts > t || !(all[i + 1]?.[0] <= t)); await sleep(400); await cdp.send('Page.stopScreencast'); await sleep(300);
  fs.writeFileSync(path.join(dir, 'log.json'), JSON.stringify(log)); const m = log.marks, t0 = m.start;
  console.log(log.take, 'frames', n, Object.entries(m).map(([k, v]) => `${k}:${(v - t0).toFixed(1)}`).join(' ')); }
async function moveTo(x, y, ms = 750) {
  const a = { ...cur }, t0 = Date.now(), bend = Math.min(40, Math.hypot(x - a.x, y - a.y) * 0.08);
  for (;;) { const u = Math.min(1, (Date.now() - t0) / ms), e = u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2;
    cur = { x: a.x + (x - a.x) * e, y: a.y + (y - a.y) * e - Math.sin(Math.PI * e) * bend };
    log.cursor.push([now(), +cur.x.toFixed(1), +cur.y.toFixed(1)]); await page.mouse.move(cur.x, cur.y); if (u >= 1) break; await sleep(12); } }
async function to(loc, o = {}) { const b = await loc.boundingBox(); await moveTo(b.x + b.width * (o.fx ?? 0.5), b.y + b.height * (o.fy ?? 0.5), o.ms); }
async function click(loc, o = {}) { await loc.waitFor(); await to(loc, o); await sleep(180); log.clicks.push([now(), cur.x, cur.y]); await page.mouse.down(); await sleep(70); await page.mouse.up(); }
const app = () => page.frameLocator('iframe[data-testid="hosted-resources-iframe"]');
const btn = (name, exact = true) => app().getByRole('button', { name, exact }).first();
const tab = (name) => app().getByRole('tab', { name });
async function ready() { await app().locator('select option', { hasText: 'Payments 2.4' }).first().waitFor({ state: 'attached', timeout: 30000 });
  const c = page.getByRole('button', { name: 'Collapse sidebar' }); if (await c.count()) await c.first().click();
  await page.addStyleTag({ content: '' }).catch(() => {}); await page.mouse.move(900, 620); await sleep(1200); }
async function choose(name) { const s = app().locator('select').first(); await to(s, { fx: 0.6 }); await sleep(250); log.clicks.push([now(), cur.x, cur.y]); await s.selectOption({ label: name }); await sleep(500); }
async function analyze(label = 'Analyze') { await click(btn(label)); mark(label.toLowerCase()); }

const takes = {
  async releases() { await connect('rec', `${SITE}/projects/PAY?selectedItem=com.atlassian.jira.jira-projects-plugin%3Arelease-page`);
    await page.getByRole('link', { name: 'Payments 2.4' }).first().waitFor(); const c = page.getByRole('button', { name: 'Collapse sidebar' }); if (await c.count()) await c.first().click(); await sleep(2500);
    cur = { x: 700, y: 900 }; await start('releases'); const r = page.getByRole('link', { name: 'Payments 2.4' }).first(); await to(r, { ms: 1300 }); mark('at24'); await snap(500); await sleep(3000);
    await click(page.locator('[data-testid="navigation-kit-ui-tab-list.ui.more-trigger.more-tab"]'), { ms: 1100 }); await sleep(900); await snap(); mark('more');
    await click(page.getByText('ECHOLOCK', { exact: true }).last(), { ms: 700 }); mark('opened'); await app().locator('select option', { hasText: 'Payments 2.4' }).first().waitFor({ state: 'attached' }); mark('ready'); await snap(700); await sleep(2300); await stop(); },
  async withdraw() { await connect('rec', APP); await ready(); cur = { x: 760, y: 760 }; await start('withdraw');
    await choose('Payments 2.4'); mark('chosen'); await sleep(900); await analyze(); await app().getByText('Which execution matters most?').waitFor(); mark('result'); await snap(900); await sleep(1600);
    const cov = app().getByText('Baseline coverage').first(), res = app().getByText('N−1 evidence resilience').first();
    await to(cov, { fy: 2.6, ms: 900 }); mark('coverage'); await sleep(2200); await to(res, { fy: 2.6, ms: 700 }); mark('resilience'); await sleep(3500);
    const node = app().getByText('Holds 3 of 3').first(); await click(node, { fy: -1.6, ms: 1200 }); mark('node'); await snap(800); await sleep(3700);
    await to(btn('Simulate withdrawal'), { ms: 1100 }); mark('hover'); await sleep(900); await click(btn('Simulate withdrawal'), { ms: 100 }); mark('withdrawn'); await snap(900); await sleep(3600);
    await moveTo(620, 1010, 1100); mark('table'); await sleep(5000); await stop(); },
  async why() { await connect('rec'); cur = { x: 620, y: 1010 }; await start('why'); await sleep(500);
    for (let i = 0; i < 40; i++) { await page.mouse.wheel(0, 14); await sleep(28); } mark('scrolled'); await sleep(1200);
    await to(app().getByText('PAY-1', { exact: true }).last(), { ms: 900, fy: 2 }); await sleep(5000); await stop();
    for (let i = 0; i < 12; i++) await page.mouse.wheel(0, -120); await sleep(800); },
  async restore() { await connect('rec'); await start('restore'); await click(btn('Restore baseline')); mark('restored'); await snap(900); await sleep(1600);
    await click(tab('Setup'), { ms: 900 }); mark('setup'); await snap(700); await sleep(800); await stop(); },
  async setup() { await connect('rec', APP); await ready(); await choose('Payments 2.4'); await analyze(); await app().getByText('Holds 3 of 3').first().waitFor(); await sleep(1200); await click(tab('Setup')); await sleep(1200); }, // not filmed: returns to the state after "restore"
  async kit() { await connect('rec'); await app().getByText('Use your own test results').scrollIntoViewIfNeeded(); await sleep(500);
    const keys = ['Authentication', 'Payment validation', 'Audit log'].map((k) => app().getByLabel(k, { exact: true })); for (const f of keys) await f.fill(''); await sleep(500);
    const s = await ctx.browser().newBrowserCDPSession(); const got = new Promise((r) => s.on('Browser.downloadProgress', (e) => e.state === 'completed' && r(e)));
    await s.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: path.join(WORK, 'downloads'), eventsEnabled: true });
    await start('kit'); for (const [i, f] of keys.entries()) { await click(f, { ms: i ? 380 : 800 }); await page.keyboard.type(`PAY-${i + 1}`, { delay: 60 }); }
    await click(btn('Prepare files'), { ms: 600 }); mark('prepare'); const dl = app().getByRole('button', { name: 'Download run-all-2.echolock.json' }); await dl.waitFor(); mark('files'); await snap(500); await sleep(800);
    await click(dl, { ms: 700 }); mark('download'); const e = await Promise.race([got, sleep(8000)]); if (!e) throw new Error('download did not complete'); mark('downloaded'); console.log('downloaded', e.receivedBytes); await sleep(1800); await stop(); },
  async attach() { await connect('issue', `${SITE}/browse/PAY-4`); await page.getByText('run-all-1.echolock.json').first().waitFor(); await sleep(3000); cur = { x: 520, y: 700 }; await start('attach'); await sleep(900);
    const fc = page.waitForEvent('filechooser'); await click(page.locator('[data-testid="issue-view-common-views.button.icon-button.Add Attachment"]'), { ms: 1100 }); mark('add');
    await (await fc).setFiles(path.join(WORK, 'downloads', 'run-all-2.echolock.json')); mark('chosen');
    await page.getByText('run-all-2.echolock.json').first().waitFor(); mark('attached'); await page.getByText('Added attachment to').first().waitFor(); mark('added'); for (let i = 0; i < 4; i++) await snap(500); await sleep(2500); await stop(); },
  async reassess() { await connect('rec'); for (let i = 0; i < 12; i++) { await page.mouse.move(700, 700); await page.mouse.wheel(0, -160); } await sleep(700); await click(tab('Stress lab')); await sleep(900);
    cur = { x: 900, y: 640 }; await start('reassess'); await sleep(900); await analyze('Reassess'); await app().getByText(/Reassessed/).first().waitFor(); mark('result'); await snap(900); await sleep(1700);
    await to(app().getByText('Baseline coverage').first(), { fy: 2.6, ms: 900 }); mark('coverage'); await sleep(1500); await to(app().getByText('N−1 evidence resilience').first(), { fy: 2.6, ms: 700 }); mark('resilience'); await sleep(3500);
    await moveTo(620, 1010, 1000); mark('graph'); await sleep(3000); await stop(); },
  async compare() { await connect('rec'); await start('compare'); await click(tab('Compare releases'), { ms: 900 }); mark('tab'); await snap(700);
    const s = app().getByLabel('Compare with'); await to(s, { ms: 800 }); await sleep(250); log.clicks.push([now(), cur.x, cur.y]); await s.selectOption({ label: 'Payments 2.8' }); mark('picked');
    await app().getByText('Same coverage. Different resilience.').waitFor(); mark('result'); await snap(700); for (const [k, i] of [['a', 0], ['b', 1]]) for (const [m, l] of [['cov', 'Baseline coverage'], ['res', 'N−1 evidence resilience']]) { const b = await app().locator('.cmp-side').nth(i).getByText(l).first().boundingBox(); log.rects[k + m] = [b.x - 10, b.y - 8, Math.max(b.width, 70) + 20, 66]; }
    await moveTo(700, 1090, 900); await sleep(4500); await stop(); },
  async findings() { await connect('rec'); await start('findings'); await click(btn('Open in stress lab'), { ms: 800 }); mark('open'); await app().getByText('Holds 3 of 3').first().waitFor(); await snap(1200);
    await click(tab('Findings'), { ms: 900 }); mark('findings'); await snap(700); await moveTo(300, 860, 1000); await sleep(5000); await stop(); },
  async closing() { await connect('rec'); await click(tab('Stress lab')); await sleep(900); cur = { x: 760, y: 1080 }; await start('closing'); await sleep(2500); await click(app().getByText('Holds 3 of 3').first(), { fy: -1.6, ms: 1300 }); mark('node'); await snap(800); await sleep(6500); await stop(); },
  async failing() { await connect('rec', APP); await ready(); cur = { x: 760, y: 760 }; await start('failing'); await choose('Payments 2.7-rc'); mark('chosen'); await sleep(500); await analyze(); await app().getByText('Baseline coverage').first().waitFor(); mark('result'); await snap(900); await sleep(4500);
    const w = app().getByRole('button', { name: /^Withdraw execution/ }).first(); await click(w, { ms: 1200 }); mark('withdrawn'); await snap(900); await sleep(300);
    for (let i = 0; i < 28; i++) { await page.mouse.wheel(0, 20); await sleep(20); } await snap(400); mark('scrolled'); const b = await app().getByText('PAY-11', { exact: true }).last().boundingBox(); log.rects.row = [16, b.y - 16, 1408, 124]; await sleep(6000); await stop(); },
  async either() { await connect('rec', APP); await ready(); await choose('Payments 2.4'); await analyze(); await app().getByText('No single execution is critical').first().waitFor(); await sleep(1500);
    cur = { x: 900, y: 640 }; await start('either'); const w = (i) => app().getByRole('button', { name: /^(Withdraw|Restore) execution/ }).nth(i);
    await click(w(0), { ms: 900 }); mark('first'); await snap(900); await sleep(2300); await click(w(1), { ms: 800 }); mark('second'); await snap(900); await sleep(2300); await stop(); },
  async note() { await connect('rec'); await app().locator('.graph-scroll').getByText('f4792d83').first().click(); await sleep(900); for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 60); await sleep(900); cur = { x: 760, y: 1060 }; await start('note');
    const b = await app().getByText('Separate executions can still share').first().boundingBox(); log.rects.note = [b.x - 12, b.y - 10, b.width + 24, b.height + 20]; await sleep(7000); await stop(); },
};
module.exports = { takes, connect, start, stop, moveTo, to, click, app, btn, tab, sleep, mark, choose, analyze, ready, get page() { return page; }, set cur(v) { cur = v; }, SITE, APP, WORK };
if (require.main === module) (async () => { for (const t of process.argv.slice(2)) await takes[t](); process.exit(0); })().catch(async (e) => { console.error(e.message.slice(0, 700)); await page?.screenshot({ path: path.join(WORK, 'error.png') }).catch(() => {}); process.exit(1); });
