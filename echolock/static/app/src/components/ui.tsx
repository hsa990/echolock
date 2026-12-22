import type { ReactNode } from 'react';
import { router } from '@forge/bridge';
import type { Status } from '../../../../src/engine/types';

const GLYPH: Record<Status, ReactNode> = {
  PASS: <><circle cx="8" cy="8" r="7" /><path className="cut" d="M4.8 8.3 7 10.5l4.2-4.8" /></>,
  FAIL: <><rect x="1.4" y="1.4" width="13.2" height="13.2" rx="2.4" /><path className="cut" d="m5.4 5.4 5.2 5.2m0-5.2-5.2 5.2" /></>,
  UNKNOWN: <><path d="M8 .7 15.3 8 8 15.3.7 8Z" /><path className="cut" d="M6.3 6.5c.1-1 .8-1.6 1.8-1.6s1.7.6 1.7 1.5c0 1.2-1.7 1.3-1.7 2.5m0 2v.1" /></>,
};
const WORD: Record<Status, string> = { PASS: 'Supported', FAIL: 'Not supported', UNKNOWN: 'Unknown' };

/** Moves focus after React has replaced the focused control. Does not scroll the page, only a tab strip that hides the tab. */
export function focusSoon(selector: string) {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    el.focus({ preventScroll: true });
    const strip = el.closest<HTMLElement>('[role="tablist"]');
    if (!strip) return;
    const [box, tab] = [strip.getBoundingClientRect(), el.getBoundingClientRect()];
    if (tab.left < box.left) strip.scrollLeft -= box.left - tab.left;
    else if (tab.right > box.right) strip.scrollLeft += tab.right - box.right;
  });
}

/** Shape, word and color all carry the status. */
export function StatusMark({ status, label = true }: { status: Status; label?: boolean }) {
  return (
    <span className={`mark mark-${status.toLowerCase()}`} title={`${status}: ${WORD[status]}`}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">{GLYPH[status]}</svg>
      <span className={label ? undefined : 'sr-only'}>{status}</span>
    </span>
  );
}

export function IssueLink({ k, live }: { k: string; live: boolean }) {
  if (!live) return <span className="mono" title="Sample work item: it does not exist in this Jira project">{k}</span>;
  return (
    <a href={`/browse/${k}`} className="mono" title={`Open ${k} in a new tab`} onClick={(e) => { e.preventDefault(); void router.open(`/browse/${k}`); }}>{k}</a>
  );
}

export function IssueList({ keys, live }: { keys: string[]; live: boolean }) {
  return <>{keys.map((k, i) => <span key={k}>{i > 0 && ', '}<IssueLink k={k} live={live} /></span>)}</>;
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="empty"><h3>{title}</h3>{children}</div>;
}

export function Notice({ tone, title, children, action, quiet = false }: { quiet?: boolean; tone: 'danger' | 'warning' | 'info' | 'good'; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className={`notice notice-${tone}`} role={quiet ? undefined : tone === 'danger' ? 'alert' : 'status'}>
      <div><strong>{title}</strong>{children && <div className="notice-body">{children}</div>}</div>
      {action}
    </div>
  );
}
