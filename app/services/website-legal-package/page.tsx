import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { buildOrganizationSchema, JsonLd } from "@/components/StructuredData";
import { organizationId, siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import { money, packages, path } from "./packages";
import WebsiteCheck from "./WebsiteCheck";
import w from "./website.module.css";
import AttorneyConsultation from "@/app/insights/content/AttorneyConsultation";
import s from "@/components/Package.module.css";

const title = "Website Legal Packages for Texas Businesses | Vertalis";
const description = "Compare attorney-drafted website terms and privacy policies for Texas businesses, online stores, SaaS apps and marketplaces. Packages start at $1,750.";
const url = siteUrl+path;
export const metadata: Metadata = {
  title, description, alternates: { canonical:path },
  openGraph:{...sharedOpenGraph,title,description,url,type:"website"},
  twitter:{...sharedTwitter,title,description},
};

const questions = [
  ["existing","Can you work with our existing terms and privacy policy?","Yes. Tell us what has changed since you published them. We’ll discuss whether targeted revisions or a replacement makes more sense. Document review begins after engagement."],
  ["pricing","What could increase the fee?","Multiple products, complex payout rules, AI features, regulated data and operations across jurisdictions can add work. We’ll confirm the scope and flat fee in writing before you hire us."],
  ["developer","Will you make changes to our website?","Your developer publishes the documents and implements the settings. We provide written directions for the relevant screens and walk you through them. Technical testing and a full privacy audit are separate projects."],
  ["additional","What if we need more revisions or a separate agreement?","Each package includes one consolidated revision round. We’ll get your approval before doing additional work at our prevailing hourly rate. Enterprise contracts, data processing agreements and negotiations are quoted separately."],
  ["planning","What should I have ready for the free call?","A public URL or a description of your product is enough to start. Be ready to explain how a visitor becomes a customer. Please keep passwords, customer records and confidential materials out of the booking form."],
];
export default function WebsitePage(){
  return <main id="main-content" tabIndex={-1} className={s.page}>
    <JsonLd data={buildOrganizationSchema()} />
    <JsonLd data={{"@context":"https://schema.org","@type":"Service",
      "@id":url+"#service",mainEntityOfPage:url,
      isRelatedTo:{"@id":siteUrl+"/services/contracts-transactions#service"},
      name:"Website legal packages",url,description,provider:{"@id":organizationId},areaServed:"Texas",offers:packages.map(p=>({"@type":"Offer","@id":url+"#offer-"+p.id,
        seller:{"@id":organizationId},itemOffered:{"@id":url+"#service"},name:p.name,url:url+"#"+p.id,priceSpecification:{"@type":"PriceSpecification",minPrice:p.price,priceCurrency:"USD"}}))}}/>
    <section className={s.hero}><div className="site-container">
      <p className={s.label}>Vertalis Legal Counsel / Frisco, Texas</p>
      <h1>Website <em>legal packages</em></h1>
      <p className={s.lead}>What does a customer agree to when they click “Start free trial”? We draft terms and privacy policies around what happens on your site, from the first visit through cancellation.</p>
      <p className={s.price}>From {money(packages[0].price)} <span>Flat fee confirmed before engagement</span></p>
      <div className={s.actions}><a className={s.primary} href="#packages">Compare packages <ArrowUpRight size={18}/></a><a className={s.link} href="#finder">Which package fits my business?</a></div>
    </div></section>
    <section className={s.ivory} id="packages"><div className={"site-container "+w.block}>
      <p className={s.label}>Starting fees</p>
      <h2 className={s.heading}>What can customers <em>do on your site?</em></h2>
      <p>Open a package to see the typical documents and an example of what we’ll discuss.</p>
      <div className={w.grid}>{packages.map(p=><details id={p.id} key={p.id}>
        <summary><span>{p.name}</span><strong>{money(p.price)}+</strong><span className={w.fit}>{p.fit}</span><span className={w.show}>View details</span><span className={w.hide}>Close details</span></summary>
        <ul className={s.included}>{p.items.map(item=><li key={item}>{item}</li>)}</ul>
        <p>{p.example}</p>
        <a className={s.link} href="#launch-consultation">Schedule a Free Consultation</a>
      </details>)}</div>
      <p className={s.small}>Each price is a starting point for one website or product. We’ll identify the documents you need and agree on a flat fee before drafting begins.</p>
    </div></section>
    <section className={"site-container "+s.split} id="finder">
      <div><p className={s.label}>Package finder</p>
        <h2 className={s.heading}>Which package <em>fits?</em></h2>
        <p>Answer ten questions for a suggested package and a list of points to discuss with Tim. This tool gives you a starting point for the call. It doesn’t determine your legal obligations or provide a binding quote.</p>
        <p className={s.small}>Answers stay in this tab and aren’t included in your booking.</p>
        <a className={s.link} href="#launch-consultation">Skip to scheduling</a>
      </div><WebsiteCheck/>
    </section>
    <section className={s.ivory}><div className={"site-container "+s.split}>
      <div><p className={s.label}>Working with Vertalis</p><h2 className={s.heading}>What your <em>fee covers</em></h2>
        <ul className={s.included}>{["Review of the agreed website or product flow, data collection and tracking tools","Custom drafting and one consolidated round of revisions","Editable final documents, written placement instructions and one implementation walkthrough"].map(item=><li key={item}>{item}</li>)}</ul>
        <p>For further reading, see our guides to <Link className={w.inline} href="/faq/online-contract-acceptance">online acceptance</Link>, <Link className={w.inline} href="/faq/website-tracking-customer-data">website tracking</Link> and <Link className={w.inline} href="/insights/online-marketplace-launch-documents">marketplace documents</Link>.</p>
      </div>
      <div><h2 className={s.heading}>Common questions</h2>{questions.map(([id,title,answer])=><details key={id} id={id}><summary>{title}</summary><p>{answer}</p><a className={s.link} href={"#"+id}>Link to this question</a></details>)}</div>
    </div></section>
    <div className={"site-container "+s.end}><AttorneyConsultation topic="launch" heading="Walk Tim through your website" description="We’ll discuss how customers use your site, which documents may fit and what could affect the fee. Review and drafting begin after engagement."/>
      <Link href="/consultation?view=schedule" className={s.link}>Schedule a Free Consultation</Link>
    </div>
  </main>;
}
