# Phase 1 Prototype — Stakeholder Walkthrough Messages

---

## 📧 MESSAGE 1: PRIYA NAIR (Product Manager)

**Subject:** Smart-Recovery Portal Phase 1 Prototype — Ready for Your Review

Hi Priya,

Attached is a screenshot of our Phase 1 prototype landing page. We've built a **fully clickable HTML/CSS prototype** that walks customers through the complete journey from eligibility through to commitment confirmation.

### ✅ What's Built — Your Backlog Delivered
- **Main Happy Path:** Customer enters → verifies identity → sees overdue balance → selects P2P date OR instalment plan → confirms online → gets instant receipt
- **8 Interactive Screens:** index.html → verify-identity → account-summary → promise-to-pay / payment-plan → confirmation → routed-support (exception) → queue-observability (rep view)
- **5 Clickable Exception Paths:** IDV failure, ineligible plan, hardship declaration, mid-flow holds, abandoned session (all route to representative queue with full context)
- **Off-Portal Payment Design:** Confirmation screen clearly states "Commit online, pay off-portal" with bank transfer & phone payment routes — no card capture in Phase 1 ✓
- **Persistent Hardship Trigger:** "Request Human Support" button on every screen, cleanly routes to representative with priority flag ✓

### 🎯 How You Can Test It
1. Open `/submissions/phase_4/index.html` in your browser
2. Click through the happy path with default inputs (all validations pass)
3. Use the **Demo Scenario bar** (yellow sticky bar at top) to trigger each exception:
   - "IDV Fail" → verify-identity screen shows failure flow
   - "Ineligible Plan" → plan validation rejects out-of-window selection
   - "Hardship" → routes to representative support
   - "Legal Hold" / "Complaint Hold" → separate exception handling
   - "Broken P2P Re-Entry" → shows prior commitment history
   - "Abandoned 24h" → tests re-queue logic

### 🔧 Ready for Your Feedback
**What would you change?** For each change, tell me:
1. **Which screen** (e.g., "account-summary.html")
2. **What behavior** (e.g., "Change the P2P date picker to show calendar instead of text input")
3. **Why** (e.g., "Easier for customers on mobile")

I'll patch it immediately — just reply with the scenario and I'll implement it.

Looking forward to your thoughts!

---

## 📧 MESSAGE 2: GARETH EVANS (Collections Team Leader)

**Subject:** Smart-Recovery Portal Phase 1 — Queue Observability & Rep Context Review

Hi Gareth,

Attached is a screenshot of our Phase 1 prototype landing page. We've built a **working prototype with a dedicated Collections crew view** so you can see how cases route to your team and what context each rep gets.

### ✅ What's Built — Your Operational Needs Met
- **Queue Observability Screen:** `queue-observability.html` shows:
  - **Live Portal Telemetry:** Live commitments, live Overdue (due date passed), fallout reason codes, queue aging, SLA breaches
  - **Nightly-Lagged Metrics:** Broken_P2P count/aging (post-nightly reconciliation), P2P fulfilment rate, channel split, batch sync timestamp
  - **Rep Callback Logger:** Track outcomes (Resolved/Paid, New P2P Logged, Vulnerability Hand-off, Still Open—Re-Queue)

- **8 Demo Scenarios (All Testable):**
  - Happy Path → goes straight to confirmation (never hits your queue on the main path ✓)
  - IDV Failure → queues with reason code `IDV_Failure` + last step reached
  - Ineligible Plan → queues with reason code `Ineligible_Plan` + attempted terms
  - Hardship Vulnerability → queues with PRIORITY flag `Alert_Rep_TL_Queue` + 2-hour SLA
  - Legal Hold / Complaint Hold → queues separately (no PRIORITY flag; not mixed with hardship)
  - Broken P2P Re-Entry → shows prior commitment history
  - Abandoned 24h → queues with reason code `Incomplete_Session`

- **Rep Preview Panel on routed-support.html:**
  - Reason code (exact match to 9-code set: Excluded_Cohort, IDV_Failure, Hardship_Vulnerability, Ineligible_Plan, Incomplete_Session, Broken_P2P, Legal_Hold, Complaint_Hold, Commitment_Fulfilled)
  - Last step reached (e.g., "Account Summary", "Plan Selection")
  - PRIORITY VULNERABILITY FLAG (pulsing red on hardship cases; hidden by default)
  - Append-only audit trail (every step logged immutably)
  - SLA label: PROPOSED within 2 business hours (Mon–Fri 08:30–17:00)
  - Prior P2P history (if applicable)

### 🎯 How You Can Test It
1. Open `/submissions/phase_4/index.html`
2. Click the **Demo Scenario bar** (yellow at top) → select each exception
3. Watch the flow route to `routed-support.html`
4. Click the **"⚠ Rep-Preview Panel"** (collapsed section) to see reason code, last step, audit trail, and PRIORITY flag
5. Click **"Queue Observability" link** to see the full rep queue telemetry view

### ✅ Hardship/Hold Separation Verified
- **Hardship Vulnerability:** Marked with PRIORITY flag → alert to Team Leader
- **Legal Hold / Complaint Hold:** No PRIORITY flag; separate branch; don't clog the hardship queue ✓

