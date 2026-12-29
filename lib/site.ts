// Centralized, verified business information used across metadata and JSON-LD.
export const siteUrl = "https://vertalislegal.com";

export const siteInfo = {
  url: siteUrl,
  legalName: "Vertalis Legal Counsel, PLLC",
  brandName: "Vertalis",
  logo: `${siteUrl}/logo.png`,
  email: "info@vertalislegal.com",
  // Public call link on /connect. No inferred office address or opening hours.
  telephone: "+14697314109",
  image: `${siteUrl}/about/tim-nichols/talk-legal-readiness.jpg`,
  areaServed: [
    "Frisco, TX",
    "McKinney, TX",
    "Prosper, TX",
    "Plano, TX",
    "North Dallas, TX",
    "Dallas-Fort Worth Metroplex",
  ],
  sameAs: [
    "https://www.instagram.com/tim_vertalis/",
    "https://www.youtube.com/channel/UCU0w5QzeDottl1T10P5kbcQ",
  ],
  founder: {
    name: "Tim Nichols",
    url: `${siteUrl}/about/tim-nichols`,
    sameAs: ["https://www.linkedin.com/in/timntbb/"],
  },
} as const;

// Stable @id values so entities can be referenced from multiple JSON-LD blocks.
export const organizationId = `${siteUrl}/#organization`;
export const personId = `${siteUrl}/#person-tim-nichols`;
