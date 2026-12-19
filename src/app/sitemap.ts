import type { MetadataRoute } from "next";
import { getAllTitles } from "@/lib/titles";
import { site } from "@/lib/site";

// Add new public routes here. Film detail pages come from the catalogue data.
const routes = [
  "/",
  "/catalogue",
  "/production",
  "/contact",
  "/black-cinema-african-short-films",
  "/vertical-dramas",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routes.map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
  }));
  const films = getAllTitles().map((title) => ({
    url: `${site.url}/catalogue/${title.slug}`,
  }));
  return [...pages, ...films];
}
