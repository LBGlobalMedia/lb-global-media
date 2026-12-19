import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "./Eyebrow";
import { filmmakerCalls } from "@/lib/filmmakerCalls";

// A stack of cards, one per filmmaker licensing page in src/lib/filmmakerCalls.ts.
// Pass `eyebrow` when the card is not already under a heading that gives context.
// Pass `showSummary={false}` where the summary text (which can mention licence
// terms) should not appear.
export function FilmmakerCalls({
  eyebrow,
  showSummary = true,
  className = "",
}: {
  eyebrow?: string;
  showSummary?: boolean;
  className?: string;
}) {
  return (
    <ul className={`grid grid-cols-1 gap-6 ${className}`}>
      {filmmakerCalls.map((call) => (
        <li
          key={call.href}
          className="grid grid-cols-1 items-center gap-8 rounded-2xl border rule-on-dark bg-paper/[0.03] p-6 sm:p-8 md:grid-cols-[18rem_1fr]"
        >
          <Image
            src={call.image.src}
            alt={call.image.alt}
            width={call.image.width}
            height={call.image.height}
            sizes="(min-width: 768px) 18rem, 100vw"
            className="aspect-[3/2] w-full rounded-xl object-cover"
          />
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h3
              className={`font-display text-2xl font-semibold leading-tight sm:text-3xl ${
                eyebrow ? "mt-3" : ""
              }`}
            >
              {call.title}
            </h3>
            {showSummary && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/75">
                {call.summary}
              </p>
            )}
            <Link
              href={call.href}
              className={`${showSummary ? "mt-6" : "mt-5"} inline-block rounded-full bg-gradient-brand px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper`}
            >
              See how to submit
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
