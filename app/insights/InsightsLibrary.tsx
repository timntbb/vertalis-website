"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import PageHero from "@/components/PageHero";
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
    <p className="insight-meta">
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
      <PageHero eyebrow="Vertalis Insights" art={false} className="insights-masthead compact-hero"
        title={<>Practical legal insight.<br /><span className="display-accent">For growing companies.</span></>}
        description="Clear guidance on contracts, ownership, employees, risk, and the decisions that shape a business as it grows.">
        <nav aria-label="Business law resources" className="insights-resource-nav">
          <Link href="/insights" aria-current="page">Articles &amp; guides <span>{posts.length}</span></Link>
          <Link href="/glossary">Business law glossary <span>{glossaryTermCount} terms</span><ArrowUpRight aria-hidden="true" /></Link>
        </nav>
      </PageHero>

      <div className="site-container insights-workspace">
        <section className="insights-search-section" aria-label="Search the Insights library">
          <div>
            <label htmlFor="insights-search" className="section-kicker">What would you like to understand?</label>
            <div className="insights-search-field">
              <Search aria-hidden="true" />
              <input id="insights-search" type="search" value={query} onChange={event => setQuery(event.target.value)} autoComplete="off"
                aria-controls="insight-results" aria-describedby="insights-search-help" placeholder="Search articles" />
              {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X aria-hidden="true" /></button>}
            </div>
            <p data-markdown="omit" id="insights-search-help">Try {["Operating agreement", "Contract", "Lease"].map(term => (
              <button key={term} type="button" onClick={() => {
                setSelectedCategory("all");
                setQuery(term);
                const results = document.getElementById("insight-results");
                results?.focus({ preventScroll: true });
                results?.scrollIntoView({ block: "start" });
              }}>{term}</button>
            ))}</p>
          </div>
          <p className="insights-library-note"><span>Need help with a decision?</span><Link href="/services">Explore legal services <ArrowUpRight aria-hidden="true" size={16} /></Link></p>
        </section>

        <div className="insights-layout">
          <aside className="insights-topic-rail" aria-label="Filter insights by topic">
            <h2 data-markdown="omit" className="section-kicker">Browse by topic</h2>
            <div role="group" aria-label="Filter by legal topic" className="insights-topic-buttons">
              {insightCategories.map(category => <button key={category.slug} type="button" onClick={() => setSelectedCategory(category.slug)} aria-pressed={selectedCategory === category.slug} aria-controls="insight-results">
                <span>{category.label}</span><span aria-hidden="true">{category.slug === "all" ? posts.length : posts.filter(post => post.displayCategory === category.slug).length}</span>
              </button>)}
            </div>
            <div className="insights-topic-select">
              <label htmlFor="insights-category">Filter by topic</label>
              <select id="insights-category" value={selectedCategory} onChange={event => setSelectedCategory(event.target.value as InsightCategorySlug)} aria-controls="insight-results">
                {insightCategories.map(category => <option key={category.slug} value={category.slug}>{category.label}</option>)}
              </select>
            </div>
            <Link href="/faq" className="insights-rail-link">Need a quick answer?<span>Small business FAQ <ArrowUpRight aria-hidden="true" /></span></Link>
            <Link href="/glossary" className="insights-rail-link">Looking for a definition?<span>Explore the glossary <ArrowUpRight aria-hidden="true" /></span></Link>
          </aside>

          <div id="insight-results" tabIndex={-1} role="region" aria-label="Article results" className="insights-results">
            <div className="insights-result-count">
              <p role="status" aria-live="polite" aria-atomic="true">{filteredPosts.length} {filteredPosts.length === 1 ? "insight" : "insights"}{filtersAreActive ? ` matching your ${query.trim() ? "search" : "topic"}` : " to explore"}</p>
              {filtersAreActive && <button type="button" onClick={clearFilters}>Clear filters</button>}
            </div>

            {featuredPost && <section aria-labelledby="featured-insight-heading" className="insights-featured">
              <h2 id="featured-insight-heading" className="section-kicker">Featured insight</h2>
              <Link href={`/insights/${featuredPost.slug}`} className="insights-featured-link">
                <div className="insights-featured-copy">
                  <p className="insight-topic">{getDisplayCategoryLabel(featuredPost.displayCategory)}</p>
                  <h3>{featuredPost.title}</h3>
                  <p className="insight-excerpt">{featuredPost.excerpt}</p>
                  <ArticleMeta post={featuredPost} />
                  <span className="insight-read-link">Read insight <ArrowUpRight aria-hidden="true" /></span>
                </div>
                <div aria-hidden="true" className="insights-featured-art" />
              </Link>
            </section>}

            {listedPosts.length > 0 && <section aria-labelledby="insights-list-heading" className="insights-archive">
              <h2 id="insights-list-heading" className="section-kicker">{filtersAreActive ? "Matching insights" : "More insights"}</h2>
              <div className="insights-entries">
                {listedPosts.map(post => <article key={post.slug} className="insight-entry">
                  <Link href={`/insights/${post.slug}`}>
                    <p className="insight-topic">{getDisplayCategoryLabel(post.displayCategory)}</p>
                    <h3>{post.title}</h3>
                    <p className="insight-excerpt">{post.excerpt}</p>
                    <div className="insight-entry-bottom"><ArticleMeta post={post} /><ArrowUpRight aria-hidden="true" /></div>
                    <span className="sr-only">Read insight</span>
                  </Link>
                </article>)}
              </div>
            </section>}

            {filteredPosts.length === 0 && <section className="insights-empty architectural-card" aria-labelledby="empty-insights-heading">
              <h2 id="empty-insights-heading">No matching insights yet.</h2>
              <p>Try a shorter phrase, choose another topic, or browse the glossary for a specific legal term.</p>
              <div><button type="button" onClick={clearFilters} className="button-secondary">Show all insights</button><Link href="/glossary" className="button-ghost">Browse the glossary</Link><Link href="/consultation?view=message" className="text-link">Contact us</Link></div>
            </section>}
          </div>
        </div>

        <section className="insights-glossary-callout editorial-panel" aria-labelledby="insights-glossary-heading">
          <div><p className="section-kicker">The business law glossary</p><h2 id="insights-glossary-heading">Business law.<br /><span className="display-accent">In plain English.</span></h2></div>
          <div><p>{glossaryTermCount} definitions connected to the issues covered in Vertalis Insights.</p><Link href="/glossary" className="text-link">Explore the glossary <ArrowUpRight aria-hidden="true" /></Link></div>
        </section>
        <section aria-label="Contact Vertalis" className="insights-contact"><VertalisTextBox /></section>
      </div>
    </>
  );
}
