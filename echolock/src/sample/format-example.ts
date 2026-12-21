/** A minimal valid manifest shown in Setup, so that a team can write its own without leaving the app. */
export function evidenceExample(requirementKey: string, revision: string): string {
  return JSON.stringify(
    {
      schemaVersion: 'echolock.evidence/v1',
      manifestId: 'ci-1234567890',
      environment: 'ci',
      producer: { namespace: 'ci:github/your-org/your-repo' },
      execution: { id: '1234567890', originType: 'ci-run', provenanceStatus: 'declared', startedAt: '2026-12-16T09:00:00Z', finishedAt: '2026-12-16T09:04:00Z' },
      subject: { revision },
      records: [{ evidenceId: 'e1', testId: 'auth.session.expiry', result: 'passed', executedAt: '2026-12-16T09:01:00Z', requirements: [requirementKey] }],
    },
    null,
    2,
  );
}
