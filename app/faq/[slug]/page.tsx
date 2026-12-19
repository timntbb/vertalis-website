import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import AttorneyConsultation from "../../insights/content/AttorneyConsultation";
import { pages } from "../registry";
import { Trail, Notice, metadataFor } from "../shared";
import Copy from "../Copy";
import s from "../faq.module.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return pages.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  return metadataFor(p.title + " " + p.accent + " | Vertalis", p.summary, p.path, p.status === "published");
}
export default async function FAQPage(props: Props) {
  const p = await lookup(props);
  const links = p.items.map((q) => (
    <a key={q.id} href={"#" + q.anchor}>
      {q.label}
    </a>
  ));
  const invitation = p.invitation;
  return (
    <main id="main-content" tabIndex={-1} className={s.root}>
      <Trail detail={[p.title + " " + p.accent, p.path]} />
      <Notice />
      <PageHero
        className={s.detail}
        title={
          <>
            {p.title} <br />
            <span className="display-accent">{p.accent}</span>
          </>
        }
        description={p.lead}
      >
        <Link className={s.back} href="/faq">
          ← Small business FAQ
        </Link>
      </PageHero>
      <div className={s.paper}>
        <div className={"site-container " + s.grid}>
          <nav aria-label="On this page" className={s.rail} data-markdown="omit">
            <p className="section-kicker">On this page</p>
            {links}
          </nav>
          <article className={s.story}>
            <details className={s.mobile} data-markdown="omit">
              <summary>Jump to a question</summary>
              {links}
            </details>
            {p.items.map((q) => (
              <section key={q.id} id={q.anchor} tabIndex={-1} className={s.answer}>
                <div className={s.heading}>
                  <h2>{q.title}</h2>
                  <Copy anchor={q.anchor} label={q.label} id={q.id} />
                </div>
                <p>{q.answer}</p>
                {q.example && <p className={s.example}>{q.example}</p>}
                {q.action && <p>{q.action}</p>}
                <div className={s.sources}>
                  {q.sources.map(([label, url]) => (
                    <a key={url} href={url}>
                      {label} <ArrowUpRight size={15} aria-hidden />
                    </a>
                  ))}
                </div>
              </section>
            ))}
            <section className={s.resources}>
              <h2>Related resources</h2>
              {p.form && (
                <a
                  href={
                    "https://www.sos.texas.gov/sites/default/files/form-library/documents/" +
                    p.form +
                    "_boc_1.pdf"
                  }
                >
                  Texas Secretary of State · Form {p.form} (PDF) <ArrowUpRight size={16} />
                </a>
              )}
              {p.related.map(([label, url]) => (
                <Link href={url} key={url}>
                  {label} <ArrowUpRight size={16} />
                </Link>
              ))}
            </section>
            {invitation?.kind === "card" && (
              <AttorneyConsultation
                topic="faq-final-pay"
                heading={invitation.heading}
                description={invitation.description}
              />
            )}
            {invitation?.kind === "inline" && (
              <aside className={s.cta} data-markdown="omit">
                <p className="section-kicker">Talk with Vertalis</p>
                <h2>{invitation.heading}</h2>
                <p>{invitation.description}</p>
                <Link href="/consultation?view=schedule" className="button-primary">
                  Schedule a Free Consultation <ArrowUpRight size={17} />
                </Link>
              </aside>
            )}
            <p className={s.note}>
              {p.updated && (
                <>
                  Updated <time dateTime={p.updated}>{p.updated}</time> ·{" "}
                </>
              )}
              General information only. Your circumstances may change the answer.
            </p>
            <Link href="/faq" className={s.all}>
              ← All business questions
            </Link>
          </article>
        </div>
      </div>
    </main>
  );
}
