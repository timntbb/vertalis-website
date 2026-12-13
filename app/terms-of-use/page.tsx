import LegalContent from "./LegalContent";

function VertalisClimbGame() {
  return (
    <div className="mb-10 overflow-hidden rounded-[1.4rem] border border-[#B65E2E]/30 bg-[#11151a] shadow-[0_28px_90px_-62px_rgba(182,94,46,0.65)]">
      <iframe
        title="Vertalis: The Climb — playable arcade platformer"
        src="/arcade/the-climb/index.html"
        loading="lazy"
        allowFullScreen
        className="block h-[525px] w-full border-0 sm:h-[630px] md:h-[840px] lg:h-[915px]"
        style={{ colorScheme: "dark" }}
      />
    </div>
  );
}

export default function TermsOfUsePage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#0a0a0c] text-white">

      <section className="px-4 pb-14 pt-8 md:px-6 md:pb-20 md:pt-10">
        <div className="mx-auto max-w-6xl">
          <VertalisClimbGame />

          <div className="overflow-hidden rounded-[2.1rem] border border-white/10 bg-[linear-gradient(170deg,rgba(255,255,255,0.035),rgba(255,255,255,0.012))] shadow-[0_28px_90px_-56px_rgba(0,0,0,0.9)]">
            <div className="px-6 py-10 md:px-10 md:py-12 lg:px-14 lg:py-14">
              <div className="max-w-[780px]">
                <p className="inline-flex rounded-full border border-[#c06020]/25 bg-[#c06020]/10 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#d87a3b]">
                  Vertalis Legal
                </p>

                <h1 className="mt-6 text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white">
                  Privacy / Terms of Use
                </h1>

                <p className="mt-5 text-sm leading-7 text-neutral-400 md:text-base">
                  Effective Date: October 19, 2026
                </p>

                <p className="mt-4 text-sm leading-7 text-neutral-500">
                  Glad you got that out of your system. Now for the legal part.
                </p>
              </div>

              <article className="mt-10 max-w-[780px] text-left text-[1.02rem] leading-[1.9] text-neutral-300 [&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:border-t [&_h2]:border-white/10 [&_h2]:pt-8 [&_h2]:text-[1.95rem] [&_h2]:font-bold [&_h2]:tracking-[-0.035em] [&_h2]:text-white [&_h2:first-of-type]:mt-12 [&_h2:first-of-type]:border-t-0 [&_h2:first-of-type]:pt-0 [&_p]:mt-5 [&_p]:leading-[1.9]">
                <LegalContent />
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
