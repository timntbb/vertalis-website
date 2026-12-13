import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import ConsultationClient from "./ConsultationClient";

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
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-x-hidden bg-[#0a0a0c] text-neutral-100">

      <section className="border-b border-white/[0.08] bg-[radial-gradient(circle_at_78%_25%,rgba(192,96,32,0.12),transparent_40%)] py-12 md:py-16">
        <div className="site-container grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h1 className="mt-4 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-[#f5f2ef]">Let’s talk about your business.</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-300 md:text-lg">Choose a time to speak with Tim Nichols, or send a short message about the decision, deal, or dispute on your mind.</p>
          </div>
          <div className="border-l-2 border-[#c06020]/65 pl-6">
            <h2 className="text-base font-semibold text-white">A clear starting point</h2>
            <p className="mt-2 text-base leading-7 text-neutral-300">The introductory conversation helps us understand your needs and discuss fit, potential scope, and next steps. Fees and the terms of any engagement are addressed before work begins.</p>
          </div>
        </div>
      </section>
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
