import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DotList } from "@/components/DotList";
import { Eyebrow } from "@/components/Eyebrow";
import { FactsStrip } from "@/components/FactsStrip";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { OtherFilmmakerCalls } from "@/components/OtherFilmmakerCalls";
import { NumberedList, type NumberedItem } from "@/components/NumberedList";
import { SectionHeading } from "@/components/SectionHeading";
import { buildPageJsonLd } from "@/lib/pageJsonLd";
import { site } from "@/lib/site";

// Built from the horror short films page (and before it the LGBT and Black
// cinema pages): same layout, licensing terms, steps and FAQ wording. Only the
// copy, images and metadata below are specific to this page.
//
// Images are a still and posters from science fiction titles already in the
// catalogue:
// - hero: still 3 from Beyond Our End
// - portrait images: the An Artificial Life and Love Evolving posters
// Other candidates: more stills from Beyond Our End, An Artificial Life and
// Love Evolving. These are the only three titles tagged Science Fiction.
//
// TODO (confirm with Weerada): the facts strip says "Recent releases" because
// no release-year cut-off has been agreed for this page. Once a year is
// confirmed, change the facts strip, the first "A good fit" item and the
// "Which films are you looking for?" answer.
//
// TODO: the page title and description are shorter than the versions in the
// original brief, to stay inside search result limits (60 and 160 characters).

const pagePath = "/sci-fi-short-films";
const pageUrl = `${site.url}${pagePath}`;
const imageBase = pagePath;

const heroStill = "/titles/beyond-our-end/stills/still-3.png";
const heroAlt =
  "Beyond Our End, a sci-fi short film anthology, licensed by LB Global Media: two figures in headsets facing each other in a glowing purple room";
const posterOneAlt =
  "An Artificial Life, a sci-fi short film anthology, licensed by LB Global Media";
const posterTwoAlt =
  "Love Evolving, a sci-fi short film anthology, licensed by LB Global Media";
const ogImageUrl = `${site.url}${imageBase}/og-sci-fi-short-films.jpg`;

const title = "Sci-Fi Short Films: Submit Your Film | LB Global Media";
const description =
  "We license sci-fi and science fiction short films to streaming platforms worldwide. Non-exclusive, four-year licence. Learn how to submit your sci-fi short.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    title,
    description,
    siteName: site.name,
    locale: "en_GB",
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: heroAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImageUrl],
  },
};

const facts = [
  { lead: "Non-exclusive", detail: "You keep your film" },
  { lead: "Four years", detail: "Licence term" },
  { lead: "Flat fee", detail: "No revenue share" },
  { lead: "Recent releases", detail: "Short films" },
];

const goodFit = [
  "Recent short films",
  "Narrative science fiction in any style, including near-future, dystopian, space, time travel and speculative stories",
  "Live action or animation",
  "English-language films first, other languages with English subtitles",
  "Films whose filmmakers hold the rights we need (see territories below)",
];

const notAFit = [
  "Films already free to watch on YouTube or Vimeo",
  "Films exclusively licensed to another platform",
  "Rights held only for a single country, if they exclude the UK, US, Germany or France",
  "Documentaries, for now",
];

const licensingTerms: NumberedItem[] = [
  {
    title: "Non-exclusive licence",
    body: "You stay the owner of your film and can keep licensing it elsewhere. The one restriction is that it can't be released publicly on YouTube while our licence runs.",
  },
  {
    title: "Four-year term",
    body: "The licence lasts four years from the launch date. We then localize the film for each market and release it with our streaming partners, including Amazon and Tubi.",
  },
  {
    title: "One flat fee",
    body: "We pay a flat licence fee. There is no revenue share and no royalty reports to chase. We agree the fee with you after we have watched the film.",
  },
  {
    title: "Territories",
    body: (
      <>
        We prefer worldwide rights and can geo-block any country you don&apos;t
        hold. We need the <strong>UK, US, Germany and France</strong>, our main
        markets, before we can move forward.
      </>
    ),
  },
];

const required = [
  "A clean, high-quality file of the finished film, with no watermarks or overlaid text",
  "English subtitles, if the film is not in English",
];

const helpful = [
  "English caption files (preferred, but not required)",
  "A poster, stills and a trailer, if you have them",
  "A short synopsis and your credits",
];

const linkClass =
  "font-semibold text-gradient underline decoration-transparent hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";

const submitSteps: NumberedItem[] = [
  {
    title: "Send us a screening link",
    body: (
      <>
        Use the{" "}
        <Link href="/contact?type=submission" className={linkClass}>
          contact form
        </Link>{" "}
        and choose &quot;Filmmaker Submission&quot; as the enquiry type, or
        email{" "}
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.email}
        </a>
        . A private Vimeo link is best. Tell us the title, year, language and
        where the film is currently available.
      </>
    ),
  },
  {
    title: "Confirm your rights",
    body: "Let us know which territories you hold and whether any sales agent, distributor or platform has rights to the film.",
  },
  {
    title: "We watch and make an offer",
    body: "If your film fits the collection, we'll send a flat-fee offer with our standard agreement attached, then agree the delivery materials with you.",
  },
];

