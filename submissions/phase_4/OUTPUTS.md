# Phase 4 Outputs and Requirements Guide

A quick map of what was produced in Phase 4 (Rapid Prototype the Portal), what each requirement asks for, and where to see it. The detailed screen specification is in [README.md](README.md). This file is the short version for reviewers.

The prototype is titled "Smart Recovery Portal, Phase 1 Prototype" because it models Phase 1 of the Smart Recovery Portal. The `phase_4` folder name is only the coursework phase.

## 1. Outputs

| Required output | Where it is |
| :--- | :--- |
| A clickable HTML/CSS prototype of the portal | Open [index.html](index.html). Eight screens plus [styles.css](styles.css) and [app.js](app.js). No backend, no framework. |
| An annotation for every screen, as a code comment or a README entry | Both. Each screen has a comment header at the top of its file, a collapsed "Screen annotation" block at the bottom of the page, and an entry in [README.md](README.md) (Screen by Screen Flow and Story Map). |

## 2. Requirements checklist

| Requirement | Met? | Where to see it |
| :--- | :--- | :--- |
| Every minimum screen from Task 1 | Yes | Landing, identity verification, account summary (choose next action), promise to pay and instalment plan, confirmation, routed to representative. A collections queue screen is added for the Queue Observability story. See section 3. |
| A clickable main path from the landing page to the confirmation | Yes | See section 4. |
| At least one clickable exception path | Yes, eight | See section 5. |
| An annotation on each screen with story IDs, key data shown, the rule, the next step and the branch outcome | Yes | Open any page and expand "Screen annotation (reviewer only)" at the bottom. It has all six lines. The same four headings (story ID, key data, rule, next steps) are in each file's top comment. |
| Story IDs that exist in your backlog | Yes | Every ID on every screen exists in [../phase_3/Jira Backlog.csv](../phase_3/Jira%20Backlog.csv). All 19 stories (P2P-1.1 to P2P-4.6) appear on at least one screen. |
| Keep it simple (prototype, not product) | Yes | Fictional data, no real backend or login, and every demo only control is labelled and collapsed. |

## 3. The eight screens and their stories

| # | Screen | File | Stories on the screen |
| :--- | :--- | :--- | :--- |
| 1 | Landing page and role chooser | [index.html](index.html) | P2P-1.1, P2P-4.4, P2P-4.1, P2P-4.2 (staff route) |
| 2 | Identity verification | [verify-identity.html](verify-identity.html) | P2P-1.3, P2P-4.1 |
| 3 | Account summary and choose next action | [account-summary.html](account-summary.html) | P2P-1.2, P2P-3.2, P2P-3.3, P2P-4.1 |
| 4a | Promise to pay | [promise-to-pay.html](promise-to-pay.html) | P2P-2.1, P2P-2.3, P2P-2.4, P2P-4.1 |
| 4b | Instalment plan | [payment-plan.html](payment-plan.html) | P2P-2.2, P2P-2.3, P2P-2.4, P2P-4.1 |
| 5 | Confirmation and next steps | [confirmation.html](confirmation.html) | P2P-2.5, P2P-4.5, P2P-4.6, P2P-3.4, P2P-4.1 |
| 6 | Routed to representative | [routed-support.html](routed-support.html) | P2P-2.4, P2P-3.1, P2P-3.2, P2P-3.3, P2P-3.4, P2P-4.1 |
| 7 | Collections queue (staff view) | [queue-observability.html](queue-observability.html) | P2P-4.2, P2P-4.3, P2P-3.1, P2P-3.5, P2P-4.1 |

Each screen shows its story IDs in a pill beside the page title.

### Story reference (from the Jira backlog)

| ID | Story |
| :--- | :--- |
| P2P-1.1 | Filter eligible early-stage accounts |
| P2P-1.2 | View overdue balance and payment options |
| P2P-1.3 | Verify customer identity before portal access |
| P2P-2.1 | Select an online Promise-to-Pay date |
| P2P-2.2 | Select an automated instalment payment plan |
| P2P-2.3 | Validate commitment against Compliance affordability rules |
| P2P-2.4 | Re-validate account hold status before confirmation |
| P2P-2.5 | Confirm online commitment and update portal state |
| P2P-3.1 | Route excluded cohorts and fallout cases with context |
| P2P-3.2 | Intercept in-portal hardship and vulnerability self-declarations |
| P2P-3.3 | Recover or route abandoned sessions after 24 hours |
| P2P-3.4 | Re-queue broken Promises-to-Pay with prior commitment history |
| P2P-3.5 | Flag stacked-risk cases in queue for Team Leader review |
| P2P-4.1 | Record immutable append-only audit trail |
| P2P-4.2 | View honest-cadence Queue Observability and Channel Summary |
| P2P-4.3 | Write back closed-loop representative callback outcomes |
| P2P-4.4 | Send automated SMS and email payment reminders |
| P2P-4.5 | Send instant digital commitment receipt |
| P2P-4.6 | Queue asynchronous nightly legacy batch write-back |

