import { reviewProject } from "@/components/reviews/plans";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { buildOrganizationSchema, JsonLd } from "@/components/StructuredData";
import { organizationId, siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import { path as contractPath, fee } from "@/components/ContractPackage";
import { agreementPath, fees, tiers } from "@/components/llcFees";
import { path as websitePath, packages, money } from "../website-legal-package/packages";
import s from "./directory.module.css";

const path = "/services/flat-fee-projects";
const url = siteUrl + path;
const title = "Flat-Fee Legal Projects for Texas Businesses | Vertalis";
const description = "Compare flat fees for Texas contract review and drafting, LLC operating agreements, commercial lease review and website legal packages.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { ...sharedOpenGraph, title, description, url, type: "website" },
  twitter: { ...sharedTwitter, title, description },
};

const projects = [
  reviewProject("contract"),
  {
    name: "Business contract package", href: contractPath,
    intro: "Set the terms for your next customer project. Depending on how you work, your package may include a reusable services agreement, statement of work and change order.",
    action: "See what the package covers",
    options: [{ label: "Custom contract package", price: fee, href: contractPath }],
  },
  {
    name: "LLC operating agreements", href: agreementPath,
    intro: "Decide who can sign for the company, how owners get paid and what happens if a member leaves. Pricing covers a custom agreement or a straightforward restatement.",
    action: "Compare fees by member count",
    options: tiers.map((tier,i) => ({ label: tier.members, price: fees[i], href: agreementPath+"#fees" })),
  },
  reviewProject("lease"),
  {
    name: "Website legal packages", href: websitePath,
    intro: "Match your terms and privacy policy to what customers do on your site, from requesting a quote to subscribing to software or selling through a marketplace.",
    action: "Compare website packages",
    options: packages.map(item => ({ label: item.name, price: money(item.price)+"+", href: websitePath+"#"+item.id })),
  },
];

export default function FlatFeeProjects() {
  return <main id="main-content" tabIndex={-1} className={s.page}>
    <JsonLd data={{"@context":"https://schema.org","@type":"CollectionPage","@id":url,name:title,url,description,
      isPartOf:{"@id":siteUrl+"/#website"},publisher:buildOrganizationSchema(),
      mainEntity:{"@type":"ItemList","@id":url+"#projects",numberOfItems:projects.length,itemListElement:projects.map((project,index)=>({
        "@type":"ListItem",position:index+1,name:project.name,url:siteUrl+project.href,
        item:{"@type":"Service","@id":siteUrl+project.href+"#service",url:siteUrl+project.href,
          name:project.name,provider:{"@id":organizationId}},
      }))}}}/>
    <header className={s.hero}>
      <div className="site-container">
        <Link href="/services" className={s.back}>← All legal services</Link>
        <h1>Flat-fee <em>projects</em></h1>
        <p>Choose the work you need and see what’s included. A plus sign marks a starting fee. We’ll confirm the scope and your flat fee in writing before you hire us.</p>
      </div>
    </header>
    <div className={s.paper}><div className="site-container">
      {projects.map((project,i)=><section key={project.href} className={s.row} aria-labelledby={"project-"+i}>
        <span aria-hidden="true" className={s.number}>0{i+1}</span>
        <div>
          <h2 id={"project-"+i}><Link href={project.href}>{project.name}</Link></h2>
          <p>{project.intro}</p>
          <Link className={s.action} href={project.href}>{project.action} <ArrowUpRight size={18} aria-hidden="true"/></Link>
        </div>
        <ul className={s.prices}>{project.options.map(option=><li key={option.label}>
          <Link href={option.href}><span>{option.label}</span><strong>{option.price}</strong><ArrowUpRight size={16} aria-hidden="true"/></Link>
        </li>)}</ul>
      </section>)}
    </div></div>
    <div className={"site-container "+s.end}>
      <div><h2>Have a different project in mind?</h2>
      <p>Tell Tim what you’re working on and when you need it. The free call can help clarify whether a flat fee makes sense for your project.</p></div>
      <Link href="/consultation?view=schedule" className="button-primary">Schedule a Free Consultation <ArrowUpRight size={18} aria-hidden="true"/></Link>
    </div>
  </main>;
}
