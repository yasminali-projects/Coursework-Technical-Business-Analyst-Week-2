# Phase 5: Executive Briefing, Smart Recovery Portal (Phase 1)

State of the Product briefing for Legacy Trust. It asks senior stakeholders to approve Phase 1 of the Smart Recovery Portal and a two week build, and explains why now.

## Outputs

| Output | Where |
| :--- | :--- |
| Slide deck (10 slides) | [Open the deck in Google Slides](https://docs.google.com/presentation/d/1K4VTmwG6gqFv8GrwspkL_skeZSu-jGJ9NLvmBbwfDKM/edit?usp=sharing) |
| Speaker notes for every slide | [Speaker notes](#speaker-notes) below |
| Recording of the briefing | [Recording (mp4)](Recording%20Dec%2011,%202026%20-%2012_27%20PM.mp4) |

The prototype shown in the briefing is in [`../phase_4/`](../phase_4/index.html).

## Requirements check

| Requirement | Where it is met |
| :--- | :--- |
| The recommendation on slide 1 | Slide 1 is the title slide and states the decision requested (approve Phase 1 and a two week build). The full recommendation, covering what Phase 1 includes, why now and why credible, is slide 2. |
| Supporting slides grouped into a few clear arguments | Slides 3 to 4 (why act now), 5 to 6 (value and scope), 7 to 9 (how it works, readiness, adoption risks). |
| Scope and exclusions, with the reason for the size | Slide 6, plus the "not in this release" strip on slide 2. |
| Numbers that trace back to earlier outputs | See [Where the numbers come from](#where-the-numbers-come-from). |
| Main adoption risks and how Phase 1 handles them | Slide 9, with the callback and spend controls on slides 7 and 10. |
| A last slide with a specific ask and the next step | Slide 10. |

## Slide by slide

| # | Slide | One message |
| :--- | :--- | :--- |
| 1 | Title | We need a funding decision on Phase 1 and a two week build. |
| 2 | Our recommendation: approve Phase 1 now | Early stage, low risk customers get reminders, a private balance view and online promise to pay or instalment plans, with identity checks, a hold check, an audit trail and a staff queue view. Card payments, duplicate check automation and deep legacy sync wait. |
| 3 | Why this matters now | £8.00M a month is recovered and about 15% leaks away. Staff repeat checks, customers call repeatedly and managers see stuck work only at month end. |
| 4 | What discovery found | 20.4% of logged activity is duplicate cross checking (233.1 hours), 14.8% of logs have no follow up date, 19.5% of accounts await follow up, and status appears in 19 variants. |
| 5 | The value case | Costed floor £201,250 for Year 1. Four launch gates are not yet sized (assumed £327,750 to £690,000), so the all in range is £529,000 to £891,250. Cohort only benefit is the headline, with the Conservative case shown. |
| 6 | Phase 1 scope: in and out | A small release on purpose. Customers commit online and pay outside the portal. Each exclusion has a stated reason. |
| 7 | How it works, and when it cannot | The journey, the main exception to a representative with context, and a proposed priority callback on assumed hours. |
| 8 | Ready to build | 6 epics, 19 stories (17 high priority), an 8 screen clickable prototype, and four dependencies that start in Week 1. |
| 9 | Adoption risks and how we reduce them | Staff trust, customer drop off and compliance risk, each with a named mitigation. |
| 10 | Our ask | Approve the scope and build, the costed £201,250 and the proposed rules. Spend on the gates is released only after the Finance & Compliance Director approves the estimate. |

## Where the numbers come from

| Figure | Source |
| :--- | :--- |
| £8.00M a month, about 15% leakage | Phase 1 scope document (`../phase_1/phase_1.md`) and the Week 1 ROI model baseline. Finance assumption, low confidence. |
| 20.4% duplicate cross checking, 233.1 hours, 14.8% no follow up date, 19.5% awaiting follow up, 19 status variants, 63 blank, 3,246 accounts, 9,890 logs | Week 1 discovery ROI model, Baseline sheet. |
| £51,750 reminders, £51,750 balance view, £97,750 online plans (£201,250 total) | Week 1 ROI model, Year 1 cost per opportunity (build plus 15% running cost). |
| £327,750 to £690,000 for the four gates, £529,000 to £891,250 all in | Derived and labelled ASSUMED. Identity is treated as high complexity (£172,500 Year 1). The hold check, audit trail and queue view are each treated as low to high (£51,750 to £172,500). Bands come from the ROI model's complexity costs plus 15% running cost. These are not engineering estimates. |
| Cohort benefit £948k (Base) and £168k (Conservative), roughly +6% to +79% and -81% to -68% | Derived. 38% of the model's cash uplift only (Base £2,496,000, Conservative £441,000). Staff time value is excluded. Eligible cohort share is assumption A-01 (38%). |
| Whole baseline £2.63M (Base) and £521k (Conservative) | Sum of the model's total benefit for reminders, balance view and online plans. Shown only as an upper bound. |
| Card payments +2.6% Base ROI, deep legacy sync -50.5% Base ROI on a £150k build | Week 1 ROI model, Calculations and Summary sheets. |
| 6 epics, 19 stories, 17 high priority | `../phase_3/Jira Backlog.csv` (stories P2P-1.1 to P2P-4.6). |
| 8 screen prototype that uses all 19 stories | `../phase_4/README.md`. |

**Corrections applied.** The deck uses the ROI model figures. Earlier Phase 1 and Phase 2 documents quote 333.1 hours, 14.6% missing follow up dates and a +503.4% Conservative ROI. The model gives 233.1 hours, 14.8% and +372.0% for online plans. The earlier ~£414k Year 1 cost and +503.4% were back solved from ROI, could not be reproduced from the model, and are not used.

## Key decisions and why

- **Small scope.** Early stage, low risk accounts only, because that is where self service is most likely to work and hardship, complaint and legal customers need a person.
- **Commit online, pay outside the portal.** Card and part payment capture barely breaks even (+2.6% Base ROI) and adds payment gateway risk.
- **Deep legacy sync excluded.** It returns -50.5% Base ROI on a £150k build. A nightly batch and a live hold check do the job more cheaply.
- **Cohort only benefit as the headline.** The whole baseline figure applies the uplift to accounts Phase 1 will never touch.
- **Spend control on the four gates.** They are launch gates but not yet sized, so spend is released only after the Finance & Compliance Director approves the estimate, needed within 5 working days of executive approval. If that date is missed, spend and go live are held.
- **Callback is a proposed target.** A 2 business hour priority callback for vulnerable customers, on assumed hours (Mon to Fri 08:30 to 17:00, excluding UK bank holidays) not yet confirmed by the Collections Team Leader. No staffing spend or commitment until volumes and hours are confirmed. Rep staffing is not costed in the ROI model.

## Open items

- Engineering sizing of the four launch gates (identity, hold check, audit trail, queue view) has no committed date.
- The Collections Team Leader has not yet confirmed the callback hours or staffing.
- Other backlog stories, for example the nightly batch write back, may also need costing.

## Speaker notes

Target delivery is about 7 minutes. Each block below is the script for one slide.

### Slide 1

Good morning, and thank you for your time. I'm Yasmin, the business analyst on the Smart Recovery project. Over the past few weeks I've worked with Priya, Gareth and Daniel to scope Phase 1, design the workflow, write the backlog and build the prototype you'll see today.

We need a funding decision from you this morning. That's approval of Phase 1 of Smart Recovery, and a two week build. I'll start with the recommendation, then give you the evidence. And I'll be clear about what we don't yet know.

### Slide 2

So here's the recommendation, and the decision I'm asking for. Approve Phase 1 and a two week build.

Phase 1 gives early stage, low risk customers a simple, private way to deal with an overdue balance. They get a reminder. They can see what they owe. And they can choose an online promise to pay or an instalment plan. Around that, we've built in the controls we can't do without. Identity checks. A safety check before anything is confirmed. An audit trail that is never overwritten. And a queue view for the collections team.

We've kept it this small for two reasons. A narrow release is one we can actually deliver in two weeks. And it targets the customers most likely to use self service. Card payments, duplicate check automation and deep legacy sync all wait, and I'll explain why in a moment.

### Slide 3

So, why now? We recover around eight million pounds a month, and about fifteen per cent of that leaks away. Now, those are finance assumptions, and our confidence in them is low, so I'd rather say that than present them as fact.

What isn't in doubt is what's happening day to day. Staff keep rechecking the same accounts. Customers ring up to three times just to find out one balance. And managers only see stuck work at the end of the month, when it's too late to fix.

### Slide 4

We trust that picture because it's measured. In our discovery sample, just over three thousand accounts, twenty point four per cent of logged activity was people cross checking the same information. That's 233 hours. Nearly fifteen per cent of logs have no follow up date, and almost one in five accounts is waiting for one. Account status shows up in nineteen different versions, with 63 left blank.

Each Phase 1 feature answers one of these problems, so nothing in the scope is there for its own sake.

### Slide 5

Now let's talk about the money, and I'll include the downside. What we've costed so far is two hundred and one thousand, two hundred and fifty pounds for year one. That covers reminders, the balance view and online plans. The balance view is in there as the entry screen, because on its own it loses money.

Four launch gates aren't sized yet. Those are identity, the hold check, the audit trail and the queue view. Our assumed range for them, built from our finance cost bands, is £327,750 to £690,000. That puts the all in year one cost between £529,000 and £891,000.

We've made the cohort benefit the headline. The bigger whole baseline figure applies the uplift to accounts Phase 1 will never touch. On the cohort, the Base case benefit is about £948 thousand. That's roughly plus 6 to plus 79 per cent against that cost. In the Conservative case it's about £168 thousand, which doesn't cover the cost. We're showing you that deliberately. And remember, benefit inputs are low confidence, and the compliance value of the gates isn't counted.

### Slide 6

The scope is small on purpose, and every exclusion has a reason.

We limit it to early stage, low risk accounts, because that's where self service is most likely to work. Customers in hardship, complaint or legal situations need a person, not an automated plan. And customers commit online and pay outside the portal.

Card payments are out. They barely break even, at plus 2.6 per cent in the Base case, and they add payment gateway risk. Deep legacy sync is out too. It returns minus 50.5 per cent on a £150 thousand build, and a nightly batch plus a live hold check do the job more cheaply. Duplicate checks wait because their benefit is staff time, not cash. And the rules on this slide are proposed, pending Compliance sign off.

### Slide 7

Here's how it works, and why we built it this way.

The customer verifies who they are before they see any balance. That's our security standard. They choose a date or a plan, and it's checked against Compliance rules. Then a live hold check runs. We need that because our nightly data can be a day old, and a hardship, complaint or legal hold placed since then must stop an automatic confirmation. If everything's clear, they get a confirmation and a receipt.

When it can't be automatic, nothing is lost. If a customer asks for help, or is flagged as vulnerable, a representative gets the reason, the last step reached and the history. So nobody starts from a blank page. A failed identity check, an ineligible plan, an abandoned session or a missed payment all go the same way. Legal and complaint holds go to the same queue, but without the priority flag, so vulnerability reporting stays clean.

We're proposing a callback within two business hours for vulnerable customers. The hours are assumed, and the Collections Team Leader hasn't confirmed them. That's because a two hour target is a commitment. The first time a vulnerable customer waits longer, it becomes a compliance issue. So if it isn't confirmed within five working days, it stays proposed, and that part of go live is held.

### Slide 8

Is it buildable? We think so. There are six epics and nineteen stories, seventeen of them high priority, and an eight screen clickable prototype that uses every one. We built it to check that the backlog and the workflow hold together in practice.

The risk to two weeks isn't the number of stories. It's four dependencies. The identity provider, Compliance sign off on the rules, the messaging gateway and the legacy batch interface. That's why all four start in Week 1, alongside the build.

One honest caveat. The prototype simulates identity, holds and messaging. So it proves the journey, not those integrations.

### Slide 9

Now, adoption. The biggest risk is our own staff. If they can't see what the portal did, they'll go back to their spreadsheets. So the queue shows live and overnight figures separately, and every callback outcome is written back, so finished cases stop ageing.

Customers might drop off, so the steps are clear, they get an instant receipt, and one reminder if they leave partway through. And on compliance, rules stay labelled as proposed until they're signed off, and a late callback escalates to the Team Leader view, rather than sitting unseen.

### Slide 10

So, here's the ask. Please approve three things. The Phase 1 scope and the two week build. The costed £201,250. And Compliance sign off on the proposed rules and the assumed callback hours.

I've structured this in two steps on purpose. The four gates are launch gates, but they aren't sized yet, so we shouldn't commit money we can't defend. Priya Nair owns the sizing, and we need it within five working days of your approval. Spend on the gates is released only once the Finance and Compliance Director approves the estimate. If that date is missed, spend and go live are held.

Callback staffing isn't costed either, so we won't fund a service level we can't yet staff. There's no staffing spend or commitment until the Collections Team Leader confirms volumes and hours.

If you approve today, sizing and the four dependencies start in Week 1. The build follows. And at the end of Week 2 we hold a review gate and report real uptake against our forty per cent assumption.

Thank you. I'm happy to take questions.
