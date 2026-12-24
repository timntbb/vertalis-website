import WebsiteLink from "@/components/WebsiteLink";
import { PackageFeature } from "@/components/ContractPackage";
import { JsonLd, getPublisher } from "@/components/StructuredData";
import { siteUrl } from "@/lib/site";
import CompanySpotlight from "@/components/CompanySpotlight";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import PracticePanel from "./PracticePanel";
import { CounselFeature } from "@/components/Counsel";
import type { Metadata } from "next";
import PracticeArtwork from "@/components/PracticeArtwork";
import ServiceIntro from "./ServiceIntro";
import { ArrowUpRight } from "lucide-react";
import "./services.css";
import Link from "next/link";
import { practices } from "./data";

const title = "Business Attorney Services in Frisco, TX | Vertalis";
const description =
  "Explore legal services for North Texas businesses. Find help with LLC ownership, contracts, hiring, investments or a business dispute.";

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
  "company-ownership": "Start an LLC or change owners",
  "contracts-transactions": "Review a deal or sign a lease",
  "people-operations": "Hire staff or contractors",
  "growth-capital": "Raise funds or buy a business",
  "disputes-litigation": "Resolve a conflict or recover payment",
};

const tasks: Record<string, string> = {
  "operating-agreements": "Set voting rules and divide profits",
  "entity-formation-restructuring": "Start an LLC or restructure a company",
  "ownership-changes": "Bring in a partner or arrange a buyout",
  "founder-agreements": "Clarify who makes decisions",
  "buy-sell-succession": "Plan for an owner’s retirement or death",
  "contract-drafting-review": "Get a contract drafted or reviewed",
  "master-services-agreements": "Set terms for repeat customer or vendor work",
  "commercial-leases": "Negotiate a lease before signing",
  "licensing-agreements": "Let another business use your product or brand",
  "indemnity-guarantees": "Check a personal guarantee or liability clause",
  "employment-agreements": "Put a new hire’s terms in writing",
  "independent-contractors": "Set the scope and pay for a contractor",
  "confidentiality-ip-assignment": "Protect confidential information and work product",
  "noncompetes-restrictive-covenants": "Review limits on competition or solicitation",
  "outside-general-counsel": "Get ongoing help with day-to-day decisions",
  "safes-convertible-notes": "Understand when funding turns into ownership",
  "equity-investments": "Negotiate the rights an investor receives",
  "bringing-in-investors": "Prepare for your first outside investor",
  "business-purchases": "Buy or sell a business",
  "strategic-partnerships": "Share revenue or work with another company",
  "breach-of-contract": "Respond to unpaid invoices or missed obligations",
  "owner-partner-disputes": "Address a dispute with a co-owner",
  "commercial-lease-disputes": "Resolve a conflict with a commercial landlord",
  "demand-letters": "Send or respond to a demand letter",
  "business-litigation": "Evaluate a lawsuit or respond to one",
};

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="services-page services-index">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        url: `${siteUrl}/services`,
        name: title,
        description,
        publisher: getPublisher(),
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: practices.length,
          itemListElement: practices.map(({ slug, title }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service", "@id": `${siteUrl}/services/${slug}#service`,
              name: title, url: `${siteUrl}/services/${slug}`,
            },
          })),
        },
      }} />
      <div className="service-opening">
        <div className="page-content">
          <ServiceIntro
            title="Business legal services"
            description={<>At Vertalis, we go beyond traditional legal counsel, working alongside founders and business owners to <em className="display-accent">build, protect, and grow</em> their companies.</>}
          />
        </div>
      </div>
      <PackageFeature />
      <WebsiteLink slug="services" />
      <CounselFeature compact />
      <section id="practice-heading" aria-labelledby="directory-title" className="practice-directory">
        <div className="page-content">
          <h2 id="directory-title">Five practice areas</h2>
          <div className="practice-grid">
            {practices.map((practice, index) => (
              <PracticePanel key={practice.slug} index={index}>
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
                      <span><strong>{practice.title}</strong>{" "}<span>Practice overview</span></span> <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </li>
                  {practice.matters.map(matter => (
                    <li key={matter.slug}>
                      <Link href={`/services/${practice.slug}/${matter.slug}`}>
                        <span><strong>{tasks[matter.slug] ?? matter.title}</strong>{" "}{tasks[matter.slug] && <span>{matter.title}</span>}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </PracticePanel>
            ))}
          </div>
          <p className="mt-8">
            <Link className="underline underline-offset-4" href="/veteran-business-owners">
              Business counsel for veteran business owners <ArrowUpRight className="inline" size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>
      <CompanySpotlight />
    </main>
  );
}
