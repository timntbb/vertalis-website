import Link from "next/link";
import { siteInfo } from "@/lib/site";

/** Shared consultation callout. The contact form lives at /consultation. */
export default function VertalisTextBox() {
  return (
    <section
      aria-label="Talk with Vertalis"
      className="relative overflow-hidden rounded-3xl border border-[#df9865]/25 bg-[#111216] px-6 py-9 sm:px-9 sm:py-11 lg:px-12 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(192,96,32,0.12),transparent_65%)]"
      />
      <div className="relative grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:items-center lg:gap-12">
        <div>
          <p className="eyebrow">Your next step</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-4xl lg:text-[2.75rem]">
            When the Next Move <span className="text-[#df9865]">Matters.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-300">
            Talk with a Texas business attorney about the decision in front of
            you and the next practical step for your company.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <Link
            href="/consultation?view=schedule"
            className="button-primary w-full bg-[#df9865] text-center text-[#170f0a] sm:w-auto"
          >
            Schedule a Free Consultation
          </Link>
          <a
            href={`mailto:${siteInfo.email}`}
            className="text-link inline-flex min-h-11 items-center text-base"
          >
            {siteInfo.email}
          </a>
        </div>
      </div>
    </section>
  );
}
