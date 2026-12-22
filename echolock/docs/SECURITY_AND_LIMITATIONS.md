# Security and known limitations

## Security

| Property | How |
|---|---|
| Least privilege | One scope, `read:jira-work`. No storage, no external egress, no remote backend |
| User permissions respected | Every Jira call uses `api.asUser()`. There is no `asApp` call. A test scans the source for it |
| Isolation | The site, user and project come only from the Forge context. Nothing is cached between requests |
| Untrusted input | Attachments are limited to 512 KB, checked for UTF-8 and nesting depth, and validated with a strict schema. Unknown fields are rejected |
| Release scoping | A release must belong to the open project before anything is searched. Hidden, foreign and missing releases give the same error |
| No injection into JQL | Only a validated project key and a numeric release id enter a query |
| Bounded work | At most 200 attachments, 1000 requirements, 240 Jira requests and 18 seconds per scan. Reaching a limit marks the scan incomplete |
| No AI in the result | Statuses, scores and recommendations are computed by code and are the same for the same input |

**Dependencies.** On 22 December 2026 `npm audit --omit=dev` lists 15 advisories (10 high, 5 moderate). All come from
`css-what`, `glob`, `minimatch`, `parse5` and `prosemirror-view`, which `@forge/bridge` and other Atlassian packages bring in.
`@forge/bridge` itself is listed for that reason and is part of the Custom UI. The five packages at the source are not in the
built Custom UI bundle, and ECHOLOCK does not call them. A sixteenth advisory, in the `zod` validator that checks evidence
files, was fixed by moving to version 4.6.7. Run the command again for the current list.

The full analysis is in [../validation/THREAT_MODEL.md](../validation/THREAT_MODEL.md).

## Known limitations

- **Origins are declared.** Anyone who can attach a file can invent an execution id. ECHOLOCK removes identical copies
  and treats conflicting claims conservatively, but it cannot detect a careful forgery. Signed evidence would be needed.
- **Separate does not mean independent.** Two executions can share a pipeline, a machine or the same wrong test.
- **One withdrawal at a time.** Losing two executions together is not modelled.
- **Coverage is by reference.** ECHOLOCK trusts a manifest that says a test verifies a work item. It does not judge
  whether the test is any good.
- **The target revision is declared** in the release description or typed in. It is not checked against a repository.
- **Whole-project scope** ignores Fix version and can be too large for one scan.
- **No history.** The activity list lasts for one page visit and is not an audit log.
- **Live testing so far** used two sites that we own and one administrator. A second user, an outside organization and
  Jira's dark theme have not been tried live. See [LIVE_VALIDATION.md](../validation/LIVE_VALIDATION.md).
- **Jira search can lag.** Evidence and requirements are found through Jira search, which can take from seconds to a few
  minutes to show a new or edited work item. A scan in that time can miss it and still say Complete. Reassess after a moment.
- **Deleted evidence leaves no trace.** ECHOLOCK stores nothing, so it cannot tell that a file was removed since the last scan.
- **Demo evidence** comes from a controlled test environment. No customer data and no real-world accuracy claim.
