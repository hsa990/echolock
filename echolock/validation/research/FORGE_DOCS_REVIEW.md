# ECHOLOCK Phase 0: Forge docs and Codegeist rules review

Access date for every source below: **2026-12-16**. Each fact is a short paraphrase of what the page said on that date. Anything the page did not say is marked **[NOT ON PAGE]**. Anything taken from community posts, not official docs, is marked **[COMMUNITY]**. Anything I could not confirm is marked **[UNVERIFIED]**.

Method: Forge docs were read with WebFetch. The Jira REST pages were too large for WebFetch (it returned truncated content), so the facts in sections 6 to 8 come from Atlassian's official OpenAPI spec for those same pages: `https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json` (spec version `1001.0.0-SNAPSHOT-3bcbcbb…`). Devpost refused WebFetch (HTTP 403), so the two Codegeist pages were read in the in-app browser pane.

---

## 1. Forge overview

Source: https://developer.atlassian.com/platform/forge/
- Forge is Atlassian's serverless app platform. Atlassian handles hosting, auth, identity, scaling and tenancy, and creates development, staging and production environments automatically.
- Apps run inside a second security layer that enforces tenant isolation and restricts data egress.
- There are two UI options: UI Kit (prebuilt components) and Custom UI (your own HTML, CSS and JS).
- Supported products: Bitbucket, Compass, Confluence, Jira, JSM and Rovo.

## 2. Manifest: runtime, structure, permissions

Source: https://developer.atlassian.com/platform/forge/manifest-reference/ (page says last updated Dec 9, 2026)
- `app.runtime.name` accepts `nodejs26.x`, `nodejs24.x` or `nodejs22.x`. **`nodejs26.x` is the recommended value.** `nodejs20.x` is not listed.
- `memoryMB` defaults to 512 and can be set from 128 to 1024. `architecture` is `arm64` or `x86_64` (default `x86_64`).
- Required top-level keys are `app`, `modules` and `permissions`. The manifest file can be at most 200 KB.

Source: https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/
- Forge functions support Node.js 22, 24 and 26. `nodejs26.x` is described as the latest and recommended runtime.
- **Node.js 20 reached end of life on April 30, 2026.** The page gives no end-of-life dates for 22 or 24.
- Functions run in a full Node.js environment, so npm packages work. Outbound connections must use HTTPS on an allowed port. `requestJira` defaults to a JSON content type.
- Unawaited promises may never run, so every async call must be awaited before the handler returns.

Source: https://developer.atlassian.com/platform/forge/runtime-reference/
- The page's example uses `runtime.name: nodejs26.x`. Changing `runtime.name` does not trigger a major version.

Source: https://developer.atlassian.com/platform/forge/manifest-reference/permissions/
- `permissions.scopes` lists the OAuth scopes the app needs. Request the minimum set.
- `permissions.content.scripts` accepts `unsafe-inline`, `unsafe-hashes`, `unsafe-eval`, `blob:` or sha hashes. `permissions.content.styles` accepts `unsafe-inline`.
- `permissions.external.fetch.backend` lists domains that functions, including resolvers, may call. `fetch.client` lists `connect-src` sources for the frontend. Other `external` keys cover fonts, styles, frames, images, media and scripts.
- Declaring `external` permissions can make an app **ineligible for Runs on Atlassian**. `forge eligibility` checks this.
- The page does not list the default Custom UI CSP **[NOT ON PAGE]**.

## 3. Modules

### 3a. `jira:projectPage`
Source: https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/
- Required: `key` (must match `^[a-zA-Z0-9_-]+$`) and `title`. `resource` is required for Custom UI. `render: native` is for UI Kit only, so leave it out for Custom UI.
- Optional: `resolver` (`{function}` or `{endpoint}`), `icon`, `layout`, `pages` or `sections` (not both; Custom UI only, with routing done through `view.createHistory()`), and `displayConditions`.
- Custom UI layouts are `native` (the default), `blank` and `basic`. **Custom UI `basic` is deprecated.**
- Extension context fields: `type`, `project.id`, `project.key`, `project.type`, `location`, plus `board.id` and `board.type` (Jira Software only).
- The page's only manifest example is UI Kit (`render: native`). There is no Custom UI example.

