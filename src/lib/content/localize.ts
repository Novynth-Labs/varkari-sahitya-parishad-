import type { AppLocale } from "@/i18n/routing";
import type { LocalizedText } from "./schemas";

/** Picks the language. A bare "TODO: ..." is the same in both languages. */
export function localize(
  value: LocalizedText | string,
  locale: AppLocale,
): string {
  return typeof value === "string" ? value : value[locale];
}
