import { published } from "./faq/registry";
import { practices } from "./services/data";
import { offerings } from "./services/offerings";
import type { MetadataRoute } from "next";
import { insightPosts } from "./insights/data";
import { glossaryTerms } from "./glossary/data";
import { siteUrl } from "@/lib/site";
import { insightDay } from "@/lib/insight-dates";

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
    { url: `${siteUrl}/veteran-business-owners` },
    { url: `${siteUrl}/services/flat-fee-projects` },
    { url: `${siteUrl}/services/business-contract-package` },
    { url: `${siteUrl}/services/website-legal-package` },
    { url: `${siteUrl}/consultation` },
    ...practices.map(({ slug }) => ({ url: `${siteUrl}/services/${slug}` })),
    ...offerings.map(({ href }) => ({ url: siteUrl + href })),
    { url: `${siteUrl}/insights` },
    { url: `${siteUrl}/glossary` },
    ...(published.length ? [{ url: siteUrl + "/faq" }, ...published.map(p => ({ url: siteUrl + p.path, ...(p.updated ? { lastModified: p.updated } : {}) }))] : []),
    { url: `${siteUrl}/terms-of-use` },
  ];

  const articleRoutes: MetadataRoute.Sitemap = insightPosts.map((post) => {
    const lastModified = insightDay(post.updatedDate ?? post.date);
    return {
      url: `${siteUrl}/insights/${post.slug}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const glossaryRoutes = glossaryTerms.map((term) => ({ url: `${siteUrl}/glossary/${term.slug}` }));
  return [...staticRoutes, ...articleRoutes, ...glossaryRoutes];
}
