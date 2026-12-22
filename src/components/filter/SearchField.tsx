"use client";

import { Suspense, useEffect, useRef } from "react";
import { LuSearch } from "react-icons/lu";
import { setUrlParam, useUrlParam } from "./url";

type Props = { label: string; placeholder: string };

/** White search box in a page banner. Filters the <FilteredList> below it. */
export function SearchField(props: Props) {
  return (
    <Suspense fallback={<Field {...props} query="" />}>
      <FieldFromUrl {...props} />
    </Suspense>
  );
}

function FieldFromUrl(props: Props) {
  return <Field {...props} query={useUrlParam("q")} />;
}

function Field({ label, placeholder, query }: Props & { query: string }) {
  const inputRef = useRef<HTMLInputElement>(null);

  // The input keeps its own text while typing, because the URL follows a
  // moment later. It only takes over the URL when that changed elsewhere.
  useEffect(() => {
    const input = inputRef.current;
    if (input && input !== document.activeElement) input.value = query;
  }, [query]);

  return (
    <label className="mt-5 flex h-12 max-w-[26.25rem] items-center gap-2 rounded-md bg-white px-4 text-crimson-deep focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-(--focus-color)">
      <LuSearch aria-hidden className="size-4 shrink-0" />
      <span className="sr-only">{label}</span>
      <input
        ref={inputRef}
        type="search"
        defaultValue={query}
        placeholder={placeholder}
        onChange={(event) => setUrlParam("q", event.target.value)}
        className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-crimson-deep/80"
      />
    </label>
  );
}
