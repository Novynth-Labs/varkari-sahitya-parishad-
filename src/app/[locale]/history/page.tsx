import { useLocale, useTranslations } from "next-intl";
import { LuLandmark } from "react-icons/lu";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { TextCard } from "@/components/ui/Card";
import { ContentText } from "@/components/ui/ContentText";
import { Photo } from "@/components/ui/Photo";
import { PageHeading } from "@/components/ui/SectionHeading";
import { history } from "@/lib/content/history";
import { localize } from "@/lib/content/localize";
import { photos } from "@/lib/content/photos";
import { formatPartialDate, formatShortDate } from "@/lib/numerals";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("history");

export default function HistoryPage() {
  const locale = useLocale();
  const t = useTranslations("History");
  const nav = useTranslations("Nav");
  const pages = useTranslations("Pages");

  return (
    <>
      <PageBanner title={pages("history.title")}>
        <Breadcrumb current={nav("history")} />
      </PageBanner>

      <div className="page-container grid gap-x-14 gap-y-12 py-11 md:grid-cols-2 md:max-lg:gap-x-9">
        <section>
          <PageHeading flag>{t("originTitle")}</PageHeading>
          <p className="mt-4 text-[1.0625rem] whitespace-pre-line">
            <ContentText>{localize(history.origin, locale)}</ContentText>
          </p>
          <Photo
            src={photos.history.src}
            alt={photos.history.alt[locale]}
            sizes="(min-width: 1920px) 32vw, (min-width: 769px) 50vw, 100vw"
            eager
            className="mt-4 aspect-[1600/783] rounded-xl"
          />
          <TextCard
            title={t("pandharpurTitle")}
            icon={LuLandmark}
            className="mt-5 whitespace-pre-line"
          >
            <ContentText>{localize(history.pandharpur, locale)}</ContentText>
          </TextCard>
        </section>

        <section>
          <PageHeading>{t("timelineTitle")}</PageHeading>
          <ol className="mt-4 border-l-4 border-saffron">
            {history.timeline.map(({ date, event }) => (
              <li key={date} className="relative pb-6 pl-[1.375rem] text-[1.0625rem]">
                <span
                  aria-hidden
                  className="absolute top-1 left-[calc(-0.6875rem-2px)] size-[1.375rem] rounded-full border-[3px] border-parchment bg-vermilion"
                />
                <p className="font-semibold text-link">
                  {date.length === 10
                    ? formatShortDate(date, locale)
                    : formatPartialDate(date, locale)}
                </p>
                <p>{event[locale]}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