### 3b. `jira:issuePanel`
Source: https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-panel/
- Required: `key`, `title` and **`icon`**. `resource` is required for Custom UI.
- Optional: `resolver`, `viewportSize` (`small` to `xlarge`, only valid with `resource`; leave it out to get automatic resizing), `allowMultiple` (default false), `displayConditions` and `unlicensedAccess`.
- Extension context fields: `type`, `issue.id`, `issue.key`, `issue.type`, `issue.typeId`, `project.id`, `project.key`, `project.type`, `isNewToIssue` and `location`.
- Works only in the new issue view.
- **Only users who can edit the issue see the panel's add button.** Admins can choose to show it on all work items.
- The page's only example is UI Kit and uses an absolute icon URL on developer.atlassian.com.

### 3c. Rovo (brief, current documented form)
Source: https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/
- `rovo:agent` requires `key`, `name` (at most 30 characters) and `prompt`. `prompt` can be inline text or `resource:<key>;<path>` (needs CLI 10.6.0 or later).
- Optional: `description`, `icon`, `conversationStarters[]`, `actions[]` (action module keys), `skills[]` (part of the `rovo:skill` Preview) and `followUpPrompt`.
- Atlassian safety-screens agents and may block deployment. The page does not state GA status or required scopes **[NOT ON PAGE]**.

Source: https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-action/
- `action` requires `key`, `name`, `function` (or `endpoint`), `actionVerb` (`GET`, `CREATE`, `UPDATE`, `DELETE` or `TRIGGER`), `description` and `inputs`. Each input has `title`, `type` (`string`, `integer`, `number` or `boolean`), `required` and `description`.
- The handler receives `payload` (the inputs, plus issue context such as `issueKey` where available) and `context` (which carries `accountId`). The LLM fills in the inputs and can hallucinate them, so never use inputs for authorization.
- The action module can handle up to 5 MB of data. Agents started by Automation rules won't invoke non-GET actions.
- The page does not state the module's GA status **[NOT ON PAGE]**.

Source: https://developer.atlassian.com/platform/forge/limits-invocation/
- `action` and `rovo:agentConnector` functions can run for up to 55 s.

Source: https://developer.atlassian.com/platform/forge/manifest-reference/scopes-forge/
- `read:chat:rovo` lets customer-created agents use your app's actions.

## 4. Product fetch API and bridge

### 4a. Backend `requestJira` (`@forge/api`)
Source: https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/
- Import with `import api, { route } from '@forge/api'`.
- `api.asApp()` calls as the app's own user. `api.asUser()` calls as the current user. If the user hasn't granted consent, the call fails with a 401 and Forge prompts the user to grant access.
- **`asUser()` (without an accountId) is only available in modules that support UI Kit.** The project page and issue panel both do.
- The **`route` tag is required.** It encodes parameters and blocks path traversal. `assumeTrustedRoute` exists but is discouraged.
- The page does not cover binary or redirect handling **[NOT ON PAGE]**.
- [COMMUNITY] Do not prefix a base URL or add Authorization headers to these calls; doing so triggers "Disallowing path manipulation attempt". Source: https://community.developer.atlassian.com/t/trying-to-download-attachment/93318 (June 2025).

### 4b. Frontend `requestJira` (`@forge/bridge`)
Source: https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/requestJira/
- Signature: `requestJira(uri: string, options?) → Promise<Response>`. Takes a plain path string with no `route` tag.
- Frontend calls **always run with the current user's permissions**. The bridge has no `asApp`.
- With bridge v2.0 or later, Custom UI can call Jira directly without a resolver. The manifest still needs the right scopes, and the user needs the right Jira permissions, or the call returns 403.
- The response is a WHATWG `Response`. Only `.text()` appears on the page. Redirects, binary data and size limits are not covered **[NOT ON PAGE]**.
- [COMMUNITY] A 2021 report said bridge `requestJira` read bodies as text, which corrupted binary attachments. Atlassian staff called it a bug (FRGE-531). The latest post, from Feb 2022, shows no fix. Source: https://community.developer.atlassian.com/t/requesting-binary-data-with-requestjira-when-using-the-forge-bridge/52953. This does not affect UTF-8 JSON, which reads fine with `.text()`, but it shows bridge body handling is not fully fetch-compatible.

