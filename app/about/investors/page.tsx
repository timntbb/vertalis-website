import { Card, Container, SectionHeading, TopicNavigation, TopicResources, TopicSectionLinks } from "../components/TopicPageParts";
import Image from "next/image";
import { Button } from "@/components/Button";
import VertalisCapTableCard from "@/components/VertalisCapTableCard";
import VertalisTextBox from "@/components/VertalisTextBox";
import { Banknote, Check, CircleDot, LineChart, ShieldCheck, Split } from "lucide-react";

const tokens = {
  bg: "#0a0a0c",
  accent: "#c06020",
};

const pillars = [
  {
    title: "Dilution",
    desc: "Understand how each round changes founder ownership across time, not just in the moment.",
    icon: <Split className="h-5 w-5" />,
  },
  {
    title: "Control",
    desc: "Protect decision-making leverage as capital enters the company and governance evolves.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Terms",
    desc: "Translate investor language into practical tradeoffs founders can actually evaluate.",
    icon: <CircleDot className="h-5 w-5" />,
  },
  {
    title: "Trajectory",
    desc: "Structure the round so it supports future hiring, future financing, and long-term optionality.",
    icon: <LineChart className="h-5 w-5" />,
  },
];

const troublePoints = [
  "Under-modeling dilution across multiple rounds and discovering too late how much founder ownership has shifted.",
  "Accepting control concessions early that quietly reshape authority as the company grows.",
  "Treating fundraising like a one-time event instead of a structural process that compounds over time.",
  "Using vague or overly founder-unfriendly term sheet language that becomes harder to unwind later.",
  "Building an option pool or financing structure that weakens flexibility for future hires and future rounds.",
];

