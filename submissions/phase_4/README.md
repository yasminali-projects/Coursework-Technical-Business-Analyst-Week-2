# Smart-Recovery Portal — Phase 1 Rapid Prototype

> **Repository Folder Note:** Although stored in the `phase_4/` coursework folder, this prototype models **Phase 1 of the Smart-Recovery Portal** (matching the locked Phase 1 Scope, To-Be BPMN Workflow, and Jira Backlog `P2P-1.1`–`P2P-4.6`).
>
> **Prototype Scope Caution:** This is a low-fidelity, clickable HTML/CSS flow prototype with hard-coded sample data and zero backend—built strictly to validate journey sequence, business rules, and exception hand-offs.
>
> **Quick guide for reviewers:** [OUTPUTS.md](OUTPUTS.md) is a short companion to this README. It lists the required outputs, checks each Phase 4 requirement and shows where to see it, maps the screens to their Jira stories, and gives the click-through steps for the main path and the exception paths (including the demo customers). Start there for an easy overview, then use this README for the full screen-by-screen specification.

---

## 🎬 TASK 3 & TASK 4 REFINEMENTS (Prototype v1.1)

### Task 3 — Show the Flow (Main Happy Path + Visible Validations & Branch Logic)

✅ **Global Demo Scenario Switcher** (Sticky top navigation bar, Reviewer Mode):
- 🟢 **Happy Path** — Full eligible customer journey (early-stage, low-risk account)
- 🔴 **IDV Fail** — Identity verification exception → Routed to Representative with `IDV_Failure`
- 🟠 **Ineligible Plan** — P2P/Plan out-of-window or rule violation → Routed to Representative with `Ineligible_Plan`
- 🟡 **Hardship Hold** — Mid-flow hold interception (Hardship_Vulnerability + PRIORITY VULNERABILITY FLAG)
- 🟤 **Legal Hold** — Mid-flow legal/complaint hold (Legal_Hold or Complaint_Hold)
- ⚫ **Abandoned 24h** — Incomplete session with 1 recovery reminder + 24-hour timer simulation
- 🔄 **Reset Session** — Clear all sessionStorage for clean re-start

✅ **Per-Screen Validation Banners** displaying:
- Active gates (eligibility, IDV, compliance rules, hold-checks)
- Exact rule thresholds (e.g., "delinquency_stage=early AND risk_flag=N")
- Pass/fail criteria and next-step routing

✅ **Story ID Badges** on every screen header (inline, colored, right-aligned):
- Example: `Story: P2P-1.1 / P2P-4.4 / P2P-4.1`
- Links prototype screens 1-to-1 to Jira backlog for instant traceability

✅ **PROPOSED Compliance Labels** (red inline labels) on all unapproved thresholds:
- ≤30 days Promise-to-Pay window
- 2–4 instalments (minimum floor: typically ≥£100 per instalment)
- Within 2-business-hours priority callback SLA, only for cases carrying the `PRIORITY VULNERABILITY FLAG` (P2P-3.2 / P2P-2.4) — **PROPOSED — Subject to Compliance Sign-Off** (ASSUMED operating window: Mon–Fri 08:30–17:00, assumed hours — not yet confirmed)
- Label text: `PROPOSED — Subject to Compliance Sign-Off`

✅ **Phase 2 Placeholder Badges** (yellow inline labels) on deferred features:
- Stacked-Risk auto-trigger (P2P-3.5) marked `[Phase 2]` to show manual rep-initiated action in Phase 1, auto-trigger deferred
- Other Phase 2 auto-features marked similarly to prevent Phase 1 scope creep

✅ **Phase 1 Payment Boundary Reinforcement:**
- Confirmation screen (P2P-2.5) explicitly states: *"Commit online, pay off-portal"*
- NO online card capture, NO partial payment capture, NO payment processing in Phase 1
- All payments routed through off-portal channels (bank transfer, payment reference phone line)

### Task 4 — Interactive, Clickable Exception Handling Paths

✅ **Exception Path A — Failed Identity Verification (P2P-1.3 → P2P-3.1):**
- Triggerable from `verify-identity.html` via "IDV Fail" button in reviewer section
- Blocks balance/plan data exposure
- Logs `IDV_Failure` + last step reached (`verify-identity.html`)
- Displays fallback screen with representative contact options
- Pre-populated case in Representative Queue (P2P-3.1) with reason code visible in rep-preview panel (internal only, never shown to customer)

