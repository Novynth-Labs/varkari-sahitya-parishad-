import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["mr", "en"],
  defaultLocale: "mr",
  // Marathi at "/", English at "/en".
  localePrefix: "as-needed",
  // Many phones in Maharashtra are set to English. Detection would send
  // those visitors to /en, so the language only changes with the toggle.
  localeDetection: false,
  localeCookie: false,
  // hreflang links come from page metadata (src/lib/seo.ts).
  alternateLinks: false,
});

export type AppLocale = (typeof routing.locales)[number];
