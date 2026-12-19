import type { MetadataRoute } from "next";
import { getAllTitles } from "@/lib/titles";
import { site } from "@/lib/site";

// Add new public routes here. Film detail pages come from the catalogue data.
//
// lastModified is the date a page's own content last changed, taken from the
// repository history. Update it by hand when you edit a page. We do not use
// today's date: that would claim every page changed on every deploy, and
// search engines learn to ignore a lastmod that is not trustworthy.
const routes: { path: string; priority: number; lastModified: string }[] = [
  { path: "/", priority: 1, lastModified: "2026-09-17" },
  { path: "/catalogue", priority: 0.8, lastModified: "2026-12-19" },
  { path: "/production", priority: 0.8, lastModified: "2026-12-19" },
  { path: "/contact", priority: 0.5, lastModified: "2026-12-19" },
  { path: "/black-cinema-african-short-films", priority: 0.7, lastModified: "2026-12-19" },
  { path: "/lgbt-short-films", priority: 0.7, lastModified: "2026-12-19" },
  { path: "/horror-short-films", priority: 0.7, lastModified: "2026-12-19" },
  { path: "/sci-fi-short-films", priority: 0.7, lastModified: "2026-12-19" },
  { path: "/vertical-dramas", priority: 0.7, lastModified: "2026-12-19" },
];

// Last change to the catalogue data, posters, stills or the film page itself.
// Update when titles.csv or a title's media changes.
const FILM_PAGES_LAST_MODIFIED = "2026-09-17";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routes.map(({ path, priority, lastModified }) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    lastModified,
    priority,
  }));
  const films = getAllTitles().map((title) => ({
    url: `${site.url}/catalogue/${title.slug}`,
    lastModified: FILM_PAGES_LAST_MODIFIED,
    priority: 0.6,
  }));
  return [...pages, ...films];
}
