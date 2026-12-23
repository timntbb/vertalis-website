import WebsiteLink from "@/components/WebsiteLink";
import { PackageCard } from "@/components/ContractPackage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import AttorneyConsultation from "../../insights/content/AttorneyConsultation";
import { pages } from "../registry";
import { Trail, Notice, metadataFor } from "../shared";
import Copy from "../Copy";
import { consultationScope } from "@/lib/consultation-scope";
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
  return metadataFor(
    (p.seoTitle ?? p.title + " " + p.accent) + " | Vertalis",
    p.summary,
    p.path,
    p.status === "published",
  );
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
              <section key={q.id} id={q.anchor} data-question-id={q.id} tabIndex={-1} className={s.answer}>
                <div className={s.heading}>
                  <h2>{q.title}</h2>
                  <Copy anchor={q.anchor} label={q.label} id={q.id} />
                </div>
                <p>{q.answer}</p>
                {q.paragraphs?.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {q.checklist && (
                  <ul className={s.checklist}>
                    {q.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {q.table && (
                  <table className={s.fees}>
                    <caption className="sr-only">{q.table.caption}</caption>
                    <thead>
                      <tr>
                        {q.table.headers.map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {q.table.rows.map(([label, ...rest]) => (
                        <tr key={label}>
                          <th scope="row">{label}</th>
                          {rest.map((value, i) => (
                            <td key={i}>{value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {q.afterTable?.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {q.policies?.map(([label, body]) => (
                  <blockquote className={s.example} key={label}>
                    <p>
                      <strong>{label}</strong>
                      <br />
                      {body}
                    </p>
                  </blockquote>
                ))}
                {q.example && <p className={s.example}>{q.example}</p>}
                {q.afterExample?.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {q.action && <p>{q.action}</p>}
                {q.personal && <p className={s.example}>{q.personal}</p>}
                {q.signature && (
                  <figure className={s.signature}>
                    <figcaption>Example signature block</figcaption>
                    {q.signature.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </figure>
                )}
                <div className={s.sources}>
                  {q.links?.map(([label, url]) =>
                    url.startsWith("#") ? (
                      <a key={url} href={url}>
                        {label} ↓
                      </a>
                    ) : (
                      <Link key={url} href={url}>
                        {label} <ArrowUpRight size={15} aria-hidden />
                      </Link>
                    ),
                  )}
                  {q.sources.map(([label, url]) => (
                    <a key={url} href={url}>
                      {label} <ArrowUpRight size={15} aria-hidden />
                    </a>
                  ))}
                </div>
              </section>
            ))}
            {p.beforeCard && <p className="text-lg leading-relaxed">{p.beforeCard}</p>}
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
                {invitation.example && <p className="mt-4">{invitation.example}</p>}
                {invitation.followUp && <p className="mt-4">{invitation.followUp}</p>}
                <p className="mt-4">{consultationScope}</p>
                <Link href="/consultation?view=schedule" className="button-primary">
                  Schedule a Free Consultation <ArrowUpRight size={17} />
                </Link>
              </aside>
            )}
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
      <PackageCard slug={p.slug} />
      <WebsiteLink slug={p.slug} />
    </main>
  );
}
