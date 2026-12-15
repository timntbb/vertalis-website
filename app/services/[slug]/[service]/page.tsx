import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/Button";
import { JsonLd, buildOrganizationSchema } from "@/components/StructuredData";
import { organizationId, siteInfo, siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import { getInsightPost } from "@/app/insights/data";
import { getGlossaryTerm } from "@/app/glossary/data";
import { findOffering, offerings } from "../../offerings";
import "../../services.css";
import "./offering.css";

type Props = { params: Promise<{ slug: string; service: string }> };

export function generateStaticParams() {
  return offerings.map(item => ({ slug: item.practice.slug, service: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, service } = await params;
  const item = findOffering(slug, service);
  if (!item) notFound();
  const title = item.seo + " | Vertalis";
  const description = item.intro;
  return {
    title, description, alternates: { canonical: item.href },
    openGraph: { ...sharedOpenGraph, title, description, url: siteUrl + item.href, type: "website", siteName: "Vertalis" },
    twitter: { ...sharedTwitter, title, description, card: "summary_large_image" },
  };
}

function ServiceQuestion({ prompt, answer }: { prompt: string; answer: string }) {
  return (
    <details className="offering-question">
      <summary>
        <h3>{prompt}</h3>
      </summary>
      <p>{answer}</p>
      <Link href="/consultation?view=schedule" className="offering-consult">
        Schedule a free consultation <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </details>
  );
}

function ReadingList({ heading, links }: { heading: string; links: { href: string; title: string }[] }) {
  if (!links.length) return null;
  return <section>
    <h3 className="section-kicker">{heading}</h3>
    <ul>{links.map(({ href, title }) => <li key={href}>
      <Link href={href}>{title}<ArrowUpRight size={19} aria-hidden="true" /></Link>
    </li>)}</ul>
  </section>;
}

export default async function OfferingPage({ params }: Props) {
  const { slug, service } = await params;
  const item = findOffering(slug, service);
  if (!item) notFound();
  const url = siteUrl + item.href;
  const crumbs = [
    { title: "Home", href: "/" }, { title: "Services", href: "/services" },
    { title: item.practice.title, href: "/services/" + slug }, item,
  ];
  const articles = item.insights.map(id => {
    const post = getInsightPost(id);
    if (!post) throw new Error("Unknown Insight " + id);
    return { href: "/insights/" + id, title: post.title };
  });
  const terms = item.terms.map(id => {
    const term = getGlossaryTerm(id);
    if (!term) throw new Error("Unknown term " + id);
    return { href: "/glossary/" + id, title: term.name };
  });
  const related = offerings.filter(other => item.related.includes(other.slug) || other.related.includes(service));

  return <main id="main-content" tabIndex={-1} className="services-page offering">
    <JsonLd data={buildOrganizationSchema()} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
      url, name: item.title, description: item.intro, serviceType: item.practice.title,
      provider: { "@id": organizationId }, areaServed: siteInfo.areaServed,
    }} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: crumbs.map(({ title, href }, index) => ({
        "@type": "ListItem", position: index + 1, name: title, item: siteUrl + href,
      })),
    }} />
    <nav aria-label="Breadcrumb" className="site-container service-breadcrumb">
      <ol>{crumbs.map(({ href, title }) => <li key={href}>
        {href === item.href ? <span aria-current="page">{title}</span> :
          <><Link href={href}>{title}</Link> <span aria-hidden="true"> /</span></>}
      </li>)}</ol>
    </nav>
    <PageHero className="service-detail-hero" eyebrow={item.practice.title} title={item.title} description={<p>{item.intro}</p>}>
      <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
      <a className="button-secondary" href="#common-needs">Explore common needs</a>
    </PageHero>
    <section className="page-content offering-needs" id="common-needs" aria-labelledby="needs-title">
      <div>
        <p className="section-kicker">Common needs</p>
        <h2 id="needs-title">What brings you here?</h2>
      </div>
      <div>
        {item.needs.map(({ situation, response }) => (
          <ServiceQuestion key={situation} prompt={situation} answer={response} />
        ))}
      </div>
    </section>

    <div className="page-content offering-grid" id="review">
      <article>
        <p className="section-kicker">A closer look</p>
        <h2 className="services-heading">{item.question}</h2>
        <p className="services-copy">{item.scenario}</p>
        <h2 className="section-kicker">How Vertalis helps</h2>
        <p className="services-copy">{item.work}</p>
      </article>
      <aside aria-label="Related resources">
        <ReadingList heading="Related Insights" links={articles} />
        <ReadingList heading="Key terms" links={terms} />
        <ReadingList heading="Connected services" links={related} />
      </aside>
    </div>
    <section className="offering-questions" aria-labelledby="questions-title">
      <div className="page-content">
        <h2 className="section-kicker" id="questions-title">Questions about {item.title}</h2>
        <div className="offering-answers">
          {item.questions.map(({ question, answer }) => (
            <ServiceQuestion key={question} prompt={question} answer={answer} />
          ))}
        </div>
      </div>
    </section>
    <section className="services-invitation">
      <div className="page-content services-callout">
        <div><h2>What decision is in front of you?</h2>
          <p className="services-copy">Talk with Vertalis in Frisco about your business, your timeline and the scope of legal help you need. We serve businesses across North Texas.</p>
        </div>
        <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
      </div>
    </section>
  </main>;
}
