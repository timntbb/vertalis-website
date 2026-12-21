import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Directory from "./Directory";
import { directory, published } from "./registry";
import { Trail, Notice, metadataFor } from "./shared";
import s from "./faq.module.css";
export const metadata = metadataFor(
  "Texas Small Business FAQ | Vertalis Legal Counsel",
  "Find Texas small business answers on LLC filing fees, DBAs, final pay and outside counsel, with practical examples and official sources.",
  "/faq",
  !!published.length,
);
export default function FAQ() {
  if (!directory.length) notFound();
  return (
    <main id="main-content" tabIndex={-1} className={s.root}>
      <Trail />
      <Notice />
      <PageHero
        eyebrow="Small business FAQ"
        className={s.hero}
        title={
          <>
            Texas business questions. <br />
            <span className="display-accent">Quick answers.</span>
          </>
        }
        description="Search by the question you have or choose a topic to see related answers."
      >
        <nav aria-label="Business law resources" className={s.nav}>
          <Link href="/insights">Articles &amp; guides</Link>
          <Link href="/glossary">Glossary</Link>
          <Link href="/faq" aria-current="page">
            Business FAQ
          </Link>
        </nav>
      </PageHero>
      <Directory pages={directory} />
    </main>
  );
}