✅ **Exception Path B — Ineligible Payment-Plan / Out-of-Window P2P (P2P-2.3 → P2P-3.1):**
- Triggerable from `promise-to-pay.html` or `payment-plan.html` via scenario selector or "Simulate Ineligible Plan" button
- Blocks automated confirmation
- Triggers when:
  - P2P date > 30 days from original due date (exceeds `PROPOSED ≤30 days`)
  - Instalment plan < 2 or > 4 instalments (violates `PROPOSED 2–4` range)
  - Any instalment < minimum floor (typically £100, displayed with `PROPOSED` label)
- Logs `Ineligible_Plan` + attempted terms + last step reached
- Routes to routed-support.html (P2P-3.1) with attempted terms visible in rep-preview panel

✅ **Exception Path C — Hardship, Vulnerability & Mid-Flow Holds (P2P-3.2 / P2P-2.4 → P2P-3.1):**
- **In-Portal Hardship/Vulnerability Self-Declaration (P2P-3.2):**
  - Clicking persistent "Declare Financial Hardship / Request Human Support" button at any step
  - Closes automated plan flow cleanly
  - Tags with `PRIORITY VULNERABILITY FLAG` + `Hardship_Vulnerability` reason code (internal only)
  - Fires `Alert_Rep_TL_Queue` audit entry
  - Displays **SLA Callout** (PROPOSED within 2-business-hours for `PRIORITY VULNERABILITY FLAG` cases only; ASSUMED Mon–Fri 08:30–17:00, not yet confirmed; `SLA_Breached` escalation preview to Team Leader view, P2P-4.2)
  - Logs as immutable append-only audit entry (P2P-4.1)
  - Routes to routed-support.html with reassurance + callback confirmation
  
- **Mid-Flow Hold Interception (P2P-2.4):**
  - Simulated during pre-commit validation step
  - Separates three scenarios:
    1. **Hardship Hold** → `PRIORITY VULNERABILITY FLAG` + `Hardship_Vulnerability`
    2. **Legal Hold** → `Legal_Hold` (no PRIORITY flag)
    3. **Complaint Hold** → `Complaint_Hold` (no PRIORITY flag)
  - Each routes to routed-support.html with appropriate messaging (Customer-safe view + internal rep-preview)
  - Team Leader view escalations triggered for PRIORITY flags

✅ **Exception Path D — Abandoned Journey & 24-Hour Recovery/Routing (P2P-3.3 → P2P-3.1):**
- Triggerable via "Abandoned 24h" scenario selector or by exiting flow without confirmation
- Shows:
  1. Single automated recovery reminder dispatched (SMS/Email preference preserved)
  2. **Fast-Forward 24h Timer** simulator button to test timeout
  3. Upon timer expiry without confirmation, logs `Incomplete_Session` + last portal step reached
  4. Routes into Representative Queue (P2P-3.1) with full context (last step, reminder sent, timing metadata)
- Preserves callback opportunity for rep to contact customer

✅ **Closed-Loop Callback Outcomes (P2P-4.3):**
- Reps log callback result directly into queue observability view
- Four outcome types:
  1. **Resolved / Paid** → Case closed with full payment
  2. **New P2P / Plan Logged** → Customer committed to new schedule (loops back through validation)
  3. **Vulnerability / Specialist Hand-off** → Escalated to hardship/vulnerability specialist team
  4. **Still Open — Re-Queue** → Returns case to active queue with full context (last step, reason code, metadata)

---

## ✅ Navigation & Session Management

The prototype provides multiple ways for customers to return to the landing page or start a new session:

### **Customer-Facing Navigation Buttons**
- **Landing Page (index.html):** No exit button (customer already at start)
- **Verify Identity (verify-identity.html):** `"Back to Landing Page"` button clears session and returns to index.html
- **Account Summary (account-summary.html):** `"Exit & Return to Home"` button (in collapsible menu) clears session and returns to index.html
- **Promise-to-Pay (promise-to-pay.html):** `"Back to Account Summary"` button for user navigation control (preserves session)
- **Payment Plan (payment-plan.html):** `"Back to Account Summary"` button for user navigation control (preserves session)
- **Confirmation (confirmation.html):** `"Complete Session & Return to Home"` button clears session and returns to index.html
- **Routed-to-Support (routed-support.html):** `"Return to Home Page"` button clears session and returns to index.html

