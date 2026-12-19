import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DotList } from "@/components/DotList";
import { Eyebrow } from "@/components/Eyebrow";
import { FactsStrip } from "@/components/FactsStrip";
import { FaqList } from "@/components/FaqList";
import { FilmmakerCalls } from "@/components/FilmmakerCalls";
import { JsonLd } from "@/components/JsonLd";
import { OtherFilmmakerCalls } from "@/components/OtherFilmmakerCalls";
import { NumberedList, type NumberedItem } from "@/components/NumberedList";
import { PhoneFrame } from "@/components/PhoneFrame";
import { SectionHeading } from "@/components/SectionHeading";
import { buildPageJsonLd, type Faq } from "@/lib/pageJsonLd";
import { site } from "@/lib/site";

// Images: original illustrations of phone screens (public/vertical-dramas).
// TODO: replace them with stills or posters from real vertical titles once any
// are in the catalogue. They must already be 9:16; never crop a landscape film
// still into portrait.
//
// TODO (confirm): the "in talks with major Chinese vertical short drama
// distribution channels" statement is a company statement relayed verbatim.
// Keep it exactly as written and do not name any platform.
//
// Region: submissions are open to any region. Southeast Asian stories are a
// light mention only (the "Why vertical drama" paragraph, one "good fit"
// bullet and one FAQ). Do not make it the headline focus again.
//
// Terms: vertical series are agreed project by project. Do not add a fee,
// licence length, territory list or episode count/length requirements here.

const pagePath = "/vertical-dramas";
const pageUrl = `${site.url}${pagePath}`;
const ogImageUrl = `${site.url}/vertical-dramas/og-vertical-dramas.jpg`;
const ogImageAlt = "Illustration of a phone showing a vertical drama series";
const phoneAlt = "Illustration of a phone showing a vertical drama series";

const title = "Vertical Dramas: Submit Your Vertical Series | LB Global Media";
const description =
  "LB Global Media is looking for vertical dramas and multi-episode microdrama series. Find out what we want and how to send us your series or project.";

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
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: ogImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImageUrl],
  },
};

const facts = [
  { lead: "Vertical 9:16", detail: "Made for the phone" },
  { lead: "Multi-episode", detail: "Series, not single shorts" },
  { lead: "Finished or in development", detail: "We look at both" },
  { lead: "Project by project", detail: "Terms agreed with you" },
];

const goodFit = [
  "Multi-episode vertical series shot in 9:16",
  "A strong genre hook, such as romance, family drama, revenge, thriller, fantasy or comedy",
  "A clear hook in the first episode and a reason to keep watching",
  "Series in English, or in another language with English subtitles",
  "Finished series, or projects in development",
  "Stories from anywhere, with a particular interest in Southeast Asian settings, characters or culture",
];

const notAFit = [
  "Single short films (they have their own licensing calls, linked below)",
  "Landscape series that were not designed for vertical viewing",
  "Series whose rights are already fully committed elsewhere",
];

const howWeWork: NumberedItem[] = [
  {
    title: "Territories and rights",
    body: "We will talk through the territories and rights you hold.",
  },
  {
    title: "Episodes",
    body: "We will talk through the number and length of episodes.",
  },
  {
    title: "Working together",
    body: "We can work together as a licensing and distribution partner or as a production partner.",
  },
];

const sendForEverySeries = [
  "A private screening link to the first episodes or the full series",
  "The series title, number of episodes, episode length, language and year",
  "A logline and a short synopsis",
  "Which territories you hold rights for, and whether any distributor or platform already has rights",
  "English subtitles, if the series is not in English",
];

const sendForDevelopment = [
  "A pitch deck or treatment",
  "A note on your team",
];

const linkClass =
  "font-semibold text-gradient underline decoration-transparent hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-grad-violet";

const submitSteps: NumberedItem[] = [
  {
    title: "Send us your series",
    body: (
      <>
        Use the{" "}
        <Link href="/contact?type=submission" className={linkClass}>
          contact form
        </Link>{" "}
        and choose &quot;Filmmaker Submission&quot; as the enquiry type (choose
        &quot;Partnership&quot; for a project in development or a
        co-production), or email{" "}
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.email}
        </a>
        . A private link is best.
      </>
    ),
  },
  {
    title: "Tell us about your rights",
    body: "Let us know which territories you hold and whether anyone else has rights to the series.",
  },
  {
    title: "We review and come back to you",
    body: "If your series fits what we are building, we will talk to you about next steps.",
  },
];

const faqs: Faq[] = [
  {
    q: "What is a vertical drama?",
    a: "A vertical drama, or microdrama, is a serialized story shot in 9:16 for phones and released in short episodes.",
  },
  {
    q: "What kind of vertical dramas are you looking for?",
    a: "Multi-episode series with a strong hook. We look at both finished series and projects in development.",
  },
  {
    q: "Do you only want Southeast Asian stories?",
    a: "No. We welcome vertical series from anywhere, and we have a particular interest in Southeast Asian stories.",
  },
  {
    q: "Do you accept series in English?",
    a: "Yes. Series in English are welcome, and series in other languages are welcome with English subtitles.",
  },
  {
    q: "Do you consider projects that are still in development?",
    a: 'Yes. We consider projects from early development. Choose "Partnership" in the contact form and tell us about the project and your team.',
  },
  {
    q: "Which terms apply?",
    a: "Terms are agreed project by project after we have seen the series.",
  },
  {
    q: "Where will my series be shown?",
    a: "We are in talks with major Chinese vertical short drama distribution channels and will bring series to the platforms that suit them best. We cannot promise a placement.",
  },
];

