export const questions = [
  "Have you established a business entity for your application?",
  "Are you developing the application with another founder?",
  "Have you hired an outside software developer?",
  "Have you executed a written intellectual property assignment covering the development work?",
  "Does your company independently control its source code and hosting accounts?",
  "Does your application use third-party APIs?",
  "Do independent sellers offer products or services through your platform?",
  "Does your business process customer payments?",
  "Does your business distribute money to sellers?",
  "Can your business delay or retain seller proceeds?",
  "Does your application offer recurring subscriptions?",
  "Do customers upload photographs, videos or other content?",
  "Does your application collect identification documents or sensitive information?",
  "Does your business sell customized software or implementation services to other businesses?",
  "Can you retrieve the exact agreements previously accepted by each user?",
];

export type Answer = "Yes" | "No" | "Unsure";

export function checklist(a: Answer[]) {
  if (a.length !== questions.length || !questions.every((_, i) => a[i])) return [];
  const items: [string, string][] = [];
  const include = (i: number) => a[i] !== "No";
  const add = (stage: string, action: string) => items.push([stage, action]);
  if (a[0] !== "Yes") add("Before signing contracts", "Identify who will own the product and sign for the business. Review formation and any contracts signed personally.");
  if (include(1)) add("Before sharing ownership", "Document founder contributions, decision authority, departures and rights to existing work.");
  add("Development scope", include(2)
    ? "Compare the developer’s agreement or MSA and SOW with your feature list, acceptance tests and handoff requirements."
    : "Document who is building each feature and how you will test completion before committing additional funds.");
  add("Software rights", a[3] === "Yes" ? "Check the assignment for subcontractor work, background code and any payment conditions." : "Trace each contributor’s rights. Resolve missing assignments or licenses before relying on the code.");
  if (a[4] !== "Yes") add("Before final payment", "Arrange company administrator access and test a release without relying on the original developer.");
  if (include(5)) add("Before connecting an API", "Verify commercial use, retention limits and what happens if access ends.");
  add("Before accepting users", "Compare your terms of use and privacy policy with the signup screens and actual data flows.");
  if (a[14] !== "Yes") add("Agreement records", "Test retrieval of the relevant version, acceptance screen, account and timestamp.");
  if (include(11)) add("User uploads", "Address permissions to display content, prohibited material and reports of infringement.");
  if (include(12)) add("Before collecting sensitive information", "Review collection, consent, retention, access and deletion with each provider.");
  if (include(6) || include(8)) add("Before onboarding sellers", "Review seller terms, marketplace rules, seller verification and sales tax responsibilities.");
  if (include(7) || include(8) || include(10)) add("Before processing payments", "Check the processor agreement and test a refund and a dispute after funds have moved.");
  if (include(8) || include(9)) add("Seller funds", "Map who receives and controls money. Review the payment arrangement before releasing or holding funds.");
  if (include(9)) add("Payout restrictions", "Confirm authority, processor support, notice and release dates for any delay or reserve.");
  if (a[8] === "Yes" && a[9] === "No") add("Unrecovered payments", "Estimate what a failed recovery would cost after a seller has been paid.");
  if (include(10)) add("Subscriptions", "Check renewal disclosures, payment authorization, cancellation and billing records.");
  if (include(13)) add("Enterprise customers", "Separate your recurring service terms from the implementation SOW. Address support commitments and reusable features.");
  return items;
}
