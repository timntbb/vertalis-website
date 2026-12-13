import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import PracticeArtwork from "@/components/PracticeArtwork";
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
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-x-hidden bg-[#0a0a0c] text-neutral-100">
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#07080a] py-12 md:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_25%,rgba(192,96,32,0.12),transparent_55%)]" />
        <svg aria-hidden="true" viewBox="0 0 720 360" className="pointer-events-none absolute right-0 top-0 h-full w-[620px] opacity-[0.12]">
          <g fill="none" stroke="#df9865" strokeWidth="1">
            <path d="M46 270 176 174 304 232 431 91 575 159 690 54" />
            <path d="M176 174 159 55M304 232l91 82M431 91l-35-67M575 159l34 145M304 232l271-73" />
          </g>
          <g fill="#07080a" stroke="#df9865" strokeWidth="1.5">
            {["46,270,5", "176,174,7", "159,55,4", "304,232,6", "395,314,4", "431,91,8", "396,24,4", "575,159,6", "609,304,4", "690,54,5"].map((node) => {
              const [cx, cy, r] = node.split(",");
              return <circle key={node} cx={cx} cy={cy} r={r} />;
            })}
          </g>
        </svg>
        <div className="site-container relative">
          <p className="eyebrow text-sm">How we help</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-white">
            Business legal services for <span className="text-[#df9865]">growing companies.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-300 md:text-lg">
            Vertalis is a Frisco-area business law firm advising companies throughout North Texas on ownership, contracts, employment, financing, transactions, and commercial disputes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
            <a href="#practice-heading" className="button-secondary">Explore the five practices</a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="practice-heading">
        <div className="site-container">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 id="practice-heading" className="text-2xl font-semibold leading-8 tracking-[-0.025em] text-white md:text-3xl">
              Five areas. One connected business.
            </h2>
            <p className="text-sm leading-6 text-neutral-400">Select a practice to see the full scope.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-6">
            {practices.map((practice, index) => (
              <Link
                key={practice.slug}
                href={`/services/${practice.slug}`}
                className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.13] bg-[#111216] transition-colors hover:border-[#df9865]/60 hover:bg-[#171417] ${index < 3 ? "md:col-span-2" : "md:col-span-3"}`}
              >
                <div className="flex items-center justify-center border-b border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(192,96,32,0.1),transparent_70%)] py-5">
                  <PracticeArtwork slug={practice.slug} variant="tile" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold leading-7 tracking-[-0.02em] text-white">{practice.title}</h3>
                  <p className="mt-3 text-base leading-7 text-neutral-300">{practice.shortDescription}</p>
                  <ul className="mt-4 space-y-2 text-base leading-7 text-neutral-300">
                    {practice.matters.slice(0, 3).map((matter) => (
                      <li key={matter.title} className="flex items-baseline gap-2.5">
                        <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-[#df9865]" />
                        <span>{matter.title}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto pt-6 text-base font-semibold text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4">
                    Explore this practice
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#111216] py-12 md:py-14">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-12">
            <div className="max-w-2xl">
              <p className="eyebrow text-sm">A clearer next step</p>
              <h2 className="mt-3 text-2xl font-semibold leading-8 tracking-tight text-white md:text-3xl">Not sure where your issue fits?</h2>
              <p className="mt-4 text-base leading-7 text-neutral-300">Start with the business problem. Talk with a Texas business attorney about the legal path forward.</p>
            </div>
            <Button href="/consultation?view=schedule" className="shrink-0 self-start">Schedule a Free Consultation</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
