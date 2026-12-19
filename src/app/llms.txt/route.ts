import { getAllTitles } from "@/lib/titles";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// A plain-text summary of the site for AI search and assistants (llms.txt).
// The film list is generated from the catalogue data so it never goes stale.
export function GET() {
  const films = getAllTitles()
    .map((t) => {
      const details = [t.genres.join(", "), String(t.year)]
        .filter(Boolean)
        .join(", ");
      return `- [${t.title}](${site.url}/catalogue/${t.slug}): ${details}`;
    })
    .join("\n");

  const body = `# ${site.name}

> ${site.name} is a production & distribution company and a trading name of ${site.legalName}. It licenses short films and builds themed film compilations for streaming platforms, including Amazon and Tubi. The team works from London, Paris and Bangkok.

Founder and CEO: Weerada Sucharitkul.
Contact: ${site.email}, or the contact form at ${site.url}/contact

## Main pages

- [Home](${site.url}): Who we are and what we do.
- [Catalogue & Titles](${site.url}/catalogue): The film compilations we distribute, with trailers, stills and credits.
- [Production & Partnerships](${site.url}/production): Co-production, regional networks and partnership enquiries.
- [Contact](${site.url}/contact): Enquiry form for general, licensing, filmmaker and partnership enquiries.

## For filmmakers

- [Black cinema and African short films](${site.url}/black-cinema-african-short-films): Our call for short films by Black, African and diaspora filmmakers. Licences are non-exclusive, run for four years from the launch date, and pay a flat licence fee with no revenue share. We prefer worldwide rights and require the UK, US, Germany and France.
- [Vertical dramas](${site.url}/vertical-dramas): Our call for Southeast Asian vertical dramas and multi-episode microdrama series, finished or in development. Terms are agreed project by project.

## Catalogue

${films}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
