import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildOrganizationSchema, JsonLd } from "@/components/StructuredData";
import { siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import s from "./veterans.module.css";

const path = "/veteran-business-owners";
const url = siteUrl + path;
const title = "Tim Nichols, Air Force Veteran | Veteran-Owned Texas Law Firm";
const description = "Meet Tim Nichols, an Air Force veteran and Texas business attorney. A personal note about his years in uniform and starting Vertalis Legal Counsel in Frisco.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { ...sharedOpenGraph, title, description, url, type: "website" },
  twitter: { ...sharedTwitter, title, description },
};

export default function VeteransPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "AboutPage", "@id": url + "#page",
        name: title, url, description, publisher: buildOrganizationSchema(),
        about: { "@id": siteUrl + "/#person-tim-nichols", "@type": "Person", name: "Tim Nichols", url: siteUrl + "/about/tim-nichols" },
      }} />
      <article>
        <header className={s.paper}>
          <div className={s.mast}>
            <div>
              <p className={s.label}>A note from Tim Nichols</p>
              <h1>Where did <em>you serve?</em></h1>
              <p className={s.lead}>If we were sitting across from each other and you told me you were a veteran, that’s probably the first thing I’d ask. It’s only fair I go first.</p>
            </div>
            <Image className={s.mark} src="/about/tim-nichols/veteran-owned.webp" alt="Vertalis Legal Counsel, PLLC · Veteran-owned" width={1432} height={1098} unoptimized priority />
          </div>
        </header>
        <div className={s.story}>
          <figure>
            <Image src="/about/tim-nichols/tim-headshot.jpg" alt="Tim Nichols" width={400} height={400} />
            <figcaption>Tim Nichols <span>U.S. Air Force · OEF/OIF veteran</span></figcaption>
          </figure>
          <div className={s.letter}>
            <p>I served in the U.S. Air Force. I’m an OEF/OIF veteran, and these days I’m a business attorney in Frisco, Texas.</p>
            <p>I put “Veteran-Owned” under the Vertalis name because I want you to know something about me before you ever pick up the phone. If you served and you’re running a business now, I’m one of you.</p>
            <p>There’s usually quite a story between getting out of the military and putting your own name on a lease, sending your first invoice or hiring someone who’s counting on you for a paycheck.</p>
            <p>If you’ve made that transition yourself, I’d like to hear how you got from your last duty station to your first customer.</p>
            <p>And if you’ve never worn the uniform but came here because you like working with veterans, I appreciate you looking me up. I’d like to hear how you got started, too.</p>
            <p className={s.sign}>Tim Nichols</p>
            <Link className={s.bio} href="/about/tim-nichols">More about my background <ArrowUpRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
        <section className={s.paper}>
          <div className={s.courtesy}>
            <h2>A courtesy to <em>fellow veterans</em></h2>
            <p>One way I give back to the veteran community is by offering reduced legal fees on eligible matters. If you served, let me know when we talk. I’ll explain how that courtesy applies to your project before you decide to hire me.</p>
          </div>
        </section>
      </article>
      <section className={s.paper} aria-labelledby="veteran-resources">
        <div className={s.resources}>
          <h2 className={s.label} id="veteran-resources">Resources for veteran business owners</h2>
          <ul>
            <li>
              <Link href="/insights/veteran-owned-business-texas-legal-guide">
                <strong>Veteran Insights</strong>
                <span>My guide to ownership, control and certification for veteran-owned businesses in Texas</span>
                <ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            </li>
            <li>
              <Link href="/faq/formation-cost#veteran-exemption">
                <strong>Texas LLC filing fees</strong>
                <span>Who qualifies for the veteran exemption?</span>
                <ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            </li>
            <li>
              <Link href="/services/flat-fee-projects">
                <strong>Flat-fee projects</strong>
                <span>See what’s included and compare starting prices for agreements, contract reviews and more</span>
                <ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <div className={s.call}>
        <Link href="/consultation?view=schedule" className="button-primary">Schedule a Free Consultation <ArrowUpRight aria-hidden="true" size={18} /></Link>
        <Link href="/consultation?view=message">Send me a message</Link>
      </div>
    </main>
  );
}
