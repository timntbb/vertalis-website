import type { MetadataRoute } from "next";

const siteUrl = "https://vertalislegal.com";

export default function robots(): MetadataRoute.Robots {
  return {
    // Search access is explicit; preserve the existing wildcard policy,
    // including the existing model-training crawler permissions.
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "Claude-SearchBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
