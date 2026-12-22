/* Renders the edit. Usage: node render.cjs stills OUT t1,t2,...   |   node render.cjs thumb OUT.png   |   node render.cjs video OUT.mp4 [workers]
 * Env: WORK (recordings and plan.json), PLAYWRIGHT (module path). Each worker renders a slice and pipes it to ffmpeg; slices are joined without re-encoding. */
const http = require('http'), fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright'); const { WORK } = process.env, HERE = __dirname, FONTS = path.resolve(HERE, '../../../node_modules/@fontsource');
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const [root, rel] = u.startsWith('/work/') ? [WORK, u.slice(6)] : u.startsWith('/fonts/') ? [FONTS, u.slice(7)] : [HERE, u.slice(1)]; const f = path.join(root, path.normalize(rel).replace(/^(\.\.\/)+/, '')); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/stage.html`, [mode, out, arg] = process.argv.slice(2);
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const open = async () => { const p = await b.newPage(); p.on('pageerror', (e) => console.error('page:', e.message)); await p.goto(url); return [p, await p.evaluate(() => init())]; };
  if (mode === 'stills') { const [p, total] = await open(); fs.mkdirSync(out, { recursive: true }); for (const t of arg === 'all' ? Array.from({ length: Math.floor(total / 4) }, (_, i) => i * 4 + 2) : arg.split(',').map(Number)) fs.writeFileSync(path.join(out, `${t.toFixed(2).padStart(6, '0')}.jpg`), Buffer.from(await p.evaluate((t) => shot(t, .9), t), 'base64')); }
  else if (mode === 'thumb') { const [p] = await open(); fs.writeFileSync(out, Buffer.from(await p.evaluate(() => thumb()), 'base64')); }
  else { const W = +(arg || 3), t0 = Date.now(), parts = []; let done = 0, N;
    const pages = []; for (let i = 0; i < W; i++) pages.push(await open()); N = Math.round(pages[0][1] * 30);
    const tick = setInterval(() => console.log(`${done}/${N} ${((Date.now() - t0) / 1000).toFixed(0)}s`), 30000);
    await Promise.all(pages.map(async ([p], i) => { const a = Math.round(N * i / W), z = Math.round(N * (i + 1) / W), f = `${out}.${i}.mp4`; parts.push([i, f]);
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-g', '60', '-threads', '2', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', f], { stdio: ['pipe', 'inherit', 'inherit'] });
      const end = new Promise((r, j) => ff.on('close', (c) => c ? j(new Error(`ffmpeg ${c}`)) : r()));
      for (let n = a; n < z; n++) { const buf = Buffer.from(await p.evaluate((t) => shot(t, .95), n / 30), 'base64'); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); done++; } ff.stdin.end(); await end; }));
    clearInterval(tick); parts.sort((x, y) => x[0] - y[0]); fs.writeFileSync(`${out}.txt`, parts.map((x) => `file '${x[1]}'`).join('\n')); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', `${out}.txt`, '-c', 'copy', out]); for (const [, f] of parts) fs.unlinkSync(f); fs.unlinkSync(`${out}.txt`); console.log(`rendered ${N} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
  await b.close(); srv.close();
})().catch((e) => { console.error(e.stack.slice(0, 900)); process.exit(1); });
