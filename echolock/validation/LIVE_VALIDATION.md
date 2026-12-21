# Live validation in Jira Cloud

22 December 2026. Development environment, app versions 2.0 to 2.5, one Jira Cloud site, one user (a site
administrator). The site is a controlled test environment with evidence from real runs of the demo payment service. The checks were
made in a browser against the installed app. They were not automated.

Status words: **PASS** ran and met the criterion. **NOT RUN** was not tried. **BLOCKED** could not be tried here.

## The 12 acceptance checks

| # | Check | Result | What was seen |
|---|---|---|---|
| 1 | Project and user context | PASS | The page opened in the right project and listed that project's releases |
| 2 | Real work items | PASS | Requirements were read from labelled work items in the chosen Fix version |
| 3 | Real evidence attachments | PASS | `*.echolock.json` files attached to work items were downloaded and read |
| 4 | Validate and parse | PASS | Broken JSON, a wrong schema, a `__proto__` key and a 3 MB file were each rejected with a reason |
| 5 | Remove duplicates | PASS | Identical copies counted as one execution; resilience stayed 0% |
| 6 | Normalize origins | PASS | Payments 2.5 showed three separate executions |
| 7 | Target revision | PASS | Evidence for another revision was stale and gave 0% coverage |
| 8 | Run the engine | PASS | Results matched the expected values below |
| 9 | Baseline and resilience | PASS | See the table below |
| 10 | Simulate a withdrawal | PASS | Payments 2.4 went from 3/3 to 0/3. In 2.7-rc the failing requirement stayed FAIL |
| 11 | Restore, Jira unchanged | PASS | Status, updated time, attachment count and change history were the same before and after, for 16 work items |
| 12 | Reassess new evidence | PASS | A second real run was attached and resilience went from 0% to 100% |

| Release | Coverage | Resilience |
|---|---|---|
| Payments 2.4 | 100% | 0% |
| Payments 2.5 | 100% | 66.7% |
| Payments 2.6 | 100% | 100% |
| Payments 2.7-rc (one failing test) | 66.7% | 0% |

Checks 1 to 12 ran on versions 2.0 to 2.3. On version 2.5 we repeated analyze, withdraw and restore on Payments 2.4, and
confirmed that its four work items had not changed.

## Other live checks

| Check | Result |
|---|---|
| Script and prompt-injection text in work items and evidence shown as plain text, with no effect on the result | PASS |
| Release with no requirements, and a release with no revision | PASS |
| Results marked outdated after the release is changed | PASS |
| Reassess with nothing new reports no change | PASS |
| Compare releases, Findings, Evidence, Activity and Setup with live data | PASS |
| Sample data clearly labelled and separate from Jira data | PASS |
| Whole-project scope on a project with about 31,000 work items and no ECHOLOCK labels | PASS: 2 Jira requests, 705 ms collecting |
| Small release scan under 15 s | PASS: 5 Jira requests, 927 ms collecting |

## Defects found live and fixed

| Defect | Fix |
|---|---|
| Requirement cards were cut off at Jira's page width | Graph width corrected |
| Jira repeated the app title above ours | Page layout changed to `blank` |
| Scan said "Complete" when files had been rejected | It now says how many files were rejected |
| PAY-10 was listed before PAY-9 | Natural order for work item keys |
| Analyze from the Setup tab gave no visible result | Analyze now opens the Stress lab |
| A plain font showed on the first load after a deploy | Fonts are preloaded |

One click on "Try it with sample data" did nothing right after a deployment. Four of five clicks on a fresh page worked. We could not
reproduce the failure reliably and did not find the cause.

## Not covered

| Item | Status |
|---|---|
| A second user with fewer permissions | NOT RUN live. Covered against a fake Jira only |
| A second site, and isolation between two live sites | NOT RUN |
| First-time consent prompt for a new user | NOT RUN |
| Installation from a sharing link | BLOCKED: needs the production deployment and the link |
| Real 403, 429 and timeout responses from Jira | NOT RUN live. Covered against a fake Jira only |
| A live scan with more than one page of results | NOT RUN |
| Dark theme inside Jira | NOT RUN |
| Opening a work item link from the app | BLOCKED: the test browser does not allow pop-ups |
| The Download and Copy buttons in Setup | NOT RUN |
