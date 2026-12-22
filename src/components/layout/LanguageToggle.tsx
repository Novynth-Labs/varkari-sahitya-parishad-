"use client";

import { useLocale } from "next-intl";
import { Fragment, Suspense } from "react";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

// Each language is written in its own script, so these are not translated.
const languageNames: Record<AppLocale, string> = {
  mr: "मराठी",
  en: "English",
};

/** Opens the same page in the other language. */
export function LanguageToggle({ label }: { label: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1.5">
      <Suspense fallback={<Languages pathname="/" />}>
        <CurrentPageLanguages />
      </Suspense>
    </div>
  );
}

function CurrentPageLanguages() {
  return <Languages pathname={usePathname()} />;
}

function Languages({ pathname }: { pathname: string }) {
  const current = useLocale();

  return routing.locales.map((locale, index) => (
    <Fragment key={locale}>
      {index > 0 && <span aria-hidden>|</span>}
      {locale === current ? (
        <span lang={locale} aria-current="true">
          {languageNames[locale]}
        </span>
      ) : (
        // A normal link, not <Link>: the whole document changes language.
        <a
          href={getPathname({ href: pathname, locale })}
          lang={locale}
          hrefLang={locale}
          className="inline-flex min-h-6 items-center pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:justify-center text-gold underline-offset-4 hover:underline"
        >
          {languageNames[locale]}
        </a>
      )}
    </Fragment>
  ));
}
