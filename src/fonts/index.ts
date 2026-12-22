import { Mukta, Rozha_One } from "next/font/google";
import localFont from "next/font/local";

const rozha = Rozha_One({
  weight: "400",
  subsets: ["devanagari"],
  variable: "--font-rozha",
  display: "swap",
});

// Each extra Devanagari weight costs about 100 KB, so only two are loaded.
const mukta = Mukta({
  weight: ["400", "600"],
  subsets: ["devanagari"],
  variable: "--font-mukta",
  display: "swap",
});

/**
 * mukta-bold-digits.woff2 is a 5 KB subset of Mukta Bold with only
 * 0-9, ०-९ and "+ , / ₹". It is loaded twice:
 * - numeral: big stat numbers and sammelan tile numbers
 * - devaDigits: limited to ०-९, placed before Rozha One in headings
 */
const numeral = localFont({
  src: "./mukta-bold-digits.woff2",
  weight: "700",
  variable: "--font-numeral",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const devaDigits = localFont({
  src: "./mukta-bold-digits.woff2",
  weight: "400",
  variable: "--font-deva-digits",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0966-096F" }],
});

export const fontVariables = [rozha, mukta, numeral, devaDigits]
  .map((font) => font.variable)
  .join(" ");
