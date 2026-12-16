# ECHOLOCK competitive research (hostile-judge pass)

Access date for every URL below: **2026-12-16** unless noted. Method: WebSearch plus WebFetch of the primary page. Where a page could not be loaded, it says so.

Labels:
- **VERIFIED**: seen on the fetched page itself.
- **UNCERTAIN**: from search-engine snippets only, from marketing copy, or inferred.
- "Not described" means the fetched page does not mention it. It does **not** prove the product lacks it.

ECHOLOCK components, used as column keys:
- **ING**: evidence ingestion (structured manifests attached to issues)
- **PROV**: provenance / origin grouping (producer namespace + run ID)
- **DEDUP**: dedup by artifact digest (SHA-256)
- **REQ**: requirement-level PASS/FAIL/UNKNOWN evaluation
- **WHATIF**: withdraw one origin and recompute (Evidence Fault Injection)
- **METRIC**: N-1 resilience / blast-radius metric
- **REM**: targeted remediation ("re-run X in an independent pipeline")

---

## 1. Summary table

| Product | URL | Access date | Verified capabilities (short) | ING | PROV | DEDUP | REQ | WHATIF | METRIC | REM | Uncertainty |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **TestWarden** (Forge, Marketplace) | https://marketplace.atlassian.com/apps/3808287456/testwarden | 2026-12-16 | Ingests JUnit XML, SARIF 2.1.0, JSON (incl. GitHub Actions). Traces requirements to test results. HELD / VERIFYING / CLEARED verdicts per commit. States a green pipeline "cannot approve its own work" | **High** | Partial (per commit / CI run) | Not described | **High** (requirement traceability + verdicts) | Not described | Not described (coverage only) | Not described ("auditable reasons") | Listing only. Installs not shown. v4.1.0, 12 Nov 2026 |
| **Xray Test Management** (Marketplace) | https://marketplace.atlassian.com/apps/1211769/xray-test-management-for-jira ; https://docs.getxray.app/display/XRAYCLOUD/Understanding+the+calculation+of+coverage+status+and+the+status+of+Tests | 2026-12-16 | Requirement coverage statuses OK / NOK / NOTRUN / UNKNOWN / UNCOVERED. Scoped by version, test plan, test environment. Per-environment aggregation. CI import (JUnit, NUnit, Cucumber, REST/GraphQL). 24,798 installs | **High** | Low (environment, test plan, revision fields; no origin independence) | Not described | **High** (this is the incumbent) | Not described | Not described | Not described | Docs verified. "Xblend" is the vendor shown on the listing page; I did not check this further |
| **Release Readiness for Jira** (Toine.com B.V.) | https://marketplace.atlassian.com/apps/2207519188/release-readiness-for-jira | 2026-12-16 | JQL criteria with owner: met / at risk / not met. Evidence grid of linked tests passed / failed / not run. Flags components with no test evidence. Decision record bound to numbered evidence snapshot. "no readiness percentage", no writes | Medium (linked tests) | Not described | Not described | Medium (criteria, not requirements) | Not described | Explicitly no percentage | Not described | v2.5.0, 8 Dec 2026. Hosting framework not stated |
| **Baseline Guard for Jira** (Levy Automations) | https://marketplace.atlassian.com/apps/895120161/baseline-guard-for-jira | 2026-12-16 | Separates "established requirements, proven deficiencies, and evidence gaps". Refuses unsupported status. Audience views. "required remediation" | Low (Jira fields) | Not described | Not described | Medium (tri-state-like, project level) | Not described | Not described ("confidence" word only) | Medium (generic) | 1 install. v3.2.0, 6 Oct 2026 |
| **VerityLayer Evidence Guard for Jira** (VerityLayer AI) | https://marketplace.atlassian.com/apps/417787537/veritylayer-evidence-guard-for-jira | 2026-12-16 | Admin field and attachment rules, JQL scans, per-rule reasons, unknown for inaccessible fields, CSV export. No attachment-content analysis. "Structural presence does not establish authenticity" | Low (presence of attachments only) | Not described | Not described (no content analysis) | Low-Medium (rule results + unknown) | Not described | Not described | Not described | v3.2.0, 8 Dec 2026. Forge KVS mentioned |
| **Release Gate for Jira** (Design Master Solutions) | https://marketplace.atlassian.com/apps/2098465123/release-gate-for-jira | 2026-12-16 | Rovo agent. GO / GO WITH RISKS / NO-GO for a version from 7 fixed issue rules. Read-only. Model "suggests the smallest next step" | None | None | None | None (version-level) | None | None | Low | v2.0.0, 4 Nov 2026 |
| **GateProbe** (Codegeist 2026 entry) | https://community.developer.atlassian.com/t/feedback-wanted-gateprobe-codegeist-2026-reviews-deployment-access-evidence-in-jira/104638 | 2026-12-16 | Forge app: on a work item, shows expected access policy, observation, verdict ("Matches policy" / "Policy mismatch") for whether a request reached the app or was blocked by a WAF. Synthetic data only | Low | None | None | None | None | None | None | Forum post 9 Dec 2026. No Marketplace listing or Devpost page found |
| **ReleaseProof** | not found | 2026-12-16 | No product found under this name | - | - | - | - | - | - | - | Searched "ReleaseProof" Jira, "ReleaseProof" alone, "ReleaseProof release evidence app". Only unrelated "release proof" kits (e.g. Assay) |
| **CaseTrace** | not found | 2026-12-16 | No Jira/Forge/Codegeist product found | - | - | - | - | - | - | - | Searched "CaseTrace" with Jira/Forge/Codegeist and alone. Only a cancelled trademark and unrelated "CaseTrac" |
| **Jama Connect** | https://www.jamasoftware.com/solutions/requirements-traceability ; https://www.jamasoftware.com/blog/jama-connect-features-in-five-live-traceability/ | 2026-12-16 | Suspect links flag downstream items after an upstream change. Impact analysis traces up and downstream. Coverage gaps, V&V coverage. Jira via Jama Connect Interchange and Marketplace sync apps | Low (via integrations) | None | None | **High** (verification coverage) | Low (change impact, not evidence withdrawal) | Trace Score [UNCERTAIN, from snippet] | Low | Support article on Coverage Explorer returned HTTP 403. Not a Jira-native product |
| **Codebeamer** (PTC) | https://support.ptc.com/help/codebeamer/r3.0/en/codebeamer/user_guide/ug_propogate_suspects_reference.html | 2026-12-16 | "Propagate Suspects" marks references SUSPECTED after a change, with merge or clear | None | None | None | Medium | Low (flag after change only) | None | None | Not Jira-native |
| **Polarion** (Siemens) | https://blogs.sw.siemens.com/polarion/links-between-work-items-and-their-intended-meaning/ | 2026-12-16 | Link-based change impact tracing (blog level) | - | - | - | Medium | Low | - | - | Official suspect-link docs not found. UNCERTAIN |
| **Zephyr Scale** | https://community.smartbear.com/discussions/zephyrscale/is-there-a-report-that-will-tell-me-what-requirements-in-jira-do-not-have-a-test/255142 | 2026-12-16 | Traceability / coverage reports. Users report gaps (shows only covered requirements) | High | None | None | Medium | None | None | None | Community posts only. UNCERTAIN |
| **TestRail** | https://support.testrail.com/hc/en-us/articles/9261705074452 ; https://support.testrail.com/hc/en-us/articles/47341662234772-Jira-Coverage-Check | 2026-12-16 (snippets) | Coverage for References report, Jira Coverage Check (sprints, fix versions, epics) | High | None | None | Medium | None | None | None | From search snippets. Not fetched |
| **AIO Tests** | https://aiosupport.atlassian.net/wiki/spaces/AioTests/pages/2003140693/Traceability+from+Jira+Issues | 2026-12-16 (snippets) | Traceability Summary and Detail (requirement, cases, results, defects) | High | None | None | Medium | None | None | None | Vendor docs via snippets. UNCERTAIN |
| **Vanta** | https://www.vanta.com/products/automated-compliance | 2026-12-16 | Continuous controls monitoring, hourly tests, auto evidence, AI remediation snippets, 400+ integrations | High (for controls) | Low | None | High (control-level pass/fail) | Not described | Not described | **High** | Not Jira-native, not test evidence |
| **Drata** | https://drata.com/products/compliance/monitoring-and-tests ; https://drata.com/updates/test-failed-jira-tickets-now-include-findings-report | 2026-12-16 | Tests map to controls. Pass/fail/error history. Jira tickets for failed tests with remediation PDF and findings CSV | High (for controls) | Low | None | High (control-level) | Not described | Not described | **High** | Jira integration verified on updates page via snippet |
| **ASCE** (Adelard) | https://www.adelard.com/asce/ | 2026-12-16 | GSN v3 / CAE, evidence linking, change-impact summaries, "Traffic-light confidence indicators", link strength. Defeater support in v5.1 (news page snippet) | Medium | None | None | **High** (claim support) | Low (change impact, no stated withdrawal simulation) | Medium (qualitative confidence) | None | Not Jira-native |
| **Assurance 2.0** (Bloomfield & Rushby) | https://arxiv.org/abs/2004.10474 ; https://arxiv.org/abs/2405.15800 | 2026-12-16 | Defeaters, eliminative argumentation, confidence assessment (Clarissa/ASCE tool support) | - | - | - | Conceptual | **Conceptual** (defeat a claim by undermining evidence) | Conceptual (confidence, sensitivity) | - | Method, not product |
| **SLSA** | https://slsa.dev/spec/v1.0/provenance ; https://slsa.dev/spec/v1.0/verifying-artifacts | 2026-12-16 | Provenance with builder.id, metadata.invocationId, digests. Verification against roots of trust | - | **High** (origin schema) | **High** (digests) | None | None | None | None | Standard, not product |
| **in-toto** | https://github.com/in-toto/docs/blob/master/in-toto-spec.md | 2026-12-16 | Layout steps with THRESHOLD = number of link metadata (independent functionaries) needed to verify a step | - | **High** (functionary keys) | High (artifact hashes) | Medium (step verification) | None | **Static k-of-n redundancy** | None | Standard, not product |
| **Jira Release Hub / version page** | https://support.atlassian.com/jira-software-cloud/docs/check-the-progress-of-a-version/ | 2026-12-16 | Version work breakdown, dev info (PRs, commits, builds, deployments), warnings | None | None | None | None | None | None | None | Native Jira |
| **JSM deployment gating** | https://support.atlassian.com/jira-service-management-cloud/docs/set-up-deployment-gating/ | 2026-12-16 (snippets) | Pauses CI deploy until change request approved (Bitbucket, Jenkins, GitHub) | None | None | None | None | None | None | None | Native Atlassian, Premium |
| **Compass scorecards** | https://support.atlassian.com/compass/docs/what-are-scorecards/ | 2026-12-16 (snippets) | Weighted criteria per component, passing / needs attention / failing. Moving to DX | None | None | None | Low | None | Low (score %) | None | Features page returned 404 |
| **FirstTry Audit Evidence** | https://marketplace.atlassian.com/apps/3096130889/firsttry-audit-evidence-for-jira | 2026-12-16 | Snapshots of Jira permissions. Evidence packs with SHA-256 integrity and offline verifier | None | None | Hashing only | None | None | None | None | Adjacent only |

