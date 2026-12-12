import { accounts, sessionFromToken } from "../lib/portal.mts";
import { createFromAssignment } from "../lib/intake.mts";
import { getAck } from "../lib/agreement.mts";
import { SITE, SWITCH } from "../lib/site.mts";

// Runs automatically every time a Netlify form on this site is submitted (Netlify signs these events).
// Only the contractor assignment form creates JobNimbus records.
// The form carries the partner's signed-in session (partner_token). A valid partner session decides which
// contractor the job belongs to. Without one, the job is still created so no lead is lost, but it is marked
// "CHECK -" and left unattached for the Houston office to confirm.
// OFF until PORTAL_INTAKE_ON=true (Netlify still keeps every submission and emails it to assignment@ as before).
export default async (req: Request) => {
  const body = await req.json().catch(() => null);
  const p = body?.payload;
  if (!p || p.form_name !== SITE.formName) return new Response("ignored");
  if (!SWITCH.intake()) return new Response("intake turned off (set PORTAL_INTAKE_ON=true)");
  const data = { ...(p.data || {}) };
  const token = String(data.partner_token || "");
  delete data.partner_token;
  const session = token ? sessionFromToken(token) : null;
  try {
    let result;
    const accepted = session?.role === "partner" && session.key ? !!(await getAck(session.key)) : false;
    if (session?.role === "partner" && !accepted) console.log("assignment from a partner who has not accepted the agreement", session.key);
    if (session?.role === "partner" && accepted) {
      const account = accounts().find((a) => a.key === session.key) || null;
      result = await createFromAssignment(data, { account });
    } else if (session?.role === "admin") {
      result = await createFromAssignment(data); // Houston office entering a job: match by company/email
    } else {
      result = await createFromAssignment(data, { unverified: true });
    }
    console.log("assignment created in JobNimbus", JSON.stringify({ ...result, verified: !!session }));
    return new Response("ok");
  } catch (e) {
    console.error("assignment intake failed", e);
    return new Response("failed", { status: 500 });
  }
};
