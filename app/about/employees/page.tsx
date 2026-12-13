import { Card, Container, SectionHeading, TopicNavigation, TopicResources, TopicSectionLinks } from "../components/TopicPageParts";
import Image from "next/image";
import { Button } from "@/components/Button";
import VertalisTextBox from "@/components/VertalisTextBox";
import { Check, Users, BadgeDollarSign, ShieldCheck, Sparkles } from "lucide-react";

const tokens = {
  bg: "#0a0a0c",
  accent: "#c06020",
};

const pillars = [
  {
    title: "Hiring Structure",
    desc: "Build clean employment systems before growth turns informal decisions into long-term liabilities.",
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: "Compensation",
    desc: "Create clear frameworks for salary, incentives, and equity participation across the team.",
    icon: <BadgeDollarSign className="h-5 w-5" />,
  },
  {
    title: "Protection",
    desc: "Secure confidentiality, invention assignment, and ownership of what employees help build.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Scalability",
    desc: "Install people systems that support growth without creating operational drag or legal confusion.",
    icon: <Sparkles className="h-5 w-5" />,
  },
];

const troublePoints = [
  "Early hires are brought on informally, with unclear terms around compensation, role scope, and expectations.",
  "Equity promises are discussed casually without consistent documentation or structural discipline.",
  "Contractors and employees are treated interchangeably without enough attention to classification risk.",
  "Invention assignment and confidentiality protections are missing or added too late.",
  "Hiring moves quickly, but the legal infrastructure around the team never catches up.",
];

export default function EmployeesPage() {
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
              maskImage:
                "radial-gradient(circle at center, black 35%, transparent 100%)",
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
                      <Users
                        className="h-4 w-4"
                        style={{ color: tokens.accent }}
                      />
                      Employees
                    </div>

                    <h1 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-white">
                      Employees
                    </h1>

                    <p className="mt-5 max-w-3xl text-[1.28rem] leading-9 text-neutral-200">
                      Building the human infrastructure that allows the company
                      to grow without hidden risk.
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>
                      <Button href="/services/people-operations" variant="secondary">People &amp; Operations services</Button>
                    </div>

                    <div className="mt-6 max-w-[58rem] space-y-5 text-[1.05rem] leading-8 text-neutral-300">
                      <p>
                        Startups scale through people, but hiring introduces
                        legal, operational, and cultural complexity much faster
                        than most founders expect.
                      </p>
                      <p>
                        Early team decisions often shape the company for years,
                        especially when compensation, incentives, IP ownership,
                        and role expectations are handled informally.
                      </p>
                      <p>
                        Vertalis helps founders install employment systems that
                        support growth while reducing the risk of structural
                        breakdown later.
                      </p>
                    </div>
                  </header>
                </div>
                <TopicNavigation current="/about/employees" />
              </div>
              <TopicSectionLinks links={[{ href: "#overview", label: "Overview" }, { href: "#focus", label: "Focus areas" }, { href: "#considerations", label: "Key considerations" }, { href: "#resources", label: "Related reading" }]} />
            </Card>

            <section id="overview" className="scroll-mt-32 py-8 md:py-10">
              <Card className="p-6 md:p-8">
                <SectionHeading
                  eyebrow="What this means"
                  title="Employees are part of the company’s operating architecture."
                  desc="Every hire changes how the business functions. Compensation, classification, ownership protections, incentives, and expectations all shape how stable the company becomes as it grows."
                />

                <p className="mt-6 max-w-3xl text-[1rem] leading-8 text-neutral-300">
                  Strong employment structure helps founders build a team that
                  is aligned, protected, and scalable, rather than one held
                  together by assumptions and scattered documents.
                </p>
              </Card>
            </section>

            <section id="focus" className="scroll-mt-32 py-8 md:py-10">
              <Card className="p-6 md:p-8">
                <SectionHeading
                  eyebrow="What disciplined team-building looks like"
                  title="Growth hiring should strengthen the company, not create future friction."
                  desc="A strong people system protects the business while giving founders the flexibility to recruit, retain, and scale effectively."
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
                  The goal is not just compliance. It is to build a team
                  structure that preserves clarity, ownership, and momentum as
                  the company expands.
                </p>
              </Card>
            </section>

            <section id="considerations" className="scroll-mt-32 py-8 md:py-10">
              <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
                <Card className="p-6 md:p-8">
                  <SectionHeading
                    eyebrow="Where founders get into trouble"
                    title="People systems often break where growth happens fastest."
                    desc="Most employment risk begins with speed, optimism, and informality."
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
                    These issues rarely seem urgent in the beginning. They
                    become expensive later, often during fundraising, conflict,
                    turnover, or diligence.
                  </p>
                </Card>

                <Card className="p-6 md:p-8">
                  <SectionHeading
                    eyebrow="How Vertalis helps"
                    title="Employment architecture for founder-led companies."
                    desc="Vertalis helps founders design people systems that protect the company while supporting growth."
                  />

                  <div className="mt-8 space-y-4 text-[1rem] leading-8 text-neutral-300">
                    <p>
                      That includes helping founders structure hiring,
                      compensation, incentive plans, contractor relationships,
                      confidentiality protections, and invention assignment
                      frameworks.
                    </p>

                    <p>
                      It also means anticipating where employment decisions will
                      affect ownership, IP, team dynamics, and future capital
                      events, before those risks become embedded in the company.
                    </p>

                    <p>
                      The result is a more durable team structure, one that gives
                      founders the ability to hire aggressively without creating
                      hidden liabilities behind the growth story.
                    </p>
                  </div>

                  <div className="mt-8 rounded-[1.45rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.045),rgba(255,255,255,0.02))] p-5">
                    <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      Vertalis employment lens
                    </div>
                    <p className="mt-3 text-base leading-7 text-neutral-300">
                      Build the team with clear hiring structure, aligned
                      incentives, protected ownership, and the legal systems
                      needed to scale people without structural drag.
                    </p>
                  </div>
                </Card>
              </div>
            </section>

            <TopicResources service="people-operations" insightSlugs={["first-employee-texas-legal-checklist", "employee-vs-contractor-structure"]} />

            <section id="contact" className="py-10 md:py-14">
              <VertalisTextBox />
            </section>
          </div>
        </Container>
      </section>
    </main>
  );
}
