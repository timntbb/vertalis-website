import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { buildOrganizationSchema, JsonLd } from "@/components/StructuredData";
import { organizationId, siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import { fee, path, timing } from "@/components/ContractPackage";
import { PackageCheck } from "@/components/PackageCheck";
import AttorneyConsultation from "@/app/insights/content/AttorneyConsultation";
import s from "@/components/Package.module.css";

const title = "Business Contract Package | Texas Attorney | "+fee;
const description = "Custom contracts for Texas service businesses. One flat fee of "+fee+" covers agreed drafting, revisions, editable forms, written guidance and a walkthrough.";
const url = siteUrl+path;
export const metadata: Metadata = {
  title, description, alternates: { canonical:path },
  openGraph:{...sharedOpenGraph,title,description,url,type:"website"},
  twitter:{...sharedTwitter,title,description},
};
const examples = [
  ["Consulting", "Your client calls about a second project", "Use a master services agreement for recurring terms and a short statement of work for each new assignment. A confidentiality agreement may help before the first engagement."],
  ["Agency work", "A customer asks for another round of designs", "Define included revisions, ownership and payment in your client agreement. Use a change order to approve the extra fee and new delivery date."],
  ["Training", "A company wants a workshop for its staff", "A service agreement can govern the company relationship. A workshop order sets attendance and cancellation terms. Participants may need their own acknowledgment."],
  ["Software services", "You’re quoting a custom integration", "Define the deliverables, testing and handoff in a statement of work. Identify what the client can use and which tools your business retains."],
  ["Independent services", "Another provider helps deliver the work", "Compare the promises in your customer agreement with the contractor’s obligations. Check who may use client information and who must fix incomplete work."],
];
export default function PackagePage() {
  return <main id="main-content" tabIndex={-1} className={s.page}>
    <JsonLd data={buildOrganizationSchema()} />
    <JsonLd data={{"@context":"https://schema.org","@type":"Service",
      "@id":url+"#service",mainEntityOfPage:url,
      isRelatedTo:{"@id":siteUrl+"/services/contracts-transactions#service"},
      name:"Business Contract Package",description,url,provider:{"@id":organizationId},areaServed:"Texas",offers:{"@type":"Offer","@id":url+"#offer",
        seller:{"@id":organizationId},itemOffered:{"@id":url+"#service"},url,priceSpecification:{"@type":"PriceSpecification",minPrice:1200,maxPrice:2500,priceCurrency:"USD"}}}}/>
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:["Home","Services","Business Contract Package"].map((name,i)=>({"@type":"ListItem",position:i+1,name,item:[siteUrl,siteUrl+"/services",url][i]}))}}/>
    <header className={s.hero}><div className="site-container">
      <p className={s.label}>Vertalis Legal Counsel &nbsp; / &nbsp; Frisco, Texas</p>
      <h1>Custom contracts for <em>Texas small businesses</em></h1>
      <p className={s.lead}>Your customer approved the proposal. What do you send them to sign? We prepare reusable agreements around the way you price, deliver and get paid for your work.</p>
      <p className={s.price}>{fee} <span>Business Contract Package · Flat fee</span></p>
      <p className={s.small}>For qualifying engagements. We confirm one price and the documents included before you hire us.</p>
      <div className={s.actions}><Link className={s.primary} href="/consultation?view=schedule">Schedule a Free Consultation <ArrowUpRight size={18} aria-hidden /></Link><a href="#contract-check" className={s.link}>Which contracts fit my business?</a></div>
    </div></header>
    <section className={s.ivory}><div className={'site-container '+s.split}>
      <div><p className={s.label}>One customer relationship</p><h2 className={s.heading}>What changes on the <em>second project?</em></h2>
      <p>Suppose a customer hires your consulting firm for a $6,000 project. Two weeks later, they want you to include a second location. Next month, they call about an entirely different assignment.</p></div>
      <ol className={s.steps}>{[
        ["Set the terms once", "Your services agreement addresses payment, confidentiality, cancellation and other terms you expect to carry forward."],
        ["Define the assignment", "The statement of work identifies the deliverables, price and dates for the first location. Use a new one for the next assignment if the agreement permits."],
        ["Approve the extra work", "Before starting the second location, document the additional fee and revised schedule in a change order."],
      ].map(([name,copy],i)=><li key={name}><span>0{i+1}</span><div><h3>{name}</h3><p>{copy}</p></div></li>)}</ol>
    </div></section>
    <section className={'site-container '+s.split}>
      <div><p className={s.label}>Scope and timing</p><h2 className={s.heading}>What your <em>fee covers</em></h2>
      <p>We start with how you work today, whether you’re signing your first customer or replacing forms your team has used for years.</p>
      <p>{timing}</p><p>That target applies to the first drafts. Final delivery depends on your feedback and the agreed revisions.</p></div>
      <div><ul className={s.included}>
        <li>Consultation and assessment of your contracting process</li>
        <li>Attorney drafting tailored to the agreed service offering</li>
        <li>Editable Word documents and written instructions for using each form</li>
        <li>Revisions within the agreed scope and a walkthrough with Tim Nichols</li>
      </ul><p>The fee depends on the work involved, including who signs, how you bill and whether the forms need to work across multiple assignments. Your proposal specifies the forms, revision rounds and walkthrough.</p>
      <p>We request the agreed fee in advance. Negotiations with third parties, additional service lines, complex licensing and specialized regulatory matters are quoted separately. We get your approval before expanding the work.</p>
      <Link className={s.link} href="/insights/business-contract-drafting-cost">How to compare contract drafting fees</Link></div>
    </section>
    <section className={s.ivory}><div className={'site-container '+s.split}>
      <div><p className={s.label}>Examples by business</p><h2 className={s.heading}>How might your contracts <em>work together?</em></h2><p>These examples illustrate possible combinations. The package is tailored to your business and carries no fixed document count.</p></div>
      <div>{examples.map(([name,question,copy])=><details key={name}><summary>{name}</summary><h3>{question}</h3><p>{copy}</p></details>)}</div>
    </div></section>
    <section className={'site-container '+s.split} id="contract-check">
      <div><p className={s.label}>Contract needs assessment</p><h2 className={s.heading}>Which contracts <em>fit your business?</em></h2>
      <p>Answer six questions for a list to discuss with your attorney. No email required. Your answers stay on this page and clear on reset or reload.</p><p>This guide does not establish eligibility, quote a fee or provide a legal opinion.</p></div>
      <PackageCheck/>
    </section>
    <section className={s.ivory}><div className={'site-container '+s.split}>
      <div><p className={s.label}>Before you decide</p><h2 className={s.heading}>A few practical questions</h2>
      <Link className={s.link} href="/faq/business-contract-package">Read all package FAQs</Link></div>
      <div>
        <details><summary>What should I bring to the call?</summary><p>Be ready to describe a typical job, what changes between customers and your deadline. Please leave confidential details out of the booking form. We’ll explain how to share documents after checking for conflicts.</p></details>
        <details><summary>Can I use these forms again?</summary><p>We design the agreed forms for repeat use in your business. The instructions explain which details change with each job and when a new arrangement warrants review.</p></details>
        <details><summary>What if I only need one contract?</summary><p>We can discuss <Link className={s.link} href="/services/contracts-transactions/contract-drafting-review">individual drafting or review</Link> during your consultation. If contracts regularly come back with revisions, consider <Link className={s.link} href="/services/people-operations/outside-general-counsel">ongoing counsel</Link>.</p></details>
      </div></div></section>
    <section className={'site-container '+s.end}><AttorneyConsultation topic="package" heading="Have a customer ready to sign?" description="Tell us what you sell, how you charge and when you need the documents. We’ll discuss fit, timing and the scope of a flat-fee proposal."/></section>
  </main>;
}
