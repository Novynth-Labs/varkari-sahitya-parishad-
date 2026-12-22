import { useLocale, useTranslations } from "next-intl";
import { ContentText } from "@/components/ui/ContentText";
import { localize } from "@/lib/content/localize";
import type { WariRoute } from "@/lib/content/schemas";
import { isTodo, showPlaceholders } from "@/lib/content/todo";

type Stop = {
  key: keyof WariRoute;
  x: number;
  y: number;
  size: string;
  label: string;
};

/**
 * Where each stop is drawn, in percent of the box. This is a sketch, not to
 * scale. Labels are HTML, so they stay readable on phones.
 */
const stops: Stop[] = [
  { key: "mauliStart", x: 5.4, y: 26, size: "size-5", label: "bottom-full left-0 mb-0.5" },
  { key: "mauliHalt", x: 32, y: 31, size: "size-3.5", label: "top-full mt-1" },
  { key: "tukobaStart", x: 5.4, y: 73, size: "size-5", label: "top-full left-0 mt-0.5" },
  { key: "tukobaHalt", x: 32, y: 76, size: "size-3.5", label: "top-full mt-1" },
  { key: "sharedHalt", x: 63.4, y: 55, size: "size-3.5", label: "top-full mt-1" },
  { key: "end", x: 92.8, y: 52, size: "size-6", label: "top-full right-0 mt-1" },
];

export function RouteMap({ route }: { route: WariRoute }) {
  const locale = useLocale();
  const t = useTranslations("Wari");

  return (
    <div
      role="img"
      aria-label={t("routeAlt")}
      className="relative h-52 rounded-xl bg-parchment-card text-[0.9375rem]"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full fill-none stroke-vermilion stroke-[4]"
        strokeDasharray="3 9"
        strokeLinecap="round"
      >
        <path
          vectorEffect="non-scaling-stroke"
          d="M5.4 26C15 22 24 27 32 31S52 50 63.4 55 84 57 92.8 52"
        />
        <path
          vectorEffect="non-scaling-stroke"
          d="M5.4 73C15 78 24 79 32 76S52 58 63.4 54 84 47 92.8 52"
        />
      </svg>
      {stops.map(({ key, x, y, size, label }) => {
        const name = localize(route[key], locale);
        return (
          <div
            key={key}
            className="absolute flex -translate-1/2 justify-center"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span
              className={`rounded-full border-2 border-crimson-deep bg-saffron ${size}`}
            />
            {/* Visitors see an unnamed dot until the halt is known. */}
            {(!isTodo(name) || showPlaceholders) && (
              <span className={`absolute whitespace-nowrap ${label}`}>
                <ContentText>{name}</ContentText>
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
