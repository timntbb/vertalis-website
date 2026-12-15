import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import "./glossary.css";
import Link from "next/link";
import { insightPosts } from "../insights/data";
import { JsonLd } from "@/components/StructuredData";
import { siteUrl } from "@/lib/site";
import { glossaryTerms } from "./data";
import GlossaryLibrary from "./GlossaryLibrary";

const title = "Business Law Glossary | Vertalis Legal Counsel";
const description = `Plain-language definitions of ${glossaryTerms.length} business law terms covering Texas LLCs, contracts, ownership, intellectual property, financing, and business disputes.`;
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/glossary" },
  openGraph: { ...sharedOpenGraph, title, description, url: `${siteUrl}/glossary`, type: "website" },
  twitter: { ...sharedTwitter, card: "summary_large_image", title, description },
};
export default function GlossaryPage() {
  const insights = Object.fromEntries(insightPosts.map((post) => [post.slug, post.title]));
  return (
    <main id="main-content" tabIndex={-1} className="glossary-page min-h-screen">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "DefinedTermSet", "@id": `${siteUrl}/glossary#terms`,
        name: "Vertalis Business Law Glossary", description, url: `${siteUrl}/glossary`,
        hasDefinedTerm: glossaryTerms.map((term) => ({
          "@type": "DefinedTerm", "@id": `${siteUrl}/glossary/${term.slug}#term`,
          name: term.name, url: `${siteUrl}/glossary/${term.slug}`, description: term.definition,
        })),
      }} />
      <PageHero eyebrow="Vertalis Glossary" art={false} className="glossary-masthead"
        title={<>Business law.<br /><span className="display-accent">In plain English.</span></>}
        description="Clear definitions for the terms that shape your company, your contracts, and your next decision.">
        <nav aria-label="Business law resources" className="glossary-resource-nav">
          <Link href="/insights">Articles &amp; guides</Link>
          <Link href="/glossary" aria-current="page">Business law glossary <span>{glossaryTerms.length} essential terms</span></Link>
        </nav>
      </PageHero>
      <div className="page-content">
        <GlossaryLibrary terms={glossaryTerms} insights={insights} />
      </div>
    </main>
  );
}