### **Reviewer/Demo Controls**
- **Yellow Demo Scenario Bar (top of all pages):** `"Reset Session"` button (always visible)
  - Clears all sessionStorage data
  - Shows confirmation dialog
  - Returns to index.html (landing page)
  - Accessible via console: `SmartRecoveryPortal.clearSession()`

### **Session Clearing Behavior**
- When customers click "Return to Home" / "Exit" / "Complete Session" buttons:
  - All sessionStorage data is cleared (customer data, audit trail, reason codes, demo scenario)
  - Session-scoped (browser close also clears data automatically)
  - No persistent customer data left behind
- When customers click "Back to Account Summary" buttons:
  - Session is preserved (customer can return to previous screen)
  - Useful for reviewing choices before commitment

### **Logout/Session Reset Audit Trail**
Every exit/logout action is logged to the append-only audit trail **before** session is cleared:
- Timestamp of exit
- Screen name (which screen customer exited from)
- Exit reason (e.g., "Customer returned to home", "Session completed and cleared")

---

## 3. Screen-by-Screen Flow & Story Map (Task 1 + Task 3-4)

### Screen 1: Landing Page, Role Chooser & Eligibility Gate
* **Related user story ID:** P2P-1.1 (Cohort Eligibility Gate), P2P-4.4 (SMS/Email Invite), P2P-4.1 (Audit Trail), P2P-4.2 (staff route target)
* **Key data shown:** Role chooser (Customer / Collections Staff), contact method selector (SMS/Email), eligibility-gate status message. No balance, risk flag, delinquency stage or reason code is shown to the customer before IDV (P2P-1.3); the sample account card is a collapsed, reviewer-only block.
* **Validation or business rule:** Eligibility gate: IF `delinquency_stage = early` AND `risk_flag = N` THEN eligible for self-service portal; ELSE Excluded_Cohort (never eligible). Reviewer toggle to test both paths. The role chooser is a navigation shortcut, not authentication: no password or login, and no new screens. In production reps use the existing collections system.
* **Next steps in the journey:** 
  - **Happy Path:** Customer → eligible (early-stage, low-risk) → verify-identity.html (P2P-1.3)
  - **Exception Path:** Excluded_Cohort → routed-support.html (P2P-3.1) with reason code + last step reached
  - **Staff route:** Collections Staff → queue-observability.html (P2P-4.2), reviewer / staff only

---

### Screen 2: Identity Verification (IDV) Gate
* **Related user story ID:** P2P-1.3 (Full IDV Gate), P2P-4.1 (Audit Trail)
* **Key data shown:** Legacy account attributes (name, DOB, postcode, account ref), external security questions (phone digits, pet name, pre-filled for demo), audit trail timestamp
* **Validation or business rule:** IF (legacy attributes valid AND external security checks pass) THEN IDV_Passed; ELSE IDV_Failure + route to representative. Full identity verification required before any balance or payment options are exposed. No retry loops in Phase 1 (parked for Phase 2).
* **Next steps in the journey:**
  - **Happy Path:** IDV_Passed → account-summary.html (P2P-1.2) to review balance and choose next action
  - **Exception Path (Reviewer-Triggered):** IDV_Failure → routed-support.html (P2P-3.1) with reason code IDV_Failure + last step reached (verify-identity.html)

---

### Screen 3: Account Summary & Choose Next Action
* **Related user story ID:** P2P-1.2 (Balance & Repayment Options), P2P-3.2 (Hardship Trigger), P2P-3.3 (Abandonment Tracking), P2P-4.1 (Audit Trail)
* **Key data shown:** Overdue balance (£420.00), original due date (15 Nov 2026), account reference, Phase 1 Boundary Notice ("Commit online, pay off-portal"), three self-service options (Promise-to-Pay, Instalment Plan, Hardship/Support), 24-hour abandonment timer simulator
* **Validation or business rule:** Always-visible hardship declaration trigger (P2P-3.2) on this and all subsequent customer screens. Abandonment timer (P2P-3.3) starts on account-summary entry; after 24 hours without confirmation, logs Incomplete_Session + routes to representative.
* **Next steps in the journey:**
  - **Promise-to-Pay Path:** Select → promise-to-pay.html (P2P-2.1) for single payment date commitment
  - **Instalment Plan Path:** Select → payment-plan.html (P2P-2.2) for structured repayment schedule
  - **Hardship Declared (P2P-3.2):** Click "Declare Hardship" → routed-support.html (P2P-3.1) with Hardship_Vulnerability + PRIORITY VULNERABILITY FLAG
  - **Abandoned >24h (P2P-3.3):** No action after 24h → routed-support.html (P2P-3.1) with Incomplete_Session + 1 recovery reminder already dispatched

