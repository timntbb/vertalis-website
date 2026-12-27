import { organizationId, personId, siteInfo } from "@/lib/site";

// Reusable JSON-LD script renderer so structured data never needs ad-hoc <script> tags.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// Combined Organization + LegalService node for the business itself. Only
// verified, visibly published information is included (no invented address,
// phone number, bar number, price range, or reviews).
export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LegalService"],
    "@id": organizationId,
    name: siteInfo.legalName,
    alternateName: siteInfo.brandName,
    description: "Business legal counsel for companies across Frisco and North Texas, including ownership, contracts, employment, financing and commercial disputes.",
    url: siteInfo.url,
    logo: siteInfo.logo,
    email: siteInfo.email,
    telephone: siteInfo.telephone,
    image: siteInfo.image,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Consultations",
      url: `${siteInfo.url}/consultation`,
      telephone: siteInfo.telephone,
      email: siteInfo.email,
      areaServed: siteInfo.areaServed,
    },
    areaServed: siteInfo.areaServed,
    founder: getPersonReference(),
    sameAs: siteInfo.sameAs,
  };
}

// Person schema for Tim Nichols, linked back to the Organization via @id.
// Only verified, visibly published information is included (no bar number,
// address, phone number, award, rating, or review).
export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteInfo.founder.name,
    url: siteInfo.founder.url,
    sameAs: siteInfo.founder.sameAs,
    email: siteInfo.email,
    image: `${siteInfo.founder.url}/tim-headshot.jpg`,
    jobTitle: "Business Attorney",
    honorificSuffix: "JD, MBA",
    worksFor: getPublisher(),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Attorney License",
      name: "Licensed to Practice Law in Texas",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Missouri–Kansas City School of Law",
      },
      { "@type": "CollegeOrUniversity", name: "Rockhurst University" },
      { "@type": "CollegeOrUniversity", name: "Northern Arizona University" },
    ],
  };
}

// Shared author/publisher references for article structured data.
export function getPersonReference() {
  return {
    "@type": "Person",
    "@id": personId,
    name: siteInfo.founder.name,
    url: siteInfo.founder.url,
  };
}

export function getPublisher() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteInfo.legalName,
    url: siteInfo.url,
    logo: siteInfo.logo,
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteInfo.url}/#website`,
    url: `${siteInfo.url}/`,
    name: siteInfo.brandName,
    alternateName: siteInfo.legalName,
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  };
}
