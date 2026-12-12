// Referral Partner Master Service Agreement, shown to every partner the first time they sign in
// (and again whenever AGREEMENT_VERSION changes). Until counsel approves the final version, partners
// ACKNOWLEDGE these terms (typed name + checkbox); the record is kept in Netlify Blobs ("portal-agreements").
//
// To issue a new version: edit SECTIONS, change AGREEMENT_VERSION, deploy. Every partner is asked again
// on their next sign-in. Old acknowledgements stay on file under their own version.
import { getStore } from "@netlify/blobs";
import { HttpError, type Session } from "./portal.mts";

export const AGREEMENT_VERSION = "2026-12-tx-roofercraft-r2";
export const AGREEMENT_MODE: "acknowledge" | "sign" = "acknowledge";
export const AGREEMENT_TITLE = "Referral Partner Master Service Agreement";

// Contracting party in Texas. Change here if the legal entity name differs.
export const CONTRACTOR = "RooferCraft LLC";

export type Section = { h: string; p?: string[]; list?: string[]; ol?: string[] };

export const INTRO = [
  `This Master Service Agreement (the "Agreement") is between ${CONTRACTOR} ("${CONTRACTOR}") and the referral partner company named below ("Partner"). ${CONTRACTOR} performs Peak 301 roof rejuvenation for Partner as Partner's subcontractor. Peak 301 Pros, the distributor of the Peak 301 product, administers this program on ${CONTRACTOR}'s behalf as described in Section 3. This Agreement takes effect on the date Partner accepts it in the partner dashboard (the "Effective Date").`,
];

