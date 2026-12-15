import { Card, Container, SectionHeading, StatPill, TopicHero, TopicResources } from "../components/TopicPageParts";
import { Button } from "@/components/Button";
import VertalisTextBox from "@/components/VertalisTextBox";
import VertalisNeuralNetworkAbout from "@/components/VertalisNeuralNetworkAbout";
import { Compass, Building2, ShieldCheck, Layers3, Check } from "lucide-react";

const tokens = {
  bg: "#0a0a0c",
  accent: "#c06020",
};

const founderLens = [
  {
    title: "Ownership",
    desc: "Who owns the company, how ownership is split, and whether the equity structure supports the people actually building it.",
    icon: <Layers3 className="h-5 w-5" />,
  },
  {
    title: "Control",
    desc: "Who has authority, where decisions live, and whether the company can move quickly without internal ambiguity.",
    icon: <Compass className="h-5 w-5" />,
  },
  {
    title: "Protection",
    desc: "Whether the company is actually protected through contracts, IP ownership, and the legal framework behind the product.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Growth",
    desc: "Whether the current structure can support hiring, capital, customer growth, and the pressure that comes with traction.",
    icon: <Building2 className="h-5 w-5" />,
  },
];

const troublePoints = [
  "Equity gets split quickly, without enough thought behind contribution, vesting, or long-term control.",
  "Roles evolve informally, leaving founders with unclear authority and overlapping decision-making.",
  "Technology or product IP is assumed to belong to the company, but the actual chain of ownership is weak.",
  "Customer, contractor, or hiring documents are borrowed from templates that do not match how the company operates.",
  "The business gains traction before the legal structure is ready for real growth, diligence, or capital.",
];

const processSteps = [
  {
    title: "Assess the current structure",
    desc: "Vertalis starts by understanding what already exists, ownership, authority, employees, contracts, IP, and the legal reality behind the company as it stands today.",
  },
  {
    title: "Understand where the company is going",
    desc: "Once the current structure is clear, the conversation shifts to vision: hiring plans, capital goals, product expansion, risk, and what the founders are actually trying to build.",
  },
  {
    title: "Architect the structure for growth",
    desc: "Vertalis then designs the legal architecture that supports that path, ownership frameworks, governance, incentives, contracts, and structural protections that allow the company to grow smoothly.",
  },
];

