// The filmmaker licensing pages ("calls") linked from the Production and
// Catalogue pages. To feature a new call, add an entry here once its page is
// live: both pages pick it up automatically. Images live in /public.
export type FilmmakerCall = {
  href: string;
  title: string;
  summary: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const filmmakerCalls: FilmmakerCall[] = [
  {
    href: "/black-cinema-african-short-films",
    title: "Black cinema and African short films",
    summary:
      "We are licensing short films by Black, African and diaspora filmmakers for our first Black Cinema anthology. Read how our non-exclusive, four-year licence works and how to submit your film.",
    image: {
      src: "/black-cinema-african-short-films/hero-cinematographer.jpg",
      alt: "Black cinematographer in a denim jacket and cap adjusting a RED digital cinema camera outdoors",
      width: 1800,
      height: 1201,
    },
  },
];
