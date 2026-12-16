# Contributing to ECHOLOCK (team SYNTRA)

Two contributors: **Hisham Albaiti** (`hsa990`, Technical & Product Lead) and **Riyadh Barnawi**
(`it3x`, Product Validation & Delivery Lead). Ownership and project rules are in [AGENTS.md](AGENTS.md).

## Branches

| Branch | Purpose | Owner |
|---|---|---|
| `main` | Stable integration branch. Always green, always demo-able. **No direct pushes.** | Both |
| `feat/forge-integration` | Forge backend, Jira integration, engine, UI, security, Rovo, deployment | Hisham |
| `feat/validation-demo` | Acceptance tests, demo scenarios, evidence tooling, benchmark, docs, submission | Riyadh |

For a short-lived topic, branch off your feature branch or off `main` (for example `feat/forge-integration-rovo`)
and open the PR into `main`. Keep PRs small. Rebase or merge `main` into your branch often to avoid drift.

## Setup

```bash
git clone https://github.com/hsa990/echolock.git
```

```bash
cd echolock/echolock && npm ci
```

Use Node 22 or 24, which the Forge CLI supports. CI uses Node 24. Copy `.env.example` to `.env` only for local
tooling that needs it. `.env` is git-ignored.

## Pull request rules (mandatory)

1. **Every change to `main` goes through a pull request.** No direct pushes, no force-pushes, no history rewrites
   on `main` or on a branch someone else uses.
2. **CI must pass**: typecheck, the full Vitest suite, the production UI build and the demo tests.
3. **Mutual review.** The other team member approves before merge. Authors never approve or merge their own PR
   without that approval.
4. **Ownership.** A PR that touches the other owner's paths needs that owner's approval. Shared files need both.
5. **Resolve all review conversations** before merging. Merge with *Squash and merge* or *Create a merge commit*.
   Never rewrite `main`.
6. **Policy semantics:** expectations first (a separate failing commit), then the engine. See AGENTS.md rule 2.
7. **Report honestly** in the PR template: what ran, what did not, and anything BLOCKED.

GitHub only enforces these on a private repository when the owner's plan supports branch protection. If it does
not, they are still **mandatory team conventions**. Both members follow them as if enforced.

## Before you push

```bash
npm run typecheck && npm test && npm run build && npm run test:demo
```

Then check:

- `git diff --cached` contains no tokens, `.env` files, Forge credentials, real Jira data or personal paths.
- Evidence fixtures come from the controlled demo environment only.

## Commit messages

Use the imperative mood with a short subject. Add a body for anything non-obvious. Reference the issue if one exists.

## Secrets

- Atlassian API tokens are only entered in `npx forge login` (stored in the OS keychain) or in CI secrets
  (`FORGE_EMAIL`, `FORGE_API_TOKEN`) when deployment CI is added. Never put them in files.
- If a secret is ever committed: revoke it **first**, then tell the other member. Rewriting history does not
  un-leak a pushed secret.
