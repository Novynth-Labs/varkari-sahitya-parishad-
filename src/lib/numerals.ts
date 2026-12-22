import type { AppLocale } from "@/i18n/routing";

const DEVANAGARI_ZERO = 0x0966;

/** "2025" becomes "२०२५" in Marathi and stays the same in English. */
export function localizeDigits(
  value: string | number,
  locale: AppLocale,
): string {
  const text = String(value);
  if (locale !== "mr") return text;
  return text.replace(/[0-9]/g, (digit) =>
    String.fromCharCode(DEVANAGARI_ZERO + Number(digit)),
  );
}

/** "2011-11-11" becomes "११/११/२०११" (day/month/year). */
export function formatShortDate(isoDate: string, locale: AppLocale): string {
  const [year, month, day] = isoDate.split("-");
  return localizeDigits(`${day}/${month}/${year}`, locale);
}

/** "2025" → "२०२५", "2025-11" → "नोव्हेंबर २०२५", "2025-11-09" → "९ नोव्हेंबर, २०२५". */
export function formatPartialDate(date: string, locale: AppLocale): string {
  const [year, month, day] = date.split("-").map(Number);
  if (!month) return localizeDigits(year, locale);
  return new Intl.DateTimeFormat(`${locale}-IN`, {
    year: "numeric",
    month: "long",
    day: day ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(Date.UTC(year, month - 1, day || 1));
}
