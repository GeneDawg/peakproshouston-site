// Houston (RooferCraft) settings for the Peak 301 referral automation.
// This site is a copy of the Georgia (GDRR) automation pointed at RooferCraft's OWN JobNimbus account.
// It never touches GDRR's JobNimbus: JOBNIMBUS_API_KEY on this Netlify site must be the RooferCraft key.
//
// Netlify environment variables (Site configuration > Environment variables). Secrets never go in this repo.
//   JOBNIMBUS_API_KEY       RooferCraft JobNimbus API key (Settings > API in the RooferCraft account)
//   PORTAL_WORKFLOW         JobNimbus job workflow for these jobs (default "Peak 301 Referral", same as GDRR)
//   PORTAL_USER_ADMIN       JobNimbus user id for office/review tasks (approve estimates, send invoices). Until the
//                           Houston GM has a JobNimbus seat this can be Trevor's id.
//   PORTAL_USER_LABOR       JobNimbus user id for the labor force (measurement + work-assignment tasks). Trevor for now.
//   PORTAL_LABOR_EMAILS     who gets the labor-force emails (default trevor@roofer-craft.com). Comma list, own domains only.
//   PORTAL_NOTIFY_EMAILS    office/leadership emails for estimate approvals (Gene, the Houston GM). Own domains only.
//   PORTAL_LABOR_PER_SQ     crew pay per square. Leave unset until the Houston crew rate is agreed: no rate is printed.
//
// Master switches. EVERYTHING IS OFF until these are set to "true", so nothing runs before a one-job test:
//   PORTAL_INTAKE_ON        website assignments create JobNimbus contacts/jobs/tasks
//   PORTAL_PIPELINE_ON      the 15-minute board mover (signed -> Scheduled, Completed -> invoice, paid -> closed)
//   PORTAL_EMAILS_ON        internal emails (labor force + office). Never emails contractors or homeowners.

export const SITE = {
  market: "Houston",
  brand: "Peak 301 Pros Houston",
  operator: Netlify.env.get("PORTAL_APPLICATOR_NAME") || "RooferCraft",
  formName: "PeakProsTX-Assignment",
  workflow: Netlify.env.get("PORTAL_WORKFLOW") || "Peak 301 Referral", // same name as GDRR so every operator account mirrors
  partnerContactType: Netlify.env.get("PORTAL_PARTNER_CONTACT_TYPE") || "Referral Partner", // contact workflow for contractors
  timeZone: "America/Chicago",
};

export const USERS = {
  admin: Netlify.env.get("PORTAL_USER_ADMIN") || "",
  labor: Netlify.env.get("PORTAL_USER_LABOR") || "",
};

const on = (name: string) => /^(true|1|yes|on)$/i.test(String(Netlify.env.get(name) || ""));
export const SWITCH = {
  intake: () => on("PORTAL_INTAKE_ON"),
  pipeline: () => on("PORTAL_PIPELINE_ON"),
  emails: () => on("PORTAL_EMAILS_ON"),
};

/** Crew pay per square, or null when not set (then no labor dollar figure is printed anywhere). */
export function laborPerSq(): number | null {
  const n = Number(Netlify.env.get("PORTAL_LABOR_PER_SQ") || 0);
  return n > 0 ? n : null;
}

/** JobNimbus task owners: only when a user id is configured (an empty owner would make JobNimbus reject the task). */
export const ownersOf = (id: string) => (id ? { owners: [{ id }] } : {});
