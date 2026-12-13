import { ChevronDown } from "lucide-react";
import LegalContent from "./LegalContent";

export default function TermsOfUsePage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#0a0a0c] text-white">

      <section className="py-12 md:py-16">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="eyebrow">Vertalis Legal Counsel</p>
            <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-white">
              Privacy / Terms of Use
            </h1>
            <p className="mt-5 text-base leading-7 text-neutral-300">Effective Date: October 19, 2026</p>
          </div>

          <details id="vertalis-arcade" className="group mt-8 rounded-2xl border border-white/15 bg-[#111216]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-medium text-neutral-200 [&::-webkit-details-marker]:hidden">
              <span>A quick break? Play Vertalis: The Climb.</span>
              <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#efb184] transition-transform group-open:rotate-180" />
            </summary>
            <div className="overflow-hidden rounded-b-2xl border-t border-white/10">
              <iframe
                title="Vertalis: The Climb — playable arcade platformer"
                src="/arcade/the-climb/index.html"
                loading="lazy"
                allowFullScreen
                className="block h-[525px] w-full border-0 sm:h-[630px] md:h-[840px] lg:h-[915px]"
                style={{ colorScheme: "dark" }}
              />
            </div>
          </details>

          <article className="mt-10 max-w-3xl text-left text-base leading-8 text-neutral-300 md:text-[1.0625rem] [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-white/10 [&_h2]:pt-8 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.035em] [&_h2]:text-white [&_h2:first-of-type]:border-t-0 [&_h2:first-of-type]:pt-0 [&_p]:mt-5 [&_p]:leading-8">
            <LegalContent />
          </article>
        </div>
      </section>
    </main>
  );
}
