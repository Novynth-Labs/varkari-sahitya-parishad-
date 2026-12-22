import { useLocale, useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { LuCalendarDays, LuMapPin } from "react-icons/lu";
import { FilterChips } from "@/components/filter/FilterChips";
import { FilteredList } from "@/components/filter/FilteredList";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card } from "@/components/ui/Card";
import { ContentText } from "@/components/ui/ContentText";
import { Photo } from "@/components/ui/Photo";
import { PageHeading } from "@/components/ui/SectionHeading";
import { events } from "@/lib/content/events";
import { localize } from "@/lib/content/localize";
import { sammelans } from "@/lib/content/sammelans";
import { eventCategories } from "@/lib/content/schemas";
import { isTodo, showPlaceholders } from "@/lib/content/todo";
import { formatPartialDate } from "@/lib/numerals";
import { pageMetadata } from "@/lib/seo";
import { getToday } from "@/lib/today";

export const generateMetadata = () => pageMetadata("events");

type EventItem = {
  id: string;
  title: string;
  date: string;
  place?: string;
  category?: (typeof eventCategories)[number];
  photo?: string;
};

export default async function EventsPage() {
  const locale = await getLocale();
  const t = await getTranslations("Events");
  const nav = await getTranslations("Nav");
  const pages = await getTranslations("Pages");
  const today = await getToday();

  const all: EventItem[] = [
    ...sammelans.map(({ number, place, date, photo }) => ({
      id: `sammelan-${number}`,
      title: t("sammelanTitle", { number }),
      date,
      place: place[locale],
      category: "sammelan" as const,
      photo,
    })),
    ...events.map((event) => ({
      ...event,
      title: localize(event.title, locale),
      place: event.place && localize(event.place, locale),
    })),
  ];

  // "2025-11" is compared with this month and "2025" with this year, so an
  // event only becomes past when all of that period is over.
  const isPast = ({ date }: EventItem) =>
    !isTodo(date) && date < today.slice(0, date.length);

  const upcoming = all
    .filter((event) => !isPast(event))
    // Drafts with no name or date yet are for editors only.
    .filter(
      ({ title, date }) =>
        showPlaceholders || (!isTodo(title) && !isTodo(date)),
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  // Newest first. "2025" without a month counts as the end of that year.
  const sortKey = ({ date }: EventItem) => date.padEnd(10, "~");
  const past = all
    .filter(isPast)
    .sort((a, b) => (sortKey(a) < sortKey(b) ? 1 : -1));
  // Without a filter only the latest sammelan is listed, not all of them.
  const latestSammelan = past.find(({ category }) => category === "sammelan");

  return (
    <>
      <PageBanner title={pages("events.title")}>
        <Breadcrumb current={nav("events")} />
      </PageBanner>

      <div className="page-container py-11">
        <FilterChips
          param="category"
          label={t("filterLabel")}
          options={(
            ["all", "upcoming", "past", ...eventCategories] as const
          ).map((value) => ({ value, label: t(value) }))}
        />
        <div className="mt-6 grid items-start gap-x-9 gap-y-10 md:grid-cols-2 md:max-lg:gap-x-5">
          <FilteredList
            param="category"
            defaultTag="all"
            hiddenFor={["past"]}
            heading={
              <PageHeading className="mb-5">{t("upcomingTitle")}</PageHeading>
            }
            empty={t("upcomingEmpty")}
            className="grid gap-3.5"
            items={upcoming.map((event) => ({
              id: event.id,
              tags: ["all", "upcoming", event.category ?? ""],
              content: <EventCard event={event} upcoming />,
            }))}
          />
          <FilteredList
            param="category"
            defaultTag="all"
            hiddenFor={["upcoming"]}
            heading={
              <PageHeading className="mb-5">{t("pastTitle")}</PageHeading>
            }
            empty={t("pastEmpty")}
            className="grid gap-3.5"
            items={past.map((event) => ({
              id: event.id,
              tags: [
                "past",
                event.category ?? "",
                ...(event.category !== "sammelan" || event === latestSammelan
                  ? ["all"]
                  : []),
              ],
              content: <EventCard event={event} />,
            }))}
          />
        </div>
      </div>
    </>
  );
}

const iconStyle = "mt-1 size-4 shrink-0 text-vermilion";

function EventCard({
  event: { title, date, place, category, photo },
  upcoming = false,
}: {
  event: EventItem;
  upcoming?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations("Events");
  const common = useTranslations("Common");
  const dateText = isTodo(date) ? date : formatPartialDate(date, locale);

  return (
    <Card className="flex h-full items-center gap-4 p-4 xs:p-5 lg:p-[1.375rem]">
      {upcoming && (
        <p className="grid min-h-[4.625rem] w-[5.75rem] shrink-0 place-items-center rounded-lg bg-crimson px-1.5 py-2 text-center text-[0.9375rem] leading-tight font-semibold text-white">
          <ContentText>{dateText}</ContentText>
        </p>
      )}
      {!upcoming && photo && (
        <Photo
          src={photo}
          alt=""
          label={common("photo")}
          sizes="(min-width: 1920px) 5vw, 84px"
          className="h-[4.625rem] w-[5.25rem] shrink-0 rounded-lg"
        />
      )}
      <div className="min-w-0">
        <h3 className="text-lg leading-snug text-crimson-deep">
          <ContentText>{title}</ContentText>
        </h3>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-ink/85">
          {place && (
            <p className="flex gap-1.5">
              <LuMapPin aria-hidden className={iconStyle} />
              <ContentText>{place}</ContentText>
            </p>
          )}
          {/* Upcoming events show the date in the red box. */}
          {!upcoming && (
            <p className="flex gap-1.5">
              <LuCalendarDays aria-hidden className={iconStyle} />
              {dateText}
            </p>
          )}
          {upcoming && category && (
            <p className="font-semibold">{t(category)}</p>
          )}
        </div>
      </div>
    </Card>
  );
}
