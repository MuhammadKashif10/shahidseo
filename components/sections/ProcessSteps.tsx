type Step = { title: string; description: string };

export function ProcessSteps({ steps }: { steps: Step[] }) {
  const cols = steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <div className="relative">
      <div className="absolute left-0 right-0 top-7 hidden h-px bg-primary lg:block" />
      <ol className={`relative grid gap-8 ${cols}`}>
        {steps.map((s, i) => (
          <li key={s.title} className="text-center">
            <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-xl border-2 border-primary bg-surface font-display text-lg font-bold text-ink">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-5 text-base font-bold text-ink">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{s.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const DEFAULT_STEPS: Step[] = [
  {
    title: "Send photos",
    description: "Call or WhatsApp photos of the items, with the area, floor and lift details.",
  },
  {
    title: "Confirm the price",
    description: "We quote from the photos and confirm the price on arrival, before loading.",
  },
  {
    title: "Load and clear",
    description:
      "The crew carries everything out, loads it and sorts it for reuse, recycling or disposal.",
  },
];
