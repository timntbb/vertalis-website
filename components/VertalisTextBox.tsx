import Link from "next/link";
import Image from "next/image";
import { siteInfo } from "@/lib/site";

/** Shared consultation callout. The contact form lives at /consultation. */
export default function VertalisTextBox() {
  return (
    <section
      aria-label="Talk with Vertalis"
      className="relative isolate overflow-hidden border-y border-[#c06020]/40 bg-[#100f10] px-5 py-7 sm:px-8 sm:py-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 opacity-20 [mask-image:linear-gradient(90deg,transparent,black)]">
        <Image src="/design/structure.webp" alt="" fill sizes="(max-width: 768px) 80vw, 50vw" className="object-cover" />
      </div>
      <div className="relative grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
        <div>
          <p className="section-kicker">Free consultation</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-medium leading-[1.12] tracking-[-0.035em] text-white sm:text-4xl">
            What decision are you <span className="display-accent">facing?</span>
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-300">
            Talk with Tim Nichols about your goal, any deadlines and what legal help might make sense for your business.
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 lg:items-end">
          <Link
            href="/consultation?view=schedule"
            className="button-primary w-full text-center sm:w-auto"
          >
            Schedule a free consultation
          </Link>
          <div className="flex flex-wrap items-center gap-x-4 text-sm">
            <Link className="text-link inline-flex min-h-11 items-center" href="/consultation?view=message">Contact us</Link>
            <a
              href={`mailto:${siteInfo.email}`}
              className="text-link inline-flex min-h-11 items-center text-sm"
            >
              {siteInfo.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
