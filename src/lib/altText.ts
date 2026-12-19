import type { Title } from "@/lib/titles";

// Alt text for catalogue images, built from the catalogue data so it stays in
// step with the page.
//
// Every title in the catalogue is a compilation of several short films by
// different directors, so these describe the title as a "short film
// anthology" and give its genres, rather than naming a single director.

const MAX_GENRES = 3;

function listWithAnd(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

// Genres read as ordinary words mid-sentence ("horror", "coming of age"),
// except the LGBTQ+ initialism.
function genrePhrase(genres: string[]): string {
  const words = genres
    .slice(0, MAX_GENRES)
    .map((genre) => (genre === "LGBTQ+" ? genre : genre.toLowerCase()));
  return words.length ? `${listWithAnd(words)} short film anthology` : "short film anthology";
}

function withArticle(phrase: string): string {
  // "an arthouse...", "an LGBTQ+..." (said "el-gee-bee"), otherwise "a".
  return /^(LGBT|[aeiou])/.test(phrase) ? `an ${phrase}` : `a ${phrase}`;
}

type TitleAltSource = Pick<Title, "title" | "genres">;

export function posterAlt(title: TitleAltSource): string {
  return `Poster for ${title.title}, ${withArticle(genrePhrase(title.genres))}`;
}

// We only have the still files, not a description of each one, so this says
// which still it is rather than guessing what it shows. Replace with a real
// description per still if you ever want richer alt text here.
export function stillAlt(title: TitleAltSource, index: number, total: number): string {
  return `Still ${index + 1} of ${total} from ${title.title}, ${withArticle(genrePhrase(title.genres))}`;
}
