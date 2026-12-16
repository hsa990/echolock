import { relative } from 'node:path';

/** node:test custom reporter: one JSON line per finished test (suites excluded), with a UTC timestamp. */
export default async function* collect(source) {
  for await (const event of source) {
    if (event.type !== 'test:pass' && event.type !== 'test:fail') continue;
    const d = event.data;
    if (d.details?.type === 'suite') continue;
    yield JSON.stringify({
      event: event.type,
      name: d.name,
      file: d.file ? relative(process.cwd(), d.file) : null, // relative: no local paths in evidence
      nesting: d.nesting,
      skip: Boolean(d.skip),
      todo: Boolean(d.todo),
      durationMs: Math.round(d.details?.duration_ms ?? 0),
      at: new Date().toISOString(),
    }) + '\n';
  }
}
