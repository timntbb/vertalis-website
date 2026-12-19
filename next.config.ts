import type { NextConfig } from "next";

// Fail closed outside an explicitly identified Vercel production deployment.
// The HTTP directive also covers static Markdown, AI resources, and error pages.
const isProduction = process.env.VERCEL_ENV === "production";

// Keep alternate and canonical headers paired in both directions. Only match
// public page shapes so a Markdown request cannot advertise another .md copy.
// Preview only until the first legal release. Never infer publication from a draft.
const faqEnabled = process.env.VERCEL_ENV === "preview";
const pageRoutes = [
  "/", "/services", "/insights", "/glossary", "/consultation", "/terms-of-use",
  "/services/:slug", "/insights/:slug", "/glossary/:slug", "/about/:slug",
  "/services/:practice/:service",
];

function pageHeaders(path: string) {
  const markdown = path === "/" ? "/index.md" : `${path}.md`;
  const match = (route: string) => route.replace(/:\w+/g, "$&([a-z0-9-]+)");
  return [
    {
      source: match(path),
      headers: [{ key: "Link", value: `<${markdown}>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"` }],
    },
    {
      source: match(markdown),
      headers: [{ key: "Link", value: `<https://vertalislegal.com${path}>; rel="canonical"` }],
    },
  ];
}

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_FAQ_ENABLED: String(faqEnabled) },
  async headers() {
    return [
      ...(!isProduction ? [{
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      }] : []),
      ...pageRoutes.flatMap(pageHeaders),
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
