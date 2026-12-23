# ECHOLOCK

**Stress-test your proof before you ship.** A read-only Jira app, built on Atlassian Forge by team SYNTRA for
[Atlassian Codegeist 2026](https://devpost.com/software/echolock-evidence-resilience-for-jira) (Apps for Software Teams).

A release can show every requirement verified in Jira and still rest on a single test run. ECHOLOCK withdraws one
recorded test run at a time and shows exactly which requirements lose their support.

![ECHOLOCK in Jira: withdrawing one test run takes supported requirements from 3 of 3 to 0 of 3](echolock/submission/screenshots/live/02-withdrawal-simulated.jpg)

*Demo data from a controlled test environment. The withdrawal is a simulation, and nothing in Jira changes.*

**[Watch the demo video](https://www.youtube.com/watch?v=oyKPt8Qv9d0)** ·
**[Install and try it](echolock/docs/GETTING_STARTED.md)** ·
**[Read the full README](echolock/README.md)**

## What it shows

| Demo release | Coverage | Resilience to losing one run | Why |
|---|---|---|---|
| Payments 2.4 | 100% | 0% | One run supports all three requirements |
| Payments 2.5 | 100% | 66.7% | Three runs, one requirement each |
| Payments 2.6 | 100% | 100% | Two runs each cover everything |

## Why you can trust the result

- **Read-only.** One Jira permission (`read:jira-work`), no storage and no external data transfer.
- **Fixed rules.** Results come from a written, deterministic policy. No AI model calculates a status or a score.
- **Honest about gaps.** If a scan is incomplete, the resilience figure is withheld instead of guessed.
- **Tested.** 502 automated tests, plus [12 checks by hand in a live Jira site](echolock/validation/LIVE_VALIDATION.md).

ECHOLOCK measures whether recorded evidence satisfies a policy. It does not prove that software is safe, secure or
compliant.

## Find your way around

| Path | What is there |
|---|---|
| [`echolock/`](echolock/) | The app: engine, Jira integration, React interface and tests |
| [`echolock/docs/`](echolock/docs/) | Setup guide, evidence format, deployment, security and limitations |
| [`echolock/validation/`](echolock/validation/) | Architecture, threat model, test plan and results |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to propose a change |

Built with TypeScript, React, Node.js, Atlassian Forge, Zod and Vitest.
