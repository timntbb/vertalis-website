import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { CSSProperties } from "react";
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
    <main id="main-content" tabIndex={-1} className="services-page services-index">
      <div className="service-opening">
        <div className="page-content">
          <ServiceIntro
            title="Business legal services"
            description="Choose a practice area to explore services, or schedule a call to discuss your business."
          />
        </div>
      </div>
      <section id="practice-heading" aria-labelledby="directory-title" className="practice-directory">
        <div className="page-content">
          <h2 id="directory-title">Five practice areas</h2>
          <div className="practice-grid">
            {practices.map((practice, index) => (
              <details key={practice.slug} name="practices" style={{ "--column": index } as CSSProperties}>
                <summary>
                  <span className="directory-symbol" aria-hidden="true">
                    <PracticeArtwork slug={practice.slug} />
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong className="directory-name">{practice.title}</strong>{" "}
                  <span className="directory-example">{examples[practice.slug]}</span>
                  <span aria-hidden="true" className="directory-trigger"><span>View services</span><span>Hide services</span></span>
                </summary>
                <ul className="directory-links">
                  <li>
                    <Link className="directory-overview" href={`/services/${practice.slug}`}>
                      Explore {practice.title} <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </li>
                  {practice.matters.map(matter => (
                    <li key={matter.slug}>
                      <Link href={`/services/${practice.slug}/${matter.slug}`}>
                        {matter.title} <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
