import { CounselFeature } from "@/components/Counsel";
import ClientReviews from "@/components/home/ClientReviews";
import CompanySpotlight from "@/components/CompanySpotlight";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Skyline from "@/components/home/skyline/Skyline";
import PracticeExplorer, { type HomePractice } from "@/components/home/PracticeExplorer";
import { JsonLd, buildOrganizationSchema, buildWebsiteSchema } from "@/components/StructuredData";
import { practices } from "./services/data";
import styles from "./home.module.css";

const homepageServiceCopy: Record<string, { description: string; examples: string[] }> = {
  "company-ownership": {
    description: "Set out who owns what, how decisions are made, and what happens when an owner leaves.",
    examples: ["LLC formation", "Operating agreements", "Ownership changes"],
  },
  "contracts-transactions": {
    description: "Understand your obligations before signing and negotiate terms that fit how you do business.",
    examples: ["Contract drafting & review", "Vendor agreements", "Commercial leases"],
  },
  "people-operations": {
    description: "Define the working relationship, protect confidential information, and plan for changes in your team.",
    examples: ["Employment agreements", "Contractor agreements", "Workplace issues"],
  },
  "growth-capital": {
    description: "Evaluate what new investment or an acquisition could mean for ownership and control.",
    examples: ["Investment planning", "Equity agreements", "Acquisitions"],
  },
  "disputes-litigation": {
    description: "Assess a commercial conflict, the evidence available, and your options for negotiation or litigation.",
    examples: ["Contract disputes", "Partner disputes", "Collections"],
  },
};

const homepagePractices: HomePractice[] = practices.map((practice) => ({
  slug: practice.slug,
  title: practice.title,
  description: homepageServiceCopy[practice.slug]?.description ?? practice.shortDescription,
  examples: homepageServiceCopy[practice.slug]?.examples ?? practice.matters.slice(0, 3).map((matter) => matter.title),
}));

const engagementSteps = [
  {
    title: "Tell us what matters",
    description: "Start with the decision you face, your priorities, and any deadlines.",
  },
  {
    title: "Define the scope",
    description: "Agree on the work, timing, and fees before the engagement begins.",
  },
  {
    title: "Move forward",
    description: "Review your options with counsel and decide what to do next.",
  },
];

function ConsultationLink() {
  return (
    <Link href="/consultation?view=schedule" className={styles.book}>
      Book a consultation <ArrowUpRight aria-hidden="true" />
    </Link>
  );
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.home}>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildWebsiteSchema()} />

      <section id="top" aria-labelledby="home-title" className={styles.hero}>
        <div className={`${styles.wrap} ${styles.intro}`}>
          <p className={styles.kicker}>Frisco · North Texas</p>
          <h1 id="home-title" className={styles.title}>
            Modern Legal
            <br />
            <em>for</em> Growing Companies<span>.</span>
          </h1>
          <p className={styles.summary}>
            Practical legal guidance for Texas business owners. Contracts, ownership, growth,
            and the decisions that come next.
          </p>
          <div className={styles.actions}>
            <ConsultationLink />
            <Link href="#services" className={styles.textLink}>
              Explore services <ArrowDown aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Skyline />
      </section>

      <CompanySpotlight />
      <section id="services" aria-labelledby="home-services-title" className={`${styles.block} ${styles.services}`}>
        <div className={styles.wrap}>
          <h2 data-reveal id="home-services-title" className={styles.kicker}>Legal services</h2>
          <Link href="/services/flat-fee-projects" className={styles.flatFeePrompt}>
            <span className={styles.flatFeeTitle}>Have a specific project in mind?</span>
            <span className={styles.flatFeeButton}>Explore flat-fee options <ArrowUpRight size={19} aria-hidden="true" /></span>
          </Link>
          <PracticeExplorer practices={homepagePractices} />
        </div>
      </section>

      <CounselFeature />
      <section id="about" aria-labelledby="home-approach-title" className={`${styles.block} ${styles.approach}`}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>The Vertalis approach</p>
          <div className={styles.editorial}>
            <h2 data-reveal id="home-approach-title" className={styles.sectionTitle}>
              Legal judgment.
              <br />
              <em>Business perspective.</em>
            </h2>
            <div data-reveal className={styles.editorialCopy}>
              <p>
                A new investor can change who makes decisions. A customer contract can change how
                you staff a project. Vertalis looks at the legal question in the context of the
                business you’re running.
              </p>
              <Link href="/about/founders" className={styles.textLink}>
                About Vertalis <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <ol className={styles.process} aria-label="Working with Vertalis">
            {engagementSteps.map((step, index) => (
              <li data-reveal key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>

          <div className={styles.veteranMark}>
            <Link href="/veteran-business-owners" className={styles.veteranLink} aria-label="Vertalis Legal Counsel, veteran-owned. Resources for veteran business owners">
              <Image src="/about/tim-nichols/veteran-owned.webp" alt="Vertalis Legal Counsel, veteran-owned" width={1432} height={1098} unoptimized />
            </Link>
          </div>
        </div>
      </section>

      <ClientReviews />

      <section id="contact" aria-labelledby="home-contact-title" className={`${styles.block} ${styles.invite}`}>
        <Image
          src="/design/structure.webp"
          alt=""
          width={1440}
          height={1152}
          sizes="(max-width: 800px) 65vw, 64vw"
          className={styles.inviteArtwork}
        />
        <div className={styles.wrap}>
          <p className={styles.kicker}>Consultation</p>
          <h2 data-reveal id="home-contact-title" className={styles.sectionTitle}>
            What’s next for
            <br />
            your business<span>?</span>
          </h2>
          <ConsultationLink />
        </div>
      </section>
    </main>
  );
}