### 4c. `invoke` and resolvers
Source: https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/invoke/
- `invoke(functionKey, payload?)` resolves with whatever the resolver returns. Passing `{rateLimitProperties:true}` also returns rate-limit metadata.

Source: https://developer.atlassian.com/platform/forge/runtime-reference/custom-ui-resolver/
- Backend: `new Resolver()`, then `resolver.define(key, ({payload, context}) => …)`, then `export const handler = resolver.getDefinitions()`.
- The manifest wires it as a `function` module (`key`, `handler: index.handler`) referenced from the UI module's `resolver.function`.
- `context` includes `accountId`, `accountType`, `cloudId`, `localId`, `environmentId`, `environmentType`, `installContext`, `installation`, `license` and `extension`.
- The page warns that not every context value is secure.

### 4d. `view.getContext()`
Source: https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/view/
- Returns `accountId`, `cloudId`, `extension` (module data, e.g. `project` or `issue`), `installation`, `license` (undefined for free or non-production apps), `localId`, `locale`, `moduleKey`, `siteUrl`, `timezone` and `theme`.
- Context values are **not** safe to use for authorization.
- Other methods include `view.theme.enable()` (call before mounting the app), `view.refresh()` (works in issue panels), `view.createHistory()` and `changeWindowTitle()` (works on project pages).

## 5. Custom UI, CSP and egress

Source: https://developer.atlassian.com/platform/forge/custom-ui/
- `resources[].path` must point to a build folder that contains `index.html`. The app runs in an iframe.
- By default, scripts and assets must come from the resource itself, and direct external fetches are blocked. Inline CSS needs a CSP permission.

Source: https://developer.atlassian.com/platform/forge/add-content-security-and-egress-controls/
- To allow inline styles, add `'unsafe-inline'` under `permissions.content.styles`.
- Egress controls apply to Custom UI and to `fetch`. The page does not mention bridge `requestJira` or `invoke`, which suggests they need no egress declaration **[UNVERIFIED]**.
- Permission changes, new egress or new `unsafe-*` CSP entries may require a major version, and admins may need to re-approve.

Source: https://developer.atlassian.com/platform/forge/tunneling/
- For local Custom UI development, set `resources[].tunnel.port`, run `forge tunnel`, and run the dev server. This works only in Chrome and Firefox. Normal tunnelling needs no Docker. Manifest changes need `forge deploy`.

## 6. JQL search (current state)

Source: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-search/ (facts from the official OpenAPI spec for this page)
- **`GET /rest/api/3/search` and `POST /rest/api/3/search` are marked deprecated, summary "Currently being removed".** The spec lists them as type "removed", announced 2024-10-31, effective 2025-05-01 (changelog CHANGE-2046). Do not use them.
- **Use `GET /rest/api/3/search/jql` (or `POST` with a JSON body) instead.**
  - `jql` must be a **bounded** query. For example, `order by key desc` is rejected; `project = X order by key` is fine. ORDER BY allows at most 7 fields.
  - `nextPageToken` is null for the first page. The last page omits it, and the response carries `isLast: true`.
  - `maxResults` defaults to 50. Jira may return fewer when many fields are requested. The spec's wording is "It returns max 5000 issues", and it gives no per-page maximum **[TO CONFIRM empirically]**.
  - **`fields` defaults to `id` only.** You must ask for fields explicitly, e.g. `fields=summary,attachment,updated`.
  - Other parameters: `expand`, `properties` (up to 5), `fieldsByKeys`, `failFast`, `reconcileIssues` (up to 50 IDs, for read-after-write) and `includeArchivedProjects`.
  - Response fields: `issues`, `nextPageToken`, `isLast`, `names`, `schema` and `warnings`. There is no `total`.
