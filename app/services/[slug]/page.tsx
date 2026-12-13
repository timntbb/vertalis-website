import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import PracticeArtwork from "@/components/PracticeArtwork";
import Link from "next/link";
import { Button } from "@/components/Button";
import { notFound } from "next/navigation";
import { JsonLd, buildOrganizationSchema } from "@/components/StructuredData";
import { getPractice, practices } from "../data";
import { getInsightPost } from "../../insights/data";
import { organizationId, siteInfo } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return practices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const practice = getPractice(slug);
  if (!practice) return {};

  return {
    title: practice.seoTitle,
    description: practice.seoDescription,
    alternates: { canonical: `/services/${practice.slug}` },
    openGraph: {
      ...sharedOpenGraph,
      title: practice.seoTitle,
      description: practice.seoDescription,
      url: `https://vertalislegal.com/services/${practice.slug}`,
      siteName: "Vertalis",
      type: "website",
    },
    twitter: {
      ...sharedTwitter,
      card: "summary_large_image",
      title: practice.seoTitle,
      description: practice.seoDescription,
    },
  };
}

export default async function PracticePage({ params }: PageProps) {
  const { slug } = await params;
  const practice = getPractice(slug);
  if (!practice) notFound();

  const currentIndex = practices.findIndex((item) => item.slug === slug);
  const previous = practices[(currentIndex - 1 + practices.length) % practices.length];
  const next = practices[(currentIndex + 1) % practices.length];
  const relatedInsights = practice.relatedInsights
    .map((insightSlug) => getInsightPost(insightSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));
  const pageUrl = `https://vertalislegal.com/services/${practice.slug}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vertalislegal.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://vertalislegal.com/services" },
      { "@type": "ListItem", position: 3, name: practice.title, item: pageUrl },
    ],
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    url: pageUrl,
    name: practice.title,
    description: practice.seoDescription,
    provider: { "@id": organizationId },
    areaServed: siteInfo.areaServed,
  };

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-x-hidden bg-[#0a0a0c] text-neutral-100">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={serviceSchema} />

      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#08080a] py-10 md:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_35%,rgba(192,96,32,0.12),transparent_55%)]" />
        <div className="site-container relative">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm leading-6 text-neutral-400">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href="/" className="underline decoration-white/20 underline-offset-4 hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/services" className="underline decoration-white/20 underline-offset-4 hover:text-white">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-neutral-300">{practice.title}</li>
            </ol>
          </nav>
          <div className="grid gap-8 lg:grid-cols-[1.5fr_.7fr] lg:items-center lg:gap-12">
            <div>
              <p className="eyebrow text-sm">Vertalis / How we help</p>
              <h1 className="mt-4 max-w-3xl text-[clamp(2.35rem,4.5vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-white">{practice.h1}</h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-300 md:text-lg">{practice.intro}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
                <a href="#common-matters" className="button-secondary">Explore common matters</a>
              </div>
            </div>
            <div aria-hidden="true" className="relative hidden min-h-[290px] items-center justify-center overflow-hidden rounded-3xl border border-[#c06020]/25 bg-[radial-gradient(circle_at_center,rgba(192,96,32,0.12),transparent_65%),#111216] lg:flex">
              <div className="absolute h-64 w-64 rounded-full border border-[#c06020]/20" />
              <PracticeArtwork slug={practice.slug} variant="hero" />
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-white/10 bg-[#111216]">
        <nav aria-label="On this page" className="site-container flex flex-wrap gap-x-6 gap-y-1 py-3 text-sm font-medium text-neutral-300">
          <a href="#common-matters" className="inline-flex min-h-11 items-center hover:text-[#efb184]">Common matters</a>
          <a href="#situations" className="inline-flex min-h-11 items-center hover:text-[#efb184]">When to seek counsel</a>
          <a href="#approach" className="inline-flex min-h-11 items-center hover:text-[#efb184]">Our approach</a>
          <a href="#related-insights" className="inline-flex min-h-11 items-center hover:text-[#efb184]">Related Insights</a>
        </nav>
      </div>

      <div className="site-container py-12 md:py-16">
        <section id="common-matters" aria-labelledby="common-matters-heading">
          <p className="eyebrow text-sm">Common matters</p>
          <h2 id="common-matters-heading" className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.18] tracking-[-0.03em] text-white md:text-[2.4rem]">{practice.seoH2}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-300">Practical legal guidance built around the decisions, obligations, and relationships that keep your business moving.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {practice.matters.map((matter, index) => (
              <article key={matter.title} className={`rounded-2xl border border-white/[0.13] bg-[#111216] p-6 ${practice.matters.length === 5 && index >= 3 ? "lg:col-span-3" : "lg:col-span-2"} ${practice.matters.length % 2 === 1 && index === practice.matters.length - 1 ? "sm:col-span-2" : ""}`}>
                <h3 className="text-xl font-semibold leading-7 tracking-[-0.02em] text-white">{matter.title}</h3>
                <p className="mt-3 text-base leading-7 text-neutral-300">{matter.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="situations" className="mt-12 border-t border-white/10 pt-10 md:mt-16 md:pt-12" aria-labelledby="situations-heading">
          <p className="eyebrow text-sm">When businesses call Vertalis</p>
          <h2 id="situations-heading" className="mt-4 text-3xl font-semibold leading-[1.18] tracking-[-0.03em] text-white md:text-[2.4rem]">Legal counsel should meet the business problem.</h2>
          <ul className="mt-7 grid gap-5 md:grid-cols-3">
            {practice.situations.map((situation) => (
              <li key={situation} className="border-l-2 border-[#c06020]/65 pl-5 text-base leading-7 text-neutral-300">{situation}</li>
            ))}
          </ul>
        </section>

        <section id="approach" className="mt-12 grid gap-6 rounded-3xl border border-[#c06020]/25 bg-[#111216] p-6 sm:p-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-10" aria-labelledby="approach-heading">
          <div>
            <p className="eyebrow text-sm">How Vertalis approaches it</p>
            <h2 id="approach-heading" className="mt-4 text-3xl font-semibold leading-[1.18] tracking-[-0.03em] text-white">Business-minded counsel for the next decision.</h2>
          </div>
          <div>
            <p className="text-base leading-8 text-neutral-300">{practice.approach}</p>
            <p className="mt-4 text-base leading-8 text-neutral-300">Vertalis serves growing companies across North Texas, including Frisco, McKinney, Prosper, Plano, North Dallas, and the broader Dallas-Fort Worth area.</p>
          </div>
        </section>

        <section id="related-insights" className="mt-12 border-t border-white/10 pt-10 md:mt-16 md:pt-12" aria-labelledby="related-insights-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-sm">Related Insights</p>
              <h2 id="related-insights-heading" className="mt-4 text-3xl font-semibold leading-[1.18] tracking-[-0.03em] text-white">Keep exploring the issue.</h2>
            </div>
            <Link href="/insights" className="text-link inline-flex min-h-11 items-center">View all Insights</Link>
          </div>
          <div className={`mt-7 grid gap-4 sm:grid-cols-2 ${relatedInsights.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {relatedInsights.map((insight) => (
              <Link key={insight.slug} href={`/insights/${insight.slug}`} className="group flex flex-col rounded-2xl border border-white/[0.13] bg-[#111216] p-6 transition-colors hover:border-[#df9865]/60 hover:bg-[#171417]">
                <p className="text-sm font-medium text-[#efb184]">{insight.category}{insight.readTime ? ` · ${insight.readTime}` : ""}</p>
                <h3 className="mt-3 text-xl font-semibold leading-7 text-white">{insight.title}</h3>
                <p className="mt-3 text-base leading-7 text-neutral-300">{insight.excerpt}</p>
                <span className="mt-auto pt-5 text-sm font-semibold text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4">Read insight</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-[#c06020]/30 bg-[#111216] p-6 sm:p-8 md:mt-16" aria-labelledby="consultation-heading">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
            <div>
              <h2 id="consultation-heading" className="text-2xl font-semibold leading-8 tracking-[-0.025em] text-white md:text-3xl">Ready to discuss your business?</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-300">Talk with Vertalis about the legal issue in front of your company and the next practical step.</p>
            </div>
            <Button href="/consultation?view=schedule" className="shrink-0 self-start">Schedule a Free Consultation</Button>
          </div>
        </section>
        <nav className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-5" aria-label="Other practices">
          <Link href={`/services/${previous.slug}`} className="text-link inline-flex min-h-11 items-center">{previous.title}</Link>
          <Link href={`/services/${next.slug}`} className="text-link inline-flex min-h-11 items-center">{next.title}</Link>
        </nav>
      </div>
    </main>
  );
}