### 🔧 Ready for Your Feedback
**What would you change?** For each change, tell me:
1. **Which screen or scenario** (e.g., "queue-observability.html", "Hardship demo")
2. **What's missing or wrong** (e.g., "SLA label doesn't show escalation path to TL")
3. **Why** (e.g., "Reps need to know when to escalate")

I'll patch it immediately — just reply with the scenario and I'll implement it.

Your team's perspective is critical — let's iterate!

---

## 📧 MESSAGE 3: DANIEL OKOYE (Finance & Compliance Director)

**Subject:** Smart-Recovery Portal Phase 1 — Compliance Gates & Data Protection Review

Hi Daniel,

Attached is a screenshot of our Phase 1 prototype landing page. We've built a **prototype with strict compliance gates and customer data protection** so you can verify our governance model works in practice.

### ✅ What's Built — Your Duty of Care Requirements Met

**Compliance & Hold-Check Gates:**
- **P2P-1.3 (Identity Verification):** IDV gate BEFORE balance exposure ✓ (customer never sees overdue amount pre-IDV)
- **P2P-2.3 (Affordability Validation):** Pre-commitment hold-check gates both P2P and Plan flows; blocks automated confirmation if validation fails
- **P2P-2.4 (Pre-Commit Hold Re-Validation):** Live hold-status read separates:
  - **Hardship Holds:** Marked with `PRIORITY VULNERABILITY FLAG` + reason code `Hardship_Vulnerability` + SLA alert
  - **Legal / Complaint Holds:** No PRIORITY flag; routed separately; don't pollute vulnerability caseload
  - Result: Hardship cases NEVER reach automated confirmation screen

**PROPOSED Compliance Labels (All Thresholds Marked):**
- **P2P Window:** ≤ 30 days — labeled **"PROPOSED (Subject to Compliance Sign-Off)"** on promise-to-pay.html
- **Instalment Plan:** 2–4 instalments with minimum payment floor — labeled **"PROPOSED (Subject to Compliance Sign-Off)"** on payment-plan.html
- **Priority Callback SLA:** Within 2 business hours (Mon–Fri 08:30–17:00) — labeled **"PROPOSED (Subject to Compliance Sign-Off)"** on routed-support.html

**Customer Data Protection:**
- **Customer-Facing View (routed-support.html):**
  - Shows ONLY: Reassurance message, callback timing, contact details, support info
  - **Zero exposure** to reason codes, vulnerability flags, or internal metadata ✓
  
- **Rep-Preview Panel (Reviewer-Only, Collapsed by Default):**
  - Wrapped in `<details>` with warning: "⚠ This information is NEVER shown to the customer."
  - Contains: Reason code, last step, PRIORITY flag, audit trail, SLA, prior history
  - Rep sees full context; customer sees only reassurance ✓

**Append-Only Audit Trail (P2P-4.1):**
- Every screen appends immutable entry with: timestamp, screen name, action, outcome, reason code
- Displayed on rep-preview panel; never overwritten or deleted
- Supports compliance investigations & dispute resolution

### 🎯 How You Can Test Compliance Gates
1. Open `/submissions/phase_4/index.html`
2. **Happy Path (Default):** Click through with all validations passing → lands on confirmation screen (never on representative queue) ✓
3. **Test IDV Gate:** Use Demo Scenario "IDV Fail" → verify balance is NOT exposed; customer sees fallback screen only
4. **Test P2P Window:** Try selecting a date > 30 days → validation rejects it; logs `Ineligible_Plan` + attempted terms
5. **Test Hold-Check Logic:** Use Demo Scenarios "Hardship Hold" vs. "Legal Hold" vs. "Complaint Hold" → verify distinct routing & PRIORITY flag only on hardship
6. **Review Audit Trail:** Click rep-preview panel → inspect append-only entries (immutable; every step logged)

### ✅ Data Separation Verified
- **Customer view:** Calm, reassuring, contact info — zero risk
- **Rep view:** Reason code, last step, PRIORITY flag, SLA, audit trail — operational context
- **Finance/Compliance view:** Full audit trail + hold classification + SLA tracking

### 🔧 Ready for Your Feedback
**What would you change?** For each change, tell me:
1. **Which compliance gate or label** (e.g., "PROPOSED thresholds", "hold-check logic", "audit trail")
2. **What's missing or non-compliant** (e.g., "SLA doesn't specify escalation to TL if breached")
3. **Why** (e.g., "FCA guidance requires documented escalation path")

I'll patch it immediately — just reply with the scenario and I'll implement it.

Your sign-off is critical for Phase 1 release — let's ensure we meet all governance requirements.

---

## 🎯 IMPLEMENTATION TRACKER

Use this table to log feedback and track fixes:

| Stakeholder | Date | Feedback | File(s) Affected | Status |
|-------------|------|----------|------------------|--------|
| Priya Nair | | | | |
| Gareth Evans | | | | |
| Daniel Okoye | | | | |

For each piece of feedback:
- Reply to the message with the specific change
- I'll implement in `submissions/phase_4/` immediately
- Confirm the fix with a screenshot or test walkthrough
- Mark as ✅ Done

---
