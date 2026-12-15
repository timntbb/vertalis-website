import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import PracticeArtwork from "@/components/PracticeArtwork";
import PageHero from "@/components/PageHero";
import { ArrowUpRight } from "lucide-react";
import "../services.css";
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
    <main id="main-content" tabIndex={-1} className="services-page service-detail min-h-screen overflow-x-hidden">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={serviceSchema} />

      <nav aria-label="Breadcrumb" className="site-container service-breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/services">Services</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{practice.title}</li>
        </ol>
      </nav>
      <PageHero eyebrow="Vertalis / How we help" title={practice.h1} description={<p>{practice.intro}</p>} className="service-detail-hero">
        <div className="flex flex-wrap gap-4">
          <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
          <a href="#common-matters" className="button-secondary">Explore common matters</a>
        </div>
      </PageHero>

      <div className="service-section-nav">
        <nav aria-label="On this page" className="site-container">
          <a href="#common-matters">Common matters</a>
          <a href="#situations">When to seek counsel</a>
          <a href="#approach">Our approach</a>
          <a href="#related-insights">Related Insights</a>
        </nav>
      </div>

      <section id="common-matters" className="page-content" aria-labelledby="common-matters-heading">
        <div className="service-introduction">
          <div>
            <p className="section-kicker">Common matters</p>
            <h2 id="common-matters-heading" className="services-heading">{practice.seoH2}</h2>
            <p className="services-copy">Practical legal guidance built around the decisions, obligations, and relationships that keep your business moving.</p>
          </div>
          <div className="service-practice-art" aria-hidden="true"><PracticeArtwork slug={practice.slug} variant="hero" /></div>
        </div>
        <div className="service-matters">
          {practice.matters.map((matter, index) => (
            <Link href={`/services/${slug}/${matter.slug}`} key={matter.slug} className="service-matter">
              <span className="service-matter__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{matter.title} <ArrowUpRight className="inline text-[#e88d47]" aria-hidden="true" /></h3>
              <p>{matter.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="situations" className="service-situations" aria-labelledby="situations-heading">
        <div className="page-content service-split">
          <div>
            <p className="section-kicker">When businesses call Vertalis</p>
            <h2 id="situations-heading" className="services-heading">Legal counsel should meet the business problem.</h2>
          </div>
          <ul>{practice.situations.map((situation) => <li key={situation}>{situation}</li>)}</ul>
        </div>
      </section>

      <section id="approach" className="editorial-panel service-approach" aria-labelledby="approach-heading">
        <div className="page-content service-split">
          <div>
            <p className="section-kicker">How Vertalis approaches it</p>
            <h2 id="approach-heading" className="services-heading">Business-minded counsel for the next decision.</h2>
          </div>
          <div className="services-copy">
            <p>{practice.approach}</p>
            <p>Vertalis serves growing companies across North Texas, including Frisco, McKinney, Prosper, Plano, North Dallas, and the broader Dallas-Fort Worth area.</p>
          </div>
        </div>
      </section>

      <section id="related-insights" className="page-content" aria-labelledby="related-insights-heading">
        <div className="services-section-heading">
          <div>
            <p className="section-kicker">Related Insights</p>
            <h2 id="related-insights-heading">Keep exploring the issue.</h2>
          </div>
          <Link href="/insights" className="text-link">View all Insights</Link>
        </div>
        <div className={`service-insights ${relatedInsights.length === 3 ? "service-insights--three" : ""}`}>
          {relatedInsights.map((insight) => (
            <Link key={insight.slug} href={`/insights/${insight.slug}`} className="architectural-card service-insight">
              <p className="service-insight__meta">{insight.category}{insight.readTime ? ` · ${insight.readTime}` : ""}</p>
              <h3>{insight.title}</h3>
              <p>{insight.excerpt}</p>
              <span className="practice-directory__link">Read insight <ArrowUpRight aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="services-invitation" aria-labelledby="consultation-heading">
        <div className="page-content services-callout">
          <div>
            <h2 id="consultation-heading">Ready to discuss your business?</h2>
            <p className="services-copy">Talk with Vertalis about the legal issue in front of your company and the next practical step.</p>
          </div>
          <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
        </div>
      </section>
      <nav className="site-container service-next" aria-label="Other practices">
        <Link href={`/services/${previous.slug}`} className="text-link">{previous.title}</Link>
        <Link href={`/services/${next.slug}`} className="text-link">{next.title}</Link>
      </nav>
    </main>
  );
}
