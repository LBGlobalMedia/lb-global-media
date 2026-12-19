import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Add new public routes here. Film detail pages (/catalogue/[slug]) are not
// listed yet.
const routes = [
  "/",
  "/catalogue",
  "/production",
  "/contact",
  "/black-cinema-african-short-films",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
  }));
}
