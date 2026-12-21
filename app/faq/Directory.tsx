"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { rank } from "./search";
import type { DirectoryData } from "./registry";
import { trackFaq } from "@/lib/analytics";
import s from "./faq.module.css";

// Memory only. Keep owner-entered text out of URLs, storage, logs and GA.
let previous = { term: "", topic: "" };
export default function Directory({ pages }: { pages: DirectoryData }) {
  const [term, setTerm] = useState("");
  const [topic, setTopic] = useState("");
  useEffect(() => {
    const saved = previous;
    const id = requestAnimationFrame(() => {
      setTerm(saved.term);
      setTopic(saved.topic);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  function change(value: string, filter: string) {
    previous = { term: value, topic: filter };
    setTerm(value);
    setTopic(filter);
  }
  const searching = !!term.trim();
  const topics = [...new Set(pages.map((p) => p.topic))];
  const rows = useMemo(() => {
    const filtered = pages.filter((p) => !topic || topic === p.topic);
    if (!searching)
      return filtered.map((p) => ({ title: p.title, text: p.summary, topic: p.topic, href: p.path, id: "" }));
    return filtered
      .flatMap((p) =>
        p.items.map((q) => ({
          id: q.id,
          title: q.title,
          text: q.answer,
          href: p.path + "#" + q.anchor,
          topic: p.topic,
          score: rank(term, q),
        })),
      )
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [term, topic, searching, pages]);
  useEffect(() => {
    if (!searching) return;
    const timer = setTimeout(() => trackFaq(rows.length ? "faq_search" : "faq_no_results"), 650);
    return () => clearTimeout(timer);
  }, [term, topic, searching, rows.length]);
  return (
    <>
      <section className={s.paper} data-markdown="omit">
        <div className={"site-container " + s.search}>
          <div>
            <label htmlFor="faq-query" className="section-kicker">
              What would you like to know?
            </label>
            <div className={s.input}>
              <Search size={21} aria-hidden />
              <input
                autoComplete="off"
                maxLength={140}
                type="search"
                id="faq-query"
                value={term}
                placeholder="Search questions"
                onChange={(e) => change(e.target.value, topic)}
              />
            </div>
            <div className={s.suggest}>
              Try{" "}
              {["Registered agent", "DBA", "Final pay", "Outside counsel"].map((v) => (
                <button key={v} onClick={() => change(v, "")}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className={s.help}>
            Need help with a decision?
            <Link href="/services">
              Explore legal services <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <div className={"site-container " + s.grid}>
        <aside className={s.rail} data-markdown="omit">
          <p className="section-kicker">Browse by topic</p>
          {["", ...topics].map((v) => (
            <button key={v} aria-pressed={topic === v} onClick={() => change(term, v)}>
              {v || "All topics"}
            </button>
          ))}
        </aside>
        <section aria-label="Browse answers">
          <div className={s.count} data-markdown="omit">
            <span role="status">
              {rows.length} {searching ? "matching question" : "topic page"}
              {rows.length === 1 ? "" : "s"}
            </span>
            <select
              className={s.mobile}
              aria-label="Filter by topic"
              value={topic}
              onChange={(e) => change(term, e.target.value)}
            >
              <option value="">All topics</option>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {(term || topic) && <button onClick={() => change("", "")}>Clear filters ×</button>}
          </div>
          {rows.map((row) => (
            <Link
              prefetch={false}
              href={row.href}
              key={row.href}
              className={s.card}
              onClick={() => trackFaq(row.id ? "faq_select" : "faq_topic", row.id)}
            >
              <span>{row.topic}</span>
              <ArrowUpRight size={23} aria-hidden />
              <h2>{row.title}</h2>
              <p>{row.text}</p>
            </Link>
          ))}
          {!rows.length && (
            <div>
              <h2>No matching questions</h2>
              <p>Try a shorter search or clear the topic filter.</p>
              <button className="text-link" onClick={() => change("", "")}>
                Show all topics
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
