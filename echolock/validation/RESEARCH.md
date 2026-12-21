# ECHOLOCK Phase 0 — Research summary

Full sources (URLs, access date 2026-12-16, verified vs uncertain):
- Competitors and prior art: [`research/COMPETITORS.md`](research/COMPETITORS.md)
- Atlassian Forge / Jira REST / Codegeist rules: [`research/FORGE_DOCS_REVIEW.md`](research/FORGE_DOCS_REVIEW.md)

Both were produced by reading public pages only. A product could have an undocumented equivalent feature.

## 1. Competitive verdict

**No direct equivalent found** — no Jira/Forge app, Marketplace listing, Codegeist 2026 entry, ALM or GRC tool
whose public material describes withdrawing one whole recorded evidence origin (e.g. one CI run) and recomputing
requirement status. **No pivot is forced.**

| Closest | Overlap | What it does not show (public pages) |
|---|---|---|
| TestWarden (Forge, Marketplace) | High: ingests JUnit/SARIF/JSON, traces requirements to results, HELD/VERIFYING/CLEARED, "a green pipeline cannot approve its own work" | No origin grouping, no digest de-duplication, no withdrawal simulation, no resilience metric |
| Xray (24,798 installs) | High: requirement coverage OK/NOK/NOTRUN/UNKNOWN/UNCOVERED, sliced by version / plan / environment | One slice at a time; no automatic sweep over origins; no provenance-based grouping |
| Release Readiness for Jira | Same buyer and read-only "evidence behind a release decision" story | Deliberately shows *no readiness percentage* — a counter-signal to a headline score |
| in-toto | Layout thresholds (k-of-n functionaries) are the static-rule form of the redundancy ECHOLOCK measures | Not Jira-native; verification gate, not exploratory measurement |
| Jama Connect / Codebeamer | Suspect links and impact analysis after a change | Flags what changed; does not simulate evidence loss |

Names from the brief: ReleaseProof and CaseTrace **not found**; VerityLayer Evidence Guard, Release Gate, Baseline
Guard and Release Readiness exist with low overlap; GateProbe is a Codegeist 2026 entry in a different domain.

## 2. Prior art for the mechanism (do not claim novelty)

N−1 contingency analysis; fault tree minimal cut sets (NUREG-0492); why/why-not provenance and deletion propagation
(Buneman, Khanna & Tan 2002; Chapman & Jagadish 2009); provenance semirings (Green, Karvounarakis & Tannen 2007);
causality and responsibility in databases (Meliou et al. 2010); Assurance 2.0 defeaters (Bloomfield & Rushby).
DOIs/arXiv IDs are in `research/COMPETITORS.md` §3.

**Defensible framing:** an applied combination — origin-aware normalisation of test evidence, a deterministic
single-origin withdrawal sweep, requirement-level three-valued re-evaluation and targeted remediation — delivered
inside Jira. A measurement layer on top of Xray/TestWarden-style evidence, not a replacement for them.

## 3. What a hostile judge will say (and the honest answer)

| Attack | Answer / status |
|---|---|
| "Xray coverage with a filter." | The sweep is automatic over every origin, origins come from recorded provenance, byte copies are de-duplicated. Benchmark: attachment counting gets N−1 wrong in 9/27 comparable scenarios (`results/benchmark.json`). Needs a live demo where coverage says 100 % and ECHOLOCK shows 0 %. |
| "Origin labels are self-declared; one pipeline can claim two names." | **Correct and unsolved in Phase 0.** Provenance is *declared*; a manifest claiming `authenticated` is downgraded. Only byte-identical copies and same-source-digest conflicts are caught. Real verification needs signed attestations (SLSA/in-toto) — future work. |
| "in-toto thresholds already require independent producers." | Yes, as a static gate on supply-chain steps. ECHOLOCK measures how much requirement coverage depends on each recorded origin inside Jira. |
| "Who feels this pain?" | **[TO CONFIRM]** — no user interviews were conducted in Phase 0. |

## 4. Claims to avoid

"Novel/first/only"; "proves independence"; "detects fraud"; "verifies authenticity"; "SLSA-compliant" or "in-toto
verified"; "better than/replaces Xray, Jama or TestWarden"; calling the score "confidence" or a probability; any
customer-impact figure.

## 5. Platform facts that shaped the spike (from FORGE_DOCS_REVIEW.md)

- JQL search: `POST /rest/api/3/search/jql`, `nextPageToken` pagination, no `total`; `fields` must be requested explicitly.
- Attachment content: `GET /rest/api/3/attachment/content/{id}?redirect=false` (otherwise 303 to a media host).
- Scope `read:jira-work` covers search, attachment metadata and content. No `permissions.external` → no egress.
- Resolver timeout 25 s; invoke request 500 KB, response 5 MB; KVS value 240 KiB.
- Runtimes: `nodejs22.x`, `nodejs24.x`, `nodejs26.x`. The Forge CLI 16.1.0 warns on local Node 26 ("supports Node.js 22.x or 24.x").
- Codegeist: deadline **Tue 22 Dec 2026 12:00 PT (23:00 Saudi time)**; Forge app installable via a production
  *Sharing* link; full setup instructions; video < 5 min; judging 5 × 20 %; "single hardcoded demo path" penalised;
  `rovo:agent` / `action` eligible for Best Agents bonus.
