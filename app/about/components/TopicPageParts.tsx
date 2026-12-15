import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import "../about.css";
import { getInsightPost } from "@/app/insights/data";
import { getPractice } from "@/app/services/data";

const topics = [
  { title: "Founders", href: "/about/founders" },
  { title: "Governance", href: "/about/governance" },
  { title: "Capital Strategy", href: "/about/investors" },
  { title: "Employees", href: "/about/employees" },
  { title: "Intellectual Property", href: "/about/ip" },
];

type SectionLink = { href: string; label: string };

export function Container({ children }: { children: ReactNode }) {
  return <div className="site-container">{children}</div>;
}

export function TopicHero({ title, current, description, actions, links, children }: {
  title: string;
  current: string;
  description: ReactNode;
  actions: ReactNode;
  links: SectionLink[];
  children: ReactNode;
}) {
  const space = title.indexOf(" ");
  const heading = space > 0 ? <>{title.slice(0, space)} <em className="display-accent">{title.slice(space + 1)}</em></> : title;
  return (
    <>
      <PageHero eyebrow="Our approach" title={heading} description={description} className="topic-hero compact-hero">
        <div className="topic-actions">{actions}</div>
      </PageHero>
      <section className="editorial-panel topic-introduction" aria-label={`${title} introduction`}>
        <div className="page-content">
          <TopicSectionLinks links={links} />
          <div className="topic-introduction__grid">
            <div className="topic-introduction__copy">{children}</div>
            <TopicNavigation current={current} />
          </div>
        </div>
      </section>
    </>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`topic-editorial-block ${className}`}>{children}</div>;
}

export function StatPill({ children }: { children: ReactNode }) {
  return <span className="topic-principle">{children}</span>;
}

export function SectionHeading({ eyebrow, title, desc }: { eyebrow?: string; title: string; desc?: string }) {
  return (
    <div className="topic-section-heading">
      {eyebrow ? <p className="section-kicker">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {desc ? <p className="topic-section-heading__description">{desc}</p> : null}
    </div>
  );
}

export function TopicNavigation({ current }: { current: string }) {
  return (
    <aside className="topic-navigation">
      <p id="topic-navigation-heading" className="section-kicker">Our approach</p>
      <nav aria-labelledby="topic-navigation-heading">
        {topics.map((topic, index) => (
          <Link key={topic.href} href={topic.href} aria-current={current === topic.href ? "page" : undefined}>
            <span className="topic-navigation__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>{topic.title}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <Link href="/about/tim-nichols" className="text-link topic-navigation__attorney">Meet Tim Nichols</Link>
    </aside>
  );
}

export function TopicSectionLinks({ links }: { links: SectionLink[] }) {
  return (
    <nav aria-label="On this page" className="topic-section-links">
      <span>On this page</span>
      {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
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
    <section id="resources" aria-labelledby="resources-heading" className="topic-section topic-resources">
      <div className="topic-resources__heading">
        <div>
          <p className="section-kicker">Continue exploring</p>
          <h2 id="resources-heading">Related services and Insights</h2>
        </div>
        {practice ? <Link href={`/services/${practice.slug}`} className="text-link">{practice.title} services</Link> : null}
      </div>
      <div className="topic-resources__grid">
        {insights.map((post) => (
          <Link key={post.slug} href={`/insights/${post.slug}`} className="architectural-card topic-resource">
            <p className="topic-resource__meta">{post.category}{post.readTime ? ` · ${post.readTime}` : ""}</p>
            <h3>{post.title}</h3>
            <p>{post.subtitle}</p>
            <span className="topic-resource__link">Read Insight <ArrowUpRight aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
