import { site } from "@/lib/site";
import { organizationNode } from "@/lib/siteJsonLd";

export type Faq = { q: string; a: string };

// JSON-LD for a standalone landing page: WebPage, BreadcrumbList
// (Home > this page) and FAQPage built from the visible FAQ. The Organization
// and WebSite nodes come from the root layout (siteJsonLd.ts) and are
// referenced here by @id.
export function buildPageJsonLd({
  path,
  title,
  description,
  imageUrl,
  breadcrumbName,
  faqs,
}: {
  path: string;
  title: string;
  description: string;
  imageUrl: string;
  breadcrumbName: string;
  faqs: Faq[];
}) {
  const pageUrl = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-GB",
        publisher: { "@id": organizationNode["@id"] },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: breadcrumbName, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}
