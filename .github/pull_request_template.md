## What and why

## Owner check
- [ ] Touches only my own paths (see AGENTS.md), **or** the other owner agreed in this PR or the linked issue
- [ ] Policy-semantics change? Expectations were committed first and failed against the old engine

## Verification (say what actually ran)
- [ ] `npm run typecheck`
- [ ] `npm test` (count: ___ passed)
- [ ] `npm run build`
- [ ] `npm run test:demo`
- Not run / BLOCKED, and why:

## Security
- [ ] No tokens, `.env`, Forge credentials, real Jira data or personal paths in the diff
- [ ] No new scopes, egress, external LLM or `asApp` calls (or justified below)