- `POST /rest/api/3/search/approximate-count` gives an estimated count for a bounded JQL query.
- Scopes: classic `read:jira-work` (Current). Granular `read:issue-details:jira`, `read:audit-log:jira`, `read:avatar:jira`, `read:field-configuration:jira`, `read:issue-meta:jira` (state "Beta"). Connect scope `READ`.
- Permissions: results only include issues where the user has Browse projects permission and passes issue-level security.

Source: https://developer.atlassian.com/changelog/
- 11 Dec 2026 entry: new limits for data-intensive JQL start January 11, 2027. They cap Assets functions, link counts and worklogs, and limit the JQL Match API to 50 IDs and 10 JQL searches per request. The entry does not name `/search/jql` as affected.

## 7. Attachments

Source: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-attachments/ (OpenAPI spec)
- `GET /rest/api/3/attachment/{id}` returns metadata: `id`, `filename`, `mimeType`, `size`, `created`, `author`, `content` URL, `thumbnail` and `properties`.
- `GET /rest/api/3/attachment/content/{id}` returns the file bytes.
  - The `redirect` query parameter defaults to **true**, which makes Jira answer **303** with the download URL in a `Location` header.
  - With **`redirect=false`**, Jira answers **200** with the content (or 206 for a byte range).
  - `Range` is supported. A malformed range gives 400; an unsatisfiable one gives 416. A missing attachment, or attachments disabled on the site, gives 404.
  - The spec says clients that don't follow redirects should use `redirect=false`.
- `GET /rest/api/3/attachment/thumbnail/{id}` takes `redirect`, `fallbackToDefault`, `width` and `height`.
- `GET /rest/api/3/attachment/meta` returns `enabled` and `uploadLimit` (bytes). No permissions needed.
- Scopes: classic `read:jira-work` for all of these. Granular `read:attachment:jira` (Beta) for content and thumbnail. Metadata also lists `read:user:jira`, `read:application-role:jira`, `read:avatar:jira` and `read:group:jira` (Beta).
- Permissions: Browse projects and issue-level security. Attachments in private comments follow the comment's restriction.
- Whether Forge `requestJira` follows the 303 when `redirect=true`, and whether the redirect target counts as egress, is not documented **[UNVERIFIED]**. Using `redirect=false` avoids the question.

## 8. Get issue (attachment field)

Source: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/ (OpenAPI spec)
- `GET /rest/api/3/issue/{issueIdOrKey}` accepts `fields`, `fieldsByKeys`, `expand`, `properties`, `updateHistory` (default false) and `failFast`. Unlike search, it returns all fields by default.
- `fields=attachment` returns `fields.attachment[]`. Each item has `id`, `filename`, `mimeType`, `size`, `created`, `author`, `content` (a URL) and `self`. Per the search example, the same shape appears in `/search/jql` results when you request `fields=attachment`.
- Scopes: classic `read:jira-work`. A 404 means the issue is missing or the user has no access.

## 9. KVS

Source: https://developer.atlassian.com/platform/forge/storage-reference/kvs/
- Package `@forge/kvs`, imported as `import { kvs, WhereConditions } from '@forge/kvs'`. Methods: `kvs.get`, `kvs.set`, `kvs.delete`, `kvs.query()` (with `.where`, `.limit`, `.cursor`, `.getMany`), `kvs.setSecret`, batch operations and transactions.
- **Requires the `storage:app` scope.**
- Data is namespaced per installation and per environment, readable only by your app, and not shared across sites or products.
- The legacy storage API used `startsWith`; KVS uses `beginsWith`.
- The page does not say whether KVS works from the frontend **[NOT ON PAGE]**. Treat it as backend-only (call it from a resolver).

Source: https://developer.atlassian.com/platform/forge/manifest-reference/scopes-forge/
- `storage:app` enables the app storage API (KVS).