---

### Screen 4a: Promise-to-Pay (P2P) Flow
* **Related user story ID:** P2P-2.1 (P2P Commitment Date Selection), P2P-2.3 (Compliance Affordability Validation), P2P-2.4 (Pre-Commit Hold Re-Validation), P2P-4.1 (Audit Trail)
* **Key data shown:** Overdue balance (£420.00), payment date picker (enforces `PROPOSED ≤30 days` with label), payment method selector (card/bank transfer — no actual capture in Phase 1), hold-check simulator (clean vs. hardship vs. legal/complaint)
* **Validation or business rule:** 
  - **Gate 1 (P2P-2.3):** IF payment date ≤ 30 days from original due date THEN proceeds; ELSE Ineligible_Plan → routed-support.html. All threshold values marked `PROPOSED — Subject to Compliance Sign-Off`.
  - **Gate 2 (P2P-2.4):** Live pre-commit hold re-validation checking for mid-cycle holds placed since nightly batch extract. Separates Hardship/Vulnerability holds (`PRIORITY VULNERABILITY FLAG`) from Legal/Complaint holds (no flag).
* **Next steps in the journey:**
  - **Happy Path (Pass Both Validations):** → confirmation.html (P2P-2.5) with commitment confirmed
  - **Exception: Out-of-Window (P2P-2.3 Fail):** → routed-support.html (P2P-3.1) with Ineligible_Plan + attempted date
  - **Exception: Mid-Flow Hardship Hold (P2P-2.4):** → routed-support.html (P2P-3.1) with Hardship_Vulnerability + PRIORITY VULNERABILITY FLAG
  - **Exception: Mid-Flow Legal/Complaint Hold (P2P-2.4):** → routed-support.html (P2P-3.1) with Legal_Hold or Complaint_Hold (no PRIORITY flag)

---

### Screen 4b: Instalment Payment-Plan Flow
* **Related user story ID:** P2P-2.2 (Instalment Plan Selection), P2P-2.3 (Compliance Affordability Validation), P2P-2.4 (Pre-Commit Hold Re-Validation), P2P-4.1 (Audit Trail)
* **Key data shown:** Overdue balance (£420.00), instalment selector (2–4 options with amounts, dates), minimum instalment floor (typically £100, marked `PROPOSED`), hold-check simulator (same as P2P screen)
* **Validation or business rule:**
  - **Gate 1 (P2P-2.3):** IF instalments 2–4 AND each instalment ≥ minimum floor THEN proceeds; ELSE Ineligible_Plan → routed-support.html. All threshold values marked `PROPOSED — Subject to Compliance Sign-Off`.
  - **Gate 2 (P2P-2.4):** Same hold-check as Promise-to-Pay screen (clean, hardship, legal, complaint).
* **Next steps in the journey:**
  - **Happy Path (Pass Both Validations):** → confirmation.html (P2P-2.5) with instalment schedule confirmed
  - **Exception: Ineligible Plan (P2P-2.3 Fail):** → routed-support.html (P2P-3.1) with Ineligible_Plan + attempted plan details
  - **Exception: Mid-Flow Hold (P2P-2.4):** Same as Promise-to-Pay screen (Hardship, Legal, Complaint routes)

---

