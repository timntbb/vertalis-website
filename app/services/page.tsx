import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import PracticeArtwork from "@/components/PracticeArtwork";
import ServiceIntro from "./ServiceIntro";
import { ArrowUpRight } from "lucide-react";
import "./services.css";
import Link from "next/link";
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

const examples: Record<string, string> = {
  "company-ownership": "LLCs, operating agreements, buyouts",
  "contracts-transactions": "Contract review, leases, licensing",
  "people-operations": "Hiring, contractors, outside counsel",
  "growth-capital": "Investors, acquisitions, partnerships",
  "disputes-litigation": "Demand letters, breaches, owner disputes",
};

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="services-page">
      <div className="service-opening">
        <div className="page-content service-spread">
          <ServiceIntro
            title="Business legal services"
            description="Explore legal services for North Texas businesses. Choose an area to see how we can help, or book a call to talk through your next decision."
          />
          <section id="practice-heading" aria-label="Practice areas" className="practice-directory">
            {practices.map(practice => (
              <details key={practice.slug}>
                <summary>
                  <PracticeArtwork slug={practice.slug} />
                  <h2>{practice.title}<span>{examples[practice.slug]}</span></h2>
                </summary>
                <div className="directory-links">
                  <Link className="directory-overview" href={`/services/${practice.slug}`}>
                    Explore {practice.title} <ArrowUpRight aria-hidden="true" />
                  </Link>
                  {practice.matters.map(matter => (
                    <Link key={matter.slug} href={`/services/${practice.slug}/${matter.slug}`}>
                      {matter.title} <ArrowUpRight aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </details>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
