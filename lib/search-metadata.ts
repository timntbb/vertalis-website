// Keep title and meta description experiments separate from page copy,
// social cards, structured data and machine-readable content exports.
type SearchMetadata = { title?: string; description: string };

export const searchMetadata: Partial<Record<string, SearchMetadata>> = {
  "/insights/can-a-business-get-out-of-a-commercial-lease-in-texas": {
    title: "Breaking a Commercial Lease in Texas: Costs & Options",
    description: "Need to get out of a commercial lease in Texas? Compare early termination costs, lease buyouts, subleasing and ways to protect your personal assets.",
  },
  "/insights/business-partnership-falling-apart-texas": {
    title: "Business Partnership Falling Apart in Texas? 8 Steps to Take",
    description: "Protect your ownership, company finances and access to business records. Learn your options for a partner buyout, separation or lawsuit in Texas.",
  },
  "/insights/you-paid-a-developer-to-build-your-app": {
    description: "You paid for the software. Do you own the code? Check your development agreement, copyright assignment and account access before making your final payment.",
  },
  "/insights/first-employee-texas-legal-checklist": {
    title: "How to Hire an Employee in Texas: 9-Step Checklist",
    description: "Hiring an employee in Texas? Get a step-by-step checklist covering required paperwork, payroll registration, employment agreements and reporting deadlines.",
  },
  "/services/people-operations/outside-general-counsel": {
    title: "Outside General Counsel in Frisco, TX | Vertalis Legal",
    description: "Get ongoing legal support for contracts, employees and business decisions. Frisco business attorney serving growing Texas companies. Free consultation.",
  },
  "/insights/texas-llc-operating-agreement-checklist": {
    description: "Does your Texas LLC operating agreement protect you? Review 12 key provisions covering ownership, voting rights, profit distributions, buyouts and disputes.",
  },
  "/insights/business-partner-taking-money-from-company-texas": {
    title: "My Business Partner Is Taking Money. What Can I Do in Texas?",
    description: "Suspect your business partner is taking company money without permission? Learn what evidence to preserve, how to protect company funds and when to seek legal help.",
  },
};