Source: https://developer.atlassian.com/platform/forge/limits-kvs-ce/
- Keys: up to 500 characters, matching regex `^(?!\s+$)[a-zA-Z0-9:._\s-#]+$`.
- **Values: up to 240 KiB each**, with object depth at most 31.
- Throughput per installation: 1,000 requests per second, and 4,000 reads and 4,000 writes per minute (counted in 10 KB units).
- Transactions: up to 25 operations and 4 MB.

## 10. Quotas and limits

Source: https://developer.atlassian.com/platform/forge/platform-quotas-and-limits/
- This is an index page only. It notes consumption pricing started January 1, 2026.

Source: https://developer.atlassian.com/platform/forge/limits-invocation/
- **Functions behind UI modules (resolvers) can run for at most 25 s.** Web triggers, actions and `agentConnector` get 55 s. Async and scheduled functions get 55 s by default, up to 900 s.
- Memory is 512 MB by default, up to 1024 MB. `/tmp` holds 512 MB.
- **Frontend `invoke` request payload: 500 KB. `invoke` response payload: 5 MB.** General invocation payload: 5 MB.
- Rate limits: 1,200 invocations per minute per user per installation, and 7,000 per minute or 300 per second per installation.
- `requestJira` counts toward network limits of 100,000 per minute per app per tenant.
- Logs: 100 lines per runtime minute, and 200 KB per invocation.
- Jira's own REST rate limits also apply.

Source: https://developer.atlassian.com/platform/forge/limits-resource/
- Up to 50 resources and 100 MB per resource bundle (1 GB in total). The CSP can be at most 2 KB per HTML file.

Source: https://developer.atlassian.com/platform/forge/forge-platform-pricing/
- Free allowance per app per month includes 200,000 GB-seconds of compute, 0.1 GB of KVS reads and 0.1 GB of KVS writes, and 1 GB of logs. LLM use has no free allowance.
- Usage counts across all environments.

## 11. Distribution

Source: https://developer.atlassian.com/platform/forge/distribute-your-apps/ (page says last updated Oct 30, 2026)
- Contributors can install on their own sites with the CLI, without turning on sharing.
- To share with others:
  1. Deploy to **production**.
  2. In the developer console, open Distribution, then Edit, then choose a sharing status.
  3. Pick the products.
  4. Copy the installation link.
- **"Sharing within organization" only works if every installing admin is in the owner's organization. Judges are outside it, so choose "Sharing".**
- **The person installing must be an admin of the target site.**
- The page states no limit on the number of installs **[NOT ON PAGE]**.
- An app that has a license in its manifest, or that was submitted to Marketplace, can no longer be shared by link.

## 12. CLI and developer site

Source: https://developer.atlassian.com/platform/forge/getting-started/
- **Prerequisite: Node.js LTS 22.x (22.23.4 or later) or 24.x (24.22.1 or later).**
- Install with `npm install -g @forge/cli` (no sudo).
- For `forge login`, create a scoped API token at https://id.atlassian.com/manage-profile/security/api-tokens ("Create API token with scopes", choosing app **Forge**). Log in with email plus token. CI can use `FORGE_EMAIL` and `FORGE_API_TOKEN` instead.
- To get a site, either run `forge install --demo-site` (a demo site that lasts 90 days by default) or create one at http://go.atlassian.com/cloud-dev.
- Then `forge create`, `forge deploy`, `forge install` and `forge tunnel`.

Source: https://developer.atlassian.com/platform/forge/cli-reference/
- Each CLI version is supported for 6 months.
- `forge login --read-token` reads the token from stdin. A global `--non-interactive` flag exists.

Source: https://developer.atlassian.com/platform/forge/cli-reference/register/
- `forge register [app-name]` writes a new app ID to the manifest and makes you the owner. Flags: `--personal`, `-s/--developer-space-id`, `-y/--accept-terms`.
- Re-registering disconnects the app from its old environments, variables and storage.

