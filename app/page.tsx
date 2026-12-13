import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import VertalisTextBox from "@/components/VertalisTextBox";
import VertalisWord from "@/components/VertalisWord";
import PracticeArtwork from "@/components/PracticeArtwork";
import HeroNetworkCanvas from "@/components/HeroNetworkCanvas";
import { JsonLd, buildOrganizationSchema } from "@/components/StructuredData";
import { practices } from "./services/data";
import { ArrowRight, ArrowUpRight, Check, Scale, FileText, Handshake } from "lucide-react";

const tokens = {
  bg: "#0a0a0c",
  accent: "#c06020",
};

type IntroPoint = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const introPoints: IntroPoint[] = [
  {
    title: "Founder-side judgment",
    desc: "Practical guidance for founders who need clarity, speed, and clean execution.",
    icon: <Handshake className="h-5 w-5" />,
  },
  {
    title: "Business-first counsel",
    desc: "Advice designed to support momentum, not slow the company down with unnecessary friction.",
    icon: <Scale className="h-5 w-5" />,
  },
  {
    title: "Clear legal execution",
    desc: "Direct advice and practical documents that support the business decisions at hand.",
    icon: <FileText className="h-5 w-5" />,
  },
];

const homepageServiceCopy: Record<string, { description: string; examples: string[] }> = {
  "company-ownership": {
    description: "Attorney guidance for Texas LLC formation, operating agreements, ownership, and succession.",
    examples: ["Operating agreements", "LLC formation & restructuring", "Ownership changes & buy-sell agreements"],
  },
  "contracts-transactions": {
    description: "Business contract lawyer guidance for drafting, reviewing, and negotiating commercial agreements.",
    examples: ["Contract drafting & review", "Commercial leases", "Vendor & customer agreements"],
  },
  "people-operations": {
    description: "Navigate the legal decisions involved in hiring, managing, and protecting your team.",
    examples: ["Employment agreements", "Independent contractors", "Employee terminations & workplace issues"],
  },
  "growth-capital": {
    description: "Structure investment and expansion while protecting your company's ownership and control.",
    examples: ["SAFEs & convertible instruments", "Investor agreements & equity", "Business purchases & acquisitions"],
  },
  "disputes-litigation": {
    description: "Business litigation attorney support for contract, partner, and commercial disputes.",
    examples: ["Unpaid invoices & collections", "Breach of contract", "Business partner disputes"],
  },
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-6">{children}</div>;
}

