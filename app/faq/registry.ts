import records from "./questions.json";
import ids from "@/lib/content-ids.json";

type Review = {
  status: "preview" | "hold" | "published";
  reviewedOn?: string;
  reviewDue?: string;
  updated?: string;
};
export type Question = Review & {
  id: string;
  destination: string;
  anchor: string;
  label: string;
  title: string;
  answer: string;
  aliases: string;
  sources: string[][];
  paragraphs?: string[];
  policies?: string[][];
  afterExample?: string[];
  signature?: string[];
  checklist?: string[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  afterTable?: string[];
  personal?: string;
  links?: string[][];
  example?: string;
  action?: string;
};
type Topic = Review & {
  slug: string;
  area:
    | "company-ownership"
    | "people-operations"
    | "contracts-transactions"
    | "growth-capital"
    | "disputes-litigation";
  topic: string;
  title: string;
  accent: string;
  beforeCard?: string;
  seoTitle?: string;
  summary: string;
  lead: string;
  form?: number;
  related: [string, string][];
  invitation?: { kind: "inline" | "card"; heading: string; description: string; example?: string; followUp?: string };
};
const topics: Topic[] = [{
  "slug": "business-contract-package",
  "status": "published",
  "reviewedOn": "2026-12-22",
  "updated": "2026-12-22",
  "reviewDue": "2027-03-22",
  "area": "contracts-transactions",
  "topic": "Contract packages",
  "title": "How does a flat-fee",
  "accent": "contract package work?",
  "summary": "Review the price, timing, revisions and deliverables for a Texas service business.",
  "lead": "Find out how we agree on scope, when drafts are available and what happens if your customer requests changes.",
  "related": [
    [
      "Business Contract Package",
      "/services/business-contract-package"
    ],
    [
      "Compare drafting fees",
      "/insights/business-contract-drafting-cost"
    ],
    [
      "Individual contract review",
      "/services/contracts-transactions/contract-drafting-review"
    ]
  ],
  "invitation": {
    "kind": "inline",
    "heading": "What do you send customers today?",
    "description": "Tell us how you sell and when you need your forms. We can discuss fit and confirm availability before you commit."
  }
},
  {
    "slug": "software-development-agreements",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "updated": "2026-12-21",
    "reviewDue": "2027-03-21",
    "area": "contracts-transactions",
    "topic": "Development contracts",
    "title": "What should I agree to",
    "accent": "before hiring a developer?",
    "summary": "Compare the proposed work, milestones, change requests and payment obligations before signing a development agreement.",
    "lead": "Compare the proposed work, milestones, change requests and payment obligations before signing a development agreement.",
    "related": [
      [
        "Build a marketplace launch checklist",
        "/insights/online-marketplace-launch-documents"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Marketplace launches",
        "/faq/starting-an-online-marketplace"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Are you reviewing a development proposal?",
      "description": "We can discuss your proposed project and identify which agreements may need review. Please leave out customer and bank information."
    }
  },
  {
    "slug": "starting-an-online-marketplace",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "updated": "2026-12-21",
    "reviewDue": "2027-03-21",
    "area": "contracts-transactions",
    "topic": "Marketplace launches",
    "title": "What do I need to",
    "accent": "launch a marketplace?",
    "summary": "Check seller onboarding, taxes and agreements before accepting orders through a website or app.",
    "lead": "Check seller onboarding, taxes and agreements before accepting orders through a website or app.",
    "related": [
      [
        "Build a marketplace launch checklist",
        "/insights/online-marketplace-launch-documents"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Software ownership",
        "/faq/software-ownership-developer-access"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Are you preparing to launch a marketplace?",
      "description": "We can discuss your proposed project and identify which agreements may need review. Please leave out customer and bank information."
    }
  },
  {
    "slug": "software-ownership-developer-access",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "updated": "2026-12-21",
    "reviewDue": "2027-03-21",
    "area": "contracts-transactions",
    "topic": "Software ownership",
    "title": "Who controls my",
    "accent": "application and code?",
    "summary": "Review copyright, access to essential accounts and the handoff to a replacement developer.",
    "lead": "Review copyright, access to essential accounts and the handoff to a replacement developer.",
    "related": [
      [
        "Build a marketplace launch checklist",
        "/insights/online-marketplace-launch-documents"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Development contracts",
        "/faq/software-development-agreements"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Can someone else maintain your application?",
      "description": "We can discuss your proposed project and identify which agreements may need review. Please leave out customer and bank information."
    }
  },
  {
    "slug": "online-marketplace-seller-agreements",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "updated": "2026-12-21",
    "reviewDue": "2027-03-21",
    "area": "contracts-transactions",
    "topic": "Seller agreements",
    "title": "What should my marketplace",
    "accent": "require of sellers?",
    "summary": "Set expectations for eligible sellers, listings, insurance and unfinished orders before closing an account.",
    "lead": "Set expectations for eligible sellers, listings, insurance and unfinished orders before closing an account.",
    "related": [
      [
        "Calculate marketplace chargeback exposure",
        "/insights/online-marketplace-seller-chargebacks"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Marketplace disputes",
        "/faq/marketplace-chargebacks-refunds"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "What do you require before a seller can list a product?",
      "description": "We can discuss a sample transaction and identify which agreements and payment procedures may need review. Please leave out customer and bank information."
    }
  },
  {
    "slug": "marketplace-chargebacks-refunds",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "updated": "2026-12-21",
    "reviewDue": "2027-03-21",
    "area": "contracts-transactions",
    "topic": "Marketplace disputes",
    "title": "Who pays for a",
    "accent": "marketplace chargeback?",
    "summary": "Work through refunds, dispute fees, seller reimbursement and the records needed to respond to a disputed sale.",
    "lead": "Work through refunds, dispute fees, seller reimbursement and the records needed to respond to a disputed sale.",
    "related": [
      [
        "Calculate marketplace chargeback exposure",
        "/insights/online-marketplace-seller-chargebacks"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Seller payouts",
        "/faq/marketplace-payments-reserves"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Who covers a disputed sale after payout?",
      "description": "We can discuss a sample transaction and identify which agreements and payment procedures may need review. Please leave out customer and bank information."
    }
  },
  {
    "slug": "marketplace-payments-reserves",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "updated": "2026-12-21",
    "reviewDue": "2027-03-21",
    "area": "contracts-transactions",
    "topic": "Seller payouts",
    "title": "When can a marketplace",
    "accent": "hold seller proceeds?",
    "summary": "Compare delayed payouts, rolling reserves and deductions. Identify when handling customer funds warrants licensing review.",
    "lead": "Compare delayed payouts, rolling reserves and deductions. Identify when handling customer funds warrants licensing review.",
    "related": [
      [
        "Calculate marketplace chargeback exposure",
        "/insights/online-marketplace-seller-chargebacks"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Seller agreements",
        "/faq/online-marketplace-seller-agreements"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "How does your marketplace pay sellers?",
      "description": "We can discuss a sample transaction and identify which agreements and payment procedures may need review. Please leave out customer and bank information."
    }
  },
  {
    "slug": "website-terms-of-use",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "contracts-transactions",
    "topic": "Website terms",
    "title": "What terms does",
    "accent": "my website need?",
    "summary": "Decide what belongs in your online agreement, how it differs from your privacy policy and how to update it as your product changes.",
    "lead": "Decide what belongs in your online agreement, how it differs from your privacy policy and how to update it as your product changes.",
    "related": [
      [
        "Compare three checkout designs",
        "/insights/website-terms-of-use-texas"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Online acceptance",
        "/faq/online-contract-acceptance"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "How do your customers sign up and pay?",
      "description": "We can discuss how your checkout works and which agreements or disclosures may need review. Use sample information when describing a transaction."
    }
  },
  {
    "slug": "online-contract-acceptance",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "contracts-transactions",
    "topic": "Electronic acceptance",
    "title": "How do I prove a customer",
    "accent": "accepted my terms?",
    "summary": "Compare checkboxes, links and mobile checkout. Learn what to preserve when someone buys for a company or disputes an agreement.",
    "lead": "Compare checkboxes, links and mobile checkout. Learn what to preserve when someone buys for a company or disputes an agreement.",
    "related": [
      [
        "Compare three checkout designs",
        "/insights/website-terms-of-use-texas"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Subscription billing",
        "/faq/subscription-cancellation-refunds"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "How do your customers sign up and pay?",
      "description": "We can discuss how your checkout works and which agreements or disclosures may need review. Use sample information when describing a transaction."
    }
  },
  {
    "slug": "subscription-cancellation-refunds",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "contracts-transactions",
    "topic": "Subscription billing",
    "title": "Can I automatically",
    "accent": "renew a subscription?",
    "summary": "Review trial conversions, recurring charges, cancellation methods and refund requests before your next billing cycle.",
    "lead": "Review trial conversions, recurring charges, cancellation methods and refund requests before your next billing cycle.",
    "related": [
      [
        "Compare three checkout designs",
        "/insights/website-terms-of-use-texas"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Website terms",
        "/faq/website-terms-of-use"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "How do your customers sign up and pay?",
      "description": "We can discuss how your checkout works and which agreements or disclosures may need review. Use sample information when describing a transaction."
    }
  },
  {
    "slug": "privacy-policy-requirements",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "contracts-transactions",
    "topic": "Privacy policies",
    "title": "Does my website or app",
    "accent": "need a privacy policy?",
    "summary": "Check your analytics, app distribution and API agreements before relying on a small business exemption or a template.",
    "lead": "Check your analytics, app distribution and API agreements before relying on a small business exemption or a template.",
    "related": [
      [
        "Website and app privacy policies",
        "/insights/website-mobile-app-privacy-policy"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Tracking and customer information",
        "/faq/website-tracking-customer-data"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Planning a new feature or a website launch?",
      "description": "We can discuss the information your product collects and which agreements, disclosures or customer controls may need review."
    }
  },
  {
    "slug": "website-tracking-customer-data",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "contracts-transactions",
    "topic": "Website tracking",
    "title": "What information does",
    "accent": "my website share?",
    "summary": "Review cookies, pixels, location services and payment providers. Check how your business handles retention and deletion requests.",
    "lead": "Review cookies, pixels, location services and payment providers. Check how your business handles retention and deletion requests.",
    "related": [
      [
        "Website and app privacy policies",
        "/insights/website-mobile-app-privacy-policy"
      ],
      [
        "Contract drafting and review",
        "/services/contracts-transactions/contract-drafting-review"
      ],
      [
        "Privacy policy requirements",
        "/faq/privacy-policy-requirements"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Planning a new feature or a website launch?",
      "description": "We can discuss the information your product collects and which agreements, disclosures or customer controls may need review."
    }
  },
  {
    "slug": "api-access",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "contracts-transactions",
    "topic": "API access",
    "title": "Can I sell software built",
    "accent": "on a third-party API?",
    "summary": "Check commercial use, customer permissions and competing products before committing to a subscription or relying on continued access.",
    "lead": "Check commercial use, customer permissions and competing products before committing to a subscription or relying on continued access.",
    "related": [
      [
        "Using API data in your software",
        "/insights/api-agreements-customer-data"
      ],
      [
        "Licensing agreements",
        "/services/contracts-transactions/licensing-agreements"
      ],
      [
        "API data and privacy",
        "/faq/api-data"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Preparing to launch an integration?",
      "description": "We can discuss the feature you plan to offer and identify which provider and customer agreements need review. Please use sample records if you describe how your software works."
    }
  },
  {
    "slug": "api-data",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "contracts-transactions",
    "topic": "API data",
    "title": "Can I store or share",
    "accent": "customer API data?",
    "summary": "Review data retention, customer reports, AI processing and deletion obligations before moving records outside a customer’s account.",
    "lead": "Review data retention, customer reports, AI processing and deletion obligations before moving records outside a customer’s account.",
    "related": [
      [
        "Using API data in your software",
        "/insights/api-agreements-customer-data"
      ],
      [
        "Licensing agreements",
        "/services/contracts-transactions/licensing-agreements"
      ],
      [
        "Commercial API access",
        "/faq/api-access"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "Preparing to launch an integration?",
      "description": "We can discuss the feature you plan to offer and identify which provider and customer agreements need review. Please use sample records if you describe how your software works."
    }
  },
  {
    "slug": "counsel-cost",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "people-operations",
    "topic": "Outside counsel fees",
    "title": "How much does outside",
    "accent": "general counsel cost?",
    "summary": "Compare hourly fees, monthly arrangements and additional work using the requests your business actually makes.",
    "lead": "Compare hourly fees, monthly arrangements and additional work using the requests your business actually makes.",
    "related": [
      [
        "Outside General Counsel",
        "/services/people-operations/outside-general-counsel"
      ],
      [
        "What is fractional general counsel?",
        "/insights/fractional-general-counsel"
      ],
      [
        "Hiring counsel",
        "/faq/counsel-fit"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "What keeps coming up in your business?",
      "description": "Bring a few examples of decisions your team has faced recently. We can discuss how often you need legal input and whether a single project or an ongoing engagement makes sense."
    }
  },
  {
    "slug": "counsel-fit",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "people-operations",
    "topic": "Hiring counsel",
    "title": "When should you hire",
    "accent": "outside general counsel?",
    "summary": "Look at the decisions that repeatedly interrupt your week and how often you need legal input.",
    "lead": "Look at the decisions that repeatedly interrupt your week and how often you need legal input.",
    "related": [
      [
        "Outside General Counsel",
        "/services/people-operations/outside-general-counsel"
      ],
      [
        "What is fractional general counsel?",
        "/insights/fractional-general-counsel"
      ],
      [
        "Scope of representation",
        "/faq/counsel-scope"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "What keeps coming up in your business?",
      "description": "Bring a few examples of decisions your team has faced recently. We can discuss how often you need legal input and whether a single project or an ongoing engagement makes sense."
    }
  },
  {
    "slug": "counsel-scope",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "people-operations",
    "topic": "Scope of representation",
    "title": "What does outside",
    "accent": "general counsel handle?",
    "summary": "Decide which questions your team can send directly to counsel and what requires a separate engagement.",
    "lead": "Decide which questions your team can send directly to counsel and what requires a separate engagement.",
    "related": [
      [
        "Outside General Counsel",
        "/services/people-operations/outside-general-counsel"
      ],
      [
        "What is fractional general counsel?",
        "/insights/fractional-general-counsel"
      ],
      [
        "Working with counsel",
        "/faq/working-with-counsel"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "What keeps coming up in your business?",
      "description": "Bring a few examples of decisions your team has faced recently. We can discuss how often you need legal input and whether a single project or an ongoing engagement makes sense."
    }
  },
  {
    "slug": "working-with-counsel",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "people-operations",
    "topic": "Working with counsel",
    "title": "How do you work",
    "accent": "with outside counsel?",
    "summary": "Agree on who gives instructions, what needs attention first and how your attorney will work with your team.",
    "lead": "Agree on who gives instructions, what needs attention first and how your attorney will work with your team.",
    "related": [
      [
        "Outside General Counsel",
        "/services/people-operations/outside-general-counsel"
      ],
      [
        "What is fractional general counsel?",
        "/insights/fractional-general-counsel"
      ],
      [
        "Comparing counsel",
        "/faq/counsel-options"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "What keeps coming up in your business?",
      "description": "Bring a few examples of decisions your team has faced recently. We can discuss how often you need legal input and whether a single project or an ongoing engagement makes sense."
    }
  },
  {
    "slug": "counsel-options",
    "status": "published",
    "reviewedOn": "2026-12-21",
    "reviewDue": "2027-03-21",
    "updated": "2026-12-21",
    "area": "people-operations",
    "topic": "Comparing counsel",
    "title": "Which legal arrangement",
    "accent": "fits your company?",
    "summary": "Compare project work, recurring support and hiring an attorney inside the business.",
    "lead": "Compare project work, recurring support and hiring an attorney inside the business.",
    "related": [
      [
        "Outside General Counsel",
        "/services/people-operations/outside-general-counsel"
      ],
      [
        "What is fractional general counsel?",
        "/insights/fractional-general-counsel"
      ],
      [
        "Outside counsel fees",
        "/faq/counsel-cost"
      ]
    ],
    "invitation": {
      "kind": "inline",
      "heading": "What keeps coming up in your business?",
      "description": "Bring a few examples of decisions your team has faced recently. We can discuss how often you need legal input and whether a single project or an ongoing engagement makes sense."
    }
  },
  {
    slug: "formation-cost",
    status: "published",
    reviewedOn: "2026-12-20",
    reviewDue: "2027-03-20",
    updated: "2026-12-20",
    area: "company-ownership",
    topic: "Starting an LLC",
    title: "Texas LLC Formation Costs",
    accent: "and Filing Requirements",
    seoTitle: "How Much Does It Cost to Start an LLC in Texas?",
    summary:
      "Texas charges $300 to form a standard LLC. Learn about Form 205, veteran exemptions, registered agents, expedited filing and optional expenses.",
    lead: "Texas generally charges $300 to form a limited liability company. How much you ultimately spend depends on whether you handle the filing yourself, hire someone to assist you, and what your business needs beyond the certificate of formation.",
    related: [
      ["Limited liability company", "/glossary/limited-liability-company"],
      ["LLC vs. C corporation", "/insights/llc-vs-c-corp"],
      ["Business formation and restructuring", "/services/company-ownership/entity-formation-restructuring"],
      ["Using a different business name", "/faq/assumed-name"],
    ],
    invitation: {
      kind: "inline",
      heading: "Forming an LLC with a business partner?",
      description:
        "Filing your Certificate of Formation is relatively straightforward. Deciding how much of the company each person owns, who controls the business, and what happens when someone wants to leave can be considerably more complicated.",
      followUp:
        "If you are starting a business with someone else, we can discuss your proposed ownership structure and what you should consider documenting before you move forward.",
    },
  },
  {
    slug: "assumed-name",
    status: "published",
    reviewedOn: "2026-12-20",
    reviewDue: "2027-03-20",
    updated: "2026-12-20",
    area: "company-ownership",
    topic: "Business names",
    title: "Texas DBAs",
    accent: "and Assumed Names",
    seoTitle: "How to File a DBA in Texas: Costs, Forms and Requirements",
    summary:
      "Learn when a Texas business needs a DBA, how to file an assumed name certificate, what it costs, and whether another LLC makes more sense.",
    lead: "If your business operates under a name different from its legal name, you may need to file an assumed name certificate. For a Texas LLC, the standard filing fee is $25. Whether a DBA is the right way to structure your business is a separate question.",
    related: [
      ["Company and ownership services", "/services/company-ownership"],
      ["Texas LLC formation costs", "/faq/formation-cost"],
      ["LLC operating agreement checklist", "/insights/texas-llc-operating-agreement-checklist"],
    ],
    invitation: {
      kind: "inline",
      heading: "Another DBA or another LLC?",
      description:
        "If you are expanding an existing business, one of the first things I would want to know is what you have already built and what you are potentially exposing by introducing another business activity into the same company.",
      example: "An established business may own equipment, maintain substantial cash reserves, employ workers, and have valuable customer relationships. Whether those assets should be exposed to the obligations of another business is worth considering before you begin operating under a new name.",
      followUp:
        "We can discuss your existing company, your plans for expansion, and whether a separate entity makes sense.",
    },
  },
  {
    slug: "final-pay",
    status: "published",
    reviewedOn: "2026-12-20",
    reviewDue: "2027-03-20",
    updated: "2026-12-20",
    area: "people-operations",
    topic: "Pay & hiring",
    title: "Final Paychecks",
    accent: "for Texas Employers",
    seoTitle: "Texas Final Paycheck Laws for Employers",
    summary:
      "Learn when Texas employers must issue final paychecks, whether wages can be withheld, and how to handle unused PTO, commissions and company property.",
    lead: "If you terminate an employee in Texas, you generally have six calendar days to issue their final paycheck. If the employee voluntarily resigns, payment is generally due on the next regularly scheduled payday. What you owe can become considerably more complicated when commissions, unused vacation, or unreturned company property are involved.",
    related: [
      ["Employment agreement", "/glossary/employment-agreement"],
      ["Employee vs. independent contractor", "/insights/employee-vs-contractor-structure"],
      ["Outside general counsel", "/services/people-operations/outside-general-counsel"],
    ],
    beforeCard:
      "From a business owner’s perspective, I understand wanting to resolve an employment problem quickly. From an attorney’s perspective, I would prefer to have the conversation about a potentially problematic termination before the employee is sitting across from you in the conference room.",
    invitation: {
      kind: "card",
      heading: "Preparing to terminate an employee?",
      description:
        "Before meeting with an employee, it is worth determining what compensation is outstanding, whether your existing agreements create additional payment obligations, and how you intend to recover company property. If you are concerned about an upcoming termination or a former employee is disputing their final compensation, we can discuss your circumstances and the appropriate next steps.",
    },
  },
];
const questions = records as Question[];
const visible = (item: Review) =>
  item.status === "published"
    ? Boolean(item.reviewedOn && item.reviewDue)
    : item.status === "preview" && process.env.VERCEL_ENV === "preview";
const seen = new Set<string>();
for (const q of questions) {
  const href = q.destination + "#" + q.anchor;
  if (
    !/^Q\d+$/.test(q.id) ||
    !/^[-a-z0-9]+$/.test(q.anchor) ||
    seen.has(q.id) ||
    seen.has(href) ||
    !q.sources.length
  )
    throw Error("Invalid FAQ record " + q.id);
  seen.add(q.id);
  seen.add(href);
}
export const pages = topics.filter(visible).map((topic) => {
  const path = "/faq/" + topic.slug;
  if (!(path in ids)) throw Error("Missing content ID for " + path);
  const items = questions.filter(
    (q) => q.destination === path && visible(q) && (topic.status !== "published" || q.status === "published"),
  );
  if (!items.length) throw Error("Empty FAQ " + path);
  return {
    ...topic,
    path,
    items,
    related: topic.related.filter(
      ([, href]) =>
        !href.startsWith("/faq/") ||
        topics.some(
          (t) =>
            visible(t) &&
            "/faq/" + t.slug === href &&
            (topic.status !== "published" || t.status === "published"),
        ),
    ),
  };
});
export const directory = pages.map(({ path, topic, title, accent, summary, items }) => ({
  path,
  topic,
  title: title + " " + accent,
  summary,
  items: items.map((q) => ({
    id: q.id, title: q.title, answer: q.answer, aliases: q.aliases, anchor: q.anchor,
    body: [q.paragraphs, q.checklist, q.table?.rows, q.afterTable, q.policies,
      q.example, q.afterExample, q.action, q.personal, q.signature].flat(2).filter(Boolean).join(" "),
  })),
}));
export type DirectoryData = typeof directory;
export const published = pages.filter((p) => p.status === "published");
