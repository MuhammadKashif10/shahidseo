import Link from "next/link";
import { ChevronDown } from "lucide-react";

type Faq = { q: string; a: string };

/** Renders "[label](/path)" links inside an answer. */
function Answer({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return part;
        return (
          <Link
            key={i}
            href={m[2]}
            className="font-medium text-primary-strong underline underline-offset-2"
          >
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

/**
 * FAQ accordion built on native <details>/<summary> (SD-01, A11Y-01).
 * Every answer is in the server-rendered HTML, so the visible content matches
 * the FAQPage markup; keyboard and screen-reader support come from the browser
 * and no JavaScript is needed.
 */
export function FAQList({
  faqs,
  headingLevel = "h3",
}: {
  faqs: Faq[];
  headingLevel?: "h3" | "h4";
}) {
  const Heading = headingLevel;
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <details
          key={i}
          open={i === 0}
          className="group overflow-hidden rounded-xl border border-border bg-surface [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
            <Heading className="text-sm font-semibold text-ink">{f.q}</Heading>
            <ChevronDown
              className="h-4 w-4 shrink-0 transition group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
            <Answer text={f.a} />
          </div>
        </details>
      ))}
    </div>
  );
}