const jsonLd = buildPageJsonLd({
  path: pagePath,
  title,
  description,
  imageUrl: ogImageUrl,
  breadcrumbName: "Vertical Dramas",
  faqs,
});

const primaryButton =
  "rounded-full bg-gradient-brand px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";
const secondaryButton =
  "rounded-full border border-paper/25 px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-paper/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";

export default function VerticalDramasPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pb-16 pt-16 sm:pt-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>A growing focus for LB Global Media</Eyebrow>
            <h1 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">Vertical dramas:</span> send us
              your vertical series
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75">
              Vertical drama is a growing area of interest for us. We are
              looking for vertical series, multi-episode stories made for the
              phone, and we are in talks with major Chinese vertical short
              drama distribution channels.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#submit" className={primaryButton}>
                Send us your series
              </a>
              <a href="#what-we-want" className={secondaryButton}>
                What we&apos;re looking for
              </a>
            </div>
          </div>

          <PhoneFrame
            src="/vertical-dramas/screen-moonrise.svg"
            alt={phoneAlt}
            width={450}
            height={800}
            priority
          />
        </Container>
      </section>

      <FactsStrip items={facts} label="Vertical dramas at a glance" />

      <section className="border-b rule-on-paper bg-paper py-24 text-paper-foreground">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading title="Why vertical drama" tone="paper" />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-foreground/80">
              Vertical dramas, also called microdramas, are serialized stories
              shot in 9:16 and watched on the phone, one short episode after
              another. The format is growing quickly and we want to be part of
              it. Our team works between London, Paris and Bangkok, so we are
              well placed to bring stories from Southeast Asia and beyond to
              international audiences. We are speaking with major Chinese
              vertical short drama distribution channels about the kinds of
              series they want, and we are looking for stories that suit them.
            </p>
          </div>
          <PhoneFrame
            src="/vertical-dramas/screen-night-city.svg"
            alt={phoneAlt}
            width={450}
            height={800}
          />
        </Container>
      </section>

      <section
        id="what-we-want"
        className="scroll-mt-24 border-b rule-on-dark py-24"
      >
        <Container>
          <SectionHeading title="The vertical dramas we want" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">
            We are looking for vertical dramas: multi-episode series shot in
            9:16 and made for the phone, finished or in development.
            Multi-episode series are our priority.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border rule-on-dark bg-paper/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">A good fit</h3>
              <div className="mt-5">
                <DotList items={goodFit} columns={1} />
              </div>
            </div>
            <div className="rounded-2xl border rule-on-dark bg-paper/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">
                Usually not a fit
              </h3>
              <div className="mt-5">
                <DotList items={notAFit} columns={1} />
              </div>
            </div>
          </div>

          <h3 className="font-display mt-16 text-2xl font-semibold">
            Short film licensing calls
          </h3>
          <FilmmakerCalls kind="short-film" showSummary={false} className="mt-6" />
        </Container>
      </section>

      <section className="border-b rule-on-paper bg-paper py-24 text-paper-foreground">
        <Container>
          <SectionHeading title="How we work with you" tone="paper" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-foreground/80">
            Every vertical series is different, so we agree terms with you
            project by project, once we have seen your work.
          </p>
          <div className="mt-14">
            <NumberedList items={howWeWork} tone="paper" columns={3} />
          </div>
        </Container>
      </section>

      <section className="border-b rule-on-dark py-24">
        <Container>
          <SectionHeading title="What to send us" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">
            You don&apos;t need everything at the first message, only a way for
            us to watch your series or understand your project.
          </p>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border rule-on-dark bg-paper/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">
                For every series
              </h3>
              <div className="mt-5">
                <DotList items={sendForEverySeries} columns={1} />
              </div>
            </div>
            <div className="rounded-2xl border rule-on-dark bg-paper/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold">
                For projects in development
              </h3>
              <div className="mt-5">
                <DotList items={sendForDevelopment} columns={1} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="submit"
        className="scroll-mt-24 border-b rule-on-paper bg-paper py-24 text-paper-foreground"
      >
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading title="How to submit" tone="paper" />
            <div className="mt-12">
              <NumberedList items={submitSteps} tone="paper" />
            </div>
          </div>
          <PhoneFrame
            src="/vertical-dramas/screen-rain-window.svg"
            alt={phoneAlt}
            width={450}
            height={800}
          />
        </Container>
      </section>

      <section className="border-b rule-on-dark py-24">
        <Container>
          <SectionHeading title="Questions filmmakers ask" />
          <div className="mt-12">
            <FaqList items={faqs} tone="dark" name="vertical-faq" />
          </div>
        </Container>
      </section>

      <OtherFilmmakerCalls currentHref={pagePath} />

      <section className="bg-paper py-24 text-paper-foreground">
        <Container className="text-center">
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Have a vertical series to share?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-paper-foreground/80">
            Send us a link and a few lines about your series. We&apos;re happy
            to answer any questions before you submit.
          </p>
          <div className="mt-10">
            <Link
              href="/contact?type=submission"
              className="rounded-full bg-gradient-brand px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-grad-violet"
            >
              Submit your series
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
