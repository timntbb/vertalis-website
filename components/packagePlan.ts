export const checks = [
  ["How do customers hire you?", "For a single project", "For repeat projects", "For an ongoing monthly service"],
  ["How do you price the work?", "A fixed project fee", "Hourly or by usage", "A recurring fee"],
  ["Do customers request extra work?", "Often", "Occasionally", "Rarely"],
  ["Who performs the work?", "Our own team", "We also use independent contractors", "We’re still deciding"],
  ["What do you exchange with the customer?", "Confidential information", "Custom work such as designs or software", "Both", "Neither"],
  ["What do you need right now?", "Reusable forms for our business", "Negotiation of a customer’s contract", "A regulated, licensing or multi-party arrangement"],
];

export function packagePlan(a: number[]) {
  if (a.length !== checks.length || !checks.every((q,i) => Number.isInteger(a[i]) && a[i] >= 0 && a[i] < q.length - 1)) return null;
  const [work, price, extras, team, rights, scope] = a;
  const items = [
    ["Services agreement", [
      "Put the work, payment terms and cancellation rights in a project agreement.",
      "Consider an MSA signed once with individual statements of work for repeat assignments.",
      "Define the monthly services, exclusions, notice periods and what happens when service ends.",
    ][work]],
    ["Scope and payment", [
      "Identify milestones, acceptance and when each installment is due.",
      "Record rates, expense approvals and how the customer can check usage.",
      "Record billing dates, renewal terms and how a cancellation affects the final invoice.",
    ][price]],
  ];
  if (extras !== 2) items.push(["Change order", "Agree on additions, cost and revised dates before performing extra work."]);
  if (team === 1) items.push(["Contractor agreement", "Check subcontracting permissions and align confidentiality, deliverables and ownership. Classification may need separate review."]);
  if (team === 2) items.push(["Staffing", "Decide who will perform the work before promising the customer specific personnel."]);
  if (rights === 0 || rights === 2) items.push(["Confidentiality", "Consider an NDA for discussions before the services agreement is signed."]);
  if (rights === 1 || rights === 2) items.push(["Ownership", "Identify preexisting materials, new deliverables and the rights the client expects. Complex licensing is separately scoped."]);
  return {items, separate: scope !== 0};
}
