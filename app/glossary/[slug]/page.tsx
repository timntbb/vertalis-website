import RelatedOfferings from "@/components/RelatedOfferings";
import Breadcrumbs from "@/components/Breadcrumbs";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../glossary.css";
import { getInsightPost } from "../../insights/data";
import { practices } from "../../services/data";
import { JsonLd, getPersonReference } from "@/components/StructuredData";
import { siteUrl } from "@/lib/site";
import { glossaryTerms, getGlossaryTerm, getRelatedTerms, glossaryDescription, getGlossaryServiceSlug } from "../data";
import TermSections from "../TermSections";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return glossaryTerms.map((term) => ({ slug: term.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const term = getGlossaryTerm((await params).slug);
  if (!term) return {};
  const title = `${term.name}: Definition | Vertalis Glossary`;
  const description = glossaryDescription(term);
  const url = `${siteUrl}/glossary/${term.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { ...sharedOpenGraph, title, description, url, type: "website" }, twitter: { ...sharedTwitter, card: "summary_large_image", title, description } };
}
export default async function GlossaryTermPage({ params }: Props) {
  const term = getGlossaryTerm((await params).slug);
  if (!term) notFound();
  const insight = getInsightPost(term.insightSlug);
  const related = getRelatedTerms(term);
  const relatedService = practices.find((practice) => practice.slug === getGlossaryServiceSlug(term));
  const url = `${siteUrl}/glossary/${term.slug}`;
  return (
    <main id="main-content" tabIndex={-1} className="glossary-page glossary-term-page min-h-screen overflow-x-clip pb-14 md:pb-20">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "DefinedTerm", "@id": `${url}#term`, name: term.name, alternateName: term.aliases, description: term.definition, url, inDefinedTermSet: { "@id": `${siteUrl}/glossary#terms` } },
        { "@type": "WebPage", "@id": url, url, name: term.name, description: glossaryDescription(term), mainEntity: { "@id": `${url}#term` }, author: getPersonReference(), breadcrumb: { "@id": `${url}#breadcrumb` } },
      ] }} />
      <article>
        <header className="glossary-term-header">
          <div className="site-container glossary-term-heading">
            <Breadcrumbs items={[
              { name: "Home", url: `${siteUrl}/` },
              { name: "Glossary", url: `${siteUrl}/glossary` },
              { name: term.name, url },
            ]} />
            <div className="glossary-title-block">
              <div>
                <p className="section-kicker">{term.category}</p>
                <h1 className="glossary-term-title">{term.name}</h1>
                {term.aliases.length > 0 && <p className="mt-4 text-base leading-7 text-neutral-300">Also called: {term.aliases.join(" · ")}.</p>}
                <p className="mt-5 text-sm leading-6 text-neutral-300">By <Link href="/about/tim-nichols" className="font-medium text-[#e88d47] underline underline-offset-4">Tim Nichols</Link></p>
              </div>
            </div>
          </div>
        </header>

        <div className="site-container glossary-definition-layout grid gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-12 lg:pt-12">
          <div className="min-w-0">
            <section aria-labelledby="definition-heading" className="glossary-definition editorial-panel p-6 md:p-8">
              <h2 id="definition-heading" className="text-sm font-semibold text-[#e88d47]">In plain English</h2>
              <p className="mt-4 max-w-[65ch] text-lg leading-8 text-neutral-100 md:text-xl md:leading-9">{term.definition}</p>
              {term.context && <p className="mt-5 max-w-[70ch] border-t border-white/10 pt-5 text-base leading-8 text-neutral-300">{term.context}</p>}
            </section>
            <TermSections sections={term.sections} />
            <section aria-labelledby="related-terms-heading" className="mt-8 border-t border-white/15 pt-7">
              <h2 id="related-terms-heading" className="text-xl font-semibold text-white">Related terms</h2>
              <ul className="mt-4 flex flex-wrap gap-2">{related.map(item => <li key={item.slug}><Link href={`/glossary/${item.slug}`} className="inline-flex min-h-11 items-center rounded-[3px] border border-white/20 px-4 py-2 text-base text-[#e88d47] transition-colors hover:border-[#c06020]/70 hover:bg-white/5">{item.name}</Link></li>)}</ul>
            </section>
            {insight && <section aria-labelledby="related-insight-heading" className="glossary-related-insight architectural-card mt-8 p-6 md:p-7">
              <h2 id="related-insight-heading" className="text-sm font-semibold text-[#e88d47]">Read the related insight</h2>
              <Link href={`/insights/${insight.slug}`} className="mt-3 block text-xl font-semibold leading-8 text-white underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#e88d47]">{insight.title}</Link>
              <p className="mt-3 text-base leading-7 text-neutral-300">{insight.excerpt}</p>
            </section>}
            {relatedService && <section aria-labelledby="related-glossary-service-heading" className="mt-8 border-t border-white/15 pt-7">
              <h2 id="related-glossary-service-heading" className="text-xl font-semibold text-white">Related legal services</h2>
              <Link href={`/services/${relatedService.slug}`} className="button-secondary mt-4">{relatedService.title}</Link>
              <div className="mt-4 flex flex-wrap gap-3"><RelatedOfferings kind="terms" slug={term.slug} /></div>
            </section>}
            <Link href={`/glossary#${term.slug}`} className="text-link mt-7 inline-flex min-h-11 items-center">Back to the glossary</Link>
          </div>

          <aside className="glossary-consultation self-start p-6 lg:sticky lg:top-28" aria-label="Discuss your business">
            <p className="section-kicker">Vertalis Legal Counsel</p>
            <h2 className="mt-4 text-xl font-semibold leading-7 text-white">Legal concepts. Business decisions.</h2>
            <p className="mt-4 text-base leading-7 text-neutral-300">Understand the terminology, then explore how it can affect your company.</p>
            <Link href="/consultation?view=schedule" className="button-primary mt-6 w-full">Discuss your business</Link>
            <Link href="/glossary" className="text-link mt-4 inline-flex min-h-11 items-center">Browse all glossary terms</Link>
          </aside>
        </div>
      </article>
    </main>
  );
}
