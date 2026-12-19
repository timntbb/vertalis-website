import { questions } from "./faq/data";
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
    { url: `${siteUrl}/consultation` },
    ...practices.map(({ slug }) => ({ url: `${siteUrl}/services/${slug}` })),
    ...offerings.map(({ href }) => ({ url: siteUrl + href })),
    { url: `${siteUrl}/insights` },
    { url: `${siteUrl}/faq` },
    ...questions.map(q=>({url:siteUrl+"/faq/"+q.slug})),
    { url: `${siteUrl}/glossary` },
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
