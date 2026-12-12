import type { Config } from "@netlify/functions";
import { jn, jnAll } from "../lib/portal.mts";
import { SITE } from "../lib/site.mts";

// Setup check for the Houston (RooferCraft) automation. Read-only: changes nothing in JobNimbus.
// TEMPORARY setup aid. Details (which settings are present — never their values —
// whether the workflow exists, and the JobNimbus team members' names and user ids) go to the function log,
// which only people with access to this Netlify site can see.
const NAMES = [
  "JOBNIMBUS_API_KEY", "PORTAL_SESSION_SECRET", "PORTAL_ADMIN_CODE", "PORTAL_ACCOUNTS", "PORTAL_USER_ADMIN", "PORTAL_USER_LABOR",
  "PORTAL_LABOR_EMAILS", "PORTAL_NOTIFY_EMAILS", "RESEND_API_KEY", "PORTAL_INTAKE_ON", "PORTAL_EMAILS_ON", "PORTAL_PIPELINE_ON",
];

export default async () => {
  const out: Record<string, unknown> = { settingsPresent: Object.fromEntries(NAMES.map((n) => [n, !!Netlify.env.get(n)])) };
  let ok = true;
  // Which JobNimbus address accepts this key? New-style keys (API Key Management) may need the newer host.
  const key = Netlify.env.get("JOBNIMBUS_API_KEY") || "";
  const probes: Record<string, number | string> = {};
  for (const base of ["https://app.jobnimbus.com/api1", "https://api.jobnimbus.com/api1", "https://api.jobnimbus.com", "https://api.jobnimbus.com/v1"]) {
    try {
      const r = await fetch(`${base}/jobs?size=1`, { headers: { Authorization: `Bearer ${key}`, Accept: "application/json" } });
      probes[base] = r.status;
    } catch (e: any) { probes[base] = "unreachable"; }
  }
  out.jobnimbusAddressCheck = probes;
  const trimmed = key.trim();
  out.keyShape = {
    length: key.length,
    hasSpacesOrLineBreaks: trimmed !== key || /\s/.test(trimmed),
    looksLikeFullNewKey: trimmed.startsWith("eyJ") && trimmed.split(".").length === 3,
    looksLikeKeyIdNotKey: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(trimmed),
    looksLikeLegacy16: /^[a-z0-9]{16}$/i.test(trimmed),
  };
  try {
    const users = new Map<string, string>();
    const add = (id: any, name: any) => { if (id && typeof id === "string") users.set(id, String(name || users.get(id) || "")); };
    const jobs = await jnAll("/jobs", { sort_field: "date_created", sort_direction: "desc" }, 2);
    for (const j of jobs) {
      add(j.created_by, j.created_by_name);
      add(j.sales_rep, j.sales_rep_name);
      for (const o of j.owners || []) add(o.id, o.name);
    }
    const contacts = await jnAll("/contacts", { fields: "created_by,created_by_name,sales_rep,sales_rep_name" }, 2);
    for (const c of contacts) { add(c.created_by, c.created_by_name); add(c.sales_rep, c.sales_rep_name); }
    out.jnUsers = [...users].map(([id, name]) => ({ id, name }));
    out.jobsSeen = jobs.length;
    const types = [...new Set(jobs.map((j: any) => String(j.record_type_name || "")))];
    out.workflowsOnJobs = types;
    try {
      const acct = await jn("/account/settings");
      const wf = (acct.workflows || []).filter((w: any) => w.object_type === "job" || w.is_job).map((w: any) => ({ name: w.name, statuses: (w.status || w.statuses || []).map((s: any) => s.name) }));
      out.jobWorkflows = wf.length ? wf : "not listed by this endpoint";
      out.wantedWorkflowFound = JSON.stringify(acct).includes(SITE.workflow);
    } catch (e: any) {
      out.accountSettings = `not available: ${String(e.message || e).slice(0, 120)}`;
    }
  } catch (e: any) {
    ok = false;
    out.error = String(e.message || e).slice(0, 300);
  }
  console.log("HOUSTON SETUP CHECK", JSON.stringify(out));
  // Temporary: the report (no secret values) is returned so setup can be finished; this endpoint is removed afterwards.
  return new Response(JSON.stringify({ ok, ...out }, null, 2), { status: 200, headers: { "content-type": "application/json", "cache-control": "no-store", "x-robots-tag": "noindex" } });
};

export const config: Config = { path: "/api/setup-check", method: "GET" };
