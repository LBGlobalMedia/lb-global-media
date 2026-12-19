import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "./Eyebrow";
import { PhoneFrame } from "./PhoneFrame";
import { filmmakerCalls, type FilmmakerCall } from "@/lib/filmmakerCalls";

// A stack of cards, one per filmmaker call in src/lib/filmmakerCalls.ts.
// - `kind` limits the cards to one kind of call (default: all of them).
// - `showEyebrow` adds each call's eyebrow, for cards that are not already
//   under a heading giving context.
// - `showSummary={false}` hides the summary text, which can mention licence
//   terms, where those should not appear.
export function FilmmakerCalls({
  kind,
  showEyebrow = false,
  showSummary = true,
  className = "",
}: {
  kind?: FilmmakerCall["kind"];
  showEyebrow?: boolean;
  showSummary?: boolean;
  className?: string;
}) {
  const calls = kind
    ? filmmakerCalls.filter((call) => call.kind === kind)
    : filmmakerCalls;

  return (
    <ul className={`grid grid-cols-1 gap-6 ${className}`}>
      {calls.map((call) => (
        <li
          key={call.href}
          className="grid grid-cols-1 items-center gap-8 rounded-2xl border rule-on-dark bg-paper/[0.03] p-6 sm:p-8 md:grid-cols-[18rem_1fr]"
        >
          {call.image.orientation === "portrait" ? (
            <PhoneFrame
              src={call.image.src}
              alt={call.image.alt}
              width={call.image.width}
              height={call.image.height}
              size="small"
              sizes="9.5rem"
            />
          ) : (
            <Image
              src={call.image.src}
              alt={call.image.alt}
              width={call.image.width}
              height={call.image.height}
              sizes="(min-width: 768px) 18rem, 100vw"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
          )}
          <div>
            {showEyebrow && <Eyebrow>{call.eyebrow}</Eyebrow>}
            <h3
              className={`font-display text-2xl font-semibold leading-tight sm:text-3xl ${
                showEyebrow ? "mt-3" : ""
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
