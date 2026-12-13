import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { insightPosts } from "../insights/data";
import { JsonLd } from "@/components/StructuredData";
import { siteUrl } from "@/lib/site";
import { glossaryTerms } from "./data";
import GlossaryLibrary from "./GlossaryLibrary";

const title = "Business Law Glossary | Vertalis Legal Counsel";
const description = "Plain-language definitions of 84 business law terms covering Texas LLCs, contracts, ownership, intellectual property, financing, and business disputes.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/glossary" },
  openGraph: { ...sharedOpenGraph, title, description, url: `${siteUrl}/glossary`, type: "website" },
  twitter: { ...sharedTwitter, card: "summary_large_image", title, description },
};
export default function GlossaryPage() {
  const insights = Object.fromEntries(insightPosts.map((post) => [post.slug, post.title]));
  return (
    <div className="min-h-screen bg-[#0a0a0c] font-sans text-white">

      <JsonLd data={{
        "@context": "https://schema.org", "@type": "DefinedTermSet", "@id": `${siteUrl}/glossary#terms`,
        name: "Vertalis Business Law Glossary", description, url: `${siteUrl}/glossary`,
        hasDefinedTerm: glossaryTerms.map((term) => ({
          "@type": "DefinedTerm", "@id": `${siteUrl}/glossary/${term.slug}#term`,
          name: term.name, url: `${siteUrl}/glossary/${term.slug}`, description: term.definition,
        })),
      }} />
      <main id="main-content" tabIndex={-1} className="site-container pb-16 pt-12 md:pb-20 md:pt-16">
        <section className="mb-10 md:mb-12">
          <p className="eyebrow">Vertalis Glossary</p>
          <div className="mt-4 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                Business law.<br /><span className="text-[#efb184]">In plain English.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg">
                Clear definitions for the terms that shape your company, your contracts, and your next decision.
              </p>
            </div>
            <div className="shrink-0 border-l border-white/15 pl-5 md:mb-2 md:py-3">
              <p className="text-lg text-neutral-200">{glossaryTerms.length} essential terms</p>
              <p className="mt-1 text-sm text-neutral-400">Connected to Vertalis Insights</p>
            </div>
          </div>
          <nav aria-label="Business law resources" className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-white/15">
            <Link href="/insights" className="inline-flex min-h-12 items-center text-base text-neutral-300 hover:text-[#efb184]">Articles & guides</Link>
            <Link href="/glossary" aria-current="page" className="inline-flex min-h-12 items-center border-b-2 border-[#efb184] text-base font-medium text-white">Business law glossary</Link>
          </nav>
        </section>
        <GlossaryLibrary terms={glossaryTerms} insights={insights} />
      </main>

    </div>
  );
}
