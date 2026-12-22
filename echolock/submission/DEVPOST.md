# Devpost entry (submitted on 22 December 2026)

Public page: https://devpost.com/software/echolock-evidence-resilience-for-jira. On Devpost the name is "ECHOLOCK - Evidence Resilience for Jira", with a longer tagline.
The entry can be edited until the deadline.

**Name:** ECHOLOCK
**Tagline:** Stress-test your proof before you ship.
**Category:** Apps for Software Teams
**Bonus prizes:** none selected
**Atlassian app:** Jira, built on Forge
**Installation link:** [Install ECHOLOCK in Jira](https://developer.atlassian.com/console/install/6b4d57a0-238a-4a71-96a2-30446be0fe0e?signature=AYABeKNEcxpGUrPaugDGy5mt43IAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBA6hTAYU5coIP0SeZtBdmtgAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDE9by7QFoYYCUwFL2AIBEIA78AmzTKrT6SIrPOFASwI3YGIl2HRF7tHUb%2BpoVWLOJXDAhw%2FjSpaiBn%2F5TttzNbo%2BknyKm1EH6D%2BJYnAAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgF%2FzNh4l902j9EvVU%2FHSt%2BtAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMjgB3HJ5iwC4g9IO6AgEQgDv9YC7VnQpjzj9z9EojMxVWbIRGG0rcw1w4rLbikICsmYIxz56CkLuQkNQeETFC1eHMEcVPK3me8wP9ZwAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAZwyCrO%2FnTRVesS9GOKne20AAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzY7qn%2FlzDIwuC%2FGH8CARCAO66LhDYNcbbBLkTr6XrRjI47t4zfrhYC9J6pNswoG4a7iOi7rGTawU9T%2BkoXZacst2j2xBguymil%2FLjVAgAAAAAMAAAQAAAAAAAAAAAAAAAAAJ4D5cn2785LobvoUq19kpz%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADIElvekY44EcpSUpi2UkZprLqVQFqVW7V1dtKcMKecYtrMoDxp5fPed%2F%2F0hJSEZPEAmmIz9l1Oi1gHwnyS2JQNOJcM%3D&product=jira)
**Video:** https://www.youtube.com/watch?v=oyKPt8Qv9d0
**App ID:** `6b4d57a0-238a-4a71-96a2-30446be0fe0e`

## The problem

Before a release, teams check that every requirement is verified. Jira can say yes for all of them while every
"verified" traces back to one test run on one machine. If that run used the wrong environment, a stale cache or a
broken runner, the whole case for shipping falls at once, and a coverage figure does not show it. Coverage counts proof. It does not
say how much of it you can afford to lose.

## What it does

ECHOLOCK adds a page to a Jira project. Choose a release and it reads the requirements and the test evidence attached to
them. It then withdraws one recorded execution at a time and re-evaluates every requirement. You see:

- **Coverage beside N−1 resilience**: the share of supported requirements that survive losing the worst single execution
- **An evidence graph** from executions, to results, to requirements
- **A stress lab**: withdraw an execution, watch exactly which requirements change and why, then restore. Jira is never changed
- **A comparison** of two releases that look the same and are not
- **Specific next steps**, naming the requirement and the tests to run again

Attach evidence from a second, separate run, choose Reassess, and see whether the gap really closed.

## Who it is for

Release managers, QA leads and engineering leads who sign off releases from Jira, especially where someone will later
ask "how do you know?"

## How we built it

Forge Custom UI (React) with a Forge resolver on Node 24. All Jira access is `asUser()` with one scope,
`read:jira-work`. There is no storage, no external egress and no separate backend, so data stays in Atlassian and the
user's browser. The engine is a pure TypeScript function with a written policy: a test counts only if it passed, at the
target revision, with a recorded origin. A recorded failure at that revision keeps its
requirement from passing, and withdrawing an execution can never hide it.

We wrote the expected results for 32 scenarios before the engine. Then evidence from a real demo run with a failing test
exposed a mistake in our first policy: it let a requirement pass despite the failure. We changed the written policy first,
corrected the affected expected results and added four scenarios, and changed the engine after.

## How it meets the technology requirement

ECHOLOCK is a Forge app (`jira:projectPage`, a resolver function and Custom UI) that works on Jira releases, work items
and attachments through the Jira REST API.

## What we checked in real Jira

We installed the development build on a Jira Cloud site and ran 12 checks by hand, from reading attachments to reassessing
a release after attaching a second run. All 12 passed. Status, update time, attachments and history of the 16 work items we compared
were the same before and after a withdrawal. Testing in Jira also found seven problems that our local preview had missed, including
a scan that said Complete although files had been rejected. We fixed all seven. Once, right after a deployment, the sample button
did not respond to the first click, and we did not find the cause. We then installed the production
version from the installation link on a second, empty site and followed our own guide there. Resilience went from 0% to 100%
after the second run was attached. Both sites are ours, and we used one administrator account.

## What was hard

Being honest about partial data. If Jira refuses one attachment, it is tempting to show a number anyway. ECHOLOCK marks the
scan incomplete, shows UNKNOWN rather than FAIL, and withholds the resilience figure.

## What is original

Withdrawing one element and measuring the damage is an old idea in reliability engineering. Coverage tools
such as Xray and TestWarden report whether requirements have passing results. In their public material we found no
automatic withdrawal of each recorded execution, and we claim nothing broader than that.

## Limits

Origins are declared in the evidence file and are not cryptographically verified. Separate runs can still share a cause
of failure. ECHOLOCK measures whether recorded evidence satisfies a policy. It does not prove that software is safe,
secure or compliant. The sample evidence comes from real test runs in a controlled test environment.

## What's next

Signed evidence, so that origins can be verified and not only declared, and losing two executions at once.

## Testing instructions for judges

1. Open the installation link as an admin of a Jira Cloud site and approve `read:jira-work`.
2. Open a software project (a "space" on newer sites) and choose **ECHOLOCK** in the top tabs, or under **More**.
3. **One minute, no setup:** choose **Try it with sample data** (if nothing happens, choose it again), withdraw the
   execution, restore, then open **Compare releases** and choose Payments 2.6.
4. **Five minutes, your own Jira data:** choose **Jira data** at the top, then **Set up a release**, and follow the steps.
   If the project has no **Releases** tab, choose **+** at the end of the tabs, then **Releases** and **Add to navigation**.
   Step 1 shows the `echolock-revision` line to paste into the release description. Step 3 writes sample evidence files for your
   own work item keys. Attach only `run-all-1.echolock.json`, choose your release and choose **Analyze**. Keep ECHOLOCK open,
   attach `run-all-2.echolock.json` in another browser tab, then return and choose **Reassess**. Jira search can take a
   moment to show new items.

No account with us, no credentials and no external service are needed.
