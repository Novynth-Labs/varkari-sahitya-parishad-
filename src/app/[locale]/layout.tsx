import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { fontVariables } from "@/fonts";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/content/site";
import { siteUrl } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    metadataBase: siteUrl,
    title: {
      default: site.name[locale],
      template: `%s | ${site.shortName[locale]}`,
    },
  };
}

export const viewport: Viewport = { themeColor: "#5E0A0F" };

export default async function RootLayout({
  children,
}: LayoutProps<"/[locale]">) {
  // The proxy skips URLs with a file extension, so /missing.png ends up here
  // with "missing.png" as its locale.
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("Common");

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only rounded-md bg-gold font-semibold text-ink focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:px-4 focus:py-2"
        >
          {t("skipToContent")}
        </a>
        {/* Client components get their text as props, so no messages are sent
            to the browser. Links still need the provider for the locale. */}
        <NextIntlClientProvider messages={null}>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
