import { useEffect, useState } from 'react';
// Resolved to the preview mock only in `--mode preview-local` builds.
import * as bridge from '@forge/bridge';

const b = bridge as unknown as { PREVIEW_SCENARIOS: string[]; setPreviewScenario(n: string): void; previewTargetRevision(): string };

export function PreviewControls({ onScenario }: { onScenario: (targetRevision: string) => void }) {
  const [name, setName] = useState(b.PREVIEW_SCENARIOS[0]!);
  useEffect(() => { b.setPreviewScenario(name); onScenario(b.previewTargetRevision()); }, [name]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="banner warning preview" role="note">
      <strong>LOCAL PREVIEW — not connected to Jira.</strong> Runs the real engine in this browser on controlled-test evidence generated from the demo service.
      <label> Scenario{' '}
        <select value={name} onChange={(e) => setName(e.target.value)}>
          {b.PREVIEW_SCENARIOS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
    </div>
  );
}