---

## 2. Per-product notes

### 2.1 TestWarden (closest Marketplace product found)
- URL: https://marketplace.atlassian.com/apps/3808287456/testwarden
- VERIFIED: "Built on Atlassian Forge". Ingests JUnit XML, SARIF 2.1.0 and JSON, including GitHub Actions. Versioned rules assess submitted evidence against the exact change. "Failed or missing proof leaves a change HELD." Verdicts HELD / VERIFYING / CLEARED traced to commits. Requirement traceability, test cases, execution cycles. Imports from Xray, Zephyr Scale, TestRail-style CSV. States "A green CI pipeline or AI coding agent cannot approve its own work."
- Not described: digest dedup, origin-withdrawal simulation, resilience metric, remediation.
- Overlap: very high on ING and REQ, and it already uses the "independent proof" pitch. A judge who finds it will see ECHOLOCK's ingestion and verdict layer as already done.
- Uncertainty: listing marketing only; installs not shown; no hands-on test.

### 2.2 Xray (the incumbent a judge will name)
- URLs: listing above; coverage docs https://docs.getxray.app/display/XRAYCLOUD/Coverage+Analysis and the status calculation page in the table.
- VERIFIED: five coverage statuses **OK, NOK, NOTRUN, UNKNOWN, UNCOVERED**. Analysis by Latest, Version, Test Plan, Test Environment, with an optional "final statuses have precedence" flag. Under All Environments, each environment is computed first, then combined: any FAIL gives FAIL, PASS only if every environment passes. Sub-requirements roll up. Test status is cached and recalculable. Listing: 24,798 installs, CI imports.
- Not described: provenance of the run (beyond revision and environment fields), independence between origins, dedup of identical artifacts, what-if removal.
- Overlap: ECHOLOCK's REQ layer (PASS/FAIL/UNKNOWN) is a near-copy of Xray's status model. Xray's "filter by Test Plan / Environment" is a manual, one-at-a-time way of looking at a subset of evidence. It is not an automated leave-one-origin-out sweep.
- Uncertainty: low for the status model (docs). Vendor name on the listing ("Xblend") is what the page showed; not investigated.

