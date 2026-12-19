import { site } from "@/lib/site";

// Site-wide structured data. The root layout renders these on every page, and
// page-level JSON-LD (see pageJsonLd.ts) reuses the same Organization node so
// the two can never drift apart. Only facts we can support: no ratings,
// reviews or awards.
//
// The logo is the square brand mark (512 x 512). Google asks for a logo that
// is at least 112 x 112 and works as a square crop, which the wide wordmark
// (/brand/logo.png) does not.
export const organizationNode = {
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/brand/mark-512.png`,
    width: 512,
    height: 512,
  },
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en-GB",
  publisher: { "@id": organizationNode["@id"] },
};

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [organizationNode, websiteNode],
};