export default function InvestorsPage() {
  return (
    <main id="main-content" tabIndex={-1}
      className="min-h-screen overflow-x-hidden text-neutral-100"
      style={{ backgroundColor: tokens.bg }}
    >

      <section className="relative isolate overflow-hidden pt-2 md:pt-4">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-[#0a0a0c]" />

          <div
            className="absolute left-[-8%] top-[8%] h-[460px] w-[460px] rounded-full blur-3xl"
            style={{ background: "rgba(192,96,32,0.16)" }}
          />

          <div
            className="absolute right-[-5%] top-[18%] h-[420px] w-[420px] rounded-full blur-3xl"
            style={{ background: "rgba(72,90,120,0.10)" }}
          />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(circle at center, black 35%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(circle at center, black 35%, transparent 100%)",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0d]/10 via-transparent to-[#0b0b0d]/80" />
        </div>

        <Container>
          <div className="relative z-10 py-8 md:py-12">
            <Card className="px-6 py-8 md:px-8 md:py-10">
              <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-[0.06]">
                <Image width={560} height={560} aria-hidden="true" src="/logo-final.png"
                  alt=""
                  className="h-[560px] w-[560px] object-contain blur-[0.2px]"
                />
              </div>

              <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-10">
                <div className="min-w-0">
                  <header className="max-w-4xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-neutral-300">
                      <Banknote className="h-4 w-4" style={{ color: tokens.accent }} />
                      Capital Strategy
                    </div>

                    <h1 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-white">
                      Capital Strategy
                    </h1>

                    <p className="mt-5 max-w-3xl text-[1.28rem] leading-9 text-neutral-200">
                      Designing financing structures that fuel growth without quietly
                      eroding founder control.
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
                      <Button href="/services/growth-capital" variant="secondary">Growth &amp; Capital services</Button>
                    </div>

                    <div className="mt-6 max-w-[58rem] space-y-5 text-[1.05rem] leading-8 text-neutral-300">
                      <p>
                        Raising capital is not just about securing investment. It is
                        about shaping the ownership and control of the company for
                        years to come.
                      </p>
                      <p>
                        Valuation, dilution, option pools, investor rights, and board
                        structure all compound across funding rounds. Small structural
                        decisions made early can dramatically reshape a company by the
                        time it reaches later stages of growth.
                      </p>
                      <p>
                        Vertalis helps founders approach capital strategically before
                        investor pressure enters the room, ensuring that each round
                        strengthens the company rather than quietly reshaping it
                        against the founders.
                      </p>
                    </div>
                  </header>
                </div>
                <TopicNavigation current="/about/investors" />
              </div>
              <TopicSectionLinks links={[{ href: "#overview", label: "Funding model" }, { href: "#focus", label: "Focus areas" }, { href: "#considerations", label: "Key considerations" }, { href: "#resources", label: "Related reading" }]} />
            </Card>

            <section id="overview" className="scroll-mt-32 py-8 md:py-10">
              <Card className="p-6 md:p-8">
                <SectionHeading
                  eyebrow="Understanding dilution"
                  title="Model funding rounds before investors do it for you."
                  desc="Every financing round reshapes the company. Ownership shifts, control dynamics evolve, and future fundraising flexibility changes. Founders often focus on valuation while overlooking how dilution compounds across multiple rounds."
                />

                <p className="mt-6 max-w-3xl text-[1rem] leading-8 text-neutral-300">
                  Use the model below to explore how valuation, investment size,
                  and option pools can reshape ownership over time.
                </p>

                <div className="mt-8 rounded-[1.6rem] border border-white/10 bg-black/20 p-3 md:p-4">
                  <div className="mb-4 px-2 pt-2">
                    <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      Interactive dilution model
                    </div>
                    <p className="mt-2 max-w-3xl text-base leading-7 text-neutral-400">
                      Every financing round reshapes the company. Understanding
                      the mechanics before negotiating terms is how founders
                      retain leverage.
                    </p>
                  </div>

                  <div className="w-full max-w-7xl">
                    <VertalisCapTableCard />
                  </div>
                </div>
              </Card>
            </section>

            <section id="focus" className="scroll-mt-32 py-8 md:py-10">
              <Card className="p-6 md:p-8">
                <SectionHeading
                  eyebrow="What disciplined fundraising looks like"
                  title="Capital should accelerate the company, not quietly rewrite it."
                  desc="Strong financing strategy connects clean ownership mechanics, predictable dilution, and control structures that remain stable as capital enters the business."
                />

                <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {pillars.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[1.45rem] border border-white/10 bg-white/[0.03] p-5"
                    >
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white">
                        <span style={{ color: tokens.accent }}>{item.icon}</span>
                      </div>

                      <div className="text-[1.02rem] font-semibold text-white">
                        {item.title}
                      </div>

                      <p className="mt-3 text-base leading-7 text-neutral-300">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-8 max-w-4xl text-[1rem] leading-8 text-neutral-300">
                  When founders understand these mechanics early, they negotiate
                  from clarity rather than reacting to investor terms under time
                  pressure.
                </p>
              </Card>
            </section>

            <section id="considerations" className="scroll-mt-32 py-8 md:py-10">
              <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
                <Card className="p-6 md:p-8">
                  <SectionHeading
                    eyebrow="Where founders lose leverage"
                    title="Most financing mistakes compound quietly."
                    desc="Many founders approach fundraising as a single event rather than a structural process."
                  />

                  <div className="mt-8 space-y-4">
                    {troublePoints.map((point) => (
                      <div
                        key={point}
                        className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-neutral-300"
                      >
                        <Check
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color: tokens.accent }}
                        />
                        <span className="text-base leading-7">{point}</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-8 text-[1rem] leading-8 text-neutral-300">
                    These issues rarely create immediate friction. Instead, they
                    quietly reshape ownership and authority as the company grows,
                    leaving founders with fewer options when future financing
                    decisions arise.
                  </p>
                </Card>

                <Card className="p-6 md:p-8">
                  <SectionHeading
                    eyebrow="How Vertalis helps"
                    title="Funding strategy with structural clarity."
                    desc="Vertalis helps founders approach capital with more than a checklist mentality."
                  />

                  <div className="mt-8 space-y-4 text-[1rem] leading-8 text-neutral-300">
                    <p>
                      That means modeling dilution before negotiations begin,
                      translating investor terms into clear tradeoffs, and
                      structuring financing rounds that preserve long-term
                      flexibility.
                    </p>

                    <p>
                      It also means helping founders understand how each round
                      affects ownership, hiring incentives, governance, and future
                      capital options, before those decisions become difficult to
                      unwind.
                    </p>

                    <p>
                      The goal is not simply to close a round. It is to ensure
                      that each round strengthens the company’s trajectory while
                      protecting the founders’ ability to lead the business they
                      are building.
                    </p>
                  </div>

                  <div className="mt-8 rounded-[1.45rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.045),rgba(255,255,255,0.02))] p-5">
                    <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      Vertalis capital lens
                    </div>
                    <p className="mt-3 text-base leading-7 text-neutral-300">
                      Raise capital with a clear view of dilution, control,
                      investor leverage, and future financing flexibility, not
                      just a goal of getting the round done.
                    </p>
                  </div>
                </Card>
              </div>
            </section>

            <TopicResources service="growth-capital" insightSlugs={["post-money-safe-ownership-dilution", "what-is-vesting-and-why-founders-should-implement-it-early"]} />

            <section id="contact" className="py-10 md:py-14">
              <VertalisTextBox />
            </section>
          </div>
        </Container>
      </section>
    </main>
  );
}
