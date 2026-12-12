// Internal notifications only. Never emails contractors or homeowners.
//   notifyStaff -> office/leadership (PORTAL_NOTIFY_EMAILS): estimate approvals, exceptions
//   notifyCrew  -> labor force (PORTAL_LABOR_EMAILS, default Trevor): measurement needed, work assignment, schedule
// Off unless PORTAL_EMAILS_ON=true AND RESEND_API_KEY is set. Recipients must be on our own domains; anything else is dropped.
//   PORTAL_NOTIFY_FROM  optional sender, default "Peak 301 Pros Houston <portal@peakproshouston.com>"
//                       (that domain must be verified in Resend; until then use the already-verified GA sender)
import { SWITCH } from "./site.mts";

const INTERNAL = /@(roofer-craft\.com|roofercraft\.com|godawgsroofroof\.com|peakproshouston\.com|peakprosga\.com|peakprosusa\.com|peak301pros\.com)$/i;

const list = (v: string) => v.split(",").map((s) => s.trim()).filter((s) => INTERNAL.test(s));
export const staffRecipients = () => list(String(Netlify.env.get("PORTAL_NOTIFY_EMAILS") || ""));
export const crewRecipients = () => list(String(Netlify.env.get("PORTAL_LABOR_EMAILS") || "trevor@roofer-craft.com"));

async function send(to: string[], subject: string, text: string): Promise<boolean> {
  const key = Netlify.env.get("RESEND_API_KEY");
  if (!SWITCH.emails() || !key || !to.length) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: Netlify.env.get("PORTAL_NOTIFY_FROM") || "Peak 301 Pros Houston <portal@peakproshouston.com>", to, subject, text }),
  });
  if (!res.ok) console.error("notify failed", res.status, await res.text().catch(() => ""));
  return res.ok;
}

export const notifyStaff = (subject: string, text: string) => send(staffRecipients(), `[Houston] ${subject}`, text);
export const notifyCrew = (subject: string, text: string) => send(crewRecipients(), `[Houston] ${subject}`, text);
