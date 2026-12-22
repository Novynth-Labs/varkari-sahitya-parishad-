import { useLocale, useTranslations } from "next-intl";
import { LuSearch } from "react-icons/lu";
import { DialogButton } from "@/components/ui/DialogButton";
import { abhang } from "@/lib/content/abhang";
import { saints } from "@/lib/content/saints";
import { site } from "@/lib/content/site";
import { formatShortDate } from "@/lib/numerals";
import { pagePaths } from "@/lib/pages";
import { LanguageToggle } from "./LanguageToggle";
import { SiteSearch, type SearchEntry } from "./SiteSearch";

export function TopBar() {
  const locale = useLocale();
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");
  const common = useTranslations("Common");

  const entries: SearchEntry[] = [
    ...saints.map(({ slug, name }) => ({
      href: `${pagePaths.saints}/${slug}`,
      title: name[locale],
      kind: nav("saints"),
      text: `${name.mr} ${name.en}`,
    })),
    ...abhang.items.map(({ id, title }) => ({
      href: `${pagePaths.abhang}#${id}`,
      title: title[locale],
      kind: nav("abhang"),
      text: `${title.mr} ${title.en}`,
    })),
  ];

  return (
    <div className="bg-crimson-darkest text-sm text-parchment">
      <div className="page-container flex h-11 items-center justify-between gap-2 xs:gap-4 lg:h-9 lg:pointer-coarse:h-11">
        <p>
          {/* Phones have no room for the number. It is in the menu there. */}
          <span className="hidden sm:inline">
            {t("registration", { number: site.registrationNumber })}
            {" · "}
          </span>
          {t("established", {
            date: formatShortDate(site.establishedOn, locale),
          })}
        </p>
        <div className="flex items-center gap-2 xs:gap-4">
          <DialogButton
            title={t("searchTitle")}
            closeLabel={common("close")}
            triggerClassName="flex min-h-6 items-center gap-1.5 pointer-coarse:min-h-11 underline-offset-4 hover:underline"
            dialogClassName="mx-auto mt-[min(6rem,10dvh)] w-[min(36rem,100%-2.5rem)] rounded-xl border-t-[6px] border-vermilion bg-parchment-card text-ink [--dialog-from:translateY(-12px)] [--focus-color:theme(colors.crimson.deep)]"
            trigger={
              <>
                <LuSearch aria-hidden className="size-4" />
                {t("search")}
              </>
            }
          >
            <SiteSearch
              entries={entries}
              labels={{
                search: t("searchTitle"),
                placeholder: t("searchPlaceholder"),
                empty: t("searchEmpty"),
              }}
            />
          </DialogButton>
          <LanguageToggle label={t("language")} />
        </div>
      </div>
    </div>
  );
}
