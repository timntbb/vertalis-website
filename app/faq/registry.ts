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
  seoTitle?: string;
  summary: string;
  lead: string;
  form?: number;
  related: [string, string][];
  invitation?: { kind: "inline" | "card"; heading: string; description: string; followUp?: string };
};
const topics: Topic[] = [
  {
    slug: "formation-cost",
    status: "preview",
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
    status: "preview",
    area: "company-ownership",
    topic: "Business names",
    title: "Texas DBAs",
    accent: "and assumed names",
    summary: "Using multiple business names, protecting a brand, renewing a DBA and updating a filing.",
    lead: "A Texas LLC can use more than one assumed name. Each name needs its own filing.",
    form: 503,
    related: [
      ["Limited liability company", "/glossary/limited-liability-company"],
      ["Intellectual property risks for startups", "/insights/intellectual-property-risks-startups"],
      ["Company and ownership services", "/services/company-ownership"],
      ["Forming a Texas LLC", "/faq/formation-cost"],
    ],
    invitation: {
      kind: "inline",
      heading: "Adding another brand?",
      description: "We can discuss whether the new operation belongs in your existing company.",
    },
  },
  {
    slug: "final-pay",
    status: "preview",
    area: "people-operations",
    topic: "Pay & hiring",
    title: "Final pay",
    accent: "for Texas employers",
    summary: "When to issue a final paycheck after a resignation, layoff or discharge.",
    lead: "For most Texas private employers, the deadline depends on who ended the employment relationship.",
    related: [
      ["Employment agreement", "/glossary/employment-agreement"],
      ["Hiring your first employee in Texas", "/insights/first-employee-texas-legal-checklist"],
      ["Employment agreement services", "/services/people-operations/employment-agreements"],
    ],
    invitation: {
      kind: "card",
      heading: "Planning a termination?",
      description: "We can discuss which pay agreements and separation dates could affect your next payroll.",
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
  items: items.map(({ id, title, answer, aliases, anchor }) => ({ id, title, answer, aliases, anchor })),
}));
export type DirectoryData = typeof directory;
export const published = pages.filter((p) => p.status === "published");
