"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type Heading = { id: string; text: string };

export default function ArticleContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const article = document.getElementById("insight-article");
      if (!article) return;
      const items = Array.from(article.querySelectorAll("h2")).map((heading, index) => {
        if (!heading.id) heading.id = `insight-section-${index + 1}`;
        heading.tabIndex = -1;
        return { id: heading.id, text: heading.textContent?.replace(/\s+/g, " ").trim() ?? "" };
      }).filter(heading => heading.text);
      setHeadings(items);
      let fragment = "";
      try { fragment = decodeURIComponent(window.location.hash.slice(1)); } catch { /* Ignore malformed fragments. */ }
      if (fragment && items.some(heading => heading.id === fragment)) {
        document.getElementById(fragment)?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  if (headings.length < 2) return null;

  const links = <ol className="space-y-1">{headings.map(heading => <li key={heading.id}>
    <a href={`#${heading.id}`} onClick={() => document.getElementById(heading.id)?.focus({ preventScroll: true })}
      className="block rounded-lg px-2 py-2.5 text-sm leading-6 text-neutral-300 transition-colors hover:bg-white/5 hover:text-[#efb184]">{heading.text}</a>
  </li>)}</ol>;

  return (
    <>
      <details className="group rounded-xl border border-white/15 bg-[#111216] lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-base font-medium text-white [&::-webkit-details-marker]:hidden">In this article<ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180" /></summary>
        <nav aria-label="In this article" className="border-t border-white/10 p-2">{links}</nav>
      </details>
      <nav aria-label="In this article" className="hidden lg:block">
        <p className="mb-3 text-sm font-semibold text-white">In this article</p>
        <div className="max-h-[65vh] overflow-y-auto border-l border-white/15 pl-2">{links}</div>
      </nav>
    </>
  );
}
