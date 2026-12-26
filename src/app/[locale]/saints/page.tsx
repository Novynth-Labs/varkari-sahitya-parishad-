import { useLocale, useTranslations } from "next-intl";
import { LuArrowRight } from "react-icons/lu";
import { FilterChips } from "@/components/filter/FilterChips";
import { FilteredList } from "@/components/filter/FilteredList";
import { SearchField } from "@/components/filter/SearchField";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card } from "@/components/ui/Card";
import { ContentText } from "@/components/ui/ContentText";
import { Photo } from "@/components/ui/Photo";
import { Link } from "@/i18n/navigation";
import { localize } from "@/lib/content/localize";
import { saints } from "@/lib/content/saints";
import { saintCategories, type Saint } from "@/lib/content/schemas";
import { pagePaths } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("saints");

export default function SaintsPage() {
  const t = useTranslations("Saints");
  const nav = useTranslations("Nav");
  const pages = useTranslations("Pages");

  return (
    <>
      <PageBanner
        title={pages("saints.title")}
        below={
          <SearchField
            label={t("searchLabel")}
            placeholder={t("searchPlaceholder")}
          />
        }
      >
        <Breadcrumb current={nav("saints")} />
      </PageBanner>

      <div className="page-container py-11">
        <FilterChips
          param="category"
          label={t("filterLabel")}
          options={[
            { value: "all", label: t("all") },
            ...saintCategories.map((value) => ({ value, label: t(value) })),
          ]}
        />
        <div className="mt-6">
          <FilteredList
            param="category"
            defaultTag="all"
            empty={t("empty")}
            className="grid gap-3 xs:grid-cols-2 sm:gap-5 md:grid-cols-4 md:max-lg:gap-4"
            items={saints.map((saint, index) => ({
              id: saint.slug,
              tags: ["all", saint.category],
              // Both languages, so "Tukaram" also works on the Marathi page.
              search: `${saint.name.mr} ${saint.name.en}`,
              content: <SaintCard saint={saint} eager={index < 4} />,
            }))}
          />
        </div>
      </div>
    </>
  );
}

function SaintCard({ saint, eager }: { saint: Saint; eager: boolean }) {
  const locale = useLocale();
  const t = useTranslations("Common");

  return (
    <Card className="group relative h-full overflow-hidden">
      <Photo
        src={saint.photo}
        alt=""
        label={saint.shortName[locale]}
        sizes="(min-width: 1920px) 16vw, (min-width: 769px) 25vw, (min-width: 360px) 50vw, 100vw"
        portrait
        eager={eager}
        className="aspect-square sm:max-md:aspect-[4/3]"
      />
      <div className="px-3 pt-3 pb-4 sm:px-4 sm:pt-4 sm:pb-5">
        <h2 className="text-lg leading-snug text-crimson-deep">
          {/* The link covers the whole card. */}
          <Link
            href={`${pagePaths.saints}/${saint.slug}`}
            prefetch={true}
            className="after:absolute after:inset-0"
          >
            {saint.name[locale]}
          </Link>
        </h2>
        <p className="mt-1 text-ink/85">
          <ContentText>{localize(saint.intro, locale)}</ContentText>
        </p>
        <p
          aria-hidden
          className="mt-1 flex items-center gap-1.5 text-link underline-offset-4 group-hover:underline"
        >
          {t("readMore")}
          <LuArrowRight className="size-4 shrink-0" />
        </p>
      </div>
    </Card>
  );
}
