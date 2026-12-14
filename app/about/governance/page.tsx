import { Card, Container, SectionHeading, TopicHero, TopicResources } from "../components/TopicPageParts";
import { Button } from "@/components/Button";
import VertalisTextBox from "@/components/VertalisTextBox";
import { Check, ShieldCheck, Scale, Landmark, Network } from "lucide-react";

const tokens = {
  bg: "#0a0a0c",
  accent: "#c06020",
};

const pillars = [
  {
    title: "Authority",
    desc: "Define who can act, approve, and bind the company as the organization becomes more complex.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Board Structure",
    desc: "Create governance systems that support accountability without choking speed and execution.",
    icon: <Landmark className="h-5 w-5" />,
  },
  {
    title: "Decision Rights",
    desc: "Clarify what remains with founders, what moves to the board, and what investor consent may affect.",
    icon: <Scale className="h-5 w-5" />,
  },
  {
    title: "Operating Rhythm",
    desc: "Install governance that scales with the company rather than breaking under growth pressure.",
    icon: <Network className="h-5 w-5" />,
  },
];

const troublePoints = [
  "Founder authority becomes unclear as the company grows and more stakeholders enter the picture.",
  "Boards are formed without clear boundaries, creating confusion instead of accountability.",
  "Investor rights begin to influence core decisions before founders understand the long-term tradeoffs.",
  "Officer roles and decision channels remain informal long after the company needs operational clarity.",
  "Major actions require approvals that were never clearly defined in the first place.",
];

export default function GovernancePage() {
  return (
    <main id="main-content" tabIndex={-1} className="about-topic-page min-h-screen" style={{ backgroundColor: tokens.bg }}>
      <TopicHero
        title="Governance"
        current="/about/governance"
        description={<p>
          Designing the decision architecture that allows a company
          to scale with clarity.
        </p>}
        actions={<><Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>

          <Button href="/services/company-ownership" variant="secondary">Company &amp; Ownership services</Button></>}
        links={[{ href: "#overview", label: "Overview" }, { href: "#focus", label: "Focus areas" }, { href: "#considerations", label: "Key considerations" }, { href: "#resources", label: "Related reading" }]}
      >
        <div className="topic-introduction__prose">
          <p>
            Governance is the structural system that determines how
            authority moves through a company. It defines who makes
            decisions, how accountability is assigned, and what
            happens as the organization grows more complex.
          </p>
          <p>
            Many startups delay governance until investors ask for
            it. By then, authority is often unclear, responsibilities
            are unevenly distributed, and decision-making has already
            become reactive.
          </p>
          <p>
            Vertalis helps founders install governance systems early,
            creating operational clarity that supports speed,
            discipline, and long-term control.
          </p>
        </div>

      </TopicHero>
      <Container>
        <div className="topic-body">
          <section id="overview" className="topic-section">
            <Card>
              <SectionHeading
                eyebrow="What this means"
                title="Governance is not paperwork, it is decision structure."
                desc="As companies grow, informal authority stops working. Governance creates the framework for board oversight, officer responsibility, founder authority, and major company approvals."
              />

              <p className="mt-6 max-w-3xl text-[1rem] leading-8 text-neutral-300">
                Strong governance allows a company to move faster because the
                structure for making decisions is already clear before pressure
                enters the room.
              </p>
            </Card>
          </section>

          <section id="focus" className="topic-section">
            <Card>
              <SectionHeading
                eyebrow="How governance supports scale"
                title="Clarity at the decision level prevents structural friction later."
                desc="Well-designed governance keeps the company aligned as founders, executives, boards, and investors all begin to influence the business."
              />

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {pillars.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[5px] border border-white/10 bg-white/[0.03] p-5"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[5px] border border-white/10 bg-white/[0.05] text-white">
                      <span style={{ color: tokens.accent }}>{item.icon}</span>
                    </div>

                    <h3 className="topic-card-title">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-base leading-7 text-neutral-300">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-8 max-w-4xl text-[1rem] leading-8 text-neutral-300">
                Good governance does not burden a startup with unnecessary
                formality. It installs the right level of structure at the
                right stage so leadership can operate with confidence.
              </p>
            </Card>
          </section>

          <section id="considerations" className="topic-section">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
              <Card>
                <SectionHeading
                  eyebrow="Where founders get into trouble"
                  title="Decision ambiguity compounds as the company grows."
                  desc="Most governance problems begin as small gaps in authority and become larger conflicts over time."
                />

                <div className="mt-8 space-y-4">
                  {troublePoints.map((point) => (
                    <div
                      key={point}
                      className="flex gap-3 rounded-[5px] border border-white/10 bg-white/[0.03] px-4 py-4 text-neutral-300"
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
                  These problems often stay hidden until capital enters, the
                  team expands, or a major company decision forces everyone to
                  confront who actually has authority.
                </p>
              </Card>

              <Card>
                <SectionHeading
                  eyebrow="How Vertalis helps"
                  title="Governance designed for founder-led growth."
                  desc="Vertalis approaches governance as architecture, not bureaucracy."
                />

                <div className="mt-8 space-y-4 text-[1rem] leading-8 text-neutral-300">
                  <p>
                    That means helping founders structure board roles, define
                    officer authority, map decision thresholds, and understand
                    where investor rights may begin to influence the company.
                  </p>

                  <p>
                    It also means building governance systems that can evolve
                    with the business rather than forcing a startup into
                    institutional formalities too early.
                  </p>

                  <p>
                    The goal is a company that knows how decisions are made,
                    who owns responsibility, and how leadership stays aligned
                    as growth creates more complexity.
                  </p>
                </div>

                <div className="mt-8 rounded-[5px] border border-white/10 bg-[#111216] p-5">
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    Vertalis governance lens
                  </div>
                  <p className="mt-3 text-base leading-7 text-neutral-300">
                    Install authority, accountability, and decision structure
                    before growth pressure exposes where the company is
                    operating on assumptions instead of architecture.
                  </p>
                </div>
              </Card>
            </div>
          </section>
          <TopicResources service="company-ownership" insightSlugs={["texas-llc-operating-agreement-checklist", "50-50-founder-equity-splits-hidden-risk-startup-deadlocks"]} />
          <section id="contact" className="topic-contact">
            <VertalisTextBox />
          </section>
        </div>
      </Container>
    </main>
  );
}
