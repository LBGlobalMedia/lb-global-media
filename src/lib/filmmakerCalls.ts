// The filmmaker calls (landing pages) linked from the Production and Catalogue
// pages. To feature a new call, add an entry here once its page is live and
// the cards pick it up automatically. Images live in /public.
//
// kind: "short-film" calls are single short films licensed on our standard
// terms. "series" calls are agreed project by project. The Production and
// Catalogue pages show every call; the "linked below" list on /vertical-dramas
// shows "short-film" calls only.
export type FilmmakerCall = {
  href: string;
  kind: "short-film" | "series";
  // Small label above the title when the card is shown without a section heading.
  eyebrow: string;
  // Short link text used in the "Other filmmaker calls" row.
  linkText: string;
  title: string;
  summary: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    // Portrait images are shown in a small phone frame, never cropped to landscape.
    orientation: "landscape" | "portrait";
  };
};

export const filmmakerCalls: FilmmakerCall[] = [
  {
    href: "/black-cinema-african-short-films",
    kind: "short-film",
    eyebrow: "Licensing call for filmmakers",
    linkText: "Black Cinema African short films",
    title: "Black cinema and African short films",
    summary:
      "We are licensing short films by Black, African and diaspora filmmakers for our first Black Cinema anthology. Read how our non-exclusive, four-year licence works and how to submit your film.",
    image: {
      src: "/black-cinema-african-short-films/hero-cinematographer.jpg",
      alt: "Black cinematographer in a denim jacket and cap adjusting a RED digital cinema camera outdoors",
      width: 1800,
      height: 1201,
      orientation: "landscape",
    },
  },
  {
    href: "/lgbt-short-films",
    kind: "short-film",
    eyebrow: "Licensing call for filmmakers",
    linkText: "LGBT short films",
    title: "LGBT short films",
    summary:
      "We are licensing short films that tell LGBTQ+ stories, including lesbian and gay stories. Read how our non-exclusive, four-year licence works and how to submit your film.",
    image: {
      src: "/titles/no-strings-attached/stills/still-3.png",
      alt: "No Strings Attached, an LGBTQ+ short film anthology, licensed by LB Global Media: two young men sitting close together on a hillside under a cloudy sky",
      width: 1920,
      height: 1080,
      orientation: "landscape",
    },
  },
  {
    href: "/horror-short-films",
    kind: "short-film",
    eyebrow: "Licensing call for filmmakers",
    linkText: "Horror short films",
    title: "Horror short films",
    summary:
      "We are licensing horror and thriller short films with a distinctive voice. Read how our non-exclusive, four-year licence works and how to submit your film.",
    image: {
      src: "/titles/dragged-beneath-the-shadows/stills/still-2.jpg",
      alt: "Dragged Beneath the Shadows, a horror short film anthology, licensed by LB Global Media: a woman crouched in the dark against a brick wall, in black and white",
      width: 1920,
      height: 1080,
      orientation: "landscape",
    },
  },
  {
    href: "/sci-fi-short-films",
    kind: "short-film",
    eyebrow: "Licensing call for filmmakers",
    linkText: "Sci-fi short films",
    title: "Sci-fi short films",
    summary:
      "We are licensing sci-fi and science fiction short films with a distinctive idea. Read how our non-exclusive, four-year licence works and how to submit your film.",
    image: {
      src: "/titles/beyond-our-end/stills/still-3.png",
      alt: "Beyond Our End, a sci-fi short film anthology, licensed by LB Global Media: two figures in headsets facing each other in a glowing purple room",
      width: 1920,
      height: 1080,
      orientation: "landscape",
    },
  },
  {
    href: "/vertical-dramas",
    kind: "series",
    eyebrow: "A growing focus for LB Global Media",
    linkText: "Vertical dramas",
    title: "Vertical dramas",
    summary:
      "We are looking for vertical series, multi-episode stories made for the phone, finished or in development. Terms are agreed project by project.",
    image: {
      src: "/vertical-dramas/screen-moonrise.svg",
      alt: "Illustration of a phone showing a vertical drama series",
      width: 450,
      height: 800,
      orientation: "portrait",
    },
  },
];
