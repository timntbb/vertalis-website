import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import PracticeArtwork from "@/components/PracticeArtwork";
import PageHero from "@/components/PageHero";
import { ArrowUpRight } from "lucide-react";
import "./services.css";
import Link from "next/link";
import { Button } from "@/components/Button";
import { practices } from "./data";

const title = "Business Attorney Services in Frisco, TX | Vertalis";
const description =
  "Business attorney services for growing companies in Frisco, McKinney, Prosper, Plano, North Dallas, and across DFW. Contracts, LLC ownership, and litigation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    ...sharedOpenGraph,
    title,
    description,
    url: "https://vertalislegal.com/services",
    siteName: "Vertalis",
    type: "website",
  },
  twitter: { ...sharedTwitter, card: "summary_large_image", title, description },
};

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="services-page min-h-screen overflow-x-hidden">
      <PageHero
        eyebrow="How we help"
        title={<>Business legal services <em className="display-accent">for</em> growing companies.</>}
        description={<p>Vertalis is a Frisco-area business law firm advising companies throughout North Texas on ownership, contracts, employment, financing, transactions, and commercial disputes.</p>}
        className="services-index-hero"
      >
        <div className="flex flex-wrap gap-4">
          <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
          <a href="#practice-heading" className="button-secondary">Explore the five practices</a>
        </div>
      </PageHero>

      <section className="page-content" aria-labelledby="practice-heading">
        <div className="services-section-heading">
          <h2 id="practice-heading">Five areas. One connected business.</h2>
          <p>Select a practice to see the full scope.</p>
        </div>
        <div className="practice-directory">
          {practices.map((practice, index) => (
            <Link key={practice.slug} href={`/services/${practice.slug}`} className="practice-directory__item">
              <span className="practice-directory__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="practice-directory__copy">
                <h3>{practice.title}</h3>
                <p>{practice.shortDescription}</p>
                <ul>
                  {practice.matters.slice(0, 3).map((matter) => <li key={matter.title}>{matter.title}</li>)}
                </ul>
                <span className="practice-directory__link">Explore this practice <ArrowUpRight aria-hidden="true" /></span>
              </div>
              <div className="practice-directory__art" aria-hidden="true"><PracticeArtwork slug={practice.slug} variant="hero" /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="services-invitation">
        <div className="page-content services-callout">
          <div>
            <p className="section-kicker">A clearer next step</p>
            <h2>Not sure where your issue fits?</h2>
            <p className="services-copy">Start with the business problem. Talk with a Texas business attorney about the legal path forward.</p>
          </div>
          <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
        </div>
      </section>
    </main>
  );
}
