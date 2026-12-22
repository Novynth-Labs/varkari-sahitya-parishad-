import { useLocale, useTranslations } from "next-intl";
import { LuEye, LuListChecks, LuTarget } from "react-icons/lu";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { BoardGrid } from "@/components/ui/BoardGrid";
import { TextCard } from "@/components/ui/Card";
import { chipClass } from "@/components/ui/chip";
import { Photo } from "@/components/ui/Photo";
import { PageHeading } from "@/components/ui/SectionHeading";
import { Link } from "@/i18n/navigation";
import { initiatives } from "@/lib/content/initiatives";
import { photos } from "@/lib/content/photos";
import { site } from "@/lib/content/site";
import { formatShortDate } from "@/lib/numerals";
import { pagePaths } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("about");

export default function AboutPage() {
  const locale = useLocale();
  const t = useTranslations("About");
  const nav = useTranslations("Nav");
  const pages = useTranslations("Pages");

  return (
    <>
      <PageBanner title={pages("about.title")}>
        <Breadcrumb current={nav("about")} />
      </PageBanner>

      <div className="page-container py-11">
        <section className="grid items-center gap-x-9 gap-y-6 md:grid-cols-2">
          <div>
            <PageHeading flag>{t("introTitle")}</PageHeading>
            <p className="mt-4 text-[1.0625rem]">
              {t("intro", {
                date: formatShortDate(site.establishedOn, locale),
              })}
            </p>
          </div>
          <Photo
            src={photos.about.src}
            alt={photos.about.alt[locale]}
            sizes="(min-width: 1920px) 32vw, (min-width: 769px) 50vw, 100vw"
            eager
            className="h-60 rounded-xl sm:max-md:h-80"
          />
        </section>

        <section className="mt-9 grid gap-4 md:grid-cols-3 lg:gap-5">
          <TextCard title={t("missionTitle")} icon={LuTarget} headingLevel="h2">
            {t("missionText")}
          </TextCard>
          <TextCard title={t("visionTitle")} icon={LuEye} headingLevel="h2">
            {t("visionText")}
          </TextCard>
          <TextCard
            title={t("objectivesTitle")}
            icon={LuListChecks}
            headingLevel="h2"
          >
            {t("objectivesText")}
          </TextCard>
        </section>

        <section id="committee" className="scroll-mt-6 pt-9">
          <PageHeading className="mb-5">{t("committeeTitle")}</PageHeading>
          <BoardGrid />
        </section>

        <nav aria-label={t("initiativesLabel")} className="mt-8">
          <ul className="flex flex-wrap gap-2.5">
            <li>
              <Link
                href={`${pagePaths.events}?category=sammelan`}
                className={chipClass}
              >
                {t("summits")}
              </Link>
            </li>
            {initiatives.map(({ id, title, shortTitle = title }) => (
              <li key={id}>
                <Link href="/#initiatives" className={chipClass}>
                  {shortTitle[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
