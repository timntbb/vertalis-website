"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, Plus, Minus, X } from "lucide-react";
import { glossaryCategories, type GlossaryTerm } from "./data";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
function normalize(value: string) {
  return value.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export default function GlossaryLibrary({ terms, insights }: { terms: GlossaryTerm[]; insights: Record<string, string> }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [letter, setLetter] = useState("");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const termMap = useMemo(() => new Map(terms.map(term => [term.slug, term])), [terms]);
  const indexed = useMemo(() => terms.map(term => ({ term, search: normalize([term.name, term.category, ...term.aliases, ...term.searchTerms, term.definition, ...term.sections.map(section => section.title)].join(" ")) })), [terms]);
  const needle = normalize(query);
  const words = needle.split(" ").filter(Boolean);
  const visible = new Set(indexed.filter(({ term, search }) => words.every(word => search.includes(word)) && (!category || term.category === category) && (!letter || term.name[0].toUpperCase() === letter)).map(({ term }) => term.slug));
  const groups = alphabet.map(initial => ({ initial, terms: terms.filter(term => term.name[0].toUpperCase() === initial) })).filter(group => group.terms.length);
  const letters = new Set(groups.map(group => group.initial));
  const hasFilters = Boolean(query || category || letter);

  function clear() { setQuery(""); setCategory(""); setLetter(""); }
  function reveal(slug: string) {
    if (!termMap.has(slug)) return;
    clear();
    setOpenSlug(slug);
    const url = new URL(window.location.href);
    url.hash = slug;
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const element = document.getElementById(slug);
      element?.scrollIntoView({ block: "start", behavior: "instant" });
      element?.querySelector("summary")?.focus({ preventScroll: true });
    }));
  }

  useEffect(() => {
    const fromHash = () => {
      let slug: string;
      try { slug = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      if (!termMap.has(slug)) return;
      setQuery(""); setCategory(""); setLetter(""); setOpenSlug(slug);
      requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({ block: "start" }));
    };
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", fromHash); };
  }, [termMap]);

  return (
    <div className="glossary-library">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor="glossary-search" className="mb-2 block text-sm font-medium text-neutral-200">Find a term, acronym, or topic</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
            <input id="glossary-search" type="search" value={query} onChange={event => { setQuery(event.target.value); setLetter(""); }} aria-controls="glossary-results" placeholder="Try LLC, indemnity, or personal guarantee"
              className="h-14 w-full rounded-xl border border-white/20 bg-[#111216] py-3.5 pl-12 pr-14 text-base text-white outline-none placeholder:text-neutral-400 focus:border-[#e88d47] focus:ring-1 focus:ring-[#e88d47]" />
            {query && <button type="button" aria-label="Clear glossary search" onClick={() => setQuery("")} className="absolute right-1.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-300 hover:bg-white/5"><X aria-hidden="true" className="h-5 w-5" /></button>}
          </div>
        </div>
        <div className="sm:w-64 lg:hidden">
          <label htmlFor="glossary-category" className="mb-2 block text-sm font-medium text-neutral-200">Filter by topic</label>
          <select id="glossary-category" value={category} onChange={event => { setCategory(event.target.value); setLetter(""); }} aria-controls="glossary-results" className="h-14 w-full rounded-xl border border-white/20 bg-[#111216] px-4 text-base text-neutral-200 focus:border-[#e88d47]">
            <option value="">All topics</option>{glossaryCategories.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4 border-b border-white/15 pb-5 sm:hidden">
        <label htmlFor="glossary-letter" className="mb-2 block text-sm font-medium text-neutral-200">Filter by first letter</label>
        <select id="glossary-letter" value={letter} onChange={event => { setLetter(event.target.value); setQuery(""); setOpenSlug(null); }} aria-controls="glossary-results" className="h-12 w-full rounded-xl border border-white/20 bg-[#111216] px-4 text-base text-neutral-200 focus:border-[#e88d47]">
          <option value="">All letters</option>
          {alphabet.map(initial => <option key={initial} value={initial} disabled={!letters.has(initial)}>{initial}</option>)}
        </select>
      </div>

      <div role="group" aria-label="Filter terms by first letter" className="glossary-alphabet mt-5 hidden flex-wrap gap-1.5 border-b border-white/15 pb-5 sm:flex">
        {alphabet.map(initial => <button type="button" key={initial} disabled={!letters.has(initial)} aria-pressed={letter === initial} aria-label={`Terms beginning with ${initial}`} aria-controls="glossary-results"
          onClick={() => { setLetter(letter === initial ? "" : initial); setQuery(""); setOpenSlug(null); }}
          className={`h-11 w-11 rounded-full text-sm font-medium transition-colors disabled:cursor-default disabled:opacity-30 ${letter === initial ? "bg-[#b3510b] text-[#faf6f0]" : "border border-white/10 text-neutral-300 hover:border-white/30 hover:bg-white/5"}`}>{initial}</button>)}
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside data-markdown="omit" className="glossary-topic-rail hidden self-start border-r border-white/10 pr-6 lg:sticky lg:top-28 lg:block" aria-label="Glossary topics">
          <p className="mb-3 text-sm font-semibold text-white">Browse by topic</p>
          <div className="space-y-1">{["", ...glossaryCategories].map(item => <button type="button" key={item} aria-pressed={category === item} aria-controls="glossary-results"
            onClick={() => { setCategory(item); setLetter(""); setOpenSlug(null); }}
            className={`block min-h-11 w-full rounded-r-lg border-l-2 px-3 py-2.5 text-left text-sm leading-6 transition-colors ${category === item ? "border-[#b3510b] bg-white/[0.04] text-[#e88d47]" : "border-transparent text-neutral-300 hover:bg-white/[0.025] hover:text-white"}`}>{item || "All terms"}</button>)}</div>
        </aside>

        <div id="glossary-results" className="min-w-0">
          <div className="mb-5 flex min-h-11 flex-wrap items-center justify-between gap-3 text-sm text-neutral-300">
            <p role="status" aria-live="polite" aria-atomic="true">Showing {visible.size}{hasFilters ? ` of ${terms.length}` : ""} {visible.size === 1 ? "term" : "terms"}{category ? ` · ${category}` : ""}{letter ? ` · ${letter}` : ""}{query.trim() ? ` for “${query.trim()}”` : ""}</p>
            {hasFilters && <button type="button" onClick={clear} className="min-h-11 text-[#e88d47] underline underline-offset-4">Clear filters</button>}
          </div>
          {visible.size === 0 && <div className="architectural-card p-6 py-10"><h2 className="text-2xl font-semibold text-white">No matching terms</h2><p className="mt-3 text-base leading-7 text-neutral-300">Try a shorter phrase, another acronym, or clear the filters.</p><button type="button" onClick={clear} className="button-secondary mt-5">Show all terms</button></div>}
          {groups.map(group => <section key={group.initial} hidden={!group.terms.some(term => visible.has(term.slug))} aria-labelledby={`letter-${group.initial}`} className="glossary-letter-group mb-8">
            <h2 id={`letter-${group.initial}`} className="mb-3 text-2xl font-semibold text-neutral-200">{group.initial}</h2>
            <div className="space-y-2">
              {group.terms.map(term => <details key={term.slug} id={term.slug} hidden={!visible.has(term.slug)} open={openSlug === term.slug}
                onToggle={event => { if (event.currentTarget.open) setOpenSlug(term.slug); else setOpenSlug(current => current === term.slug ? null : current); }}
                className="glossary-term-disclosure group scroll-mt-28">
                <summary data-markdown="heading" className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-medium text-neutral-100 [&::-webkit-details-marker]:hidden">
                  {term.name}<Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-neutral-400 group-open:hidden" /><Minus aria-hidden="true" className="hidden h-4 w-4 shrink-0 text-[#e88d47] group-open:block" />
                </summary>
                <div className="glossary-term-body">
                  <p className="text-sm font-medium text-[#e88d47]">{term.category}</p>
                  <p className="mt-3 max-w-[70ch] text-base leading-8 text-neutral-200">{term.definition}</p>
                  {term.context && <p className="mt-3 max-w-[70ch] text-base leading-8 text-neutral-300">{term.context}</p>}
                  {needle && term.sections.some(section => normalize(section.title).includes(needle)) && <p className="mt-3 text-sm leading-7 text-neutral-400">Includes: {term.sections.filter(section => normalize(section.title).includes(needle)).map(section => section.title).join(" · ")}. See the term page for these distinctions.</p>}
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-sm font-medium text-neutral-300">Related insight</p>
                    <Link href={`/insights/${term.insightSlug}`} className="mt-1 inline-flex min-h-11 items-center text-base leading-7 text-[#e88d47] underline decoration-[#c06020]/50 underline-offset-4">{insights[term.insightSlug]}</Link>
                  </div>
                  <p className="mt-4 text-sm font-medium text-neutral-300">Related terms</p>
                  <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">{term.relatedSlugs.map(slug => {
                    const related = termMap.get(slug);
                    return related ? <a key={slug} href={`/glossary/${slug}`} onClick={event => { if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); reveal(slug); }} className="inline-flex min-h-11 items-center text-sm text-[#e88d47] underline decoration-[#c06020]/50 underline-offset-4">{related.name}</a> : null;
                  })}</div>
                  <Link href={`/glossary/${term.slug}`} className="button-secondary mt-4">View full term</Link>
                </div>
              </details>)}
            </div>
          </section>)}
        </div>
      </div>
    </div>
  );
}
