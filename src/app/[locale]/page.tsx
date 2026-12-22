import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Hero } from "@/components/home/Hero";
import { SammelanGrid } from "@/components/home/SammelanGrid";
import { BoardGrid } from "@/components/ui/BoardGrid";
import { Card, TextCard } from "@/components/ui/Card";
import { ArrowLink, ButtonLink } from "@/components/ui/links";
import { contentIcons } from "@/components/ui/contentIcons";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/lib/content/home";
import { initiatives } from "@/lib/content/initiatives";
import { site } from "@/lib/content/site";
import { formatShortDate, localizeDigits } from "@/lib/numerals";
import { pagePaths } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("home");

export default function HomePage() {
  const locale = useLocale();
  const t = useTranslations("Home");
  const about = useTranslations("About");

  return (
    <>
      <Hero />

      <section className="bg-gold py-8 text-center text-ink">
        <figure className="page-container">
          <blockquote className="font-heading text-2xl leading-[1.45] whitespace-pre-line sm:text-[1.875rem]">
            {t("quote")}
          </blockquote>
          <figcaption className="mt-2 font-semibold text-crimson-darkest">
            — {t("quoteBy")}
          </figcaption>
        </figure>
      </section>

      <section className="page-container grid items-center gap-x-20 gap-y-10 py-12 sm:py-16 md:grid-cols-[1.15fr_1fr] md:max-lg:gap-x-10">
        <div>
          <SectionHeading eyebrow={t("aboutUs")} title={t("aboutTitle")} />
          <p className="mt-5 text-[1.0625rem]">
            {about("intro", {
              date: formatShortDate(site.establishedOn, locale),
            })}
          </p>
          <p className="mt-4 text-[1.0625rem] font-semibold text-crimson-deep">
            {t("aboutHighlight")}
          </p>
          <ButtonLink
            href={pagePaths.about}
            variant="crimson"
            className="mt-6"
          >
            {t("learnMore")}
          </ButtonLink>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4">
          {home.stats.map(({ value, label }) => (
            <li key={label.mr}>
              <Card className="grid h-full content-center px-3 py-7 text-center">
                <p className="font-numeral text-[2.375rem] leading-tight text-vermilion">
                  {localizeDigits(value, locale)}
                </p>
                <p className="mt-1 text-ink/85">{label[locale]}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="surface-dark bg-crimson-deep py-12 sm:py-16">
        <div className="page-container">
          <HeadingWithLink
            heading={
              <SectionHeading
                eyebrow={t("summitsEyebrow")}
                title={t("summitsTitle")}
                dark
              />
            }
            link={
              <ArrowLink
                href={`${pagePaths.events}?category=sammelan`}
                dark
              >
                {t("allSummits")}
              </ArrowLink>
            }
          />
          <SammelanGrid />
        </div>
      </section>

      <section id="initiatives" className="page-container py-12 sm:py-16">
        <SectionHeading
          eyebrow={t("initiativesEyebrow")}
          title={t("initiativesTitle")}
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {initiatives.map(({ id, icon, title, text }) => (
            <li key={id}>
              <TextCard
                title={title[locale]}
                icon={contentIcons[icon]}
                className="h-full"
              >
                {text[locale]}
              </TextCard>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-parchment-light py-12 sm:py-16">
        <div className="page-container">
          <SectionHeading
            eyebrow={t("boardEyebrow")}
            title={t("boardTitle")}
          />
          <div className="mt-8 mb-4">
            <BoardGrid />
          </div>
          <ArrowLink href={`${pagePaths.about}#committee`}>
            {t("fullBoard")}
          </ArrowLink>
        </div>
      </section>

      <section className="page-container py-12 sm:py-16">
        <HeadingWithLink
          heading={<SectionHeading title={t("momentsTitle")} />}
          link={
            <ArrowLink href={pagePaths.gallery}>{t("allPhotos")}</ArrowLink>
          }
        />
        <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-[2fr_1fr_1fr]">
          {home.moments.map(({ src, alt }, index) => (
            <li
              key={alt.mr}
              className={index === 0 ? "max-md:col-span-2 md:row-span-2" : ""}
            >
              <Photo
                src={src}
                alt={alt[locale]}
                sizes={
                  index === 0
                    ? "(min-width: 1920px) 33vw, (min-width: 1025px) 620px, 100vw"
                    : "(min-width: 1920px) 17vw, (min-width: 1025px) 310px, 50vw"
                }
                className={`rounded-xl ${index === 0 ? "h-56 sm:h-80 md:h-full" : "h-32 sm:h-[10.625rem]"}`}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function HeadingWithLink({
  heading,
  link,
}: {
  heading: ReactNode;
  link: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      {heading}
      {link}
    </div>
  );
}
