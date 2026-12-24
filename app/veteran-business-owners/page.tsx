import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AttorneyConsultation from "@/app/insights/content/AttorneyConsultation";
import { buildOrganizationSchema, JsonLd } from "@/components/StructuredData";
import { siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import s from "./veterans.module.css";

const path = "/veteran-business-owners";
const url = siteUrl + path;
const title = "Texas Business Lawyer for Veteran Business Owners | Vertalis";
const description = "Tim Nichols, U.S. Air Force veteran and founder of Vertalis in Frisco, helps Texas veteran business owners with contracts, ownership decisions and disputes.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { ...sharedOpenGraph, title, description, url, type: "website" },
  twitter: { ...sharedTwitter, title, description },
};

const matters = [
  {
    heading: "You landed a bigger contract.",
    body: "Your customer wants 60 days to pay. You have to pay your crew on Friday and buy materials before you start. I can review the proposed agreement and help you negotiate a deposit, progress payments and a clear process for approving extra work.",
    href: "/services/contracts-transactions/contract-drafting-review",
    label: "Contract review and negotiation",
  },
  {
    heading: "A friend you served with wants to buy in.",
    body: "You know how well you work together. What happens if one of you leaves a full-time job to run the company while the other keeps working elsewhere? We can work through compensation, voting rights and what either of you would have to pay to buy the other out.",
    href: "/services/company-ownership/operating-agreements",
    label: "LLC operating agreements",
  },
  {
    heading: "A customer won’t pay for the extra work.",
    body: "The project manager approved the change by text. Now the customer says you needed a signed change order. I can review the contract and the messages with you and help you weigh the cost of pursuing payment against what you stand to recover.",
    href: "/services/disputes-litigation/breach-of-contract",
    label: "Contract disputes",
  },
];

export default function VeteransPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
        name: "Business counsel for Texas veteran business owners", url, description,
        mainEntityOfPage: url, provider: buildOrganizationSchema(), areaServed: "Texas",
        audience: { "@type": "BusinessAudience", audienceType: "Veteran business owners" },
      }} />
      <div className="site-container">
        <section className={s.hero}>
          <div>
            <p className={s.kicker}>Frisco, Texas · Serving owners statewide</p>
            <h1>Business counsel for <em>fellow veterans.</em></h1>
            <p className={s.intro}>I’m Tim Nichols. I served in the U.S. Air Force and I’m an OEF/OIF veteran. Today I own and run Vertalis Legal Counsel here in Frisco.</p>
            <p className={s.note}>If you’ve gone from serving in uniform to running a business, we have that in common. When you call, start by telling me what you do and what’s on your desk that you’re hesitant to sign.</p>
            <Link className="button-primary" href="/consultation?view=schedule">Schedule a Free Consultation <ArrowUpRight aria-hidden="true" size={18} /></Link>
          </div>
          <figure>
            <Image src="/about/tim-nichols/tim-headshot.jpg" width={400} height={400} alt="Tim Nichols, founder of Vertalis Legal Counsel" priority />
            <figcaption><Link href="/about/tim-nichols">Tim Nichols, JD, MBA <ArrowUpRight aria-hidden="true" size={17} /></Link>U.S. Air Force veteran · Texas business attorney</figcaption>
          </figure>
        </section>
      </div>
      <section className={s.paper}>
        <div className="site-container">
          <h2>Where I can help</h2>
          {matters.map(m => (
            <div className={s.row} key={m.href}>
              <h3>{m.heading}</h3>
              <div><p>{m.body}</p><Link href={m.href}>{m.label} <ArrowUpRight aria-hidden="true" size={17} /></Link></div>
            </div>
          ))}
          <div className={s.more}>
            <Link href="/services">Explore all business services <ArrowUpRight aria-hidden="true" size={17} /></Link>
            <Link href="/services/flat-fee-projects">See flat-fee projects and pricing <ArrowUpRight aria-hidden="true" size={17} /></Link>
          </div>
        </div>
      </section>
      <div className={s.call}>
        <AttorneyConsultation topic="veterans" heading="What decision are you trying to make?"
          description="Tell me what you’d like to accomplish and whether you’re up against a deadline. We can use the free call to discuss what you need, how I can help and how we’d handle fees." />
      </div>
    </main>
  );
}