## 4. How to open and walk the main path

**Open it.** Either double-click [index.html](index.html), or from inside this folder run `python3 -m http.server 8080` and open `http://localhost:8080/index.html`.

**Main path (customer Sarah Mitchell, the default).**

1. Landing page: choose **Customer (SMS/email link)**, then **Continue**.
2. Identity verification: **Verify and continue**. The balance has not been shown yet (P2P-1.3).
3. Account summary: the balance and due date appear. Choose **Promise to pay** or **Instalment plan**.
4. Promise to pay: pick a date within the next 30 days and a payment method, then submit. Or Instalment plan: pick 2, 3 or 4 instalments, then submit.
5. The two checks run (compliance rules, then live hold check) and the **Confirmation** screen appears with a reference, the agreed terms, payment instructions outside the portal and a receipt.

The happy path never lands on a representative screen unless an exception is triggered.

## 5. Exception paths

Open **Demo tools - reviewer only** at the top of any page, pick a demo customer, and walk the same steps. Picking a customer loads their details and restarts the session. **Reset session** starts fresh.

| Demo customer | Case | What triggers it | Ends on |
| :--- | :--- | :--- | :--- |
| Sarah Mitchell | Happy path | Follow section 4 | Confirmation |
| James Patel | Failed identity check | Reaching the identity screen | Routed to representative, `IDV_Failure` |
| Olivia Thompson | Ineligible plan | Submit the pre-filled out of window date, or any instalment plan below the minimum | Routed to representative, `Ineligible_Plan` |
| Mohammed Rahman | Hardship or vulnerability | Submit a commitment (mid flow hold), or use the hardship link on the account summary | Routed to representative, `Hardship_Vulnerability` with the priority flag |
| Emma Clarke | Mid flow legal hold | Submit a commitment | Routed to representative, `Legal_Hold` (no priority flag) |
| Liam O'Connor | Mid flow complaint hold | Submit a commitment | Routed to representative, `Complaint_Hold` (no priority flag) |
| Aisha Khan | Broken promise returns to the queue | Reaching the account summary | Routed to representative, `Broken_P2P` with the prior commitment |
| Tom Williams | Abandoned session (24 hours) | Reaching the account summary | Routed to representative, `Incomplete_Session` |
| George Bennett | Excluded cohort | Continue on the landing page | Routed to representative, `Excluded_Cohort` |

**See the representative's side.** On the routed screen, expand **Rep-Preview Panel (reviewer only)** to see the reason code, last step, prior commitment history, priority flag, SLA label and the audit trail. The customer view above it shows none of this. From the landing page, **Collections Staff view** opens the queue screen with live and nightly lagged metrics, a "Latest routed case" card and the callback outcome logger.

## 6. Scope guardrails (so nothing surprises a reviewer)

- **Phase 1 only.** Customers commit online and pay outside the portal. There is no card payment capture, no real login, and no new screens beyond the eight above.
- **Phase 2 items are placeholders only.** The automatic stacked-risk trigger is labelled Phase 2 and the manual flag is Phase 1. Card and part payments, duplicate check suppression and deep legacy sync are not built.
- **Proposed rules are labelled.** The 30 day promise window, 2 to 4 instalments, minimum instalment and the 2 business hour priority callback are marked **PROPOSED, Subject to Compliance Sign-Off**. The callback hours (Mon to Fri 08:30 to 17:00, excluding UK bank holidays) are marked **ASSUMED** and not yet confirmed.
- **Customer safe routed screen.** The customer view never shows the word "vulnerability", flags or reason codes. They appear only inside the collapsed reviewer panel.
- **Role chooser is navigation, not login.** In production representatives use the existing collections system.
- **Demo only content** (demo tools, the 24 hour simulator, the missed payment button, sample data) is labelled "Demo only" and collapsed by default.

## 7. How this was checked

Checked on 11 December 2026.

| Check | Result |
| :--- | :--- |
| Eight screens present and served | Pass |
| Every screen has a story ID pill, a code comment header and a six line annotation | Pass |
| Every story ID on screen exists in the Jira backlog, and all 19 stories are used | Pass |
| Titles and headings say "Phase 1 Prototype" and never "Phase 4" | Pass |
| Main path and exception path links resolve to existing files | Pass |

These were checked by reading the files, loading each page and running scripts, plus earlier read only reviews for scope and routing. A full manual click through of every demo customer in a browser is still worth doing before submission.
