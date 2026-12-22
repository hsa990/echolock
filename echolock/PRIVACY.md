# ECHOLOCK privacy notice

Last updated: 22 December 2026. Publisher: SYNTRA.

- **What it reads.** ECHOLOCK reads only from the Jira project you have open, with your own Jira permissions. When you open
  the page, return to it from another browser tab, or choose Refresh releases, it reads the project's releases: names, descriptions, release dates, and
  whether they are released or archived. When you run an analysis, it finds work items by release and label and reads their
  keys, summaries, status and Fix versions, and it reads evidence attachments: files named like `run.echolock.json`,
  including copies that Jira or a browser renamed, such as `run.echolock (1).json`. To find those files, Jira returns the
  attachment list of each matching work item, including file names, sizes, dates and who uploaded them. ECHOLOCK keeps
  only entries with such a name, downloads only those, and discards the rest without storing or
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

**Contact:** open an issue at https://github.com/hsa990/echolock/issues. Issues are public, so do not include Jira data or
personal details.

Atlassian processes data under its own terms and privacy policy.
