import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { site } from "./content/site";
import { pagePaths, type PageKey } from "./pages";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://${site.website}`,
);

export function absoluteUrl(pathname: string, locale: AppLocale): string {
  return new URL(getPathname({ href: pathname, locale }), siteUrl).toString();
}

/** The address of a page in each language, for hreflang links. */
export function languageUrls(pathname: string): Record<string, string> {
  return {
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, absoluteUrl(pathname, locale)]),
    ),
    "x-default": absoluteUrl(pathname, routing.defaultLocale),
  };
}

const openGraphLocale: Record<AppLocale, string> = { mr: "mr_IN", en: "en_IN" };

/** Title, description and sharing tags for one URL. */
export async function buildMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Promise<Metadata> {
  const locale = await getLocale();
  const url = absoluteUrl(path, locale);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: "website",
      siteName: site.name[locale],
      title,
      description,
      url,
      locale: openGraphLocale[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => openGraphLocale[l]),
    },
  };
}

export async function pageMetadata(page: PageKey): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("Pages");
  const metadata = await buildMetadata({
    path: pagePaths[page],
    title: t(`${page}.title`),
    description: t(`${page}.description`),
  });

  return page === "home"
    ? { ...metadata, title: { absolute: site.name[locale] } }
    : metadata;
}
