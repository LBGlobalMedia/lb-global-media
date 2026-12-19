import { site } from "@/lib/site";

export type Faq = { q: string; a: string };

// JSON-LD for a standalone landing page: Organization, WebPage,
// BreadcrumbList (Home > this page) and FAQPage built from the visible FAQ.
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
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        email: site.email,
        logo: `${site.url}/brand/logo.png`,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-GB",
        publisher: { "@id": `${site.url}/#organization` },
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
