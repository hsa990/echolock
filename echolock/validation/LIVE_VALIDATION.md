# Live validation in Jira Cloud

22 December 2026. Development environment, app versions 2.0 to 2.7, one Jira Cloud site, one user (a site
administrator). The site is a controlled test environment with evidence from real runs of the demo payment service. The checks were
made in a browser against the installed app. They were not automated.

Status words: **PASS** ran and met the criterion. **NOT RUN** was not tried. **BLOCKED** could not be tried here. **NOT CONFIRMED** was tried, but the result does not settle it.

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

Checks 1 to 12 ran on versions 2.0 to 2.3. They were not all repeated on 2.7.0, the current version. On 2.7.0 we repeated
analyze, withdraw and restore on Payments 2.4 and confirmed that all 20 work items in the project were unchanged. We also
repeated the results for Payments 2.5, 2.6 and 2.7-rc, the comparison of 2.4 with 2.6, Findings, Setup, and a reassessment
after new evidence was attached.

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
| Two different runs attached to one work item under the same file name | PASS on 2.7.0: 2 executions, 100% resilience |
| A renamed copy such as `payments.echolock (3f2c…).json` that holds a failing test | PASS on 2.7.0: it was read, and its requirement went from PASS to UNKNOWN |
| **Refresh releases** picks up a changed release description | PASS on 2.7.0 |
| Small release scan under 15 s | PASS: 5 Jira requests, 927 ms collecting |

## Production

Production version 2.0.0 is the same code as development 2.7.0. We installed it on the same site with `forge install`, not from
the sharing link, and ran these checks by hand on 22 December 2026.

| Check | Result |
|---|---|
| The page opens and lists the releases | PASS |
| Sample data opens on the first click | PASS |
| Payments 2.4: 100% coverage, 0% resilience | PASS |
| Withdraw takes 2.4 from 3/3 to 0/3, and restore brings it back | PASS |
| Comparison of 2.4 with 2.6: 0% and 100% resilience | PASS |
| Setup prepares the sample files | PASS |
| Payments 2.7-rc: 66.7% coverage, the failing requirement shows FAIL | PASS |
| All 20 work items unchanged afterwards | PASS |

### Installed from the sharing link on a second site

On 22 December 2026 we created a new, empty Jira Cloud site and installed production 2.0.0 there from the sharing link. The
site belongs to the same organization and the same administrator as the first one, so this is not a test by an independent
user. We chose Jira's default Kanban template and followed [GETTING_STARTED.md](../docs/GETTING_STARTED.md).

| Check | Result |
|---|---|
| The sharing link installs the app | PASS |
| ECHOLOCK appears in the tabs of a new space | PASS |
| Sample data opens on the first click, and withdrawing takes 3/3 to 0/3 | PASS |
| The new release and its revision are read from Jira | PASS |
| Setup prepares the two sample files for the new keys | PASS |
| First run attached: 100% coverage, 0% resilience | PASS |
| Withdraw takes 3/3 to 0/3, and restore brings it back | PASS |
| Second run attached, then Reassess: resilience 0% to 100% | PASS |
| Jira history of the four work items shows only our two attachments | PASS |

We created the release in Jira's own form and the four work items through the Jira REST API. The attached files were built
with the app's own kit code on our computer, not with the **Download** button.

One problem found: a new Kanban space has no **Releases** tab, so step 1 of Setup cannot be followed until it is added with
**+** at the end of the tabs. The written guides now say so. The text inside the app does not yet.

## Defects found live and fixed

| Defect | Fix |
|---|---|
| Requirement cards were cut off at Jira's page width | Graph width corrected |
| Jira repeated the app title above ours | Page layout changed to `blank` |
| Scan said "Complete" when files had been rejected | It now says how many files were rejected |
| PAY-10 was listed before PAY-9 | Natural order for work item keys |
| Analyze from the Setup tab gave no visible result | Analyze now opens the Stress lab |
| A plain font showed on the first load after a deploy | Fonts are preloaded |
| A release created while the page was open did not appear in the list | **Refresh releases** button added |

## Defects found by a review of the code and documents, and fixed

| Defect | Fix |
|---|---|
| **Most serious:** an evidence file renamed on upload, for example `name.echolock (1).json`, was skipped while the scan said "Complete". A failing test in it could have been missed | Renamed copies are now read |
| A network failure between Forge and Jira stopped the whole scan | It is retried within the limit, then reported for that item. Tested against a fake Jira only |
| Findings named evidence files by internal id | They show the file name |
| Setup did not say which commit the sample files belong to | Step 1 shows it |
| Files prepared in Setup were lost when changing tabs | They are kept |
| Known vulnerabilities in the schema library | Upgraded to a fixed version |

One click on "Try it with sample data" did nothing right after a deployment. Four of five clicks on a fresh page worked. We could not
reproduce the failure reliably and did not find the cause.

## Not covered

| Item | Status |
|---|---|
| A second user with fewer permissions | NOT RUN live. Covered against a fake Jira only |
| Isolation between two live sites | PARTLY RUN: the second site showed only its own release and work items. We did not try to break the separation |
| Installation by someone outside our organization | NOT RUN |
| First-time consent prompt for a new user | NOT RUN |
| Real 403, 429 and timeout responses from Jira | NOT RUN live. Covered against a fake Jira only |
| A live scan with more than one page of results | NOT RUN |
| Dark theme inside Jira | NOT RUN |
| Opening a work item link from the app | BLOCKED: the test browser does not allow pop-ups |
| The Download button in Setup (production) | PASS on 22 December 2026 for `run-all-2.echolock.json`: downloaded, attached in Jira and read by Reassess, while recording the video |
| The Copy buttons in Setup | NOT RUN |
| The release list refreshing by itself when the user returns to the browser tab | NOT CONFIRMED: the test browser does not report tab changes to the page. The **Refresh releases** button was tested |
