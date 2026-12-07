"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

type Entry = { s: string; t: string; e: string; c: string; k: string };

/**
 * Client-side article search. The index (titles, excerpts and tags only) is
 * fetched on first use, so listing pages ship no article data to the browser
 * up front (PERF-01). Without JavaScript, the paginated lists and category
 * pages still give crawlable links to every article.
 */
export function BlogSearch() {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<Entry[] | null>(null);
  const [error, setError] = useState(false);
  const loading = useRef(false);

  const load = async () => {
    if (index || loading.current) return;
    loading.current = true;
    try {
      const res = await fetch("/blog/search-index.json");
      if (!res.ok) throw new Error(String(res.status));
      setIndex((await res.json()) as Entry[]);
    } catch {
      setError(true);
    } finally {
      loading.current = false;
    }
  };

  const q = query.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  const results =
    index && terms.length > 0
      ? index.filter((p) => {
          const hay = `${p.t} ${p.e} ${p.k}`.toLowerCase();
          return terms.every((t) => hay.includes(t));
        })
      : [];

  return (
    <div className="relative max-w-xl">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="blog-search" className="sr-only">
          Search articles
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-[1.4rem] h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="blog-search"
          type="search"
          placeholder="Search articles, e.g. sofa, fridge, villa"
          value={query}
          onFocus={load}
          onChange={(e) => {
            setQuery(e.target.value);
            void load();
          }}
          autoComplete="off"
          aria-controls="blog-search-results"
          className="w-full rounded-full border border-border bg-surface py-3 pl-11 pr-4 text-sm text-ink shadow-soft placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </form>

      <div id="blog-search-results" aria-live="polite">
        {terms.length > 0 && (
          <div className="mt-3 max-h-[26rem] overflow-y-auto rounded-2xl border border-border bg-surface p-3 shadow-card">
            {error ? (
              <p className="p-2 text-sm text-muted-foreground">
                Search is unavailable right now. Browse the categories below.
              </p>
            ) : !index ? (
              <p className="p-2 text-sm text-muted-foreground">Loading…</p>
            ) : results.length === 0 ? (
              <p className="p-2 text-sm text-muted-foreground">No articles match “{query}”.</p>
            ) : (
              <>
                <p className="px-2 pb-2 text-xs text-muted-foreground">
                  {results.length} {results.length === 1 ? "article" : "articles"} found
                </p>
                <ul className="space-y-1">
                  {results.slice(0, 30).map((r) => (
                    <li key={r.s}>
                      <Link href={`/blog/${r.s}`} className="block rounded-xl p-2 hover:bg-muted">
                        <span className="block text-sm font-semibold text-ink">{r.t}</span>
                        <span className="block text-xs text-muted-foreground">{r.c}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