### Screen 5: Confirmation & Next Steps
* **Related user story ID:** P2P-2.5 (Commit-Then-Confirm Outcome), P2P-4.5 (Instant SMS/Email Receipt), P2P-4.6 (Nightly Legacy Batch Write-Back), P2P-4.1 (Audit Trail)
* **Key data shown:** Confirmation reference `CONF-2026-9041` (fixed for the prototype), commitment type (P2P or Instalment), agreed amount(s), payment date(s), off-portal payment instructions (bank transfer, payment reference, phone line), instant SMS/email receipt confirmation preview (`P2P-4.5`), Phase 1 Boundary notice (online commit, off-portal pay), "queued for nightly batch write-back" badge (`P2P-4.6`). A collapsed **Demo only - simulate missed payment (Broken_P2P, P2P-3.4)** control sets `Broken_P2P` with the confirmed commitment as history and routes to routed-support.html.
* **Validation or business rule:** Phase 1 boundary strictly enforced: NO online card capture, NO partial payments, NO payment processing. All payments off-portal. Instant audit entry logged (P2P-4.1). Receipt pre-validated for dispatch (P2P-4.5). Case queued for nightly asynchronous write-back to legacy system (P2P-4.6).
* **Next steps in the journey:**
  - **Fulfilled:** Case closed with commitment recorded, callback scheduled, receipt sent
  - **Broken_P2P (Future):** If commitment unpaid past due date, case re-enters representative queue with prior history visible (non-happy-path, shown in queue-observability.html for future reference)

---

### Screen 6: Routed-to-Representative & Unsupported Case Page
* **Related user story ID:** P2P-2.4 (Pre-Commit Hold Check routing), P2P-3.1 (Representative Queue Entry), P2P-3.2 (Hardship Declaration Routing), P2P-3.3 (Abandonment Routing), P2P-3.4 (Callback Status Tracking), P2P-4.1 (Audit Trail)
* **Key data shown:**
  - **Customer-Facing View:** Calm, empathetic reassurance message; callback confirmation with ETA; contact details; NO vulnerability labels, NO internal flags, NO reason codes
  - **Reviewer-Only Rep-Preview Panel (Collapsed `<details>`, Internal Only):** Reason code (Excluded_Cohort, IDV_Failure, Hardship_Vulnerability, Ineligible_Plan, Incomplete_Session, Broken_P2P, Legal_Hold, Complaint_Hold), Last step reached, `PRIORITY VULNERABILITY FLAG` (if applicable, pulsing red), Prior commitment history (Broken_P2P cases), `Alert_Rep_TL_Queue` escalation metadata, SLA & escalation timestamps
* **Validation or business rule:** Duty of Care enforced: customer-facing view NEVER exposes internal metadata (vulnerability flags, reason codes, risk assessments). Reviewer-only rep-preview panel sandboxed in collapsed `<details>` element. SLA callout displays (PROPOSED within 2-business-hours, `PRIORITY VULNERABILITY FLAG` cases only; ASSUMED Mon–Fri 08:30–17:00, not yet confirmed, excluding UK bank holidays; post-17:00 flags start 08:30 next business day). `SLA_Breached` escalations preview to Team Leader view.
* **Next steps in the journey:**
  - Callback scheduled with customer
  - Rep reviews reason code + context from rep-preview panel
  - Rep initiates appropriate resolution (re-commitment, hardship support, legal review, etc.)
  - Callback outcome logged in queue-observability.html (Resolved/Paid, New P2P/Plan, Specialist Hand-off, Re-Queue)

---