function Divider() {
  return <div className="h-px w-full bg-white/10" />;
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden text-neutral-100" style={{ backgroundColor: "#0a0a0c" }} id="main-content" tabIndex={-1}>
      <JsonLd data={buildOrganizationSchema()} />

      <section className="relative isolate overflow-hidden" id="top">
        <div
          className="relative min-h-[560px] overflow-hidden md:min-h-[clamp(590px,calc(80vh-96px),800px)]"
          style={{
            background:
              "radial-gradient(circle at 70% 42%, rgba(214,111,36,.08), transparent 32%), radial-gradient(circle at 50% 50%, rgba(255,255,255,.02), transparent 42%), #07080a",
          }}
        >
          <HeroNetworkCanvas className="absolute inset-0 block h-full w-full" />

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(7,8,10,.18) 0%, rgba(7,8,10,.42) 56%, rgba(7,8,10,.72) 100%), linear-gradient(180deg, rgba(7,8,10,.08) 0%, rgba(7,8,10,.18) 68%, rgba(7,8,10,.78) 100%)",
            }}
          />

          <Container>
            <div className="relative z-10 flex min-h-[560px] items-center justify-center pb-20 pt-12 text-center md:min-h-[clamp(590px,calc(80vh-96px),800px)] md:pb-24 md:pt-14">
              <div className="w-full max-w-[900px] pt-4 md:pt-6">
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#cbc5bf] md:text-[13px]">
                  Business attorney serving growing companies across North Texas
                </p>

                <h1 className="mx-auto max-w-[850px] text-[clamp(43px,5.6vw,86px)] font-bold leading-[0.94] tracking-[-0.055em] text-[#f4f1ed]">
                  Modern Counsel for <span className="text-[#d66f24]">Growing Companies.</span>
                </h1>

                <p className="mx-auto mt-6 max-w-[720px] text-[clamp(17px,1.45vw,21px)] font-semibold leading-[1.62] text-[#b8b3ae]">
                  Vertalis helps growing companies structure deals, navigate contracts, raise capital, resolve disputes, and make the legal decisions that shape what comes next.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href="/consultation"
                    className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-[rgba(214,111,36,.65)] bg-[rgba(214,111,36,.16)] px-7 text-[15px] font-semibold text-white backdrop-blur-[8px] transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[rgba(214,111,36,.9)] hover:bg-[rgba(214,111,36,.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d66f24] sm:w-auto"
                  >
                    Schedule a Free Consultation
                  </a>
                  <a
                    href="#services"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.025] px-7 text-[15px] font-semibold text-neutral-200 transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:w-auto"
                  >
                    Explore Legal Services
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Container>

          <div className="pointer-events-none absolute bottom-7 left-1/2 w-[min(92%,980px)] -translate-x-1/2 text-center text-[11px] uppercase tracking-[0.18em] text-[#726e6a]">
            Frisco · McKinney · Prosper · Plano · North Dallas · DFW
          </div>

          <div className="pointer-events-none absolute bottom-7 right-[clamp(24px,5vw,72px)] hidden text-[10px] uppercase tracking-[0.22em] text-[#716d69] [writing-mode:vertical-rl] md:block">
            Scroll to explore
          </div>
        </div>
      </section>

      <Divider />

      <section
        id="services"
        aria-labelledby="home-services-title"
        className="relative isolate scroll-mt-28 overflow-hidden border-b border-white/[0.07] bg-[#0b0b0e] py-14 md:scroll-mt-32 md:py-20"
      >
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_2%_18%,rgba(192,96,32,0.10),transparent_37%),radial-gradient(ellipse_at_95%_85%,rgba(192,96,32,0.045),transparent_34%)]" />
          <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.13)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_75%,transparent)]" />
        </div>
        <Container>
          <div className="relative">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start lg:gap-12">
              <div className="max-w-[790px]">
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d98b58]">
                  <span className="h-px w-8 bg-[#c06020]" aria-hidden="true" />
                  Business Legal Services
                </p>
                <h2 id="home-services-title" className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-[#f4f1ed] md:text-[2.65rem]">
                  Legal support for the <span className="text-[#d66f24]">decisions, deals, and disputes</span> that shape your business.
                </h2>
                <p className="mt-4 max-w-[730px] text-[15px] leading-7 text-neutral-300 md:text-base">
                  From LLC operating agreements and business contract reviews to hiring, financing, and commercial disputes,
                  Vertalis provides practical legal guidance to growing companies across North Texas.
                </p>
              </div>
              <div className="hidden shrink-0 items-center gap-3 rounded-2xl border border-[#c06020]/20 bg-[linear-gradient(135deg,rgba(192,96,32,0.12),rgba(255,255,255,0.015))] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex">
                <Image
                  src="/logo.png"
                  alt=""
                  width={46}
                  height={46}
                  className="h-11 w-auto object-contain"
                />
                <div className="leading-tight">
                  <VertalisWord as="span" className="block text-[22px] font-semibold tracking-tight">Vertalis</VertalisWord>
                  <span className="mt-1 block text-[9px] uppercase tracking-[0.21em] text-neutral-400">Legal Counsel, PLLC</span>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3.5">
              {practices.map((practice) => {
                const copy = homepageServiceCopy[practice.slug];
                return (
                  <Link
                    key={practice.slug}
                    href={`/services/${practice.slug}`}
                    aria-label={`Explore ${practice.title} legal services`}
                    className="group relative isolate block overflow-hidden rounded-[22px] border border-white/[0.16] bg-[#141316] px-4 py-4 shadow-[0_12px_34px_-26px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.035)] transition-[border-color,background-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-[1px] hover:border-[#B65E2E]/75 hover:bg-[#191416] hover:shadow-[0_18px_45px_-27px_rgba(192,96,32,0.30),inset_0_1px_0_rgba(255,255,255,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B65E2E] sm:px-5 md:px-6 md:py-5"
                  >
                    <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(182,94,46,0.15),rgba(182,94,46,0.03)_26%,transparent_65%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                    <span className="pointer-events-none absolute bottom-[16%] left-0 top-[16%] w-[2px] rounded-full bg-[#B65E2E] shadow-[0_0_14px_rgba(182,94,46,0.28)] transition-[background-color,box-shadow] group-hover:bg-[#e68b56] group-hover:shadow-[0_0_18px_rgba(182,94,46,0.48)]" aria-hidden="true" />

                    <div className="relative flex items-center gap-4 pr-6 sm:gap-5 sm:pr-12">
                      <PracticeArtwork slug={practice.slug} />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3">
                          <span className="hidden h-[2px] w-5 shrink-0 rounded-full bg-[#B65E2E] sm:block" aria-hidden="true" />
                          <h3 className="text-[20px] font-bold leading-tight tracking-[-0.032em] text-[#f4f1ed] transition-colors group-hover:text-white md:text-[23px]">
                            {practice.title}
                          </h3>
                        </div>

                        <p className="mt-2 max-w-[870px] text-[15px] font-medium leading-[1.65] text-[#ded9d5] md:text-[16px]">
                          {copy.description}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] font-medium leading-6 text-[#ebe4df] md:gap-x-7 md:text-[15px]">
                          {copy.examples.map((example) => (
                            <li key={example} className="inline-flex items-center gap-2.5">
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#cf7541]" aria-hidden="true" />
                              {example}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <span
                      className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#B65E2E]/45 bg-[#B65E2E]/[0.08] text-[#df8a57] opacity-80 transition-[background-color,border-color,color,opacity,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[#B65E2E]/80 group-hover:bg-[#B65E2E]/20 group-hover:text-[#f2b48d] group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-5 sm:top-1/2 sm:-translate-y-1/2 sm:group-hover:-translate-y-[calc(50%+2px)]"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                );
              })}
            </div>
            <Link
              href="/services"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#c06020]/35 pb-1 text-sm font-semibold text-[#e9a778] transition-[gap,color,border-color] hover:gap-3 hover:border-[#c06020] hover:text-[#f0c4a3]"
            >
              Explore all legal services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <section
        id="about"
        aria-labelledby="vertalis-approach-heading"
        className="relative isolate scroll-mt-28 overflow-hidden py-12 md:scroll-mt-32 md:py-16"
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_92%_18%,rgba(182,94,46,0.08),transparent_36%)]"
          aria-hidden="true"
        />
        <Container>
          <div className="relative isolate overflow-hidden rounded-[30px] border border-white/[0.12] bg-[linear-gradient(115deg,#171316_0%,#101013_48%,#101014_100%)] p-6 shadow-[0_30px_85px_-46px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.055)] sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute -left-32 -top-40 h-[490px] w-[490px] rounded-full bg-[#B65E2E]/[0.13] blur-[110px]" />
              <div className="absolute -bottom-48 right-[-8%] h-[490px] w-[490px] rounded-full bg-[#B65E2E]/[0.055] blur-[110px]" />
              <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:50px_50px] [mask-image:linear-gradient(90deg,transparent_5%,black_55%,transparent_100%)]" />
            </div>
            <div className="absolute left-8 right-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(214,111,36,0.65),transparent)]" aria-hidden="true" />
            <div className="grid gap-9 lg:grid-cols-[0.98fr_1.02fr] lg:items-center lg:gap-14">
              <div className="max-w-[530px]">
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#e09a6a]">
                  <span className="h-px w-7 bg-[#B65E2E]" aria-hidden="true" />
                  The Vertalis Approach
                </p>
                <h2
                  id="vertalis-approach-heading"
                  className="mt-5 text-3xl font-semibold leading-[1.13] tracking-[-0.045em] text-[#f5f1ed] sm:text-[2.2rem] lg:text-[2.6rem]"
                >
                  Business-minded counsel, built around{" "}
                  <span className="text-[#d67a42]">how companies operate.</span>
                </h2>
                <p className="mt-5 text-[15px] leading-[1.85] text-[#d5d0cc] md:text-base">
                  Legal issues rarely exist in isolation. A decision about ownership can affect governance,
                  a new hire can raise intellectual property questions, and a commercial agreement can
                  change the risk a company carries.
                </p>
                <p className="mt-3 text-[15px] leading-[1.85] text-[#d5d0cc] md:text-base">
                  Vertalis considers those connections while staying focused on the practical legal issue
                  in front of you.
                </p>
                <Link
                  href="/about/founders"
                  className="group mt-7 inline-flex items-center gap-3 border-b border-[#B65E2E]/40 pb-2 text-sm font-semibold text-[#efa877] transition-[gap,color,border-color] hover:gap-4 hover:border-[#B65E2E] hover:text-[#ffd0aa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B65E2E]"
                >
                  Explore our founder-side approach
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="relative overflow-hidden rounded-[26px] border border-[#B65E2E]/20 bg-[linear-gradient(145deg,rgba(9,9,12,0.82),rgba(20,16,18,0.92))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_20px_55px_-38px_rgba(0,0,0,0.9)] sm:p-6">
                <div className="pointer-events-none absolute right-[-20%] top-[-40%] h-72 w-72 rounded-full bg-[#B65E2E]/[0.11] blur-[90px]" aria-hidden="true" />
                <div className="relative mb-3 flex items-center gap-3 border-b border-white/[0.09] pb-4">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#d47a45] shadow-[0_0_12px_rgba(182,94,46,0.55)]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d9a17b]">
                    Connected counsel, practical decisions
                  </span>
                </div>
                <div className="relative">
                  <div
                    className="pointer-events-none absolute bottom-[52px] left-[23px] top-[41px] w-px bg-[linear-gradient(to_bottom,rgba(182,94,46,0.65),rgba(182,94,46,0.18),rgba(182,94,46,0.65))]"
                    aria-hidden="true"
                  />
                  {introPoints.map((point, index) => (
                    <div
                      key={point.title}
                      className={cx(
                        "group relative flex items-start gap-4 py-[18px] sm:gap-5",
                        index < introPoints.length - 1 && "border-b border-white/[0.07]"
                      )}
                    >
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border border-[#B65E2E]/45 bg-[linear-gradient(145deg,rgba(182,94,46,0.25),rgba(182,94,46,0.055))] text-[#e6a172] shadow-[0_0_20px_-12px_rgba(182,94,46,0.55),inset_0_1px_0_rgba(255,255,255,0.075)] transition-[border-color,background-color] duration-300 group-hover:border-[#d98554]/70 group-hover:bg-[#B65E2E]/20">
                        {point.icon}
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="text-[17px] font-semibold leading-6 text-[#f5f1ed] md:text-lg">
                          {point.title}
                        </h3>
                        <p className="mt-1 text-[14px] leading-[1.65] text-[#c9c4bf] md:text-[15px]">
                          {point.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8 md:py-10">
        <Container>
          <div className="rounded-[1.9rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.035),rgba(255,255,255,0.012))] p-6 shadow-[0_24px_70px_-42px_rgba(0,0,0,0.8)] md:p-7">
            <div className="pointer-events-none absolute" aria-hidden="true" />
            <div className="grid gap-6 md:grid-cols-[210px_1fr] md:items-center">
              <div className="relative overflow-hidden rounded-[1.35rem] border border-white/10 bg-[linear-gradient(160deg,rgba(192,96,32,0.16),rgba(255,255,255,0.03)_38%,rgba(8,8,10,0.92)_100%)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.45)]">
                <div
                  className="absolute -left-8 -top-10 h-24 w-24 rounded-full blur-2xl"
                  style={{ background: "rgba(192,96,32,0.20)" }}
                />
                <div className="relative h-[190px] overflow-hidden rounded-[1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.015)_40%,rgba(0,0,0,0.28)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <Image
                    src="/Tim%20Nichols%20Portrait.png"
                    alt="Portrait of Tim Nichols"
                    fill
                    className="object-cover"
                    sizes="210px"
                  />
                </div>
              </div>

              <div>
                <p className="text-base uppercase tracking-[0.24em] text-neutral-400">
                  The attorney behind{" "}
                  <VertalisWord
                    as="span"
                    className="inline-block align-baseline font-semibold tracking-tight normal-case"
                    style={{
                      fontSize: "1.35em",
                      lineHeight: "inherit",
                      filter: "drop-shadow(0 10px 26px rgba(192,96,32,0.18))",
                    }}
                  >
                    Vertalis
                  </VertalisWord>
                </p>

                <h3 className="mt-2 text-[1.65rem] font-semibold tracking-[-0.03em] text-white md:text-[1.95rem]">
                  Meet Tim Nichols
                </h3>

                <p className="mt-3 max-w-[36rem] text-sm leading-7 text-neutral-300 md:text-[0.98rem]">
                  Tim Nichols delivers founder-side counsel with business-minded precision: helping companies make clean decisions under pressure, align legal structure with growth, and execute confidently in an AI-shaped market.
                </p>

                <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" style={{ color: tokens.accent }} />
                    Business-minded legal counsel
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" style={{ color: tokens.accent }} />
                    Founder-side judgment
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" style={{ color: tokens.accent }} />
                    Modern AI-aware strategy
                  </li>
                </ul>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href="/about/tim-nichols">Meet Tim Nichols</Button>
                  <Button href="/consultation" variant="secondary">Schedule a Free Consultation</Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Divider />

      <section id="contact" className="py-16 md:py-20">
        <Container>
          <VertalisTextBox />
        </Container>
      </section>
    </main>
  );
}
