import { Card, Container, SectionHeading, TopicHero, TopicResources } from "../components/TopicPageParts";
import { Button } from "@/components/Button";
import VertalisTextBox from "@/components/VertalisTextBox";
import { Check, ShieldCheck, FileCode2, BadgeCheck, Lock } from "lucide-react";

const tokens = {
  bg: "#0a0a0c",
  accent: "#c06020",
};

const pillars = [
  {
    title: "Ownership",
    desc: "Make sure the assets the company depends on are actually owned by the company.",
    icon: <BadgeCheck className="h-5 w-5" />,
  },
  {
    title: "Protection",
    desc: "Secure the legal systems that preserve the value of technology, brand, and proprietary know-how.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Documentation",
    desc: "Use assignment, confidentiality, and licensing frameworks that hold up as the business grows.",
    icon: <FileCode2 className="h-5 w-5" />,
  },
  {
    title: "Defensibility",
    desc: "Reduce the risk that investors, acquirers, or counterparties discover gaps in the chain of ownership.",
    icon: <Lock className="h-5 w-5" />,
  },
];

const troublePoints = [
  "Founders build valuable technology before the company is properly set up to own it.",
  "Contractors, developers, or collaborators create core assets without clear assignment language.",
  "Brand strategy moves forward before trademark and ownership discipline are in place.",
  "Confidential information is shared without strong confidentiality or trade secret protections.",
  "The company assumes it owns its most important assets, but the documentation never fully proves it.",
];

export default function IPPage() {
  return (
    <main id="main-content" tabIndex={-1} className="about-topic-page min-h-screen" style={{ backgroundColor: tokens.bg }}>
      <TopicHero
        title="Intellectual Property"
        current="/about/ip"
        description={<p>
          Protecting the assets that make the company worth building.
        </p>}
        actions={<><Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>

          <Button href="/services/contracts-transactions" variant="secondary">Contracts &amp; Transactions services</Button></>}
        links={[{ href: "#overview", label: "Overview" }, { href: "#focus", label: "Focus areas" }, { href: "#considerations", label: "Key considerations" }, { href: "#resources", label: "Related reading" }]}
      >
        <div className="topic-introduction__prose">
          <p>
            For many startups, the most valuable assets are not
            physical. They are the code, brand, product design,
            systems, know-how, and proprietary information that make
            the company distinct.
          </p>
          <p>
            The problem is that many companies move quickly without
            fully securing ownership of the things they are creating.
            That gap often remains invisible until diligence,
            fundraising, or acquisition pressure reveals it.
          </p>
          <p>
            Vertalis helps founders install the legal architecture
            that ensures the company owns, protects, and preserves
            the value of what it is building.
          </p>
        </div>

      </TopicHero>
      <Container>
        <div className="topic-body">
          <section id="overview" className="topic-section">
            <Card>
              <SectionHeading
                eyebrow="What this means"
                title="IP is not just a legal asset, it is company value."
                desc="Ownership and protection of technology, brand assets, proprietary information, and creative work directly affect fundraising confidence, transaction readiness, and long-term defensibility."
              />

              <p className="mt-6 max-w-3xl text-[1rem] leading-8 text-neutral-300">
                If the company creates something valuable, the company should
                be able to prove that it owns it, controls it, and can protect
                it.
              </p>
            </Card>
          </section>

          <section id="focus" className="topic-section">
            <Card>
              <SectionHeading
                eyebrow="What strong IP architecture looks like"
                title="Ownership should be clear long before anyone asks for proof."
                desc="Intellectual property structure should support growth, diligence, and strategic leverage, not become a surprise issue when the company is under pressure."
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
                When the ownership chain is clean and the protections are
                deliberate, the company is in a much stronger position to
                raise capital, expand the brand, and defend what it has built.
              </p>
            </Card>
          </section>

          <section id="considerations" className="topic-section">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
              <Card>
                <SectionHeading
                  eyebrow="Where founders get into trouble"
                  title="The ownership gap usually appears late."
                  desc="Many IP problems are created early and discovered only when the company faces serious scrutiny."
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
                  These issues can slow financing, undermine diligence, weaken
                  leverage, and create serious uncertainty around the
                  company’s most valuable assets.
                </p>
              </Card>

              <Card>
                <SectionHeading
                  eyebrow="How Vertalis helps"
                  title="Intellectual property architecture with founder-side clarity."
                  desc="Vertalis helps founders secure the ownership chain around what makes the company valuable."
                />

                <div className="mt-8 space-y-4 text-[1rem] leading-8 text-neutral-300">
                  <p>
                    That includes structuring invention assignment,
                    confidentiality protections, ownership documentation,
                    trademark strategy, and the legal systems needed to ensure
                    the company actually controls what it depends on.
                  </p>

                  <p>
                    It also means identifying where founders, employees,
                    contractors, and third parties may unintentionally create
                    ownership ambiguity if the structure is not handled
                    correctly from the start.
                  </p>

                  <p>
                    The result is a company that can move into financing,
                    partnerships, and growth conversations with stronger proof,
                    cleaner rights, and more defensible value.
                  </p>
                </div>

                <div className="mt-8 rounded-[5px] border border-white/10 bg-[#111216] p-5">
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    Vertalis IP lens
                  </div>
                  <p className="mt-3 text-base leading-7 text-neutral-300">
                    Protect the company by making ownership clear, preserving
                    proprietary value, and ensuring the assets that matter most
                    are legally aligned with the business that is scaling.
                  </p>
                </div>
              </Card>
            </div>
          </section>
          <TopicResources service="contracts-transactions" insightSlugs={["you-paid-a-developer-to-build-your-app", "intellectual-property-employees-ownership-problem"]} />
          <section id="contact" className="topic-contact">
            <VertalisTextBox />
          </section>
        </div>
      </Container>
    </main>
  );
}
