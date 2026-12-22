import { PackageFeature } from "@/components/ContractPackage";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import ServiceIntro from "../ServiceIntro";
import { ArrowUpRight } from "lucide-react";
import "../services.css";
import Link from "next/link";
import VertalisTextBox from "@/components/VertalisTextBox";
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
    mainEntityOfPage: pageUrl,
    isRelatedTo: practice.matters.map(({ slug, title }) => ({
      "@type": "Service", "@id": `${pageUrl}/${slug}#service`,
      url: `${pageUrl}/${slug}`, name: title,
    })),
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
      <div className="service-opening">
        <div className="page-content service-spread">
          <ServiceIntro title={practice.h1} description={practice.intro} practice={practice} />
          <section id="common-matters" aria-labelledby="matters-heading" className="service-matters">
            <h2 id="matters-heading" className="section-kicker">Choose a service</h2>
            {practice.matters.map(matter => (
              <Link href={`/services/${slug}/${matter.slug}`} key={matter.slug}>
                <div><h3>{matter.title}</h3><p>{matter.description}</p></div>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </section>
        </div>
      </div>
      <div className="page-content service-spread practice-context">
        <section id="situations">
          <h2 className="section-kicker">When to call</h2>
          <ul>{practice.situations.map(situation => <li key={situation}>{situation}</li>)}</ul>
        </section>
        <section id="approach">
          <h2 className="section-kicker">Our approach</h2>
          <p>{practice.approach}</p>
          {practice.slug === "people-operations" && (
            <p>Start with our guide to <Link href="/insights/first-employee-texas-legal-checklist">hiring your first employee in Texas</Link> or review how to determine whether someone is an <Link href="/insights/employee-vs-contractor-structure">employee or independent contractor</Link>.</p>
          )}
          <Link className="text-link" href="/consultation?view=schedule">Discuss your situation <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section>
      </div>
      {slug === "contracts-transactions" && <PackageFeature />}
      <section id="related-insights" className="page-content practice-reading">
        <h2 className="section-kicker">Related Insights</h2>
        {relatedInsights.map(insight => (
          <Link key={insight.slug} href={`/insights/${insight.slug}`}>
            {insight.title} <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
        <Link href="/insights" className="text-link">All Insights</Link>
      </section>
      <div className="site-container service-closing"><VertalisTextBox /></div>
      <nav className="site-container service-next" aria-label="Other practices">
        <Link href={`/services/${previous.slug}`} className="text-link">{previous.title}</Link>
        <Link href={`/services/${next.slug}`} className="text-link">{next.title}</Link>
      </nav>
    </main>
  );
}
