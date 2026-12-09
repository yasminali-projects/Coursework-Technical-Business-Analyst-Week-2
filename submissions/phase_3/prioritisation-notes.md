# Smart-Recovery Portal — Phase 1 Backlog Prioritisation, Governance & Jira Link
https://tba-w2.atlassian.net/jira/software/projects/C27YPORTAL/boards/3?filter=&groupBy=none
## 1. Jira Board Link & Backlog Export
* **Jira Workspace / Board URL:** `[PASTE YOUR JIRA BOARD URL HERE]`
* **Backlog CSV Export:** `Jira.csv` (6 Epics, 19 User Stories: `P2P-1.1` through `P2P-4.6`)
* **Sign-Off Status:** Signed off by Operational Lead (Gareth Evans) and Product Management (Priya Nair); Conditional Sign-Off from Finance & Compliance Governance (Daniel Okoye) for prototype build pending Friday formal sign-off on `PROPOSED` Compliance thresholds and baseline vulnerability volume validation.

---

## 2. Story ID & Epic Numbering Key (BPMN-to-Jira Traceability)
Story IDs (`P2P-1.1` through `P2P-4.6`) preserve 1-to-1 traceability with the locked Phase 2 To-Be BPMN outcome clusters (`1.x` Access & Visibility, `2.x` Promise-to-Pay / Plan Journey, `3.x` Routing & Exceptions, `4.x` Audit, Reporting, Messaging & Batch Sync) mapped across the six functional Jira Epics:
* **Epic 1 — Access and verification (`C27YPORTAL-1`):** `P2P-1.1`, `P2P-1.3`
* **Epic 2 — Account visibility (`C27YPORTAL-2`):** `P2P-1.2`
* **Epic 3 — Promise-to-pay / Payment-plan journey (`C27YPORTAL-3`):** `P2P-2.1`, `P2P-2.2`, `P2P-2.3`, `P2P-2.4`, `P2P-2.5`
* **Epic 4 — Routing and exception handling (`C27YPORTAL-4`):** `P2P-3.1`, `P2P-3.2`, `P2P-3.3`, `P2P-3.4`, `P2P-3.5`
* **Epic 5 — Reporting and audit trail (`C27YPORTAL-5`):** `P2P-4.1`, `P2P-4.2`, `P2P-4.3`
* **Epic 6 — Non-functional needs and customer messaging (`C27YPORTAL-6`):** `P2P-4.4`, `P2P-4.5`, `P2P-4.6`

---

## 3. Prioritisation & Dependency Rationale (ROI, Workflow & Adoption Alignment)
Rather than ordering tickets purely by UI screen order, the Phase 1 backlog is prioritised across **High (`P1`)** and **Medium (`P2`)** tiers using four criteria: foundational governance/compliance gates, technical dependency order, verified ROI impact, and staff adoption risk mitigation:

1. **Foundational Governance, Duty-of-Care & Critical-Path Integrations (`P1 / High` — `P2P-4.1`, `P2P-1.1`, `P2P-1.3`, `P2P-3.1`, `P2P-3.2`, `P2P-4.6`):**
   * Immutable append-only audit logging (`P2P-4.1`), early-stage cohort eligibility filtering (`delinquency_stage = early` and `risk_flag = N`, `P2P-1.1`), full identity verification (`P2P-1.3`), and pre-/mid-portal Duty-of-Care routing (`P2P-3.1`, `P2P-3.2`) are sequenced first because Finance & Compliance security/non-overwrite rules and protection for vulnerable and excluded cohorts are non-negotiable launch gates.
   * `P2P-1.3` (external IDV provider + 20-year-old legacy attribute lookup) and `P2P-4.6` (asynchronous nightly legacy batch write-back) sit on the critical path due to legacy/external integration dependencies, while negative-ROI deep real-time legacy sync (`OPP-06`, £150k build / -50.5% Base ROI) is excluded from Phase 1.

2. **Core ROI Cash Drivers & Capital-Efficient Quick Wins (`P1 / High` — `P2P-4.4`, `P2P-1.2`, `P2P-2.1`–`P2P-2.5`, `P2P-4.5`):**
   * Once access and compliance gates exist, priority goes to the two initiatives generating the Phase 1 financial case: automated SMS/email reminders (`P2P-4.4`, `OPP-02`: £51.8k Year 1 cost, 7.6-month payback) paired with the bundled portal balance view (`P2P-1.2`, `OPP-01`), and online Promise-to-Pay / instalment plan selection (`P2P-2.1`–`P2P-2.5`, `OPP-05`: £2.50M risk-weighted Year 1 cash uplift, +503.4% Conservative ROI) plus instant digital receipts (`P2P-4.5`).
   * Together, these cut repeat balance-check calls (`[PP-01]`) and manual 3-source admin cross-checking (`[PP-03]`, 20.4% logged activity / 333.1 hrs) while enforcing Compliance affordability validation (`P2P-2.3`) and pre-commit hold re-validation (`P2P-2.4`) before confirmation (commit-then-confirm sequence; Phase 1 customers commit online and pay off-portal).

