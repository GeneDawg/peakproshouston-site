# Peak 301 Pros Houston — RooferCraft referral automation

This site runs the same Peak 301 referral-partner automation as peakprosga.com (GDRR), pointed at
**RooferCraft's own JobNimbus account**. It never reads or writes GDRR's JobNimbus.

## What happens on each assignment (once switched on)
1. A signed-in partner submits the job form on /login.html (form `PeakProsTX-Assignment`; a copy still emails assignment@peakprosusa.com).
2. In RooferCraft JobNimbus: the contractor is the job's main contact; a job is created in workflow
   **Peak 301 Referral**, status **Assigned**. The homeowner is added as a related contact only when the contractor ticked the consent box.
3. **Measurement notice**: task "Measure roof - …" assigned to the labor user + email to Trevor.
4. **Notice of work assignment**: task "Crew: work assignment - …" assigned to the labor user + email to Trevor.
5. When the squares are on the Measurements tab (or the EagleView email arrives), the estimate is drafted
   (one line, Peak 301 at the partner rate) and the office gets an APPROVE task. Nothing goes to the contractor until a person sends it.
6. Contractor signs → job moves to **Scheduled**, crew gets a "schedule it" task + email.
7. Photos uploaded → office task to review and move to **Job Completed** → invoice created (pay link) → office task to send it.
8. Paid → **Paid & Closed**, warranty unlocks in the partner dashboard (certified contractor on the warranty: RooferCraft).

Sign-in without a valid partner session still creates the job, marked "CHECK -" with a placeholder contact, for the office to fix.

## JobNimbus (RooferCraft account) setup
- Job workflow **Peak 301 Referral** with statuses: Assigned, Estimate Sent, Scheduled, Crew En Route, Delayed, Job Completed, Invoiced, Paid & Closed.
- Price list item **Peak 301 Roof Rejuvenation** (SQ) at the partner rate; optional Roof Wash and Shingle Tune Up items.
- Estimate layout **Peak 301 Only** (Texas terms; see legal note below).
- Job field **Homeowner Text Consent** (Yes/No).
- Contact workflow **Referral Partner** with stages: Prospect, Contacted, Call Booked, Approved, Onboarding, Active, Producing, Inactive. One contact per partner company.

## Netlify environment variables (Site configuration > Environment variables) — secrets never go in this repo
| Variable | Value |
|---|---|
| JOBNIMBUS_API_KEY | RooferCraft JobNimbus API key |
| PORTAL_SESSION_SECRET | long random string |
| PORTAL_ADMIN_CODE | Houston office admin code (pattern TX-Peak21) |
| PORTAL_ACCOUNTS | partner list JSON: [{key,name,prefix,contact,code,emailDomains}] |
| PORTAL_USER_LABOR | JobNimbus user id of Trevor (labor force for now) |
| PORTAL_USER_ADMIN | JobNimbus user id for office tasks (Trevor until the Houston GM has a seat) |
| PORTAL_LABOR_EMAILS | trevor@roofer-craft.com (default) — add the crew lead later |
| PORTAL_NOTIFY_EMAILS | office emails for estimate approvals (Gene, Houston GM) |
| RESEND_API_KEY / PORTAL_NOTIFY_FROM | email sending (internal only) |
| PORTAL_LABOR_PER_SQ | Houston crew rate per square — leave unset until agreed |
| PORTAL_NATIONAL_CODE | same national read-only code as the other state sites |

## Switches — all OFF by default
| Switch | Turns on |
|---|---|
| PORTAL_INTAKE_ON=true | form → JobNimbus contact/job/tasks |
| PORTAL_EMAILS_ON=true | internal emails (Trevor, office). Never contractors or homeowners. |
| PORTAL_PIPELINE_ON=true | 15-minute board mover (signed → Scheduled, completed → invoice, paid → closed) |
| PORTAL_AUTOESTIMATE_ON=true | draft estimate from the Measurements tab squares |
| PORTAL_EV_INBOUND_ON=true | draft estimate from forwarded EagleView emails |

Test order: intake ON → submit one TEST job as admin → check JobNimbus → emails ON → pipeline ON.

## Legal note
The partner agreement and estimate terms were written for Georgia. Governing law is set to Texas here, but the Texas
lien and payment terms need review before Houston partners sign.