### Screen 7: Smart-Recovery Portal — Phase 1 Prototype, collections queue (queue-observability.html)
* **Related user story ID:** P2P-4.2 (Live vs Nightly-Lagged Telemetry), P2P-4.3 (Callback Outcome Logging), P2P-3.1 (Pre-populated Rep Context), P2P-3.5 (Manual Stacked-Risk Flag; auto-trigger is a Phase 2 placeholder), P2P-4.1 (Audit Trail)
* **Key data shown:** "Latest routed case" card (customer, account ref, reason code, last step reached, `PRIORITY VULNERABILITY FLAG` + `Alert_Rep_TL_Queue` only when set, Broken P2P history, last 3 audit entries; never for `Legal_Hold` / `Complaint_Hold`); "Live Portal Telemetry (updates live)" tiles incl. live Overdue and `SLA_Breached` escalations to Team Leader; "Nightly-Lagged Metrics (last batch sync: timestamp)" incl. `Broken_P2P` and `Excluded_Cohort` aging; reason-code filters (`Excluded_Cohort`, `IDV_Failure`, `Hardship_Vulnerability`, `Ineligible_Plan`, `Legal_Hold`, `Complaint_Hold`, `Incomplete_Session`, `Broken_P2P`), PRIORITY VULNERABILITY FLAG filter, Stacked-Risk filter (Phase 2 Placeholder badge); manual Stacked-Risk flag (Phase 1) vs auto-trigger `[Phase 2]`; callback outcome logger (Resolved / Paid, New P2P / Plan Logged, Vulnerability / Specialist Hand-off, Still Open — Re-Queue).
* **Validation or business rule:** Live and nightly-lagged metrics are kept in separate headed sections so the 24-hour batch lag never reads as live; `Broken_P2P` sits only in the nightly section. The 2-business-hour callback SLA is labelled **PROPOSED — Subject to Compliance Sign-Off** (assumed hours — not yet confirmed; applies only to `PRIORITY VULNERABILITY FLAG` cases, P2P-3.2 / P2P-2.4; `SLA_Breached` escalation is P2P-4.2). The last nightly batch sync timestamp is shown as `10 Dec 2026, 02:00 UTC`; the page uses a wide container (`class="container wide"`). Reached through the role chooser, which is navigation, not authentication. Marked "Reviewer / Staff only - never shown to customers".
* **Next steps in the journey:** Rep reviews the latest routed case and queue, calls the customer, logs an outcome (Still Open — Re-Queue returns the case to the active queue with full context); "Switch role" returns to index.html. "Simulate Portal Activity" is demo-only and collapsed.

---

## Demo tools & demo customers (reviewer only)

Demo tools are collapsed under **"Demo tools - reviewer only"** on every page, and every demo-only block is labelled **"Demo only"**. They are not part of the customer or rep experience. Selecting a demo customer pre-loads sessionStorage so each journey can be shown quickly.

| Name | Account ref | Balance | Case type | Expected outcome (screen / reason code) |
|---|---|---|---|---|
| Sarah Mitchell | UK-C-2024-0847 | £420.00 | Happy path | Confirmation screen |
| James Patel | UK-C-2024-1123 | £310.50 | IDV failure | `IDV_Failure` |
| Olivia Thompson | UK-C-2024-1290 | £180.00 | Ineligible plan | `Ineligible_Plan` |
| Mohammed Rahman | UK-C-2024-1406 | £560.00 | Vulnerable customer | `Hardship_Vulnerability` + PRIORITY VULNERABILITY FLAG |
| Emma Clarke | UK-C-2024-1517 | £740.00 | Legal hold | `Legal_Hold` |
| Liam O'Connor | UK-C-2024-1632 | £295.00 | Complaint hold | `Complaint_Hold` |
| Aisha Khan | UK-C-2024-1745 | £390.00 | Previously broken P2P | `Broken_P2P` |
| Tom Williams | UK-C-2024-1858 | £265.00 | Abandoned session | `Incomplete_Session` |
| George Bennett | UK-C-2024-1960 | £1,850.00 | Outside Phase 1 cohort | `Excluded_Cohort` |

**How to open the prototype:** serve the `phase_4` folder (`python3 -m http.server 8080` from inside `phase_4`) and open `http://localhost:8080/index.html`, or just double-click `index.html`.

**Role chooser is navigation, not authentication.** There is no login; in production reps use the existing collections system.

**Scope guardrail:** Phase 1 only, stories P2P-1.1 to P2P-4.6. Phase 2 items (Stacked-Risk auto-trigger, online card/partial payment capture, duplicate-check suppression) are placeholders only.

---

## 4. Data Flow & Audit Trail (P2P-4.1)

All 8 screens implement **append-only audit trail logging**:
```javascript
// Example audit entry (en-GB timestamp format):
{
  timestamp: "09/12/2026 18:52:33",
  screen: "Landing Page (P2P-1.1)",
  action: "Contacted via SMS; passed cohort eligibility gate"
}
```

Audit trail preserved in `sessionStorage.auditTrail` (session-scoped, clears on browser close).

---

## 5. Exception Paths Quick Reference

