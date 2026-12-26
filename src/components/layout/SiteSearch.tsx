"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { matchesSearch } from "@/lib/search";

export type SearchEntry = {
  href: string;
  title: string;
  kind: string;
  /** Text to search in, in both languages. */
  text: string;
};

type Props = {
  entries: SearchEntry[];
  labels: { search: string; placeholder: string; empty: string };
};

/** Search over saints and abhang, shown inside the header dialog. */
export function SiteSearch({ entries, labels }: Props) {
  const [query, setQuery] = useState("");
  const searching = query.trim() !== "";
  const results = searching
    ? entries.filter(({ text }) => matchesSearch(text, query))
    : [];

  return (
    <div className="mt-4">
      <input
        type="search"
        // The dialog puts the cursor here when it opens.
        autoFocus
        aria-label={labels.search}
        placeholder={labels.placeholder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="h-12 w-full rounded-md border border-gold bg-white px-4 text-base placeholder:text-ink/70"
      />
      {results.length > 0 && (
        <ul className="mt-3 max-h-[50dvh] overflow-y-auto">
          {results.map(({ href, title, kind }) => (
            <li key={href} className="border-b border-tan last:border-0">
              <Link
                href={href}
                prefetch={true}
                className="flex min-h-12 items-center justify-between gap-4 rounded-md px-2 py-2 text-base hover:bg-parchment"
              >
                {title}
                <span className="shrink-0 text-sm text-link">{kind}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p role="status" className="mt-3 text-base">
        {searching && results.length === 0 && labels.empty}
      </p>
    </div>
  );
}
