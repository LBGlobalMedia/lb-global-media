import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Everything is public and open to search and AI crawlers.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
