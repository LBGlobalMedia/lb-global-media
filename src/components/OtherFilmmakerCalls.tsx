import Link from "next/link";
import { Container } from "./Container";
import { filmmakerCalls } from "@/lib/filmmakerCalls";

// A small row at the bottom of each filmmaker page linking to the other calls.
// Renders nothing if there are no other calls.
export function OtherFilmmakerCalls({ currentHref }: { currentHref: string }) {
  const others = filmmakerCalls.filter((call) => call.href !== currentHref);
  if (others.length === 0) return null;

  return (
    <section
      aria-labelledby="other-filmmaker-calls"
      className="border-b rule-on-dark bg-ink-soft py-12"
    >
      <Container className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <h2
          id="other-filmmaker-calls"
          className="font-display text-xl font-semibold"
        >
          Other filmmaker calls
        </h2>
        <ul className="flex flex-wrap gap-4">
          {others.map((call) => (
            <li key={call.href}>
              <Link
                href={call.href}
                className="inline-block rounded-full border border-paper/25 px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-paper/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
              >
                {call.linkText}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
