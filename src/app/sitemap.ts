import type { MetadataRoute } from "next";
import { getAllTitles } from "@/lib/titles";
import { site } from "@/lib/site";

// Add new public routes here. Film detail pages come from the catalogue data.
// lastModified is the date the page content last changed: update it by hand
// when you edit a page. It is left out where we do not know the date, rather
// than using today's date, which would claim every page changes on every build.
const routes: {
  path: string;
  priority: number;
  lastModified?: string;
}[] = [
  { path: "/", priority: 1 },
  { path: "/catalogue", priority: 0.8 },
  { path: "/production", priority: 0.8 },
  { path: "/contact", priority: 0.5 },
  { path: "/black-cinema-african-short-films", priority: 0.7, lastModified: "2026-12-19" },
  { path: "/vertical-dramas", priority: 0.7, lastModified: "2026-12-19" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routes.map(({ path, priority, lastModified }) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    priority,
    ...(lastModified ? { lastModified } : {}),
  }));
  const films = getAllTitles().map((title) => ({
    url: `${site.url}/catalogue/${title.slug}`,
    priority: 0.6,
  }));
  return [...pages, ...films];
}
