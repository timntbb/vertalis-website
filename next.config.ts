import type { NextConfig } from "next";

// Fail closed outside an explicitly identified Vercel production deployment.
// The HTTP directive also covers static Markdown, AI resources, and error pages.
const isProduction = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  async headers() {
    return [
      ...(!isProduction ? [{
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      }] : []),
      { source: "/", headers: [{ key: "Link", value: '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"' }] },
      ...["services", "insights", "glossary", "consultation", "terms-of-use"].map((path) => ({ source: `/${path}`, headers: [{ key: "Link", value: `</${path}.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"` }] })),
      { source: "/services/:practice([a-z0-9-]+)/:service([a-z0-9-]+)", headers: [{ key: "Link", value: "</services/:practice/:service.md>; rel=\"alternate\"; type=\"text/markdown\", </llms.txt>; rel=\"describedby\"" }] },
      ...["services", "insights", "glossary", "about"].map((section) => ({ source: `/${section}/:slug([a-z0-9-]+)`, headers: [{ key: "Link", value: `</${section}/:slug.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"` }] })),
      {
        source: "/:path*.md",
        headers: [
          { key: "Content-Type", value: "text/markdown; charset=utf-8" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      ...["/llms.txt", "/llms-full.txt"].map((source) => ({
        source,
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      })),
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.vertalislegal.com" }],
        destination: "https://vertalislegal.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