### 2.3 Release Readiness for Jira (Toine.com B.V.)
- VERIFIED: criteria as JQL rules with a threshold and owner; met / at risk / not met; evidence grid of linked tests passed / failed / not run; components with no test evidence called out; 7/14/30-day trajectory; decision record ("accept, accept with conditions, or do not release") bound to a numbered evidence snapshot, locked on submit. Explicitly "no readiness percentage" and no writes.
- Overlap: same buyer, same "evidence for a release decision" story, same read-only stance. No origin grouping, no withdrawal.
- Note for ECHOLOCK: this vendor deliberately refuses a single percentage. A judge may argue the N-1 percentage is the kind of number that hides detail.

### 2.4 Baseline Guard for Jira (Levy Automations)
- VERIFIED: "established requirements, proven deficiencies, and evidence gaps"; "refuses unsupported status when the evidence is insufficient"; Executive/Client/Internal views with "required remediation". 1 install.
- Overlap: the "unknown is not zero / evidence gap" philosophy and remediation framing. Project-health level, not test evidence.

### 2.5 VerityLayer Evidence Guard for Jira
- VERIFIED: field and attachment-filename rules, nonzero-size checks, JQL-scoped scans (cap 1,000 issues), unknown for inaccessible fields, CSV export, no attachment-content analysis, "Structural presence does not establish authenticity."
- Overlap: evidence-attached-to-issue checking with an UNKNOWN state. It checks presence, not content, origin or redundancy.
- Note: VerityLayer is also a separate AI-agent trust-gate product (MCP / PyPI "verity-guard"), unrelated to Jira. UNCERTAIN whether same company.

