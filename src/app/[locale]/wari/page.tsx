import { useLocale, useTranslations } from "next-intl";
import type { IconType } from "react-icons";
import { LuFlag, LuHandCoins, LuSunrise } from "react-icons/lu";
import { FilterChips } from "@/components/filter/FilterChips";
import { FilteredList, type FilterItem } from "@/components/filter/FilteredList";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card, TextCard } from "@/components/ui/Card";
import { ContentText } from "@/components/ui/ContentText";
import { MediaTile } from "@/components/ui/MediaTile";
import { Photo } from "@/components/ui/Photo";
import { PageHeading } from "@/components/ui/SectionHeading";
import { RouteMap } from "@/components/wari/RouteMap";
import { initiatives } from "@/lib/content/initiatives";
import { localize } from "@/lib/content/localize";
import { wari } from "@/lib/content/wari";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("wari");

const topics = ["ashadhi", "kartiki", "dindi"] as const;

export default function WariPage() {
  const locale = useLocale();
  const t = useTranslations("Wari");
  const breadcrumb = useTranslations("Breadcrumb");
  const pages = useTranslations("Pages");

  const textItem = (
    topic: (typeof topics)[number],
    id: string,
    icon: IconType,
    title: string,
    text: string,
  ): FilterItem => ({
    id,
    tags: [topic],
    content: (
      <TextCard
        title={title}
        icon={icon}
        headingLevel="h2"
        className="h-full whitespace-pre-line"
      >
        <ContentText>{text}</ContentText>
      </TextCard>
    ),
  });

  const items: FilterItem[] = [
    ...wari.palkhis.map(({ id, title, text, photo }) => ({
      id,
      tags: ["ashadhi"],
      content: (
        <Card className="flex h-full items-center gap-4 p-4 xs:p-5 lg:gap-[1.125rem] lg:p-[1.375rem]">
          <Photo
            src={photo}
            alt=""
            label={t("palkhi")}
            sizes="(min-width: 1920px) 7vw, 120px"
            eager
            className="h-[6.875rem] w-[5.5rem] shrink-0 rounded-xl xs:h-[8.125rem] xs:w-[6.5rem] lg:h-[9.375rem] lg:w-[7.5rem]"
          />
          <div className="min-w-0">
            <h2 className="text-xl text-crimson-deep">{title[locale]}</h2>
            <p className="mt-2 text-ink/85">{text[locale]}</p>
          </div>
        </Card>
      ),
    })),
    textItem(
      "kartiki",
      "kartiki",
      LuSunrise,
      t("kartiki"),
      localize(wari.kartiki, locale),
    ),
    textItem(
      "dindi",
      "dindi",
      LuFlag,
      t("dindi"),
      localize(wari.dindi, locale),
    ),
    // The honorarium for dindis is one of the initiatives. Repeat it here.
    ...initiatives
      .filter(({ id }) => id === "dindi-mandhan")
      .map(({ id, title, text }) =>
        textItem("dindi", id, LuHandCoins, title[locale], text[locale]),
      ),
  ];

  return (
    <>
      <PageBanner title={pages("wari.title")}>
        <Breadcrumb current={breadcrumb("wari")} />
      </PageBanner>

      <div className="page-container py-11">
        <FilterChips
          param="topic"
          label={t("filterLabel")}
          options={topics.map((value) => ({ value, label: t(value) }))}
        />
        <div className="mt-6">
          <FilteredList
            param="topic"
            defaultTag={topics[0]}
            empty=""
            className="grid gap-x-5 gap-y-5 md:grid-cols-2 lg:gap-x-9"
            items={items}
          />
        </div>

        <section className="mt-9">
          <PageHeading className="mb-5">{t("routeTitle")}</PageHeading>
          <RouteMap route={wari.route} />
        </section>

        <section className="mt-8">
          <PageHeading className="mb-5">{t("mediaTitle")}</PageHeading>
          <ul className="grid gap-4 sm:grid-cols-3 lg:gap-5">
            {wari.media.map((item) => (
              <li key={item.id}>
                <MediaTile
                  item={item}
                  sizes="(min-width: 641px) 33vw, 100vw"
                  className="h-48 sm:h-[9.375rem] lg:h-56"
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