export default function FoundersPage() {
  return (
    <main id="main-content" tabIndex={-1} className="about-topic-page min-h-screen" style={{ backgroundColor: tokens.bg }}>
      <TopicHero
        title="Founders"
        current="/about/founders"
        description={<p>
          Architecting the structure behind companies that are starting
          to gain traction.
        </p>}
        actions={<><Button href="/consultation?view=schedule">Schedule a Free Consultation</Button>

          <Button href="/services/company-ownership" variant="secondary">Company &amp; Ownership services</Button></>}
        links={[{ href: "#framework", label: "Explore the framework" }, { href: "#overview", label: "Founder priorities" }, { href: "#focus", label: "Our approach" }, { href: "#process", label: "The process" }, { href: "#resources", label: "Related reading" }]}
      >
        <div className="topic-introduction__prose">
          <p>
            When a product begins to work and customers start
            appearing, the company enters a different phase.
            Decisions about ownership, authority, hiring,
            governance, and intellectual property suddenly begin to
            matter.
          </p>
          <p>
            What worked during the early building stage may not
            support the company as it grows.
          </p>
          <p>
            Vertalis works alongside founders during that
            transition, helping turn early momentum into a company
            that can scale smoothly.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <StatPill>Traction changes the questions</StatPill>
          <StatPill>Structure determines the ceiling</StatPill>
          <StatPill>Growth needs clean architecture</StatPill>
        </div>
      </TopicHero>
      <Container>
        <div className="topic-body">
          <section id="framework" aria-label="Interactive founder-side legal framework" className="topic-section topic-framework">


            <VertalisNeuralNetworkAbout />


          </section>

          <section id="overview" className="topic-section">

            <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">

              <Card>
                <SectionHeading
                  eyebrow="The traction moment"
                  title="The company starts working, and the structure starts mattering."
                  desc="Every builder eventually reaches the same realization. The product works. Customers are appearing. The company might actually become something real."
                />

                <div className="mt-8 space-y-4 text-[1.02rem] leading-8 text-neutral-300">
                  <p>At that point, the questions change.</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      "Who owns what?",
                      "Who controls decisions?",
                      "How should the team grow?",
                      "Is the intellectual property protected?",
                      "Would investors see a structurally sound company?",
                      "Will the current setup survive pressure?",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-[5px] border border-white/10 bg-white/[0.03] px-4 py-3 text-neutral-200"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <p>
                    These are not just legal questions. They are structural
                    decisions that determine whether momentum turns into growth or
                    friction.
                  </p>
                </div>
              </Card>

              <Card>
                <SectionHeading
                  eyebrow="What founders gain"
                  title="Less structural friction. More room to build."
                  desc="When the company is designed intentionally, growth becomes easier to support."
                />

                <div className="mt-8 space-y-4">
                  {[
                    "Decisions become clearer because authority is defined.",
                    "Hiring becomes easier because incentives and roles are structured properly.",
                    "Intellectual property is protected so the product can actually be invested in.",
                    "Investors see a company built for growth rather than improvisation.",
                    "Founders get back to building instead of constantly resolving avoidable uncertainty.",
                  ].map((item) => (
                    <div key={item} className="flex gap-3 rounded-[5px] border border-white/10 bg-white/[0.03] px-4 py-4 text-neutral-300">
                      <Check
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: tokens.accent }}
                      />
                      <span className="leading-7">{item}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-[1rem] leading-8 text-neutral-200">
                  Vertalis handles the architecture so builders can keep building.
                </p>
              </Card>

            </div>

          </section>

          <section id="considerations" className="topic-section">


            <Card>
              <SectionHeading
                eyebrow="Where founders run into trouble"
                title="Most companies do not break because the product fails first. They break because the structure never caught up."
                desc="Most founders correctly spend their early energy on building the product and finding customers. Structure often develops informally along the way."
              />

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {troublePoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-[5px] border border-white/10 bg-[#111216] p-5 text-base leading-7 text-neutral-300"
                  >
                    {point}
                  </div>
                ))}
              </div>

              <p className="mt-8 max-w-4xl text-[1.02rem] leading-8 text-neutral-300">
                These decisions may not create problems at first. But when hiring
                accelerates, capital enters the picture, or pressure increases
                inside the company, the gaps in that structure begin to surface.
                What once felt like alignment can quickly turn into uncertainty
                about control, ownership, contracts, and execution.
              </p>
            </Card>


          </section>

          <section id="focus" className="topic-section">


            <Card>
              <SectionHeading
                eyebrow="The Vertalis founder architecture lens"
                title="Vertalis does not start with documents. Vertalis starts with structure."
                desc="Founders do not need more generic legal output. They need an advisor who can understand how the company actually runs, identify what is working, spot what is weak, and architect the structure needed for growth."
              />

              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {founderLens.map((item) => (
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
            </Card>


          </section>

          <section id="process" className="topic-section">

            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">

              <Card className="h-full">
                <SectionHeading
                  eyebrow="What this looks like in practice"
                  title="Founders bring momentum. Vertalis helps translate that momentum into durable structure."
                  desc="If a company comes in with a working product, a few customers, and the possibility of real growth, Vertalis begins by asking what the structure looks like now."
                />

                <div className="mt-8 space-y-4 text-[1rem] leading-8 text-neutral-300">
                  <p>
                    Ownership. Employees. Intellectual property. Contracts.
                    Investment history. Regulatory exposure.
                  </p>
                  <p>
                    The first goal is to understand what has been done right,
                    what has been done wrong, and what risks are already built
                    into the company.
                  </p>
                  <p>
                    The second goal is strategic: where do the founders want to
                    be in the next two to five years, and what structure is
                    required to support that path?
                  </p>
                  <p>
                    That is where Vertalis is most valuable, not as a source of
                    generic paperwork, but as counsel helping founders architect
                    the company they are actually trying to build.
                  </p>
                </div>
              </Card>

              <Card className="h-full">
                <SectionHeading
                  eyebrow="The Vertalis process"
                  title="A practical architecture process for founders with real traction."
                  desc="Vertalis approaches founder structure the same way an architect approaches a building."
                />

                <div className="mt-8 space-y-5">
                  {processSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className="rounded-[5px] border border-white/10 bg-white/[0.03] p-5"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border border-white/10 bg-white/[0.05] text-sm font-semibold text-white"
                          style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.04) inset" }}
                        >
                          {index + 1}
                        </div>

                        <div>
                          <h3 className="topic-card-title">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-base leading-7 text-neutral-300">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-[1rem] leading-8 text-neutral-300">
                  The legal work implements the architecture, but the real value
                  is helping founders design a company that can grow, attract
                  capital, and operate smoothly under pressure.
                </p>
              </Card>

            </div>

          </section>
          <TopicResources service="company-ownership" insightSlugs={["llc-vs-c-corp", "what-is-vesting-and-why-founders-should-implement-it-early"]} />
          <section id="contact" className="topic-contact">


            <VertalisTextBox />


          </section>
        </div>
      </Container>
    </main>
  );
}