Source: https://developer.atlassian.com/platform/forge/cli-reference/deploy/
- `forge deploy [-e env] [-f/--no-verify] [--approve <rule>]`.
- A scope change triggers a major version, and the linter blocks the deploy until you pass `--approve`.

Source: https://developer.atlassian.com/platform/forge/cli-reference/install/
- `forge install [-e env] [-s site] [-p Jira] [-d/--demo-site] [--upgrade [all|code]] [--confirm-scopes] [--non-interactive]`. `forge install list` lists installations.

Source: https://developer.atlassian.com/platform/forge/cli-reference/tunnel/
- `forge tunnel [-e env] [-d -f handlers] [--local-storage]`.
- Docker (with Compose) is only needed for `--local-storage`, which is in EAP. CLI 10.1.0 and later use Cloudflare tunnels with no extra setup.

Source: https://developer.atlassian.com/platform/forge/cli-reference/lint/
- `forge lint [--fix] [--approve <rule…>] [-e env]` checks source files for common errors. The page does not list the specific checks **[NOT ON PAGE]**.

## 13. Runs on Atlassian

Source: https://developer.atlassian.com/platform/forge/runs-on-atlassian/
- This is a Marketplace badge that is applied automatically. To qualify, an app must:
  - use only Atlassian-hosted compute and storage;
  - support data residency matching the host product;
  - let customers control egress through admin controls;
  - send no egress except analytics, and analytics must contain no in-scope end-user data.

Source: https://developer.atlassian.com/platform/forge/runs-on-atlassian-apps/
- Disqualifiers: any `external` permissions (fetch, images and so on) other than analytics without end-user data, plus remotes, Connect modules, providers, and dynamic or untyped web triggers.
- Storage must be data-residency-enabled Forge storage or entity properties.
- Check with `forge eligibility` (or `forge eligibility --major-version N`). The CLI also checks at deploy. The check runs per deployed environment, so production is not required.

---

## 14. Codegeist 2026 (Devpost)

Sources: https://codegeist2026.devpost.com/ and https://codegeist2026.devpost.com/rules (read in the browser pane; WebFetch got 403). Supporting source: https://community.developer.atlassian.com/t/heads-up-developers-codegeist-2026-is-officially-open/103506 (official post by an Atlassian developer advocate, Oct 28, 2026).

- **Deadline:** submissions and registration close **Tuesday, December 22, 2026, 12:00 pm Pacific Time**. The period opened Oct 27, 2026 at 9:00 am PT.
- **Later dates:** judging runs Jan 5 to Feb 3, 2027. Winners are announced around Feb 15, 2027.
- **Eligibility:**
  - Individuals of the age of majority, teams, or organisations.
  - Excluded: sanctioned or prohibited jurisdictions (the list includes Brazil, Quebec, Russia, Belarus, Crimea, Cuba, Iran, North Korea, Syria, Sudan and Myanmar), sponsor and administrator staff and their families, and judges.
- **Required technology:**
  - The project **must be a Forge app** that integrates with at least one of Jira, Confluence, JSM, Bitbucket, Teamwork Graph or Rovo.
  - Judges must be able to install it from an **installation link** into their own test environment, and it must work as shown in the video.
  - **Neither page mentions a Runs on Atlassian prize or bonus.**
- **Categories:**
  - **Apps for Software Teams (confirmed).** Its examples include code review, deployment awareness and issue triage.
  - Apps for Business Teams.
  - Apps for Specialized Industries.
- **Judging:**
  - Stage 1 is pass/fail on fit with the theme and use of the required APIs.
  - Stage 2 scores five equally weighted criteria, **20% each**: Technological Implementation (a working, non-trivial app, "not … a single hardcoded demo path"), Design (a complete, coherent product), Potential Impact, Innovation/Idea, and Presentation.
  - Ties are broken by criteria in that order.
