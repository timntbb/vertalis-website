import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import VertalisTextBox from "@/components/VertalisTextBox";
import PracticeArtwork from "@/components/PracticeArtwork";
import HeroNetworkCanvas from "@/components/HeroNetworkCanvas";
import { JsonLd, buildOrganizationSchema } from "@/components/StructuredData";
import { getInsightPost } from "./insights/data";
import { practices } from "./services/data";

const homepageServiceCopy: Record<string, { description: string; examples: string[] }> = {
  "company-ownership": {
    description: "Clarify ownership, decision-making, and what happens when the company or its owners change.",
    examples: ["Operating agreements", "LLC formation", "Ownership changes"],
  },
  "contracts-transactions": {
    description: "Draft, review, and negotiate agreements that reflect the deal and allocate risk deliberately.",
    examples: ["Contract drafting & review", "Commercial leases", "Vendor & customer agreements"],
  },
  "people-operations": {
    description: "Put clear terms around employment, contractors, and the work your team creates.",
    examples: ["Employment agreements", "Independent contractors", "Workplace issues"],
  },
  "growth-capital": {
    description: "Structure investment, acquisitions, and expansion with ownership and control in view.",
    examples: ["SAFEs & financing", "Investor agreements", "Business acquisitions"],
  },
  "disputes-litigation": {
    description: "Assess your position and pursue a practical path through contract and ownership disputes.",
    examples: ["Breach of contract", "Unpaid invoices", "Business partner disputes"],
  },
};

const engagementSteps = [
  {
    title: "Discuss the issue",
    description: "Start with your business, your priorities, and the legal question you need to resolve.",
  },
  {
    title: "Agree on the scope",
    description: "Confirm the work, fee arrangement, and engagement terms before moving forward.",
  },
  {
    title: "Work through the next steps",
    description: "Address the documents, decisions, or dispute with advice grounded in how your business operates.",
  },
];

