"use client";

import { useEffect, useState } from "react";

/**
 * Progressive enhancement for the /areas index: filters the server-rendered
 * area links by name. Without JavaScript every area link is still visible.
 */
export function AreaFilter({ total }: { total: number }) {
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(total);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll<HTMLElement>("[data-area-name]").forEach((el) => {
      const match = !q || (el.dataset.areaName ?? "").includes(q);
      el.hidden = !match;
      if (match) count++;
    });
    document.querySelectorAll<HTMLElement>("[data-area-region]").forEach((group) => {
      group.hidden = !group.querySelector("[data-area-name]:not([hidden])");
    });
    setShown(count);
  }, [query]);

  return (
    <div className="max-w-xl">
      <label htmlFor="area-filter" className="text-sm font-semibold text-ink">
        Find your community
      </label>
      <input
        id="area-filter"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. Dubai Marina, Mirdif, JVC"
        autoComplete="off"
        className="mt-2 w-full rounded-full border border-border bg-surface px-5 py-3 text-sm focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <p className="mt-2 text-xs text-muted-foreground" role="status" aria-live="polite">
        {query.trim()
          ? shown > 0
            ? `${shown} ${shown === 1 ? "area" : "areas"} match`
            : "No page for that community yet. We still cover all of Dubai, so call or WhatsApp us."
          : `${total} community pages`}
      </p>
    </div>
  );
}