export const SECTIONS: Section[] = [
  { h: "1. Purpose", p: [
    `Partner is a roofing or exterior-services contractor that wants to offer Peak 301 roof rejuvenation to its customers. ${CONTRACTOR} is a certified Peak 301 applicator in the Houston, Texas area. This Agreement sets the terms for every project Partner sends to ${CONTRACTOR}.`,
  ] },
  { h: "2. Definitions", list: [
    "Peak 301: the bio-based roof rejuvenation product distributed by Peak 301 Pros.",
    "Assignment: a roof Partner submits for service through the partner dashboard or the Peak 301 Pros Houston website.",
    `Services: Peak 301 roof rejuvenation performed by ${CONTRACTOR}, and any add-on services (such as washing or tune-up) listed on the signed estimate.`,
    "Dashboard: the online partner portal where Partner submits Assignments and views service dates, invoices, payment status and warranties.",
    "Work Authorization: an estimate for an Assignment that Partner has signed digitally.",
  ] },
  { h: "3. Roles", list: [
    `${CONTRACTOR} is Partner's subcontractor. It performs the Services, is responsible for the quality of its work, and is the applicator of record on each warranty.`,
    `Peak 301 Pros is the distributor of Peak 301 and the program administrator. On ${CONTRACTOR}'s behalf it runs the Dashboard, orders roof measurement reports, prepares estimates, and issues invoices and collects payment. Peak 301 Pros does not perform the Services and is not Partner's contractor.`,
    `Partner's contract for the Services is with ${CONTRACTOR}. Payment made as directed on a Peak 301 Pros invoice is payment to ${CONTRACTOR}.`,
  ] },
  { h: "4. Assignments and Services", ol: [
    "Partner submits each Assignment with the property address, homeowner contact details and any roof photos or notes.",
    `${CONTRACTOR} may decline any roof it finds unsuitable for Peak 301 and will say so in writing.`,
    "A roof measurement report is ordered and Partner receives an estimate with these terms attached.",
    "Work begins only after Partner signs the estimate. The signed estimate is the Work Authorization.",
    `${CONTRACTOR} performs the Services as Partner's subcontractor, in a good and workmanlike manner and in line with the manufacturer's application instructions.`,
    "Partner owns the relationship and contract with the homeowner. Partner is responsible for scheduling access with the homeowner and for any permits or approvals its own contract requires.",
  ] },
  { h: "5. Pricing", ol: [
    "Peak 301 application is priced at $85 per square, measured from the roof measurement report.",
    "Full-service packages (washing plus tune-up) are quoted separately on the estimate.",
    "Pricing may change on 30 days' written notice. A change never applies to an Assignment Partner has already signed.",
  ] },
  { h: "6. Payment", ol: [
    `Partner is solely responsible for paying for the Services, whether or not the homeowner has paid Partner. Collecting from the homeowner is Partner's job.`,
    `Peak 301 Pros invoices Partner on ${CONTRACTOR}'s behalf, not the homeowner, when the work is complete, and sends the invoice with the photo report and measurement report.`,
    "Each invoice is due within 7 days of job completion.",
    "An invoice unpaid after 30 days carries a late fee of 1.5% per month on the unpaid balance.",
    "New Assignments and scheduled work may be suspended until all late invoices are paid.",
    "The warranty certificate is released to Partner only after the invoice is paid in full.",
  ] },
  { h: "7. Lien rights", p: [
    `${CONTRACTOR} reserves the right to file a mechanic's lien against the property for any unpaid amount, as Texas law allows. Partner agrees to cooperate in resolving the lien once it pays. Partner pays reasonable collection costs and attorney's fees incurred to collect overdue invoices.`,
  ] },
  { h: "8. Warranty", p: [
    `Each completed Assignment carries the Peak 301 manufacturer's warranty, issued in the property owner's name and on the terms printed on the warranty certificate. The certificate names ${CONTRACTOR} as the applicator of record. There is no warranty on a roof that is unsuitable for the product or that is damaged by causes the certificate excludes.`,
  ] },
  { h: "9. Insurance", p: [
    `${CONTRACTOR} and Partner each keep commercial general liability insurance of at least $1,000,000 per occurrence and workers' compensation insurance as the law requires. Each gives the other a certificate of insurance on request and tells the other promptly if coverage lapses.`,
  ] },
  { h: "10. Relationship of the parties", list: [
    "The parties are independent businesses. Nothing here creates a partnership, joint venture, franchise or employment relationship.",
    "Partner pays no fee to enter this Agreement and is not required to buy product, inventory, equipment or training.",
    "Partner decides how it runs its business. The relationship is not exclusive for either party, and Partner receives no protected territory.",
    `Each party keeps its own customers. ${CONTRACTOR} and Peak 301 Pros will not solicit homeowners on Partner's projects for roof repair or replacement work.`,
  ] },
  { h: "11. Liability and indemnity", list: [
    `${CONTRACTOR} and Partner each indemnify the other against third-party claims caused by their own negligence, willful misconduct or breach of this Agreement.`,
    "Partner is responsible for what it tells homeowners about Peak 301 and must not promise results or warranty terms beyond the written warranty.",
    `Neither party is liable to the other for lost profits or indirect damages. ${CONTRACTOR}'s total liability on any Assignment is limited to the amount Partner paid for that Assignment. Peak 301 Pros acts only as administrator and has no liability for the Services.`,
  ] },
  { h: "12. Compliance, marketing and confidentiality", list: [
    "Each party follows the licensing, safety and consumer-protection laws that apply to its work.",
    "Partner may use the Peak 301 and Peak 301 Pros names and logos only as the written brand guidelines allow, and only while this Agreement is in force.",
    "Each party keeps the other's pricing, customer lists, dashboard access code and non-public information confidential, except as needed to perform the Services. Peak 301 Pros may use Assignment information to administer the program.",
  ] },
  { h: "13. Term and termination", ol: [
    "This Agreement starts on the Effective Date and runs for one year, then renews yearly unless a party ends it.",
    "Either party may end it for any reason on 30 days' written notice.",
    `${CONTRACTOR} may end it immediately if Partner fails to pay an invoice within 30 days of the due date or lets required insurance lapse.`,
    "Ending this Agreement does not cancel Assignments already signed. Those are completed and paid under these terms, and the payment, lien, warranty, liability and confidentiality sections survive.",
  ] },
  { h: "14. General terms", list: [
    "Governing law: Texas, without regard to conflict-of-law rules.",
    "Entire agreement: this Agreement and each signed estimate are the whole deal. A signed estimate cannot override this Agreement unless it says so.",
    "Changes: only in writing, except pricing under Section 5. An updated version of this Agreement may be issued through the Dashboard; Partner is asked to review and accept it at its next sign-in.",
    "Notices: by email to the addresses on file, effective when sent. RooferCraft LLC: trevor@roofercraft.com, with a copy to Peak 301 Pros at gene@peak301pros.com.",
    "Neither party may transfer this Agreement without the other's written consent.",
    "Electronic acknowledgements and signatures are valid. If a clause is unenforceable, the rest stays in force.",
  ] },
];

export type Ack = {
  version: string;
  mode: string;
  account: string;
  company: string;
  name: string;
  title: string;
  email: string;
  at: string; // ISO time
  ip: string;
  ua: string;
};

const store = () => getStore({ name: "portal-agreements", consistency: "strong" });
const keyFor = (account: string, version = AGREEMENT_VERSION) => `${account}/${version}`;

export async function getAck(account: string, version = AGREEMENT_VERSION): Promise<Ack | null> {
  try {
    return ((await store().get(keyFor(account, version), { type: "json" })) as Ack) || null;
  } catch (e) {
    console.error("agreement read failed", e);
    return null;
  }
}

export async function saveAck(a: Ack): Promise<void> {
  await store().setJSON(keyFor(a.account, a.version), a);
}

/** Partners must have accepted the current agreement before they see jobs, files or warranties. Staff are exempt. */
export async function requireAgreement(s: Session): Promise<void> {
  if (s.role !== "partner" || !s.key) return;
  if (await getAck(s.key)) return;
  throw new HttpError(403, "AGREEMENT_REQUIRED");
}

export function agreementPayload() {
  return { version: AGREEMENT_VERSION, mode: AGREEMENT_MODE, title: AGREEMENT_TITLE, intro: INTRO, sections: SECTIONS };
}
