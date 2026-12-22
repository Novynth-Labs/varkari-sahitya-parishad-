/** Same text, however it was typed: one Unicode form, lower case. */
function normalize(text: string): string {
  return text.normalize("NFC").toLowerCase().trim();
}

/** True when `text` contains every word of `query`, in any order. */
export function matchesSearch(text: string, query: string): boolean {
  const haystack = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}
