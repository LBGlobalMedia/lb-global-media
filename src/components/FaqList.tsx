import type { Faq } from "@/lib/pageJsonLd";

// Native <details> accordion: keyboard accessible with no JavaScript, and only
// one item open at a time within a group (the shared `name`).
export function FaqList({
  items,
  tone = "paper",
  name,
}: {
  items: Faq[];
  tone?: "paper" | "dark";
  name: string;
}) {
  const rule = tone === "paper" ? "rule-on-paper" : "rule-on-dark";
  const answer =
    tone === "paper" ? "text-paper-foreground/80" : "text-paper/80";
  const icon = tone === "paper" ? "text-paper-foreground/60" : "text-paper/60";
  const focus =
    tone === "paper" ? "focus-visible:outline-grad-violet" : "focus-visible:outline-paper";

  return (
    <div className={`max-w-4xl border-t ${rule}`}>
      {items.map((faq) => (
        <details
          key={faq.q}
          name={name}
          className={`group border-b ${rule} py-5`}
        >
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 ${focus} [&::-webkit-details-marker]:hidden`}
          >
            <h3 className="font-display text-lg font-semibold">{faq.q}</h3>
            <span
              aria-hidden="true"
              className={`font-mono text-2xl leading-none ${icon} motion-safe:transition-transform group-open:rotate-45`}
            >
              +
            </span>
          </summary>
          <p className={`mt-4 max-w-3xl text-base leading-relaxed ${answer}`}>
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}
