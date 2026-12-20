import { JsonLd } from "@/components/StructuredData";
import { siteUrl } from "@/lib/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";
import type { Metadata } from "next";
import s from "./faq.module.css";
export function metadataFor(title: string, description: string, path: string, live: boolean): Metadata {
  const url = siteUrl + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...sharedOpenGraph, title, description, url, type: "website" },
    twitter: { ...sharedTwitter, card: "summary_large_image", title, description },
    ...(!live || process.env.VERCEL_ENV !== "production" ? { robots: { index: false, follow: false } } : {}),
  };
}
export function Trail({ detail }: { detail?: [string, string] }) {
  const crumbs = [["Home", "/"], ["Small business FAQ", "/faq"], ...(detail ? [detail] : [])];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, path], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: siteUrl + path,
        })),
      }}
    />
  );
}
export function Notice() {
  return process.env.VERCEL_ENV === "preview" ? (
    <div data-markdown="omit" className={s.notice}>
      Private preview · Scheduling uses the live calendar
    </div>
  ) : null;
}
