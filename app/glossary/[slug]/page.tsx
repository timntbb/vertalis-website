import Breadcrumbs from "@/components/Breadcrumbs";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PracticeArtwork from "@/components/PracticeArtwork";
import { getInsightPost } from "../../insights/data";
import { practices } from "../../services/data";
import { JsonLd, getArticleAuthor } from "@/components/StructuredData";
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
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-x-hidden bg-[#0a0a0c] pb-14 text-white md:pb-20">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "DefinedTerm", "@id": `${url}#term`, name: term.name, alternateName: term.aliases, description: term.definition, url, inDefinedTermSet: { "@id": `${siteUrl}/glossary#terms` } },
        { "@type": "WebPage", "@id": url, url, name: term.name, description: glossaryDescription(term), mainEntity: { "@id": `${url}#term` }, author: getArticleAuthor(), breadcrumb: { "@id": `${url}#breadcrumb` } },
      ] }} />
      <article>
        <header className="border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_10%,rgba(192,96,32,0.12),transparent_60%)]">
          <div className="site-container py-10 md:py-14">
            <Breadcrumbs items={[
              { name: "Home", url: `${siteUrl}/` },
              { name: "Glossary", url: `${siteUrl}/glossary` },
              { name: term.name, url },
            ]} />
            <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_150px] md:items-center">
              <div>
                <p className="eyebrow">{term.category}</p>
                <h1 className="mt-4 max-w-4xl text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-white">{term.name}</h1>
                {term.aliases.length > 0 && <p className="mt-4 text-base leading-7 text-neutral-300">Also called: {term.aliases.join(" · ")}.</p>}
                <p className="mt-5 text-sm leading-6 text-neutral-300">By <Link href="/about/tim-nichols" className="font-medium text-[#efb184] underline underline-offset-4">Tim Nichols</Link></p>
              </div>
              {relatedService && <div aria-hidden="true" className="hidden justify-end md:flex"><PracticeArtwork slug={relatedService.slug} variant="tile" /></div>}
            </div>
          </div>
        </header>

        <div className="site-container grid gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-12 lg:pt-12">
          <div className="min-w-0">
            <section aria-labelledby="definition-heading" className="rounded-2xl border border-white/15 border-l-[3px] border-l-[#c06020] bg-[#111216] p-6 md:p-8">
              <h2 id="definition-heading" className="text-sm font-semibold text-[#efb184]">In plain English</h2>
              <p className="mt-4 max-w-[65ch] text-lg leading-8 text-neutral-100 md:text-xl md:leading-9">{term.definition}</p>
              {term.context && <p className="mt-5 max-w-[70ch] border-t border-white/10 pt-5 text-base leading-8 text-neutral-300">{term.context}</p>}
            </section>
            <TermSections sections={term.sections} />
            <section aria-labelledby="related-terms-heading" className="mt-8 border-t border-white/15 pt-7">
              <h2 id="related-terms-heading" className="text-xl font-semibold text-white">Related terms</h2>
              <ul className="mt-4 flex flex-wrap gap-2">{related.map(item => <li key={item.slug}><Link href={`/glossary/${item.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 py-2 text-base text-[#efb184] transition-colors hover:border-[#c06020]/70 hover:bg-white/5">{item.name}</Link></li>)}</ul>
            </section>
            {insight && <section aria-labelledby="related-insight-heading" className="mt-8 rounded-2xl border border-white/15 bg-[#111216] p-6 md:p-7">
              <h2 id="related-insight-heading" className="text-sm font-semibold text-[#efb184]">Read the related insight</h2>
              <Link href={`/insights/${insight.slug}`} className="mt-3 block text-xl font-semibold leading-8 text-white underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#efb184]">{insight.title}</Link>
              <p className="mt-3 text-base leading-7 text-neutral-300">{insight.excerpt}</p>
            </section>}
            {relatedService && <section aria-labelledby="related-glossary-service-heading" className="mt-8 border-t border-white/15 pt-7">
              <h2 id="related-glossary-service-heading" className="text-xl font-semibold text-white">Related legal services</h2>
              <Link href={`/services/${relatedService.slug}`} className="button-secondary mt-4">{relatedService.title}</Link>
            </section>}
            <Link href={`/glossary#${term.slug}`} className="text-link mt-7 inline-flex min-h-11 items-center">Back to the glossary</Link>
          </div>

          <aside className="self-start rounded-2xl border border-white/15 bg-[#111216] p-6 lg:sticky lg:top-28" aria-label="Discuss your business">
            <p className="eyebrow">Vertalis Legal Counsel</p>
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
