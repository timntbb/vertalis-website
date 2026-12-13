import Link from "next/link";
import type { ReactNode } from "react";
import { getInsightPost } from "@/app/insights/data";
import { getPractice } from "@/app/services/data";

const topics = [
  { title: "Founders", href: "/about/founders" },
  { title: "Governance", href: "/about/governance" },
  { title: "Capital Strategy", href: "/about/investors" },
  { title: "Employees", href: "/about/employees" },
  { title: "Intellectual Property", href: "/about/ip" },
];

export function Container({ children }: { children: ReactNode }) {
  return <div className="site-container">{children}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative min-w-0 overflow-hidden rounded-3xl border border-white/[0.13] bg-[#111216] ${className}`}>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function StatPill({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-white/10 px-4 py-2 text-sm leading-6 text-neutral-300">{children}</span>;
}

export function SectionHeading({ eyebrow, title, desc }: { eyebrow?: string; title: string; desc?: string }) {
  return (
    <div className="max-w-4xl">
      {eyebrow ? <p className="eyebrow text-sm">{eyebrow}</p> : null}
      <h2 className="mt-3 text-2xl font-semibold leading-[1.2] tracking-[-0.025em] text-white md:text-[2rem]">{title}</h2>
      {desc ? <p className="mt-4 text-base leading-8 text-neutral-300">{desc}</p> : null}
    </div>
  );
}

export function TopicNavigation({ current }: { current: string }) {
  return (
    <aside className="self-start rounded-2xl border border-white/10 bg-black/15 p-4 lg:p-5">
      <p id="topic-navigation-heading" className="eyebrow text-sm">Our approach</p>
      <nav aria-labelledby="topic-navigation-heading" className="mt-3 flex flex-wrap gap-1.5 lg:flex-col">
        {topics.map((topic) => (
          <Link
            key={topic.href}
            href={topic.href}
            aria-current={current === topic.href ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-lg border px-3 py-2 text-base leading-6 transition-colors ${current === topic.href ? "border-[#df9865]/30 bg-[#c06020]/10 text-[#efb184]" : "border-transparent text-neutral-300 hover:bg-white/5 hover:text-white"}`}
          >
            {topic.title}
          </Link>
        ))}
      </nav>
      <Link href="/about/tim-nichols" className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4">Meet Tim Nichols</Link>
    </aside>
  );
}

export function TopicSectionLinks({ links }: { links: Array<{ href: string; label: string }> }) {
  return (
    <nav aria-label="On this page" className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/10 pt-5">
      <span className="text-sm text-neutral-400">On this page</span>
      {links.map((link) => (
        <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center text-sm font-medium text-neutral-200 underline decoration-white/30 underline-offset-4 hover:text-[#efb184]">{link.label}</a>
      ))}
    </nav>
  );
}

export function TopicResources({ service, insightSlugs }: { service: string; insightSlugs: string[] }) {
  const practice = getPractice(service);
  const insights = insightSlugs.flatMap((slug) => {
    const post = getInsightPost(slug);
    return post ? [post] : [];
  });

  return (
    <section id="resources" aria-labelledby="resources-heading" className="scroll-mt-32 py-8 md:py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-sm">Continue exploring</p>
          <h2 id="resources-heading" className="mt-3 text-2xl font-semibold leading-8 tracking-tight text-white md:text-3xl">Related services and Insights</h2>
        </div>
        {practice ? <Link href={`/services/${practice.slug}`} className="text-link">{practice.title} services</Link> : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {insights.map((post) => (
          <Link key={post.slug} href={`/insights/${post.slug}`} className="group rounded-2xl border border-white/[0.13] bg-[#111216] p-6 transition-colors hover:border-[#df9865]/60">
            <p className="text-sm font-medium text-[#efb184]">{post.category}{post.readTime ? ` · ${post.readTime}` : ""}</p>
            <h3 className="mt-3 text-xl font-semibold leading-7 text-white group-hover:text-[#efb184]">{post.title}</h3>
            <p className="mt-3 text-base leading-7 text-neutral-300">{post.subtitle}</p>
            <span className="mt-5 inline-block text-sm font-semibold text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4">Read Insight</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
