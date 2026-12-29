import { JsonLd, getPublisher } from "@/components/StructuredData";
import CompanySpotlight from "@/components/CompanySpotlight";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import ConsultationClient from "./ConsultationClient";
import "./consultation.css";
import Image from "next/image";
import { siteInfo } from "@/lib/site";

const title = "Schedule a Free Business Law Consultation | Vertalis Legal Counsel";
const description = "Schedule a free consultation with a Frisco-area Texas business attorney at Vertalis. Discuss business contracts, LLC ownership, transactions, or disputes.";

export const metadata: Metadata = {
  title,
  description,
  twitter: { ...sharedTwitter, title, description },
  alternates: { canonical: "/consultation" },
  openGraph: { ...sharedOpenGraph, title, description, url: "https://vertalislegal.com/consultation", siteName: "Vertalis", type: "website" },
};

export default function ConsultationPage() {
  return (
    <main id="main-content" tabIndex={-1} className="consultation-page">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: title, description, url: `${siteInfo.url}/consultation`,
        about: { ...getPublisher(), email: siteInfo.email },
      }} />
      <div className="contact-surface">
        <div className="contact-wrap">
          <header className="contact-intro">
            <div>
              <p className="section-kicker">Contact Vertalis</p>
              <h1>How can we <em>help?</em></h1>
            </div>
            <div className="contact-person">
              <Image src="/about/tim-nichols/tim-headshot.jpg" alt="" width={64} height={64} />
              <div>
                <p>Tim Nichols <span>Texas Business Attorney</span></p>
                <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
              </div>
            </div>
          </header>
          <Suspense fallback={
            <section className="contact-fallback" aria-label="Consultation options">
              <p role="status">Send a message or schedule a free consultation with Tim Nichols.</p>
              <p>You can <a href="https://cal.com/vertalislc/legal-consultation" target="_blank" rel="noopener noreferrer">open the booking calendar</a> or <a href={`mailto:${siteInfo.email}`}>email Vertalis</a>.</p>
              <p>Please keep your inquiry general and omit confidential information. Contacting Vertalis or booking a consultation does not create an attorney-client relationship.</p>
            </section>
          }>
            <ConsultationClient />
          </Suspense>
        </div>
      </div>
      <CompanySpotlight compact />
    </main>
  );
}
