import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DotList } from "@/components/DotList";
import { Eyebrow } from "@/components/Eyebrow";
import { NumberedList, type NumberedItem } from "@/components/NumberedList";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

// Image sources (free to use under the Unsplash License, which does not
// include model releases for the people pictured):
// - hero-cinematographer.jpg and og-cinematographer.jpg: photo by CineDirektor FILMS
//   https://unsplash.com/photos/FZWSCL1blqc
// - camera-operator.jpg: photo by Muhammad-Taha Ibrahim
//   https://unsplash.com/photos/mb_W47ZaXXY
// - gimbal.jpg: photo by Ben Iwara
//   https://unsplash.com/photos/oNdKp2Fc2eg
// TODO: swap in stills or posters from Black cinema, African or diaspora titles
// once the catalogue data identifies any (none are tagged that way today).

const pagePath = "/black-cinema-african-short-films";
const pageUrl = `${site.url}${pagePath}`;
const imageBase = pagePath;
const heroImageUrl = `${site.url}${imageBase}/hero-cinematographer.jpg`;
const ogImageUrl = `${site.url}${imageBase}/og-cinematographer.jpg`;

const title =
  "Black Cinema African Short Films: Submit Your Film for Licensing | LB Global Media";
const description =
  "LB Global Media licenses Black cinema and African short films to streaming platforms worldwide. Learn how our non-exclusive, four-year licence works, what to send and how to submit your film.";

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
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Black cinematographer in a denim jacket and cap adjusting a RED digital cinema camera outdoors",
      },
    ],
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
  { lead: "2015 onward", detail: "Short films" },
];

const goodFit = [
  "Short films released from 2015 onward",
  "Narrative fiction in any genre, from drama and horror to science fiction and animation",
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
    a: "Short films from 2015 onward telling African American, African, Black British, Caribbean and wider diaspora stories. Narrative fiction is our current focus.",
  },
  {
    q: "Can my film already be online?",
    a: "Films that are already free to watch on YouTube or Vimeo are usually not a fit, because the licence does not allow a public YouTube release during the term. Tell us where your film currently streams when you submit.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      email: site.email,
      logo: `${site.url}/brand/logo.png`,
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en-GB",
      publisher: { "@id": `${site.url}/#organization` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: heroImageUrl },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Black Cinema African Short Films",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

const primaryButton =
  "rounded-full bg-gradient-brand px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";
const secondaryButton =
  "rounded-full border border-paper/25 px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-paper/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";

export default function BlackCinemaAfricanShortFilmsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="pb-16 pt-16 sm:pt-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Licensing call for filmmakers</Eyebrow>
            <h1 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">Black Cinema African short films:</span>{" "}
              license your film with LB Global Media
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75">
              We are a production &amp; distribution company. We license short
              films by Black, African and diaspora filmmakers to streaming
              platforms around the world, and we are building our first Black
              Cinema anthology now.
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
            src={`${imageBase}/hero-cinematographer.jpg`}
            alt="Black cinematographer in a denim jacket and cap adjusting a RED digital cinema camera outdoors"
            width={1800}
            height={1201}
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[3/2] w-full rounded-2xl object-cover"
          />
        </Container>
      </section>

      <section
        aria-label="The licence at a glance"
        className="border-y rule-on-dark"
      >
        <Container>
          <ul className="grid grid-cols-2 gap-px bg-paper/15 lg:grid-cols-4">
            {facts.map((fact) => (
              <li key={fact.lead} className="bg-ink px-4 py-8 sm:px-6">
                <p className="font-display text-xl font-semibold">{fact.lead}</p>
                <p className="mt-1 text-base text-paper/70">{fact.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b rule-on-paper bg-paper py-24 text-paper-foreground">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                title="The Black cinema and African short films we want"
                tone="paper"
              />
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-foreground/80">
                We are looking for short films that tell Black stories with a
                clear point of view: African American, African, Black British,
                Caribbean and wider diaspora voices. Narrative fiction is our
                current focus, and English-language films are our first
                priority.
              </p>
            </div>
            <Image
              src={`${imageBase}/camera-operator.jpg`}
              alt="Black woman wearing headphones and operating a professional video camera, in black and white"
              width={1100}
              height={1650}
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
            src={`${imageBase}/gimbal.jpg`}
            alt="Smiling Black woman in a floral dress holding a camera on a gimbal rig against a grey studio backdrop"
            width={1100}
            height={1650}
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="aspect-[4/5] w-full max-w-md justify-self-center rounded-2xl object-cover lg:justify-self-end"
          />
        </Container>
      </section>

      <section className="border-b rule-on-paper bg-paper py-24 text-paper-foreground">
        <Container>
          <SectionHeading title="Questions filmmakers ask" tone="paper" />
          <div className="mt-12 max-w-4xl border-t rule-on-paper">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                name="filmmaker-faq"
                className="group border-b rule-on-paper py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-grad-violet [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-lg font-semibold">
                    {faq.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-mono text-2xl leading-none text-paper-foreground/60 motion-safe:transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-paper-foreground/80">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-24">
        <Container className="text-center">
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Have a Black cinema short ready to share?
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
