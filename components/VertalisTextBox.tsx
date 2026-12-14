import Link from "next/link";
import Image from "next/image";
import { siteInfo } from "@/lib/site";

/** Shared consultation callout. The contact form lives at /consultation. */
export default function VertalisTextBox() {
  return (
    <section
      aria-label="Talk with Vertalis"
      className="relative isolate overflow-hidden rounded-md border border-[#c06020]/30 bg-[#0a0a0c] px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 opacity-20 [mask-image:linear-gradient(90deg,transparent,black)]">
        <Image src="/design/structure.webp" alt="" fill sizes="(max-width: 768px) 80vw, 50vw" className="object-cover" />
      </div>
      <div className="relative grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:items-center lg:gap-12">
        <div>
          <p className="section-kicker">Your next step</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-4xl lg:text-[2.75rem]">
            When the Next Move <span className="display-accent">Matters.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-300">
            Talk with a Texas business attorney about the decision in front of
            you and the next practical step for your company.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:items-end">
          <Link
            href="/consultation?view=schedule"
            className="button-primary w-full text-center sm:w-auto"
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
