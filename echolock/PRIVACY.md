# ECHOLOCK privacy notice

Last updated: 22 December 2026. Publisher: SYNTRA.

- **What it reads.** When you run an analysis, ECHOLOCK reads from the Jira project you have open: release names and
  descriptions; the keys, summaries, labels, status and Fix versions of matching work items; and attachments whose
  names end in `.echolock.json`. It reads them with your own Jira permissions. To find those files, Jira returns the
  attachment list of each matching work item, including file names, sizes, dates and who uploaded them. ECHOLOCK keeps
  only entries whose names end in `.echolock.json`, downloads only those, and discards the rest without storing or
  logging them.
- **What it stores.** Nothing. ECHOLOCK has no database and does not use Forge storage. Results exist while the page is
  open and are gone when you leave.
- **Where data goes.** Processing runs on Atlassian Forge and in your browser. ECHOLOCK sends no data to SYNTRA or to
  any third party, and uses no analytics and no AI service.
- **What it changes.** Nothing in Jira. Its only permission is `read:jira-work`.
- **Logs.** If an unexpected error occurs, a random request id and the error type are written to the Forge log. Jira
  content is not logged.
- **Personal data.** ECHOLOCK does not ask for or keep personal data. Work item text you analyze may contain some; it is
  handled as described above. Attachment lists can include uploader names. Forge also gives the app your account id, which
  is used only to check that you are signed in.

**Contact:** [TO ADD: support contact chosen by the publisher]

Atlassian processes data under its own terms and privacy policy.
