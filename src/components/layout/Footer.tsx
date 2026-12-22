import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { LuGlobe, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { photoCredits } from "@/lib/content/photoCredits";
import { site } from "@/lib/content/site";
import { localizeDigits } from "@/lib/numerals";
import { pagePaths } from "@/lib/pages";

const footerLinks = [
  { key: "about", href: pagePaths.about },
  { key: "summits", href: `${pagePaths.events}?category=sammelan` },
  { key: "initiatives", href: "/#initiatives" },
  { key: "abhang", href: pagePaths.abhang },
  ...(photoCredits.length > 0
    ? [{ key: "credits", href: `${pagePaths.gallery}#credits` } as const]
    : []),
] as const;

const linkStyle =
  "inline-flex items-center gap-2.5 py-0.5 wrap-anywhere underline-offset-4 hover:text-white hover:underline pointer-coarse:min-h-11";
const iconStyle = "size-4 shrink-0 text-gold";

export function Footer() {
  const locale = useLocale();
  const otherLocale = routing.locales.find((l) => l !== locale)!;
  const t = useTranslations("Footer");

  return (
    <footer className="surface-dark border-t-[9px] border-gold bg-crimson-darkest text-parchment">
      <div className="page-container">
        <div className="grid gap-x-8 gap-y-8 py-10 xs:grid-cols-[auto_1fr] sm:grid-cols-2 sm:gap-y-10 sm:py-12 md:grid-cols-[1fr_auto_auto] lg:grid-cols-[1fr_auto_1fr_auto] lg:gap-x-12 xl:gap-x-16">
          <div className="xs:max-sm:col-span-2">
            <p className="font-heading text-2xl leading-tight text-white">
              {site.name[locale]}
            </p>
            <p lang={otherLocale} className="mt-3 text-[0.9375rem]">
              {site.name[otherLocale]}
            </p>
          </div>

          {/* On tablets the two tall columns stand beside name and office. */}
          <FooterColumn
            title={t("pages")}
            className="md:max-lg:col-start-2 md:max-lg:row-span-2"
          >
            <ul>
              {footerLinks.map(({ key, href }) => (
                <li key={key}>
                  <Link href={href} className={linkStyle}>
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn
            title={t("office")}
            className="md:max-lg:col-start-1 md:max-lg:row-start-2"
          >
            <address className="flex gap-2.5 not-italic">
              <LuMapPin aria-hidden className={`mt-1 ${iconStyle}`} />
              {site.address[locale]}
            </address>
          </FooterColumn>

          <FooterColumn
            title={t("contact")}
            className="xs:max-sm:col-span-2 md:max-lg:col-start-3 md:max-lg:row-span-2 md:max-lg:row-start-1"
          >
            <ul>
              {site.phones.map(({ number }) => (
                <li key={number}>
                  <a href={`tel:+91${number}`} className={linkStyle}>
                    <LuPhone aria-hidden className={iconStyle} />
                    {localizeDigits(number, locale)}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className={linkStyle}>
                  <LuMail aria-hidden className={iconStyle} />
                  {site.email}
                </a>
              </li>
              <li>
                <Link href="/" className={linkStyle}>
                  <LuGlobe aria-hidden className={iconStyle} />
                  {site.website}
                </Link>
              </li>
            </ul>
          </FooterColumn>
        </div>
        <p className="border-t border-parchment/30 py-5 text-sm">
          {t("rights", { name: site.name[locale] })}
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="mb-2 text-lg text-gold">{title}</h2>
      {children}
    </div>
  );
}