- **Prizes:**
  - Grand prizes per category: $15,000, $8,000 and $5,000.
  - Bonus prizes, each 6 × $1,500:
    - **Best Agents (Rovo/Assignable):** for apps using `rovo:agent`, `rovo:agentConnector`, or reusable `rovo:skill`/`rovo:action` modules.
    - **Best app with Atlassian MCP:** for apps using `rovo:mcp`.
    - **Best Teamwork Graph integration.**
    - **Best Marketplace published app:** needs a listing link or the review ticket.
  - A submission can win at most one grand prize and one bonus prize.
  - The first 300 eligible entrants get a swag pack.
- **What to submit:**
  - A demo video under 5 minutes (judges need not watch beyond 5), public on YouTube, with no unlicensed music or trademarks.
  - An installation link.
  - Full setup and configuration instructions.
  - A text description.
  - An explanation of how the project meets the technology requirement.
  - The chosen category and bonus prizes, with any bonus write-up.
  - Everything in English.
- **Repository:** **a source repo is not listed as a requirement on either page** [only the install link, video and text are required].
- **Pre-existing work:**
  - The project must be new and not published before the submission period, **or** it must have been updated or rebuilt on Forge after Oct 27, 2026 and include a Forge manifest with at least one Forge module.
  - It must be the entrant's original work and solely owned by them.
- **Open source:** allowed if you comply with the licences and your submission builds on and enhances the open-source product. No licence is required for your own code.
- **Other rules:**
  - Projects funded or contracted by Atlassian or Devpost are excluded.
  - Multiple submissions must be substantially different from each other.
  - Forge LLMs are optional and no credits are provided. The home page suggests Rovo for AI use cases.

---

## Decisions for the spike

### Manifest (Custom UI, project page + issue panel, one resolver)
```yaml
app:
  id: ari:cloud:ecosystem::app/REPLACE-WITH-forge-register-OUTPUT
  runtime:
    name: nodejs24.x        # or nodejs26.x (doc-recommended); see runtime note below
modules:
  jira:projectPage:
    - key: echolock-project-page
      resource: main
      resolver:
        function: resolver
      title: ECHOLOCK
      layout: native          # Custom UI 'basic' is deprecated
  jira:issuePanel:
    - key: echolock-issue-panel
      resource: main
      resolver:
        function: resolver
      title: ECHOLOCK
      icon: resource:main;icon.svg   # icon is REQUIRED; resource-relative syntax [UNVERIFIED for issuePanel, documented for rovo:agent]
  function:
    - key: resolver
      handler: index.handler
resources:
  - key: main
    path: static/echolock/build      # must contain index.html
    # tunnel:
    #   port: 3000                   # local dev only
permissions:
  scopes:
    - read:jira-work
    - storage:app                    # only if KVS config is used
  # no permissions.external at all -> keeps Runs on Atlassian eligibility and "no egress"
  # add content.styles ['unsafe-inline'] only if the React styling needs it
```
Run `forge register` (or `forge create`) to get the real `app.id`. Use one resource for both modules and branch on `context.extension.issue` versus `context.extension.project`.

### Minimum scopes
- **(a) JQL search:** `read:jira-work`.
- **(b) Attachment metadata and content (including `fields=attachment`):** `read:jira-work`. A granular alternative exists (`read:attachment:jira` plus the issue-details scopes), but it is marked "Beta" in the spec, so stay on the classic scope.
- **(c) KVS:** `storage:app`.
- **Total:** `read:jira-work` + `storage:app`. Drop `storage:app` if config is not stored.

### Runtime
- The docs recommend `nodejs26.x`, and `nodejs24.x` and `nodejs22.x` are also supported. Node 20 reached end of life on 2026-04-30.
- **Recommendation: `nodejs24.x`** for the safest path, because the CLI getting-started page lists only Node 22 or 24 as local prerequisites and `forge tunnel` runs the code locally.
- `nodejs26.x` is acceptable if the CLI behaves on this machine.
- **This machine runs Node v26.14.0, which is not on the CLI's listed prerequisites.** Install Node 24 LTS with nvm before installing `@forge/cli`. The Forge CLI is not currently installed.

