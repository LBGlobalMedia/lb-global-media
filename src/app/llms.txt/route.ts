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

- [Black cinema and African short films](${site.url}/black-cinema-african-short-films): Our call for short films by Black, African and diaspora filmmakers, with the licence terms and how to submit.
- [LGBT short films](${site.url}/lgbt-short-films): Our call for short films that tell LGBTQ+ stories, including lesbian and gay stories, with the same licence terms and how to submit.
- [Horror short films](${site.url}/horror-short-films): Our call for horror and thriller short films, with the same licence terms and how to submit.
- [Sci-fi short films](${site.url}/sci-fi-short-films): Our call for sci-fi and science fiction short films, with the same licence terms and how to submit.
- [Vertical dramas](${site.url}/vertical-dramas): Our call for vertical dramas and multi-episode microdrama series, finished or in development. Terms are agreed project by project, so none are listed.

### Short film licence terms

These apply to short films licensed through our short film calls: Black cinema and African short films, LGBT short films, horror short films, and sci-fi short films.

- Non-exclusive licence.
- Four-year term, starting from the launch date.
- Flat licence fee only. There is no revenue share and no royalty reporting. We do not publish fee amounts.
- Worldwide rights are preferred. Any territory the filmmaker does not hold can be geo-blocked.
- Rights are required for the UK, US, Germany and France.
- The film cannot be released publicly on YouTube during the licence term.

To submit a film, use the contact form at ${site.url}/contact?type=submission or email ${site.email}.

## Catalogue

${films}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
