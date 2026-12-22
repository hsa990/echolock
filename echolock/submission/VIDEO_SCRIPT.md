# Demo video script (target 4:30, hard limit under 5:00)

> First plan, kept for reference. The finished video follows [video/NARRATION_SCRIPT.md](video/NARRATION_SCRIPT.md).

Record the **installed app in Jira**, not the local preview. Public on YouTube. No music you do not own. Put the
experiment in the first three minutes. Speak the lines in the right column; do what is on the left.

| Time | On screen | Say |
|---|---|---|
| 0:00 | Jira release "Payments 2.4", all work items Done | "Every requirement in this release is verified. Would you ship it? Let me show you what that proof is standing on." |
| 0:20 | Open ECHOLOCK, choose Payments 2.4, Analyze | "ECHOLOCK runs inside Jira. It reads the release, its requirements and the test evidence attached to them, with my own permissions." |
| 0:40 | Readout: Coverage 100%, Resilience 0% | "Coverage says one hundred percent. Resilience says zero. Three requirements, twelve passing tests, and one execution behind all of them." |
| 1:00 | Click the execution; the graph highlights | "This is the evidence graph. On the left, the run. In the middle, its results. On the right, what we promised to verify." |
| 1:15 | Click Withdraw | "Suppose that run can't be trusted: wrong environment, bad runner, stale cache. I withdraw it. This is a simulation. Jira does not change." |
| 1:30 | Before and after table | "All three requirements lose support, and each one says why. Now restore." |
| 1:50 | Keep ECHOLOCK open. In a second browser tab, attach `run-all-2.echolock.json` to the evidence item, then return | "The fix isn't a new checklist. It's a second, separate run. I attach its evidence to the same release." |
| 2:15 | Reassess; "resilience 0% → 100%" | "Same coverage. Now either run can be lost and every requirement still stands." |
| 2:40 | Click **Sample data** (opens Payments 2.4 at 0%), then **Compare releases**, then choose Payments 2.6 | "These are the built-in samples, from real runs of a demo service. Two releases with the same coverage, and not the same risk." |
| 3:05 | Still in Sample data: **Stress lab**, set Release to Payments 2.7-rc, withdraw its execution | "Withdrawing a run can't hide bad news. This release has a failing test. Withdraw the run that recorded it, and the failure stays." |
| 3:30 | Findings tab | "Each finding names the requirement, the tests and the next step. No AI scores anything. The same input always gives the same answer." |
| 3:50 | Evidence tab, then Setup tab | "It shows what it read and what it couldn't. If Jira won't return something, it withholds the number. If a file is rejected, it says so. Setup shows the file format, so teams can bring their own results." |
| 4:10 | README architecture diagram | "One read-only permission. No storage, no external calls. Everything runs on Forge." |
| 4:20 | Click **Jira data**, Analyze, end on the readout | "It doesn't prove software is safe. It shows how much of your proof you can afford to lose. ECHOLOCK. Stress-test your proof before you ship." |

## Before recording

The demo site is ready: in the Payments project, release Payments 2.4 has its work items Done and only `run-all-1`
attached, to PAY-20.

1. In **Setup**, enter PAY-17, PAY-18 and PAY-19 in that order, set **Evidence set** to **Two full executions (2 files)** and choose
   **Prepare files**. Download `run-all-2.echolock.json`. This is the file you attach to PAY-20 at 1:50.
2. For another take, delete `run-all-2.echolock.json` from PAY-20 and reload ECHOLOCK.
3. Use a clean browser profile, 125% zoom and English Jira, with no personal data visible.
4. Check the figures against the screen, not this script.