const faqs = [
  {
    q: "Do I give up the rights to my film?",
    a: "No. The licence is non-exclusive and lasts four years. You keep ownership and can license the film elsewhere, apart from releasing it publicly on YouTube during our licence term.",
  },
  {
    q: "How are filmmakers paid?",
    a: "We pay a flat licence fee. There is no revenue share and no royalty reporting. The fee is agreed after we have watched your film.",
  },
  {
    q: "Which territories do I need to hold rights for?",
    a: "We prefer worldwide rights and can geo-block any territory you do not hold. We require the UK, US, Germany and France.",
  },
  {
    q: "Does my film have to be in English?",
    a: "English-language narrative fiction is our priority. Films in other languages are welcome with English subtitles.",
  },
  {
    q: "Which films are you looking for?",
    a: "Recent sci-fi and science fiction short films with a distinctive idea. Narrative fiction is our focus.",
  },
  {
    q: "Can my film already be online?",
    a: "Films that are already free to watch on YouTube or Vimeo are usually not a fit, because the licence does not allow a public YouTube release during the term. Tell us where your film currently streams when you submit.",
  },
];

const jsonLd = buildPageJsonLd({
  path: pagePath,
  title,
  description,
  imageUrl: ogImageUrl,
  breadcrumbName: "Sci-Fi Short Films",
  faqs,
});

const primaryButton =
  "rounded-full bg-gradient-brand px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";
const secondaryButton =
  "rounded-full border border-paper/25 px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-paper/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";

export default function SciFiShortFilmsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pb-16 pt-16 sm:pt-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Licensing call for filmmakers</Eyebrow>
            <h1 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">Sci-fi short films:</span>{" "}
              license your science fiction short with LB Global Media
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75">
              We are a production &amp; distribution company. We license sci-fi
              and science fiction short films to streaming platforms around
              the world. We are looking for bold ideas, strong worlds and
              human stories at their centre.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#submit" className={primaryButton}>
                Submit your film
              </a>
              <a href="#how-it-works" className={secondaryButton}>
                How licensing works
              </a>
            </div>
          </div>

          <Image
            src={heroStill}
            alt={heroAlt}
            width={1920}
            height={1080}
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[3/2] w-full rounded-2xl object-cover"
          />
        </Container>
      </section>

      <FactsStrip items={facts} label="The licence at a glance" />

      <section className="border-b rule-on-paper bg-paper py-24 text-paper-foreground">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading title="The sci-fi short films we want" tone="paper" />
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-foreground/80">
                We are looking for science fiction short films with a big idea
                and a human heart, from near-future and dystopian stories to
                space, time travel and speculative fiction, including
                animation. Narrative fiction is our focus, and English-language
                films are our first priority.
              </p>
            </div>
            <Image
              src="/titles/an-artificial-life/poster.png"
              alt={posterOneAlt}
              width={1200}
              height={1600}
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="aspect-[4/5] w-full max-w-md justify-self-center rounded-2xl object-cover lg:justify-self-end"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border rule-on-paper bg-paper-foreground/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">A good fit</h3>
              <div className="mt-5">
                <DotList items={goodFit} tone="paper" columns={1} />
              </div>
            </div>
            <div className="rounded-2xl border rule-on-paper bg-paper-foreground/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">
                Usually not a fit
              </h3>
              <div className="mt-5">
                <DotList items={notAFit} tone="paper" columns={1} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-24 border-b rule-on-dark py-24"
      >
        <Container>
          <SectionHeading title="How licensing works" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">
            Our standard agreement is short and written to be fair to
            filmmakers. We send it with every offer so you can read the terms
            before you decide.
          </p>
          <div className="mt-14">
            <NumberedList items={licensingTerms} columns={2} />
          </div>
        </Container>
      </section>

      <section className="border-b rule-on-paper bg-paper py-24 text-paper-foreground">
        <Container>
          <SectionHeading title="What to send us" tone="paper" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-foreground/80">
            If we license your film, we&apos;ll ask for the following. You
            don&apos;t need everything at the first message, only a way for us
            to watch the film.
          </p>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border rule-on-paper bg-paper-foreground/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">Required</h3>
              <div className="mt-5">
                <DotList items={required} tone="paper" columns={1} />
              </div>
            </div>
            <div className="rounded-2xl border rule-on-paper bg-paper-foreground/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">Helpful</h3>
              <div className="mt-5">
                <DotList items={helpful} tone="paper" columns={1} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="submit" className="scroll-mt-24 border-b rule-on-dark py-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading title="How to submit your film" />
            <div className="mt-12">
              <NumberedList items={submitSteps} />
            </div>
          </div>
          <Image
            src="/titles/love-evolving/poster.png"
            alt={posterTwoAlt}
            width={1200}
            height={1600}
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="aspect-[4/5] w-full max-w-md justify-self-center rounded-2xl object-cover lg:justify-self-end"
          />
        </Container>
      </section>

      <section className="border-b rule-on-paper bg-paper py-24 text-paper-foreground">
        <Container>
          <SectionHeading title="Questions filmmakers ask" tone="paper" />
          <div className="mt-12">
            <FaqList items={faqs} name="filmmaker-faq" />
          </div>
        </Container>
      </section>

      <OtherFilmmakerCalls currentHref={pagePath} />

      <section className="bg-ink py-24">
        <Container className="text-center">
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Have a sci-fi short ready to share?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">
            Send us a link and a few lines about your film. We&apos;re happy to
            answer any questions before you submit.
          </p>
          <div className="mt-10">
            <Link href="/contact?type=submission" className={primaryButton}>
              Submit your film
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