### REST paths
- **Search:** `POST /rest/api/3/search/jql` with body `{ jql: "project = \"KEY\" AND attachments IS NOT EMPTY ORDER BY updated DESC", fields: ["summary","attachment","updated"], maxResults: 50, nextPageToken }`. The JQL must be bounded.
  - Loop until the response has no `nextPageToken` (or `isLast` is true).
  - There is no `total`. Call `POST /rest/api/3/search/approximate-count` if a count is needed.
  - The `attachments IS NOT EMPTY` clause is my suggestion **[UNVERIFIED in docs]**.
- **Attachment list:** read `fields.attachment[]` from the search results, or call `GET /rest/api/3/issue/{key}?fields=attachment`. The single-attachment metadata endpoint is `GET /rest/api/3/attachment/{id}`.
- **Attachment content:** `GET /rest/api/3/attachment/content/{id}?redirect=false`. Always pass `redirect=false` so Jira returns 200 with the body instead of a 303 to a media host.
  - Check `size` from the metadata before downloading. Keep each file well under the 5 MB `invoke` response limit; the 240 KiB KVS value limit matters only if you cache.
- **Where to call:** both call styles run as the user:
  - **Frontend:** `requestJira` from `@forge/bridge` with a plain string path.
  - **Resolver:** `api.asUser().requestJira(route\`/rest/api/3/attachment/content/${id}?redirect=false\`)`. This is allowed because both modules support UI Kit.
  - **Spike both.** Bridge body handling had a binary bug in 2021–22 [COMMUNITY]. JSON read with `.text()` should be fine, but confirm it.
  - Running the engine in the browser avoids the 25 s resolver limit and the 500 KB `invoke` request cap.

### Could not verify (spike must test)
1. Whether bridge `requestJira` and `asUser().requestJira` follow a 303 from `attachment/content`, and whether that counts as egress. Avoid the question with `redirect=false`.
2. Whether bridge `requestJira` now returns correct bytes and supports `.json()`, `.arrayBuffer()` and `.blob()`. The docs only show `.text()`.
3. The real per-page maximum for `/search/jql` `maxResults`. The spec only says "max 5000 issues".
4. Whether the `resource:main;icon.svg` icon syntax works for `jira:issuePanel`. If not, use a relative path or the documented absolute URL; an absolute external URL may count as image egress.
5. Whether `forge lint` flags missing scopes. Its checks are undocumented.
6. The exact default Custom UI CSP list, and whether bridge calls need any egress entry. The docs imply they don't.
7. Whether `@forge/kvs` can run in the frontend. Assume it can't and use a resolver.
8. Whether there is any install-count limit on link-shared apps. None is stated.
9. Whether Rovo must be enabled on the judge's site for a `rovo:agent` to appear. Not stated.
10. Whether the issue panel can be pinned so judges can open it without edit permission. The docs say only issue editors see the add button.

## Codegeist rules that constrain us
- **Deadline: Tue Dec 22, 2026, 12:00 PT.** That is 6 days from today, and the time is Pacific, not local.
- The project must be a **Forge app** with a manifest and at least one Forge module, integrating Jira (or another listed product).
- Judges must be able to **install it through a production installation link** set to **"Sharing"** (not "within organization"). Judges install as admins of their own sites.
- We must supply **full setup and configuration instructions**. Seed data (issues with JSON attachments) has to be reproducible on the judge's site, through docs or a seeding step.
- The app must work exactly as shown in the video. A demo that only follows one **hardcoded path is penalised** under Technological Implementation.
- The **video must be under 5 minutes**, public on YouTube, with no unlicensed music or trademarks. All materials must be in English.
- The category must be stated: "Apps for Software Teams" exists. We must also explain how the project meets the technology requirement.
- New work, or work rebuilt on Forge after Oct 27, 2026. It must be original and solely owned. Open-source dependencies are fine if we comply with their licences and build on top of them.
- **There is no Runs on Atlassian prize.** Being read-only with no egress is a design story only.
- **Bonus prizes:** a `rovo:agent` or reusable `action` qualifies for Best Agents ($1,500 × 6). A submission can win at most one grand prize and one bonus prize.
- **No repo is required** by the rules.
