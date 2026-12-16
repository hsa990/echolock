# CLAUDE.md

Shared project context, ownership and rules live in AGENTS.md (imported below), so all agents read the same text.

@AGENTS.md

## Claude Code specifics

- Work from `echolock/` for npm commands. The git root is one level up.
- Before you edit a file, check its owner in the AGENTS.md ownership table. If it belongs to the other team member,
  stop and ask the human you are working for.
- Commit only when asked, on a feature branch, never on `main`. Open PRs against `main` and fill in the PR template.
- Never put tokens, cookies, Jira site data or personal details into files, commit messages, logs or tool calls.
