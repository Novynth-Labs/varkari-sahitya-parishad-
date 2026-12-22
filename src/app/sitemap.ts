import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { saints } from "@/lib/content/saints";
import { pagePaths } from "@/lib/pages";
import { absoluteUrl, languageUrls } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.values(pagePaths),
    ...saints.map(({ slug }) => `${pagePaths.saints}/${slug}`),
  ];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(path, locale),
      alternates: { languages: languageUrls(path) },
    })),
  );
}
