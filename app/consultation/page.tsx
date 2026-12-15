import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import ConsultationClient from "./ConsultationClient";
import "./consultation.css";
import PageHero from "@/components/PageHero";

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
    <main id="main-content" tabIndex={-1} className="consultation-page min-h-screen overflow-x-hidden bg-[#0a0a0c] text-neutral-100">

      <PageHero className="compact-hero" eyebrow="Contact Vertalis"
        title={<>Let’s talk about <span className="display-accent">your business.</span></>}
        description="Talk with Tim Nichols about your goals and deadlines in a free consultation. If Vertalis can help, you’ll discuss scope and fees before work begins." />
      <Suspense fallback={
        <section className="site-container py-12" aria-label="Consultation options">
          <p role="status" className="text-base text-neutral-300">Loading consultation options…</p>
          <p className="mt-4 text-base text-neutral-300">You can also <a className="text-link" href="https://cal.com/vertalislc/legal-consultation" target="_blank" rel="noopener noreferrer">open the booking calendar</a> or <a className="text-link" href="mailto:tim@vertalislegal.com">email Tim</a>.</p>
        </section>
      }>
        <ConsultationClient />
      </Suspense>
    </main>
  );
}
