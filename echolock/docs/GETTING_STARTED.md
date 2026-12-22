# Getting started

ECHOLOCK shows which Jira requirements would lose their test evidence if one recorded test run could not be trusted.
It only reads Jira. It never changes your data.

You need a Jira Cloud site where you can install apps, and a software project. No script is needed.

## 1. Install and open

1. Open the installation link: **[TO ADD: link from the Forge distribution page]**
2. Choose your Jira site and approve the one permission, `read:jira-work`.
3. Open a project in Jira (newer sites call it a **space**). Choose **ECHOLOCK** in the tabs at the top. If you do not see
   it, open **More**. Allow access if Jira asks.

## 2. Try the sample (one minute)

1. Choose **Try it with sample data**. It opens "Payments 2.4": three requirements, all supported.
2. In **Stress lab**, choose **Withdraw** on the only execution. All three requirements lose support.
3. Choose **Restore baseline**.
4. Change the release to "Payments 2.6" and withdraw either execution. Nothing loses support, because the other run
   covers every requirement.

The sample comes from real test runs of a small demo payment service in a controlled test environment. It is not
customer or production data, and it does not come from your Jira project.

## 3. Try it on your own Jira data (about five minutes)

### Create the release and requirements

1. In your project, open **Releases**. A new Kanban space does not show it: choose **+** at the end of the tabs, then
   **Releases** and **Add to navigation**. Create a release named `Payments 2.4` with this description:

   ```
   echolock-revision: 803c8743c1d676dba88a1e843a85dad93e8dcca5
   ```

   This is the commit the sample evidence was recorded for.
2. Create three work items:
   - `Authentication and session validation`
   - `Payment input validation`
   - `Audit-log generation`
3. On each one, add the label `echolock-requirement` and set **Fix version** to `Payments 2.4`.
4. Create a fourth work item, `Verification evidence`, with the same **Fix version** and no label.

### Attach the first test run

1. In ECHOLOCK, choose **Jira data**, then **Set up a release** (or the **Setup** tab).
2. Under "Need files to try it with?", enter your three requirement keys in the order shown.
3. Set **Evidence set** to **Two full executions (2 files)** and choose **Prepare files**.
4. Download both files. Attach **only** `run-all-1.echolock.json` to `Verification evidence`.

### Find the weak point

1. Return to ECHOLOCK, choose **Jira data**, choose the release `Payments 2.4` and choose **Analyze**. All three requirements are supported and
   resilience is 0%.
2. Choose **Withdraw** on the execution. All three lose support. This is a simulation; Jira is unchanged.
3. Choose **Restore baseline**.

### Fix it and check again

1. Keep ECHOLOCK open. In a **second browser tab**, attach `run-all-2.echolock.json` to `Verification evidence`. It is a
   second, separate run of the same tests.
2. Return to the ECHOLOCK tab and choose **Reassess**. Resilience is now 100%: either run can be withdrawn and every requirement keeps
   its support.

If you left or reloaded the page, choose **Analyze** instead. You see the new figure, without the before-and-after notice.

## If the result is not what you expect

| You see | Check |
|---|---|
| No requirements | The label is exactly `echolock-requirement`, and Fix version is set on each work item |
| Requirements without evidence | The file is attached to a work item with the same Fix version, and its name ends in `.echolock.json` (a renamed copy such as `run.echolock (1).json` also works) |
| Stale evidence | The release description has the revision above, in full |
| Evidence for a work item outside this scope | The keys entered in Setup are the keys of your three work items |
| Your release is not in the list | Choose **Refresh releases** under the release field |
| Something you just added is missing | Jira search can take a moment. Wait, then choose **Reassess** |
| Incomplete scan | You can view every work item and attachment in the release |

## What the result means

ECHOLOCK checks whether recorded evidence satisfies a fixed policy. It does not prove that software is safe, secure or
compliant. Where evidence came from is **declared** in the file and is not verified. Two separate runs can still share
the same pipeline, machine or faulty test.

## Next

- Use your own tests: [EVIDENCE_FORMAT.md](EVIDENCE_FORMAT.md) describes the file and a converter from JUnit XML.
- Create the demo data with a script instead: from the `echolock` folder, `node tools/seed-demo.mjs --project KEY`
  prints what it would create, and `--apply` creates it on a Jira site you own. It needs an Atlassian API token, which
  it does not store. It has been tested against a simulated Jira only, not a live site.
