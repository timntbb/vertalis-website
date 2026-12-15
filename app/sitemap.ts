import { offerings } from "./services/offerings";
import type { MetadataRoute } from "next";
import { insightPosts } from "./insights/data";
import { glossaryTerms } from "./glossary/data";

const siteUrl = "https://vertalislegal.com";

function parsePostDate(date?: string): Date | undefined {
  if (!date) return undefined;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/about/tim-nichols` },
    { url: `${siteUrl}/about/founders` },
    { url: `${siteUrl}/about/governance` },
    { url: `${siteUrl}/about/investors` },
    { url: `${siteUrl}/about/employees` },
    { url: `${siteUrl}/about/ip` },
    { url: `${siteUrl}/services` },
    { url: `${siteUrl}/consultation` },
    ...[
      "company-ownership",
      "contracts-transactions",
      "people-operations",
      "growth-capital",
      "disputes-litigation",
    ].map((slug) => ({ url: `${siteUrl}/services/${slug}` })),
    ...offerings.map(({ href }) => ({ url: siteUrl + href })),
    { url: `${siteUrl}/insights` },
    { url: `${siteUrl}/glossary` },
    { url: `${siteUrl}/terms-of-use` },
  ];

  const articleRoutes: MetadataRoute.Sitemap = insightPosts.map((post) => {
    const lastModified = parsePostDate(post.updatedDate) ?? parsePostDate(post.date);
    return {
      url: `${siteUrl}/insights/${post.slug}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const glossaryRoutes = glossaryTerms.map((term) => ({ url: `${siteUrl}/glossary/${term.slug}` }));
  return [...staticRoutes, ...articleRoutes, ...glossaryRoutes];
}
