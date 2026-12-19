import { Container } from "./Container";

export type Fact = { lead: string; detail: string };

// Four-up strip of bold line plus small line, shown under a dark hero.
export function FactsStrip({ items, label }: { items: Fact[]; label: string }) {
  return (
    <section aria-label={label} className="border-y rule-on-dark">
      <Container>
        <ul className="grid grid-cols-2 gap-px bg-paper/15 lg:grid-cols-4">
          {items.map((fact) => (
            <li key={fact.lead} className="bg-ink px-4 py-8 sm:px-6">
              <p className="font-display text-xl font-semibold">{fact.lead}</p>
              <p className="mt-1 text-base text-paper/70">{fact.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
