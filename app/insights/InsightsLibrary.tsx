"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import HeroNetworkCanvas from "@/components/HeroNetworkCanvas";
import VertalisTextBox from "@/components/VertalisTextBox";
import { getDisplayCategoryLabel, insightCategories, type InsightCategorySlug, type DisplayInsightCategorySlug } from "./categories";

export type InsightListItem = {
  slug: string;
  sourceCategory: string;
  displayCategory: DisplayInsightCategorySlug;
  title: string;
  excerpt: string;
  date?: string;
  readTime?: string;
};

type InsightsLibraryProps = { posts: InsightListItem[]; glossaryTermCount: number };
const validCategorySlugs = new Set<string>(insightCategories.map(category => category.slug));
function normalize(value: string) {
  return value.normalize("NFKD").toLocaleLowerCase().replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

function ArticleMeta({ post }: { post: InsightListItem }) {
  if (!post.date && !post.readTime) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-6 text-neutral-400">
      {post.date && <time>{post.date}</time>}
      {post.date && post.readTime && <span aria-hidden="true">·</span>}
      {post.readTime && <span>{post.readTime}</span>}
    </p>
  );
}

// Keep the listing server-rendered while observing App Router query changes.
function FilterUrlSync({ restore }: { restore: (query: string, category: string) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    restore(params.get("q") ?? "", params.get("category") ?? "all");
  }, [params, restore]);
  return null;
}

