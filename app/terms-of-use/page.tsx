import { ChevronDown } from "lucide-react";
import PageHero from "@/components/PageHero";
import LegalContent from "./LegalContent";
import "./legal.css";

export default function TermsOfUsePage() {
  return (
    <main id="main-content" tabIndex={-1} className="legal-page min-h-screen">
      <PageHero
        eyebrow="Vertalis Legal Counsel"
        art={false}
        title={<>Privacy /<br /><span className="display-accent">Terms of Use</span></>}
        description="Effective Date: October 19, 2026"
      />
      <div className="page-content">
        <article className="legal-reading">
          <LegalContent />
        </article>
        <details id="vertalis-arcade" className="legal-arcade group architectural-card">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-medium text-neutral-200 [&::-webkit-details-marker]:hidden">
            <span>A quick break? Play Vertalis: The Climb.</span>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#e88d47] transition-transform group-open:rotate-180" />
          </summary>
          <div className="overflow-hidden border-t border-white/10">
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
      </div>
    </main>
  );
}
