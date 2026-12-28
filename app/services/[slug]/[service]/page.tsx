import { searchMetadata } from "@/lib/search-metadata";
import Review from "@/components/reviews/Review";
import { plans } from "@/components/reviews/plans";
import { AgreementOffer } from "@/components/AgreementOffer";
import { tiers } from "@/components/llcFees";
import { PackageCard } from "@/components/ContractPackage";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CounselPage } from "@/components/Counsel";
import ServiceIntro from "../../ServiceIntro";
import VertalisTextBox from "@/components/VertalisTextBox";
import { JsonLd, buildOrganizationSchema } from "@/components/StructuredData";
import { organizationId, siteInfo, siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import { getInsightPost } from "@/app/insights/data";
import { getGlossaryTerm } from "@/app/glossary/data";
import { findOffering, offerings } from "../../offerings";
import "../../services.css";
import "./offering.css";

function reviewKind(service:string){
  return service==="commercial-leases" ? "lease" as const : service==="contract-drafting-review" ? "contract" as const : null;
}

type Props = { params: Promise<{ slug: string; service: string }> };

export function generateStaticParams() {
  return offerings.map(item => ({ slug: item.practice.slug, service: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, service } = await params;
  const item = findOffering(slug, service);
  if (!item) notFound();
  const title = service === "operating-agreements" ? item.seo + " | From $500" : item.seo + " | Vertalis";
  const kind = reviewKind(service);
  const description = kind ? plans[kind].description : item.seoDescription;
  return {
    title, description,
    ...searchMetadata[item.href],
    alternates: { canonical: item.href },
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
      <Link data-markdown="omit" href="/consultation?view=message" className="offering-consult">
        Contact us <ArrowUpRight size={18} aria-hidden="true" />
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

  const kind = reviewKind(service);
  const agreement = service === "operating-agreements";
  return <main id="main-content" tabIndex={-1} className="services-page offering">
    <JsonLd data={buildOrganizationSchema()} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
      url, mainEntityOfPage: url, name: item.title, description: kind ? plans[kind].description : item.seoDescription,
      ...(kind ? {offers:plans[kind].tiers.map(t=>({"@type":"Offer", "@id":url+"#offer-"+t.id,
        seller:{"@id":organizationId}, itemOffered:{"@id":url+"#service"}, name:t.name, url:url+"#"+t.id,
        priceSpecification:{"@type":"PriceSpecification",minPrice:t.price,priceCurrency:"USD"}}))} : {}),
      ...(agreement ? { offers: tiers.map((t,i)=>({"@type":"Offer","@id":url+"#offer-"+(i+1),
        seller:{"@id":organizationId},itemOffered:{"@id":url+"#service"},name:"Custom operating agreement for "+t.members,...(t.startingAt ? {priceSpecification:{"@type":"PriceSpecification",minPrice:t.price,priceCurrency:"USD"}} : {price:t.price,priceCurrency:"USD"}),url:url+"#fees"})) } : {}),
      serviceType: item.title, category: item.practice.title,
      isRelatedTo: { "@id": `${siteUrl}/services/${slug}#service` },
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
    {agreement ? <AgreementOffer>
      <div className="page-content offering-grid">
        <article><h2 className="section-kicker">Common situations</h2>
          {item.needs.map(({situation,response})=><ServiceQuestion key={situation} prompt={situation} answer={response} />)}
          {item.questions.filter(({question})=>question.startsWith("What if") || question.startsWith("Is an operating")).map(({question,answer})=><ServiceQuestion key={question} prompt={question} answer={answer}/>)}
        </article>
        <aside aria-label="Related resources">
          <ReadingList heading="Related Insights" links={articles} />
          <ReadingList heading="Key terms" links={terms} />
          <ReadingList heading="Connected services" links={related} />
        </aside>
      </div>
    </AgreementOffer> : service === "outside-general-counsel" ? <CounselPage /> : <>
    {kind && <Review kind={kind} />}
    <div className="service-opening">
      <div className="page-content service-spread">
        {kind ? <div><h2 className="services-heading">More about {item.title}</h2><p className="services-copy">{item.intro}</p></div> : <ServiceIntro title={item.title} description={item.intro} practice={item.practice} />}
        <section id="common-needs" aria-labelledby="needs-title">
          <h2 className="section-kicker" id="needs-title">What brings you here?</h2>
          {item.needs.map(({ situation, response }) => (
            <ServiceQuestion key={situation} prompt={situation} answer={response} />
          ))}
          <nav className="offering-jumps" aria-label="On this page">
            <a className="text-link" href="#review">How we help ↓</a>
            <a className="text-link" href="#questions-title">Common questions ↓</a>
          </nav>
        </section>
      </div>
    </div>
    <div className="page-content offering-grid" id="review">
      <article>
        <p className="section-kicker">A closer look</p>
        <h2 className="services-heading">{item.question}</h2>
        <p className="services-copy">{item.scenario}</p>
        <h2 className="section-kicker">How Vertalis helps</h2>
        <p className="services-copy">{item.work}</p>
        {service === "entity-formation-restructuring" && (
          <p className="services-copy">Compare <Link href="/faq/formation-cost">Texas LLC formation costs</Link> and consider <Link href="/faq/assumed-name">when a DBA might be enough</Link>.</p>
        )}
        {service === "employment-agreements" && (
          <p className="services-copy">Review <Link href="/faq/final-pay#commissions">when commissions may be due after an employee leaves</Link>.</p>
        )}
        {service === "indemnity-guarantees" && (
          <p className="services-copy">See how an indemnification exception can affect a <Link href="/insights/master-services-agreement-drafting">negotiated liability cap on a $50,000 contract</Link>.</p>
        )}
        {service === "commercial-leases" && (
          <p className="services-copy">If you have already signed a lease and need to relocate, close a location or reduce expenses, review your <Link href="/insights/can-a-business-get-out-of-a-commercial-lease-in-texas">options for getting out of a commercial lease in Texas</Link>.</p>
        )}
      </article>
      <aside aria-label="Related resources">
        <ReadingList heading="Related Insights" links={articles} />
        <ReadingList heading="Key terms" links={terms} />
        <ReadingList heading="Connected services" links={related} />
      </aside>
    </div>
    <PackageCard slug={service} />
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
    <div className="site-container service-closing"><VertalisTextBox /></div>
    </>}
  </main>;
}