const featuredInsights = [
  "contract-red-flags-texas-business-owners",
  "texas-llc-operating-agreement-checklist",
  "business-partnership-falling-apart-texas",
].flatMap((slug) => {
  const post = getInsightPost(slug);
  return post
    ? [{ slug: post.slug, title: post.title, category: post.category, description: post.subtitle, readTime: post.readTime }]
    : [];
});

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-x-hidden bg-[#0a0a0c] text-neutral-100">
      <JsonLd data={buildOrganizationSchema()} />

      <section id="top" aria-labelledby="home-title" className="relative isolate overflow-hidden border-b border-white/10 bg-[#07080a]">
        <HeroNetworkCanvas className="absolute inset-0 block h-full w-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(7,8,10,.18) 0%, rgba(7,8,10,.42) 56%, rgba(7,8,10,.72) 100%), linear-gradient(180deg, rgba(7,8,10,.08) 0%, rgba(7,8,10,.18) 68%, rgba(7,8,10,.78) 100%)",
          }}
        />
        <div className="site-container relative z-10 flex min-h-[540px] items-center justify-center py-14 text-center md:min-h-[clamp(580px,calc(80vh-84px),760px)] md:py-20">
          <div className="w-full max-w-[920px]">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#d9cfc7]">
              Business counsel for Frisco &amp; North Texas
            </p>
            <h1 id="home-title" className="mx-auto mt-5 max-w-[860px] text-[clamp(42px,5.6vw,82px)] font-bold leading-[1.02] tracking-[-0.05em] text-[#f4f1ed]">
              Modern Counsel for <span className="text-[#df9865]">Growing Companies.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-[710px] text-lg leading-8 text-[#cec7c1] md:text-xl">
              Vertalis helps Texas business owners navigate contracts, ownership,
              growth, and commercial disputes with a clear view of the next step.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/consultation?view=schedule" className="w-full text-base sm:w-auto">
                Schedule a Free Consultation
              </Button>
              <Button href="#services" variant="secondary" className="w-full text-base sm:w-auto">
                Explore Legal Services
              </Button>
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-6 text-neutral-400">
              Frisco · McKinney · Prosper · Plano · North Dallas · DFW
            </p>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="home-services-title" className="scroll-mt-28 border-b border-white/10 bg-[#0b0b0e] py-14 md:py-20">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="eyebrow text-sm">Business legal services</p>
            <h2 id="home-services-title" className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.035em] text-white md:text-[2.5rem]">
              Legal support for the decisions that move your business.
            </h2>
            <p className="mt-4 text-base leading-7 text-neutral-300">
              From operating agreements and contract review to hiring, investment,
              and commercial disputes, find the right starting point.
            </p>
          </div>
          <ul className="mt-8 grid gap-3">
            {practices.map((practice) => {
              const copy = homepageServiceCopy[practice.slug];
              return (
                <li key={practice.slug}>
                  <Link
                    href={`/services/${practice.slug}`}
                    aria-label={`Explore ${practice.title} legal services`}
                    className="group grid items-center gap-5 rounded-2xl border border-white/[0.13] bg-[#111216] p-5 transition-colors hover:border-[#df9865]/60 hover:bg-[#171417] sm:grid-cols-[auto_1fr] sm:p-6 lg:grid-cols-[auto_1fr_auto]"
                  >
                    <PracticeArtwork slug={practice.slug} />
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold leading-7 tracking-[-0.025em] text-white md:text-[1.375rem]">
                        {practice.title}
                      </h3>
                      <p className="mt-2 max-w-3xl text-base leading-7 text-neutral-300">
                        {copy.description}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base leading-7 text-[#e3c7b3]">
                        {copy.examples.map((example) => (
                          <li key={example} className="inline-flex items-center gap-2">
                            <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-[#d58b55]" />
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <span className="hidden whitespace-nowrap text-sm font-semibold text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4 lg:block">
                      View service
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/services" className="text-link mt-6 inline-flex min-h-11 items-center text-base">
            Explore all legal services
          </Link>
        </div>
      </section>

      <section id="about" aria-labelledby="home-about-title" className="scroll-mt-28 py-14 md:py-20">
        <div className="site-container">
          <div className="overflow-hidden rounded-3xl border border-white/[0.13] bg-[#111216]">
            <div className="grid md:grid-cols-[0.85fr_1.35fr]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#08090a] md:aspect-auto md:min-h-[430px]">
                <Image
                  src="/Tim%20Nichols%20Portrait.png"
                  alt="Tim Nichols, founder of Vertalis Legal Counsel"
                  fill
                  sizes="(min-width: 1024px) 430px, (min-width: 768px) 36vw, calc(100vw - 40px)"
                  className="object-cover object-center"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 to-transparent" />
                <p className="absolute bottom-5 left-6 text-sm font-medium tracking-wide text-white">
                  Tim Nichols <span className="ml-2 text-neutral-300">Founder</span>
                </p>
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <p className="eyebrow text-sm">The attorney behind Vertalis</p>
                <h2 id="home-about-title" className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.035em] text-white md:text-[2.5rem]">
                  Legal training. Business experience.
                </h2>
                <p className="mt-5 text-base leading-7 text-neutral-300">
                  Tim Nichols brings experience in military leadership, quality
                  engineering, and corporate project management to his work as a
                  Texas business attorney.
                </p>
                <p className="mt-4 text-base leading-7 text-neutral-300">
                  His approach starts with how your company operates, then connects
                  the legal issue to the people, priorities, and decisions behind it.
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-y border-white/10 py-4 text-sm font-medium text-[#efb184]">
                  <li>Texas attorney</li>
                  <li>JD + MBA</li>
                  <li>U.S. Air Force veteran</li>
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Button href="/about/tim-nichols" variant="secondary">Meet Tim Nichols</Button>
                  <Link href="/about/founders" className="text-link inline-flex min-h-11 items-center">
                    The Vertalis approach
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <section aria-labelledby="home-process-title" className="mt-12 md:mt-14">
            <h2 id="home-process-title" className="text-2xl font-semibold leading-8 tracking-[-0.025em] text-white md:text-3xl">
              How working together starts.
            </h2>
            <ol className="mt-7 grid gap-7 md:grid-cols-3 md:gap-8">
              {engagementSteps.map((step, index) => (
                <li key={step.title} className="border-l-2 border-[#c06020]/60 pl-5">
                  <p className="text-sm font-medium text-[#efb184]">Step {index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-7 text-white">{step.title}</h3>
                  <p className="mt-2 text-base leading-7 text-neutral-300">{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </section>

      <section aria-labelledby="home-insights-title" className="border-y border-white/10 bg-[#0d0d10] py-14 md:py-16">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-8">
            <div>
              <p className="eyebrow text-sm">Vertalis Insights</p>
              <h2 id="home-insights-title" className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.15] tracking-[-0.035em] text-white md:text-[2.25rem]">
                Practical answers for business owners.
              </h2>
            </div>
            <Link href="/insights" className="text-link inline-flex min-h-11 shrink-0 items-center text-base">
              Browse all Insights
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {featuredInsights.map((post) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-white/[0.13] bg-[#111216] p-6 transition-colors hover:border-[#df9865]/60 hover:bg-[#171417]"
              >
                <p className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
                  <span className="font-medium text-[#efb184]">{post.category}</span>
                  <span className="text-neutral-400">{post.readTime}</span>
                </p>
                <h3 className="mt-4 text-xl font-semibold leading-[1.4] tracking-[-0.02em] text-white">
                  {post.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-neutral-300">{post.description}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4">
                  Read insight
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-28 py-14 md:py-20">
        <div className="site-container">
          <VertalisTextBox />
        </div>
      </section>
    </main>
  );
}
