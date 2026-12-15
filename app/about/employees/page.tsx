import { Card, Container, SectionHeading, TopicHero, TopicResources } from "../components/TopicPageParts";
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
    <main id="main-content" tabIndex={-1} className="about-topic-page min-h-screen" style={{ backgroundColor: tokens.bg }}>
      <TopicHero
        title="Employees"
        current="/about/employees"
        description={<p>
          Building the human infrastructure that allows the company
          to grow without hidden risk.
        </p>}
        actions={<><Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>

          <Button href="/services/people-operations" variant="secondary">People &amp; Operations services</Button></>}
        links={[{ href: "#overview", label: "Overview" }, { href: "#focus", label: "Focus areas" }, { href: "#considerations", label: "Key considerations" }, { href: "#resources", label: "Related reading" }]}
      >
        <div className="topic-introduction__prose">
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

      </TopicHero>
      <Container>
        <div className="topic-body">
          <section id="overview" className="topic-section">
            <Card>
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

          <section id="focus" className="topic-section">
            <Card>
              <SectionHeading
                eyebrow="What disciplined team-building looks like"
                title="Growth hiring should strengthen the company, not create future friction."
                desc="A strong people system protects the business while giving founders the flexibility to recruit, retain, and scale effectively."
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
                The goal is not just compliance. It is to build a team
                structure that preserves clarity, ownership, and momentum as
                the company expands.
              </p>
            </Card>
          </section>

          <section id="considerations" className="topic-section">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
              <Card>
                <SectionHeading
                  eyebrow="Where founders get into trouble"
                  title="People systems often break where growth happens fastest."
                  desc="Most employment risk begins with speed, optimism, and informality."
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
                  These issues rarely seem urgent in the beginning. They
                  become expensive later, often during fundraising, conflict,
                  turnover, or diligence.
                </p>
              </Card>

              <Card>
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

                <div className="mt-8 rounded-[5px] border border-white/10 bg-[#111216] p-5">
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
          <section id="contact" className="topic-contact">
            <VertalisTextBox />
          </section>
        </div>
      </Container>
    </main>
  );
}