### 2.6 Release Gate for Jira (Design Master Solutions)
- VERIFIED: Rovo agent; seven fixed rules over issues and versions; GO / GO WITH RISKS / NO-GO; "An empty version is GO WITH RISKS, not a green GO."; deterministic; read-only; model "suggests the smallest next step."
- Overlap: only the release-verdict framing and "empty is not green" stance. No test evidence.

### 2.7 GateProbe
- VERIFIED (forum post, 9 Dec 2026): Codegeist 2026 Forge app; reviews whether a TCP connection reached the application, was blocked by a WAF, or left too little evidence; verdict badges; dashboard; synthetic data only. Two replies on install and UX friction.
- Overlap: minimal (different domain: network access evidence). Other unrelated "GateProbe" projects exist on GitHub (e.g. Token-Waste-Group/gateprobe, a metamorphic test harness for coding-agent permission gates).

### 2.8 ReleaseProof, CaseTrace
- **Not found** as Jira / Forge / Marketplace / Codegeist products. Searches listed in the table. If these are other hackathon entries, they are not publicly indexed as of 2026-12-16.

### 2.9 Jama Connect
- VERIFIED (Jama blog/video page): suspect links: "Jama is actually going to identify everything downstream that has been impacted through the Suspect Link feature"; impact analysis finds everything directly and indirectly connected; "Improve verification coverage by seeing whether requirements have the expected downstream relationships."
- VERIFIED (solutions page): "AI-assisted change impact analysis", "Requirements coverage", "Traceability gap detection", V&V gap identification.
- Could not load: Jama support article on Trace View / Coverage Explorer / Impact Analysis (HTTP 403). Live Trace Explorer datasheet PDF was unreadable as text. Trace Score is UNCERTAIN (snippet only).
- Jira: Jama Connect Interchange plus Marketplace sync apps (e.g. https://marketplace.atlassian.com/apps/1234765/jama-integration-for-jira-bidirectional-sync, snippet only).
- Overlap: strong on REQ (verification coverage) and on "impact" vocabulary. Suspect links are change-propagation flags (what changed), not counterfactual evidence removal (what if this source were untrustworthy). Not Jira-native.

### 2.10 Codebeamer and Polarion
- Codebeamer VERIFIED: Propagate Suspects marks references SUSPECTED when either side changes; merge dialog or clear. Flag-after-change, no simulation.
- Polarion: only blog-level description of link-based impact tracing found; official suspect-link docs not found. UNCERTAIN.

### 2.11 Zephyr Scale, TestRail, AIO Tests
- All provide requirement-to-test coverage/traceability reports in or with Jira (sources in table; mostly snippets and community posts, UNCERTAIN on details). None described origin grouping, dedup or withdrawal simulation.

### 2.12 Vanta and Drata
- Vanta VERIFIED: "automated, continuous controls monitoring", hourly tests, "automatically gathers the evidence", "AI-generated code snippets" for remediation. Jira not named on that page.
- Drata VERIFIED: "Tests map directly to in-scope controls", pass/fail/error history, findings download, linked tickets. Jira ticket automation with findings report and remediation PDF (Drata updates page, via snippet).
- Overlap: high on continuous evidence-to-control evaluation and on remediation. A judge may say "this is Drata's control monitoring applied to test evidence." Neither page describes simulating loss of an integration/evidence source.

### 2.13 ASCE and Assurance 2.0
- ASCE VERIFIED: GSN v3, CAE/ASCAD, evidence linking, change-impact summaries, automated structure checks, "Traffic-light confidence indicators", link strength. Defeater support for GSN 3 and ASCAD 2.0 is in the ASCE 5.1 news item (snippet, https://adelard.com/news/asce-51-delivers-enhanced-functionality-support-for-gsn-v3-and-next-generation-assurance-case-design). No evidence-withdrawal simulation described. No Jira integration described (API on request).
- Assurance 2.0 VERIFIED (arXiv abstracts): defeaters and counterevidence must be identified and themselves defeated; eliminative argumentation; confidence from logical, probabilistic, dialectical and residual-risk views.
- Overlap: conceptually the strongest prior art for "what if this piece of evidence were defeated, which claims fall." ECHOLOCK's withdrawal of a whole origin is a mechanical, automatable special case of an undercutting defeater ("this source is untrustworthy").

### 2.14 SLSA and in-toto
- SLSA VERIFIED: `builder.id` is "intended to be the sole determiner of the SLSA Build level"; `metadata.invocationId` identifies a build run and "SHOULD be globally unique"; dependency and subject digests. Verification checks signatures, subject digest, and expectations against roots of trust. The verifying page does not discuss multiple independent builders; it notes Build L3 "does not cover compromise of the build platform itself."
- in-toto VERIFIED (spec section 4.3.1): "THRESHOLD must contain an integer value indicating how many pieces of link metadata must be provided to verify this step." Higher thresholds mean multiple functionaries perform the step and report the same results (example threshold 2 for a testing step, section 5.3.2).
- Overlap: SLSA gives ECHOLOCK its origin schema (namespace = builder.id, run = invocationId, digest). **in-toto's threshold is static k-of-n independent-functionary redundancy for a step**, which is the policy version of what ECHOLOCK measures counterfactually. A knowledgeable judge will say "in-toto already lets you require two independent functionaries for the test step."

### 2.15 Atlassian-native: Release Hub, deployment gating, Compass
- Release Hub / version page VERIFIED: work breakdown plus PRs, commits, builds, deployments, and warnings (e.g. done items with open PRs or unreviewed code).
- JSM deployment gating (snippets): pauses Bitbucket/Jenkins/GitHub deploys until a change request is approved; JSM Premium.
- Compass scorecards (snippets): weighted criteria, passing / needs attention / failing; Atlassian says scorecards and catalog are "moving to DX". Features page returned 404.
- Overlap: gating and scoring surfaces, no evidence provenance or counterfactuals.

### 2.16 Codegeist past winners
- Codegeist 2025 winners page VERIFIED: 21 apps listed (e.g. Secure Notes for Jira, Compliant Workflows for Jira, Immutable Ledger for Jira: Verifiable Audit). None is described as test-evidence, traceability or what-if simulation.
- Appsvio Test Management claimed as a Codegeist 2022 winner on Product Hunt only. UNCERTAIN, not confirmed on Atlassian's page.

### 2.17 Broad searches for direct equivalents
- "evidence withdrawal simulation", "evidence fault injection", "requirements coverage what-if remove test run", "test evidence single point of failure", Marketplace queries for SHA-256 test evidence and "single point of failure" tests: **no product found** that withdraws an evidence origin and recomputes requirement status. Closest hits were general essays on CI independence and assurance-case sensitivity papers (section 3).

---

## 3. Prior art for the math (all checked to exist)

Verified by DOI/arXiv lookup (OpenAlex/Crossref via reference-lookup tool) or by fetching the page.

**Counterfactual and database provenance**
1. Buneman, Khanna, Tan. "Why and Where: A Characterization of Data Provenance." ICDT 2001. DOI: 10.1007/3-540-44503-x_20. (verified)
2. Buneman, Khanna, Tan. "On propagation of deletions and annotations through views." PODS 2002. DOI: 10.1145/543613.543633. (verified) **Deletion propagation**: what source tuples must go to remove an output. ECHOLOCK runs the inverse direction (remove a source, see which outputs vanish).
3. Green, Karvounarakis, Tannen. "Provenance semirings." PODS 2007, pp. 31-40. DOI: 10.1145/1265530.1265535. (verified) Polynomial provenance lets you recompute a result under any source deletion by setting that variable to zero. This is exactly ECHOLOCK's withdrawal recomputation.
4. Chapman, Jagadish. "Why not?" SIGMOD 2009. DOI: 10.1145/1559845.1559901. (verified) Why-not provenance for missing answers (relevant to UNKNOWN/FAIL explanations).
5. Meliou, Gatterbauer, Moore, Suciu. "The Complexity of Causality and Responsibility for Query Answers and non-Answers." PVLDB 4(1):34-45, 2010. DOI: 10.14778/1880172.1880176. arXiv:1009.2021. (verified) Responsibility = 1/(1+size of minimal contingency set). ECHOLOCK's "an origin is critical for REQ-2" is a responsibility-1 counterfactual cause.
6. Halpern, Pearl. "Causes and Explanations: A Structural-Model Approach. Part I: Causes." BJPS 2005. DOI: 10.1093/bjps/axi147. (verified) Foundation for 5.

**Reliability / contingency analysis**
7. Vesely, Goldberg, Roberts, Haasl. *Fault Tree Handbook*, NUREG-0492, US NRC, January 1981. https://www.nrc.gov/reading-rm/doc-collections/nuregs/staff/sr0492/index.html (page exists per search; contents include "Determining the Minimal Cut Sets or Minimal Path Sets of a Fault Tree"). A size-1 minimal cut set is a single point of failure; ECHOLOCK's "worst single-origin blast radius" is a size-1 cut-set enumeration over origins. [Exact single-point-failure wording in the handbook not verified.]
8. NASA. *Fault Tree Handbook with Aerospace Applications*, 2002. https://extapps.ksc.nasa.gov/reliability/Documents/Fault_Tree_Handbook_with_Aerospace_Applications_August_2002.pdf (exists per search).
9. NERC. TPL-001-5.1 Transmission System Planning Performance Requirements. https://www.nerc.com/pa/Stand/Reliability%20Standards/TPL-001-5.1.pdf. P1 = single contingency (N-1). [Exact Table 1 wording not fetched.]

**Assurance cases, defeaters, confidence**
10. Bloomfield, Rushby. "Assurance 2.0: A Manifesto." arXiv:2004.10474 (v3, Jan 2021). (verified)
11. Bloomfield, Rushby. "Assessing Confidence with Assurance 2.0." arXiv:2205.04522 (v4). (verified)
12. Bloomfield, Netkachova, Rushby. "Defeaters and Eliminative Argumentation in Assurance 2.0." arXiv:2405.15800, May 2024. (verified)
13. Bloomfield, Rushby. "Confidence in Assurance 2.0 Cases." arXiv:2409.10665; DOI 10.1007/978-3-031-66676-6_1. (verified)
14. Denney, Pai, Habli. "Towards Measurement of Confidence in Safety Cases." NASA NTRS 20110016239, https://ntrs.nasa.gov/api/citations/20110016239/downloads/20110016239.pdf (exists per search; not fetched). Bayesian confidence over GSN; sensitivity analysis of confidence to evidence is established territory.

**Supply-chain provenance**
15. SLSA Provenance v1.0 and Verifying Artifacts (slsa.dev, URLs above). (fetched)
16. in-toto specification, threshold on steps (GitHub in-toto/docs, URL above). (fetched)

**What the prior art means for ECHOLOCK:** "remove a source, recompute which outputs lose support" is deletion propagation / provenance-polynomial evaluation. "Worst single source" is N-1 or size-1 minimal cut sets. "Require independent producers" is in-toto thresholds. The only new part is the **application and packaging**: test evidence attached to Jira requirements, with origin identity taken from recorded provenance.

---

## 4. Verdict on differentiation

### (1) Is there a direct equivalent (same mechanism, same place)?
**No direct equivalent found** as of 2026-12-16. I found no Jira/Forge app, Marketplace listing, Codegeist entry, ALM tool or GRC tool whose public material describes withdrawing a whole evidence origin and recomputing requirement status. Caveat: absence in marketing pages is not proof of absence in the product.

The **closest products by layer**:
- **TestWarden** (Forge, Marketplace): CI evidence ingestion, requirement traceability, verdicts, and an explicit "independent proof" pitch. It covers ING + REQ and the narrative. Missing: PROV grouping, DEDUP, WHATIF, METRIC.
- **Xray**: the requirement status model (OK/NOK/NOTRUN/UNKNOWN/UNCOVERED) with manual scoping by test plan / environment / version. 24,798 installs.
- **Release Readiness for Jira**: same buyer and read-only evidence-for-decision story; snapshot-bound decision records.
- **in-toto** (outside Jira): k-of-n independent functionary thresholds, the static policy form of N-1 evidence redundancy.
- **Jama Connect / Codebeamer**: suspect links and impact analysis (change propagation, not counterfactual withdrawal).

No pivot is forced. One option makes the claim harder to attack: **show ECHOLOCK as the measurement layer on top of Xray/TestWarden-style evidence.** In practice: ingest Xray Test Executions (or in-toto/SLSA attestations) as origins, and report "requirements that would fall if one origin were wrong." Then ECHOLOCK sits beside the incumbent instead of competing with it.

### (2) Weakest part of the claim: what a judge will say
- **"This is Xray coverage with a filter."** Xray already gives PASS/FAIL/UNKNOWN per requirement, and you can re-scope by test plan or environment. **Answer:** ECHOLOCK runs the sweep over every origin automatically, identifies origins by recorded provenance rather than Jira grouping, and collapses identical artifacts by digest. Show it with a demo where Xray says OK and ECHOLOCK shows that every OK hangs on one CI run.
- **"in-toto thresholds already enforce independent producers."** True, as policy. **Answer:** ECHOLOCK measures the redundancy that already exists and shows the blast radius per requirement, inside the tool where release decisions are made.
- **"Origin is self-declared, so the metric can be gamed."** One pipeline can emit two namespaces. N-1 resilience is only as honest as the provenance. This is the strongest technical attack. Without signed attestations (SLSA/in-toto), "independent" means "labelled differently."
- **"Who asked for this?"** The buyer pain (a release passes on one flaky or compromised run) needs a real example or user quote. None is in hand. [TO CONFIRM]
- **"One percentage hides detail."** Release Readiness for Jira deliberately ships "no readiness percentage". A judge may see the N-1 score as vanity unless it always appears next to the per-requirement breakdown.
- **"The math is old."** Already conceded. Do not let the pitch rest on the algorithm.

### (3) Claims to avoid
- "First / only / novel" for the algorithm, counterfactual provenance, N-1 or cut-set analysis (prior art in section 3).
- "First tool to detect single points of failure in test evidence." Not verifiable. Say "we found no Jira app that does this" with the search date.
- "Detects fraud / proves independence / verifies authenticity." Digest dedup only catches byte-identical copies. Namespaces are declared, not proven, unless signatures are verified. VerityLayer's own listing says "Structural presence does not establish authenticity", and the same holds for ECHOLOCK.
- "Replaces Xray / Jama / TestWarden" or "better than Xray coverage." No head-to-head data exists.
- "SLSA-compliant" or "in-toto verified" unless signatures are actually checked against roots of trust.
- "Compliance-ready / audit-certified" (no certification).
- Any quantified customer impact ("cuts release risk by X%") without data.
- Calling the score "confidence" or "assurance level." It is a structural redundancy measure over the evidence actually recorded, not a probability that the requirement holds.