| Exception | Trigger | Reason Code | Routes To | Visible in Rep-Preview |
| :--- | :--- | :--- | :--- | :--- |
| **Excluded Cohort** | index.html toggle OR delinquency_stage ≠ early OR risk_flag ≠ N | Excluded_Cohort | routed-support.html | ✓ Reason code, Last step reached |
| **IDV Fail** | verify-identity.html "IDV Fail" button OR failed external check | IDV_Failure | routed-support.html | ✓ Reason code, Last step reached (verify-identity.html) |
| **Ineligible Plan** | P2P > 30 days OR plan < 2 / > 4 OR instalment floor violated | Ineligible_Plan | routed-support.html | ✓ Reason code, Attempted terms, Last step reached |
| **Hardship Declared** | account-summary.html "Declare Hardship" button OR anytime in flow | Hardship_Vulnerability | routed-support.html | ✓ Reason code, **PRIORITY VULNERABILITY FLAG**, PROPOSED SLA 2h (flagged cases only), Last step reached |
| **Legal Hold** | Simulated mid-commit validation (promise-to-pay.html or payment-plan.html) | Legal_Hold | routed-support.html | ✓ Reason code, Last step reached (no PRIORITY flag) |
| **Complaint Hold** | Simulated mid-commit validation | Complaint_Hold | routed-support.html | ✓ Reason code, Last step reached (no PRIORITY flag) |
| **Incomplete Session** | "Abandoned 24h" scenario selector OR exit after 24h without confirmation | Incomplete_Session | routed-support.html | ✓ Reason code, Last step reached, Reminder already dispatched |
| **Broken_P2P** | (Future: post-confirmation, payment not received by due date) | Broken_P2P | queue-observability.html + routed-support.html | ✓ Reason code, Prior history visible, Nightly-lagged metrics |

---


---

## 1. Screen Inventory & Jira Story Traceability (Task 1)

| # | File Name | Screen Name | Mapped Jira Stories | Primary Purpose & Key Data Shown |
| :- | :--- | :--- | :--- | :--- |
| 1 | `index.html` | **Landing Page & Eligibility Gate** | `P2P-1.1`, `P2P-4.4`, `P2P-4.1` | Authenticated SMS/email portal entry (`delinquency_stage = early & risk_flag = N`); includes a reviewer toggle to test an excluded account (`Excluded_Cohort` → `routed-support.html`). |
| 2 | `verify-identity.html` | **Identity Verification (IDV)** | `P2P-1.3`, `P2P-4.1` | Full IDV gate (legacy attributes + external check) before exposing any balance; single pass/fail outcome (repeat retry loops parked for Phase 2) routing failures to `routed-support.html` with `IDV_Failure` + last step reached. |
| 3 | `account-summary.html` | **Account Summary & Choose Next Action** | `P2P-1.2`, `P2P-3.2`, `P2P-3.3`, `P2P-4.1` | Displays overdue balance (`£420.00`), original due date, account ref, and **Phase 1 Boundary Notice** (*"Commit online, pay off-portal"*). Offers **Promise-to-Pay**, **Instalment Plan**, an always-visible **Hardship / Support** option (`P2P-3.2`), and a **24h Abandonment Simulator** (`P2P-3.3`). |
| 4a | `promise-to-pay.html` | **Promise-to-Pay (P2P) Flow** | `P2P-2.1`, `P2P-2.3`, `P2P-2.4`, `P2P-4.1` | Single payment date picker enforcing **`PROPOSED <=30 days` (Subject to Compliance Sign-Off)** (`P2P-2.3` → `Ineligible_Plan`) and a pre-commit live hold-check simulator (`P2P-2.4`: clean pass vs. `Hardship_Vulnerability` vs. `Legal_Hold` / `Complaint_Hold`). |
| 4b | `payment-plan.html` | **Instalment Payment-Plan Flow** | `P2P-2.2`, `P2P-2.3`, `P2P-2.4`, `P2P-4.1` | Structured instalment selector enforcing **`PROPOSED 2–4 instalments` & minimum instalment floor (Subject to Compliance Sign-Off)** (`P2P-2.3` → `Ineligible_Plan`) plus the same pre-commit hold-check simulator (`P2P-2.4`). |
| 5 | `confirmation.html` | **Confirmation & Next Steps** | `P2P-2.5`, `P2P-4.5`, `P2P-4.6`, `P2P-4.1` | Commit-then-confirm outcome screen showing confirmation reference ID, agreed amount(s)/date(s), off-portal payment instructions, instant SMS/email receipt confirmation (`P2P-4.5`), append-only audit entry (`P2P-4.1`), and queued nightly batch write-back (`P2P-4.6`). |
| 6 | `routed-support.html` | **Routed-to-Representative & Unsupported Case Page** | `P2P-3.1`, `P2P-3.2`, `P2P-3.3`, `P2P-3.4`, `P2P-4.1` | **Customer-Facing View:** Shows only calm, empathetic reassurance, callback confirmation, and contact details—never exposing `"vulnerability"` labels, internal flags, or reason codes. **Reviewer-Only Rep-Preview Panel / Annotation:** Displays `Reason Code`, `Last Step Reached`, `Broken_P2P` prior commitment history, `PRIORITY VULNERABILITY FLAG` (`Alert_Rep_TL_Queue`), and the **`PROPOSED & ASSUMED` within-2-business-hours SLA (`Mon–Fri 08:30–17:00` assumed operating window, excluding UK bank holidays; post-`17:00` flags start `08:30` next business day — subject to baseline volume data & Compliance sign-off; `SLA_Breached` escalates to Team Leader view)**. |
| 7 | `queue-observability.html` | **Operational Queue Observability View** | `P2P-4.2`, `P2P-4.3`, `P2P-3.5`, `P2P-4.1` | Separates **Live Portal Telemetry** (portal P2Ps/plans, fallout codes, live `Overdue` [due date passed], live portal aging, and `SLA_Breached` Team Leader escalations) from **Nightly-Lagged Metrics** (explicit **last nightly batch sync timestamp**, `Excluded_Cohort` aging, `Broken_P2P` count & aging post-nightly reconciliation, verified P2P fulfilment, and channel resolution split). Includes the **Phase 1 manual rep-initiated `Stacked-Risk / Manager Intervention` flag action** (`P2P-3.5`, with **only auto-triggering labelled `[Phase 2]`**) and closed-loop callback outcome logging (`Resolved / Paid`, `New P2P / Plan Logged`, `Vulnerability / Specialist Hand-off`, and **`Still Open — Re-Queue`** returning the case back to the active queue with full context, `P2P-4.3`). |

