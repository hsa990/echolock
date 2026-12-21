import type { Analysis } from '../../../src/engine/types';

export const shortSha = (sha: string | null) => (sha ? sha.slice(0, 12) : 'not set');
/** Execution ids are long UUIDs; the full value stays in the title attribute. */
export const shortExec = (id: string) => (id.length > 14 ? `${id.slice(0, 8)}…${id.slice(-4)}` : id);
export const shortOrigin = (originKey: string) => {
  const i = originKey.lastIndexOf('#');
  return i < 0 ? originKey : shortExec(originKey.slice(i + 1));
};
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const time = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
export const dateTime = (iso: string) => new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

export interface Reading { value: string; note: string; tone: 'good' | 'warn' | 'bad' | 'muted' }

/** Resilience is withheld when the scan is incomplete: a partial read must not look like assurance. */
export function resilienceReading(a: Analysis): Reading {
  if (!a.scan.complete) return { value: 'N/A', note: 'Withheld: the scan is incomplete', tone: 'muted' };
  const p = a.resilience.n1ResiliencePercent;
  if (!a.resilience.available || p === null) return { value: 'N/A', note: a.resilience.unavailableReason ?? 'Not available', tone: 'muted' };
  return { value: `${p}%`, note: 'of supported requirements survive the worst withdrawal', tone: p === 100 ? 'good' : p === 0 ? 'bad' : 'warn' };
}
export function coverageReading(a: Analysis): Reading {
  const { pass, total } = a.baseline.counts;
  if (a.baseline.coveragePercent === null) return { value: 'N/A', note: a.scan.complete ? 'No requirements in scope' : 'No requirements could be read', tone: 'muted' };
  return {
    value: `${a.baseline.coveragePercent}%`,
    note: `${pass} of ${total} requirements supported${a.scan.complete ? '' : ' (partial scan)'}`,
    tone: !a.scan.complete ? 'muted' : pass === total ? 'good' : 'warn',
  };
}

/** One plain sentence, chosen only from engine output. */
export function headline(a: Analysis): string {
  const { pass, fail, unknown, total } = a.baseline.counts;
  if (!a.scan.complete) return 'This scan is incomplete, so treat every figure here as partial.';
  if (total === 0) return 'No verification requirements were found in this scope.';
  const max = a.resilience.maxBlastRadius;
  const all = pass === total;
  const rest = `${fail ? `, ${fail} failing or missing evidence` : ''}${unknown ? `, ${unknown} unknown` : ''}.`;
  if (pass === 0) return `${total === 1 ? 'The only requirement is not supported' : `None of the ${total} requirements is supported`}${rest}`;
  const lead = all
    ? total === 1 ? 'The only requirement is supported.' : `All ${total} requirements are supported.`
    : `${pass} of ${total} requirements ${pass === 1 ? 'is' : 'are'} supported${rest}`;
  if (!max) return lead;
  if (max.count === 0) return `${lead} No single execution is critical.`;
  if (max.count === pass && pass > 1) return `${lead} One execution is holding up ${all ? 'every one of them' : 'every supported one'}.`;
  return `${lead} Losing one execution would remove support from ${max.count}.`;
}