3. **Staff Adoption & Closed-Loop Operational Controls (`P1 / High` — `P2P-4.2`, `P2P-4.3`, `P2P-3.4`; `P2 / Medium` — `P2P-3.3`, `P2P-3.5`):**
   * Honest-cadence Queue Observability (`P2P-4.2`, separating **Live Portal Telemetry** including live `Overdue` and `SLA_Breached` escalations from **Nightly-Lagged Metrics** including `Broken_P2P`), closed-loop callback outcome write-back (`P2P-4.3`), and broken-P2P queue re-entry (`P2P-3.4`) are rated `P1` because ADKAR analysis showed representatives will bypass the portal and re-check spreadsheets (`[PP-06]`) without refresh-honest visibility and closed-loop case memory.
   * 24-hour abandonment recovery (`P2P-3.3`) and manual rep-initiated stacked-risk flagging (`P2P-3.5`, with auto-triggering parked for Phase 2 and a standard callback queue note as interim workaround if the 2-week build tightens) are rated `P2` as secondary enhancements once core routing (`P2P-3.1`) exists.

---

## 4. Proposed Compliance Thresholds & Explicit Sensitivity Baseline
* **Proposed Compliance Rule Thresholds (Labelled `"PROPOSED"` until Friday Compliance Sign-Off):**
  * *Cohort Eligibility (`P2P-1.1`):* `delinquency_stage = early` AND `risk_flag = N` (excluding high-balance specialist, hardship, vulnerability, complaints, and legal flags).
  * *P2P Date Window (`P2P-2.1` / `P2P-2.3`):* `PROPOSED` `<=30 days` from original due date (subject to Compliance sign-off); out-of-window dates route to `Ineligible_Plan`.
  * *Automated Instalment Rules (`P2P-2.2` / `P2P-2.3`):* `PROPOSED` `2–4 instalments` with a Compliance minimum instalment floor (subject to sign-off); non-compliant plans route to `Ineligible_Plan`.
  * *Vulnerability Escalation, Business Hours & Breach Rule (`P2P-2.4` / `P2P-3.2` / `P2P-4.2`):* `PRIORITY VULNERABILITY FLAG` (`Hardship_Vulnerability`) applies strictly to hardship/vulnerability self-declarations or mid-flow holds, routing into the **representative queue** (no separate specialist team in Phase 1; bespoke vulnerability-handling workflow rules remain parked for Phase 2) with an immediate alert (`Alert_Rep_TL_Queue`) to the on-duty Team Leader view and a **`PROPOSED` within-2-business-hours priority callback SLA** (`Mon–Fri 08:30–17:00`, excluding UK bank holidays; flags raised after `17:00` start the SLA clock at `08:30` next business day), subject to baseline volume data and Compliance sign-off. Any unworked item breaching the SLA window flags as `SLA_Breached` and escalates visibly to the **Team Leader view (`P2P-4.2`)**. Legal and complaint holds carry distinct codes (`Legal_Hold`, `Complaint_Hold`) without polluting vulnerability caseload counts.
* **Sensitivity & 24-Hour Batch Exposure Summary:**
  * *Addressable Pool:* £8.00M/month (£96.00M/year) baseline × `>=38.0%` eligible cohort = **£36.48M/year** (~£3.04M/month, or **~£99.9k/day** entering delinquency).
  * *£2.50M Cash Uplift Breakeven (`OPP-05` + `OPP-02`):* Target case assumes `>=40.0%` uptake (£14.59M/year adopter pool) and `2.5%–6.5%` lift. Against an implied Year 1 cost of ~£414k (consistent with `+503.4%` Conservative ROI), breakeven requires just **1.14% net recovery lift** across the £36.48M eligible pool—allowing uptake to fall from **40% down to ~6.6%** at target lift (or lift to drop by **>80%** at 40% uptake) before breakeven.
  * *Automated Reminders Breakeven (`OPP-02`):* £51.8k Year 1 cost / 7.6-month payback (~£6,816/month benefit) breaks even at **£51.8k incremental collections**—just **0.142% lift** on the £36.48M eligible cohort (~0.35% lift at 40% uptake).
  * *24-Hour Batch Lag Exposure:* Capped at a single day's eligible intake (**~£99.9k/day gross balance**) and mitigated mid-cycle via `P2P-2.4` (live pre-commit hold check) and `P2P-3.2` (in-portal hardship trigger). Nightly 24h batch cadence remains flagged as an unverified technical assumption.