// Terms printed on every Peak 301 referral estimate the portal builds (Texas / RooferCraft LLC).
// The signed estimate is the Work Authorization under the partner agreement (agreement.mts), so these terms
// summarize that agreement for each job. Keep the two in step. Attorney review pending before the first real Houston estimate.
import { CONTRACTOR } from "./agreement.mts";

export const ESTIMATE_TERMS_VERSION = "2026-12-tx-r1";

export function estimateTerms(netDays: number): string {
  return [
    "TERMS AND CONDITIONS",
    `This estimate is a Work Authorization under the Referral Partner Master Service Agreement between ${CONTRACTOR} and the referral partner named above ("Partner"), accepted in the Peak 301 Pros partner dashboard. If anything here conflicts with that Agreement, the Agreement controls.`,
    `1. Contractor. ${CONTRACTOR} performs the work as Partner's subcontractor and is the applicator of record. Peak 301 Pros prepares estimates and invoices and collects payment on ${CONTRACTOR}'s behalf. Payment made as a Peak 301 Pros invoice directs is payment to ${CONTRACTOR}.`,
    "2. Scope and price. The work is the line items above, applied to the manufacturer's instructions. Per-square prices use the roof measurement report. Anything not listed is not included.",
    "3. Partner's part. Partner keeps its own contract with the homeowner, arranges roof access, tells the homeowner when the work is scheduled, and gets any permit its own contract requires.",
    `4. Scheduling. Work is weather permitting. ${CONTRACTOR} may reschedule for rain, a wet roof or unsafe conditions. If the roof turns out to be unsuitable for Peak 301, ${CONTRACTOR} says so in writing and does not apply the product or charge for the application.`,
    `5. Payment. Partner pays for the work whether or not the homeowner has paid Partner. The invoice is issued when the work is complete and is due within ${netDays} days. An invoice unpaid after 30 days carries a late fee of 1.5% per month on the unpaid balance, and Partner pays reasonable collection costs and attorney's fees.`,
    `6. Lien rights. ${CONTRACTOR} reserves its right to claim a lien on the property for any unpaid amount under Chapter 53 of the Texas Property Code.`,
    `7. Warranty. The Peak 301 manufacturer's warranty is issued in the property owner's name on the terms printed on the certificate, with ${CONTRACTOR} as applicator of record. The certificate is released once the invoice is paid in full.`,
    "8. Changes. Any change to this estimate must be in writing and approved by both parties.",
    "9. Law and venue. Texas law governs. Venue for any dispute is Harris County, Texas.",
    `By signing below, the signer confirms they are authorized to sign for Partner, and Partner accepts this estimate and these terms and authorizes ${CONTRACTOR} to perform the work.`,
  ].join("\n\n");
}
