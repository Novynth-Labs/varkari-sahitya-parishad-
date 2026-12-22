import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { LuArrowRight, LuImages } from "react-icons/lu";
import { Link } from "@/i18n/navigation";
import { sammelans } from "@/lib/content/sammelans";
import { localizeDigits } from "@/lib/numerals";
import { pagePaths } from "@/lib/pages";

/** Cells left in the last row, so that the last tile can fill them. */
const cellsLeft = (columns: number) => columns - (sammelans.length % columns);
const lastTileSpan = {
  "--span-2": cellsLeft(2),
  "--span-4": cellsLeft(4),
  "--span-7": cellsLeft(7),
} as CSSProperties;

/** One tile per sammelan, and a last one that leads to the gallery. */
export function SammelanGrid() {
  const locale = useLocale();
  const t = useTranslations("Home");

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {sammelans.map(({ number, place, date }) => (
        <li
          key={number}
          className="rounded-xl border border-gold/60 bg-crimson-dim px-3 py-5"
        >
          <p className="font-numeral text-[1.75rem] leading-tight text-gold">
            {localizeDigits(number, locale)}
          </p>
          <p className="mt-1 text-[1.0625rem] leading-snug font-semibold text-parchment-light">
            {place[locale]}
          </p>
          <p className="mt-1 text-sm text-tan">
            {localizeDigits(date.slice(0, 4), locale)}
          </p>
        </li>
      ))}
      <li
        style={lastTileSpan}
        className="col-span-(--span-2) sm:col-span-(--span-4) lg:col-span-(--span-7)"
      >
        <Link
          href={`${pagePaths.gallery}?category=sammelan`}
          className="flex size-full min-h-24 flex-col items-start justify-center gap-1.5 rounded-xl bg-gold px-3 py-5 text-[1.0625rem] font-semibold text-ink transition-colors hover:bg-parchment-card"
        >
          <LuImages aria-hidden className="size-6" />
          <span className="flex items-center gap-1.5">
            {t("viewMoments")}
            <LuArrowRight aria-hidden className="size-4 shrink-0" />
          </span>
        </Link>
      </li>
    </ul>
  );
}
