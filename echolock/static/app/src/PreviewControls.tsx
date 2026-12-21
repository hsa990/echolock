// Resolved to the preview mock only in `--mode preview-local` builds.
import * as bridge from '@forge/bridge';

const b = bridge as unknown as { CONDITIONS: Record<string, string>; setPreviewCondition(c: string): void };

export function PreviewControls({ onReload }: { onReload: () => void }) {
  return (
    <div className="sample-strip" role="note" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <span><strong>Local preview, not connected to Jira.</strong> Real resolver and engine code on an in-memory Jira double.</span>
      <select aria-label="Preview condition" style={{ width: 260 }} onChange={(e) => { b.setPreviewCondition(e.target.value); onReload(); }}>
        {Object.entries(b.CONDITIONS ?? {}).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
    </div>
  );
}