---

## 2. End-to-End Screen Connection Map

```text
[SMS / Email Link: P2P-4.4]
        │
        ▼
1. index.html (Landing & Cohort Gate: P2P-1.1)
   ├── Ineligible (Excluded_Cohort) ──────────────────────► 6. routed-support.html
   └── Eligible (delinquency_stage=early & risk_flag=N)
        │
        ▼
2. verify-identity.html (Full IDV Gate: P2P-1.3)
   ├── Fail (IDV_Failure + Last Step) ────────────────────► 6. routed-support.html
   └── Pass (IDV_Passed)
        │
        ▼
3. account-summary.html (Balance & Next Action: P2P-1.2)
   ├── Declare Hardship / Support (P2P-3.2: Hardship_Vulnerability + PRIORITY VULNERABILITY FLAG) ──► 6. routed-support.html
   ├── Abandon >24h (P2P-3.3: 1 Reminder -> Incomplete_Session + Last Step) ─────────────────────► 6. routed-support.html
   ├── Select Promise-to-Pay ──► 4a. promise-to-pay.html (P2P-2.1) ──┐
   └── Select Instalment Plan ─► 4b. payment-plan.html (P2P-2.2) ────┴─► Validation & Pre-Commit Checks (P2P-2.3 & P2P-2.4)
                                                                          ├── Fail Rules (Ineligible_Plan) ────────────────────► 6. routed-support.html
                                                                          ├── Mid-Flow Hardship Hold (Hardship_Vulnerability) ─► 6. routed-support.html
                                                                          ├── Mid-Flow Legal/Complaint Hold (Legal/Complaint) ─► 6. routed-support.html
                                                                          └── Pass Both Checks
                                                                               │
                                                                               ▼
                                                                    5. confirmation.html (P2P-2.5, P2P-4.5, P2P-4.6)
                                                                       ├── Fulfilled (Commitment_Fulfilled) ──► End
                                                                       └── Unpaid Past Due Date (Broken_P2P + Prior History) ──► 6. routed-support.html / 7. queue-observability.html
                                                                                                                                     └── Callback Outcome (P2P-4.3):
                                                                                                                                         ├── Resolved / New Commitment ──► Closed
                                                                                                                                         └── Still Open — Re-Queue ─────► Active Queue