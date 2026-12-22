# ECHOLOCK demonstration video: narration script

Length 4:32. Times are when each line starts. The text matches the subtitles word for word.

## The problem (0:00)

**0:01** This software release has one hundred percent verification coverage. Every requirement appears supported.

**0:08** Yet one unreliable test execution could undermine all of that evidence. Traditional release checks might never reveal this weakness.

**0:18** Meet ECHOLOCK. Stress-test your proof before you ship.

## A real release in Jira (0:24)

**0:24** Here are the releases of a demo payments service, in Jira. For version 2.4, the work is done and the tests passed.

**0:32** Teams count approvals and passing tests. But a count doesn't show what the proof is standing on. If every result came from one test run, they all stand or fall together.

**0:43** ECHOLOCK opens right inside the project. Its core technique is Evidence Fault Injection. Take away one test run, and see what still stands.

## Evidence Fault Injection, live (0:54)

**0:54** We choose Payments 2.4, and analyze. ECHOLOCK reads the release, its requirements, and the attached test evidence, live from Jira.

**1:05** Baseline coverage is one hundred percent. But resilience, the share of supported requirements that would survive losing the worst single run, is zero.

**1:16** ECHOLOCK traces verification requirements back to their recorded evidence origins. Here, all three requirements depend on the same execution.

**1:26** Suppose that run used the wrong configuration. Let's simulate losing trust in that source.

**1:33** In a single action, we reveal which requirements lose support. All three. And each one says why.

**1:40** Nothing in Jira is deleted or modified. This is a deterministic stress test of the evidence model.

## Adding a second execution (1:48)

**1:48** The solution is not another approval, or another checklist. We restore the baseline, and add evidence from a second recorded execution.

**1:58** For this demo, ECHOLOCK supplies the file, recorded from a real second run. We download it, and attach it to the evidence item in Jira.

**2:10** Then we return, and reassess the release.

**2:15** Resilience goes from zero, to one hundred percent. Coverage remains the same, but the modeled evidence can now withstand the withdrawal of either execution.

**2:28** Separate runs can still share a common cause of failure. ECHOLOCK shows where support is concentrated. It doesn't claim more than that.

## Comparison, findings and failing evidence (2:37)

**2:37** Put two releases side by side. Same coverage. Very different resilience.

**2:44** Findings name the requirements at risk, and the next step to take.

**2:50** ECHOLOCK also prevents simulated withdrawals from concealing confirmed failures. This release candidate has a failing test. We withdraw the run that recorded it, and the failure stays. Passing evidence can't override it either.

## How it is built (3:06)

**3:06** ECHOLOCK is a native Atlassian Forge app. A converter turns JUnit reports into evidence files that teams attach to Jira. The resolver reads Jira with the user's own permissions. Evidence is validated and normalized. A deterministic TypeScript engine evaluates every withdrawal, and React shows the result.

**3:28** One read-only permission. No separate backend. No external language model. The same input always gives the same result.

**3:37** Behind it are 502 passing automated tests, 36 controlled benchmark scenarios, and 12 live checks in Jira.

## Who it is for (3:48)

**3:48** We built ECHOLOCK for release managers, QA teams, engineering leaders, application security teams, and regulated software organizations.

**3:58** It helps teams identify fragile evidence before relying on it for important release decisions. Instead of collecting more approvals, they can investigate exactly where their verification support is concentrated.

**4:13** Your software has failure tests. Your infrastructure has failure tests. Now, the evidence behind your release decisions can be stress-tested too.

**4:24** ECHOLOCK. Stress-test your proof before you ship.
