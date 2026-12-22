import { useLocale, useTranslations } from "next-intl";
import { FilterChips } from "@/components/filter/FilterChips";
import { FilteredList } from "@/components/filter/FilteredList";
import { SearchField } from "@/components/filter/SearchField";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { Card } from "@/components/ui/Card";
import { ContentText } from "@/components/ui/ContentText";
import { abhang } from "@/lib/content/abhang";
import { localize } from "@/lib/content/localize";
import { saints } from "@/lib/content/saints";
import { isTodo, showPlaceholders } from "@/lib/content/todo";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("abhang");

type Abhang = (typeof abhang.items)[number];

// The schema has already checked that every saint in abhang.json exists.
const findSaint = (slug: string) => saints.find((s) => s.slug === slug)!;

export default function AbhangPage() {
  const locale = useLocale();
  const t = useTranslations("Abhang");
  const nav = useTranslations("Nav");
  const pages = useTranslations("Pages");

  return (
    <>
      <PageBanner
        title={pages("abhang.title")}
        below={
          <SearchField
            label={t("searchLabel")}
            placeholder={t("searchPlaceholder")}
          />
        }
      >
        <Breadcrumb current={nav("abhang")} />
      </PageBanner>

      <div className="page-container grid items-start gap-x-9 gap-y-7 py-11 lg:grid-cols-[15rem_1fr]">
        <div>
          <h2 className="mb-3 text-xl text-crimson-deep">{t("bySaint")}</h2>
          <FilterChips
            param="saint"
            label={t("bySaint")}
            vertical
            options={[
              { value: "all", label: t("all") },
              ...abhang.filterSaints.map((slug) => ({
                value: slug,
                label: findSaint(slug).shortName[locale],
              })),
            ]}
          />
        </div>
        <FilteredList
          param="saint"
          defaultTag="all"
          empty={t("empty")}
          className="grid gap-5"
          items={abhang.items.map((item) => ({
            id: item.id,
            tags: ["all", item.saint],
            search: searchText(item),
            content: <AbhangCard item={item} />,
          }))}
        />
      </div>
    </>
  );
}

/** First line and saint in both languages, and the verse once it is there. */
function searchText({ title, text, saint }: Abhang): string {
  const { name } = findSaint(saint);
  const verse = localize(text, "mr");
  return [
    title.mr,
    title.en,
    name.mr,
    name.en,
    isTodo(verse) ? "" : verse,
  ].join(" ");
}

function AbhangCard({ item }: { item: Abhang }) {
  const locale = useLocale();
  const t = useTranslations("Abhang");
  const verse = localize(item.text, "mr");
  const hasAudio = item.audio !== undefined && !isTodo(item.audio);

  return (
    <Card
      id={item.id}
      className="scroll-mt-6 p-6 target:outline-3 target:outline-gold"
    >
      <p className="text-[0.9375rem] font-semibold text-link">
        {findSaint(item.saint).name[locale]}
      </p>
      {/* The verse is always in Marathi. English adds it in Latin letters. */}
      <h2 lang="mr" className="text-[1.375rem] leading-normal text-crimson-deep">
        {item.title.mr}
      </h2>
      {locale !== "mr" && <p className="italic">{item.title.en}</p>}
      {!isTodo(verse) && (
        <p lang="mr" className="mt-2 text-[1.0625rem] whitespace-pre-line">
          {verse}
        </p>
      )}
      <p className="mt-2 whitespace-pre-line text-ink/85">
        <strong className="font-semibold">{t("meaning")}:</strong>{" "}
        <ContentText>{localize(item.meaning, locale)}</ContentText>
      </p>
      {(hasAudio || (item.audio && showPlaceholders)) && (
        <AudioPlayer
          src={hasAudio ? item.audio : undefined}
          title={item.title[locale]}
          labels={{
            play: t("play"),
            pause: t("pause"),
            seek: t("seek"),
            error: t("audioError"),
          }}
        />
      )}
    </Card>
  );
}