export default function InsightsLibrary({ posts, glossaryTermCount }: InsightsLibraryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<InsightCategorySlug>("all");
  const [urlStateReady, setUrlStateReady] = useState(false);

  const restoreUrlState = useCallback((nextQuery: string, category: string) => {
    // Preserve a trailing space being typed when our own URL update normalizes it.
    setQuery(current => current.trim() === nextQuery ? current : nextQuery);
    setSelectedCategory(validCategorySlugs.has(category) ? category as InsightCategorySlug : "all");
    setUrlStateReady(true);
  }, []);

  useEffect(() => {
    if (!urlStateReady) return;
    const url = new URL(window.location.href);
    if (selectedCategory === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", selectedCategory);
    if (query.trim()) url.searchParams.set("q", query.trim());
    else url.searchParams.delete("q");
    // Let Next synchronize useSearchParams; its internal history marker skips that update.
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, [query, selectedCategory, urlStateReady]);

  const filteredPosts = useMemo(() => {
    const words = normalize(query).split(" ").filter(Boolean);
    return posts.filter(post => {
      if (selectedCategory !== "all" && post.displayCategory !== selectedCategory) return false;
      const searchable = normalize([post.title, post.excerpt, getDisplayCategoryLabel(post.displayCategory), post.sourceCategory, post.slug].join(" "));
      return words.every(word => searchable.includes(word));
    });
  }, [posts, query, selectedCategory]);
  const filtersAreActive = Boolean(query.trim()) || selectedCategory !== "all";
  const featuredPost = filtersAreActive ? undefined : filteredPosts[0];
  const listedPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;
  const clearFilters = () => { setQuery(""); setSelectedCategory("all"); };

  return (
    <>
      <Suspense fallback={null}><FilterUrlSync restore={restoreUrlState} /></Suspense>
      <section aria-labelledby="insights-heading" className="relative isolate overflow-hidden border-b border-white/10 bg-[#08090b]">
        <HeroNetworkCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,11,0.3),rgba(8,9,11,0.88)_70%)]" />
        <div className="site-container relative py-12 md:py-16">
          <p className="eyebrow">Vertalis Insights</p>
          <h1 id="insights-heading" className="mt-4 max-w-4xl text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">Practical legal insight for growing companies.</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-neutral-300 md:text-lg">Clear guidance on contracts, ownership, employees, risk, and the decisions that shape a business as it grows.</p>
          <nav aria-label="Business law resources" className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-white/15">
            <Link href="/insights" aria-current="page" className="inline-flex min-h-12 items-center border-b-2 border-[#efb184] text-base font-medium text-white">Articles & guides</Link>
            <Link href="/glossary" className="inline-flex min-h-12 flex-wrap items-center gap-2 text-base text-neutral-300 transition-colors hover:text-[#efb184]">Business law glossary <span className="text-sm text-neutral-400">{glossaryTermCount} terms</span></Link>
          </nav>
          <div className="mt-7 max-w-3xl">
            <label htmlFor="insights-search" className="mb-2 block text-sm font-medium text-neutral-200">What would you like to understand?</label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
              <input id="insights-search" type="search" value={query} onChange={event => setQuery(event.target.value)} autoComplete="off"
                aria-controls="insight-results" aria-describedby="insights-search-help" placeholder="Search a question, legal term, or business issue"
                className="h-14 w-full rounded-xl border border-white/20 bg-[#111216] py-3 pl-12 pr-14 text-base text-white outline-none placeholder:text-neutral-400 focus:border-[#efb184] focus:ring-1 focus:ring-[#efb184]" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-1.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-300 hover:bg-white/5 hover:text-white"><X aria-hidden="true" className="h-5 w-5" /></button>}
            </div>
            <p id="insights-search-help" className="mt-2 text-sm leading-6 text-neutral-400">Try “operating agreement,” “unpaid invoice,” or “commercial lease.”</p>
          </div>
        </div>
      </section>

      <section aria-label="Filter insights by topic" className="border-b border-white/10 bg-[#0d0e11]">
        <div className="site-container py-6">
          <div role="group" aria-label="Filter by legal topic" className="hidden flex-wrap gap-2 md:flex">
            {insightCategories.map(category => <button key={category.slug} type="button" onClick={() => setSelectedCategory(category.slug)} aria-pressed={selectedCategory === category.slug} aria-controls="insight-results"
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${selectedCategory === category.slug ? "border-[#d58b55] bg-[#c06020]/15 text-[#efb184]" : "border-white/20 text-neutral-300 hover:border-white/40 hover:bg-white/5"}`}>{category.label}</button>)}
          </div>
          <div className="md:hidden">
            <label htmlFor="insights-category" className="mb-2 block text-sm font-medium text-neutral-300">Filter by topic</label>
            <select id="insights-category" value={selectedCategory} onChange={event => setSelectedCategory(event.target.value as InsightCategorySlug)} aria-controls="insight-results"
              className="h-12 w-full rounded-xl border border-white/20 bg-[#111216] px-4 text-base text-white focus:border-[#efb184]">
              {insightCategories.map(category => <option key={category.slug} value={category.slug}>{category.label}</option>)}
            </select>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
            <p role="status" aria-live="polite" aria-atomic="true" className="text-sm leading-6 text-neutral-300">
              {filteredPosts.length} {filteredPosts.length === 1 ? "insight" : "insights"}{filtersAreActive ? ` matching your ${query.trim() ? "search" : "topic"}` : " to explore"}
            </p>
            {filtersAreActive && <button type="button" onClick={clearFilters} className="min-h-11 text-sm font-medium text-[#efb184] underline underline-offset-4">Clear filters</button>}
          </div>
        </div>
      </section>

      <div id="insight-results" className="site-container py-10 md:py-14">
        {featuredPost && <section aria-labelledby="featured-insight-heading">
          <h2 id="featured-insight-heading" className="eyebrow mb-5">Featured insight</h2>
          <Link href={`/insights/${featuredPost.slug}`} className="group grid overflow-hidden rounded-2xl border border-white/15 bg-[#111216] transition-colors hover:border-[#c06020]/60 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div className="p-6 md:p-9">
              <p className="text-sm font-semibold text-[#efb184]">{getDisplayCategoryLabel(featuredPost.displayCategory)}</p>
              <h3 className="mt-3 max-w-3xl text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-white">{featuredPost.title}</h3>
              <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-300">{featuredPost.excerpt}</p>
              <div className="mt-5"><ArticleMeta post={featuredPost} /></div>
              <span className="mt-6 inline-block text-base font-medium text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4">Read insight</span>
            </div>
            <div aria-hidden="true" className="relative hidden overflow-hidden border-l border-white/10 bg-[radial-gradient(circle_at_60%_40%,rgba(192,96,32,0.18),transparent_70%)] lg:block">
              <HeroNetworkCanvas className="absolute inset-0 h-full w-full opacity-70" />
            </div>
          </Link>
        </section>}

        {listedPosts.length > 0 && <section aria-labelledby="insights-list-heading" className={featuredPost ? "mt-12" : ""}>
          <h2 id="insights-list-heading" className="mb-6 text-2xl font-semibold tracking-tight text-white">{filtersAreActive ? "Matching insights" : "More insights"}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {listedPosts.map(post => <article key={post.slug} className="min-w-0">
              <Link href={`/insights/${post.slug}`} className="group flex h-full flex-col rounded-2xl border border-white/[0.12] bg-[#101115] p-6 transition-colors hover:border-[#c06020]/55 hover:bg-[#14151a] md:p-7">
                <p className="text-sm font-semibold text-[#efb184]">{getDisplayCategoryLabel(post.displayCategory)}</p>
                <h3 className="mt-3 text-2xl font-semibold leading-[1.2] tracking-[-0.025em] text-white">{post.title}</h3>
                <p className="mt-4 line-clamp-3 text-base leading-7 text-neutral-300">{post.excerpt}</p>
                <div className="mt-5"><ArticleMeta post={post} /></div>
                <span className="mt-auto inline-block pt-6 text-sm font-medium text-[#efb184] underline decoration-[#c06020]/50 underline-offset-4">Read insight</span>
              </Link>
            </article>)}
          </div>
        </section>}

        {filteredPosts.length === 0 && <section className="rounded-2xl border border-white/15 bg-[#111216] px-6 py-12 text-center" aria-labelledby="empty-insights-heading">
          <h2 id="empty-insights-heading" className="text-2xl font-semibold text-white">No matching insights yet.</h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-neutral-300">Try a shorter phrase, choose another topic, or browse the glossary for a specific legal term.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><button type="button" onClick={clearFilters} className="button-secondary">Show all insights</button><Link href="/glossary" className="button-ghost">Browse the glossary</Link></div>
        </section>}

        <section aria-label="Contact Vertalis" className="mt-14 md:mt-16"><VertalisTextBox /></section>
      </div>
    </>
  );
}
