import { useLocale, useTranslations } from "next-intl";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { LuExternalLink, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { ContactForm } from "@/components/contact/ContactForm";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card } from "@/components/ui/Card";
import { chipClass } from "@/components/ui/chip";
import { buttonClass } from "@/components/ui/links";
import { site } from "@/lib/content/site";
import { isTodo, showPlaceholders } from "@/lib/content/todo";
import { localizeDigits } from "@/lib/numerals";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("contact");

const textLink =
  "inline-flex items-center underline-offset-4 hover:underline pointer-coarse:min-h-11";
const contactRow = "flex gap-2.5";
const iconStyle = "mt-1 size-4 shrink-0 text-vermilion pointer-coarse:mt-3.5";

const { whatsapp, social } = site;
const online = [
  {
    name: "WhatsApp",
    Icon: FaWhatsapp,
    url: isTodo(whatsapp) ? null : `https://wa.me/91${whatsapp}`,
    className: buttonClass("gold"),
  },
  ...[
    { name: "Facebook", Icon: FaFacebookF, url: social.facebook },
    { name: "YouTube", Icon: FaYoutube, url: social.youtube },
    { name: "Instagram", Icon: FaInstagram, url: social.instagram },
  ].map(({ name, Icon, url }) => ({
    name,
    Icon,
    url: isTodo(url) ? null : url,
    className: chipClass,
  })),
].filter(({ url }) => url !== null || showPlaceholders);

export default function ContactPage() {
  const locale = useLocale();
  const t = useTranslations("Contact");
  const nav = useTranslations("Nav");
  const pages = useTranslations("Pages");
  const mapQuery = encodeURIComponent(site.address.en);

  return (
    <>
      <PageBanner title={pages("contact.title")}>
        <Breadcrumb current={nav("contact")} />
      </PageBanner>

      <div className="page-container grid gap-x-9 gap-y-5 py-11 md:grid-cols-2 md:max-lg:gap-x-5">
        <Card className="p-4 xs:p-[1.375rem]">
          <h2 className="text-xl text-crimson-deep">{t("formTitle")}</h2>
          <ContactForm
            email={site.email}
            labels={{
              name: t("name"),
              reply: t("reply"),
              message: t("message"),
              send: t("send"),
              hint: t("sendHint"),
              opened: t("opened", { email: site.email }),
              // ContactForm fills in the name.
              subject: t("subject", { name: "{name}" }),
            }}
          />
        </Card>

        <div className="flex flex-col gap-[1.125rem]">
          <Card className="p-4 xs:p-[1.375rem]">
            <h2 className="text-xl text-crimson-deep">{t("officeTitle")}</h2>
            <address className="mt-3 grid gap-2 text-ink/85 not-italic">
              <p className={contactRow}>
                <LuMapPin
                  aria-hidden
                  className="mt-1 size-4 shrink-0 text-vermilion"
                />
                {site.address[locale]}
              </p>
              <div className={contactRow}>
                <LuPhone aria-hidden className={iconStyle} />
                <span className="sr-only">{t("phone")}:</span>
                <ul className="flex flex-wrap gap-x-5">
                  {site.phones.map(({ number }) => (
                    <li key={number}>
                      <a href={`tel:+91${number}`} className={textLink}>
                        {localizeDigits(number, locale)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className={contactRow}>
                <LuMail aria-hidden className={iconStyle} />
                <span className="sr-only">{t("email")}:</span>
                <a
                  href={`mailto:${site.email}`}
                  className={`min-w-0 wrap-anywhere ${textLink}`}
                >
                  {site.email}
                </a>
              </p>
            </address>
            {online.length > 0 && (
              <ul className="mt-4 flex flex-wrap items-center gap-2.5">
                {online.map(({ name, Icon, url, className }) => (
                  <li key={name}>
                    {url ? (
                      <a href={url} className={className}>
                        <Icon aria-hidden className="size-4" />
                        {name}
                      </a>
                    ) : (
                      // Development only, until the link is known.
                      <span className={className}>
                        <Icon aria-hidden className="size-4" />
                        {name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <div className="flex flex-1 flex-col">
            <iframe
              title={t("mapTitle")}
              src={`https://www.google.com/maps?q=${mapQuery}&hl=${locale}&output=embed`}
              loading="lazy"
              className="min-h-[15rem] w-full flex-1 rounded-xl bg-tan"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-2 gap-1.5 self-start font-semibold text-link ${textLink}`}
            >
              {t("openMap")}
              <LuExternalLink aria-hidden className="size-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
