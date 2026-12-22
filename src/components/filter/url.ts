"use client";

import { useSearchParams } from "next/navigation";

/**
 * Filters live in the URL (?category=sammelan&q=...), so a filtered page can
 * be linked to and shared. Components that call this need a <Suspense> whose
 * fallback shows the unfiltered page: that is what gets prerendered.
 */
export function useUrlParam(name: string): string {
  return useSearchParams().get(name) ?? "";
}

/** Changes the URL without loading anything. An empty value removes it. */
export function setUrlParam(name: string, value: string): void {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(name, value);
  else params.delete(name);
  const query = params.toString();
  window.history.replaceState(
    null,
    "",
    query ? `?${query}` : window.location.pathname,
  );
}
