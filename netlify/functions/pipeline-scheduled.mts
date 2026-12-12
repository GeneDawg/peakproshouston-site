import type { Config } from "@netlify/functions";
import { runPipeline } from "../lib/pipeline.mts";
import { SWITCH } from "../lib/site.mts";

// Every 15 minutes: moves Peak 301 referral jobs along the JobNimbus board, creates invoices at Job Completed,
// and closes jobs once payment clears. Scheduled functions only run on the published site.
// OFF until PORTAL_PIPELINE_ON=true.
export default async () => {
  if (!SWITCH.pipeline()) return;
  const out = await runPipeline();
  if (out.actions.length) console.log(JSON.stringify(out));
};

export const config: Config = { schedule: "*/15 * * * *" };
