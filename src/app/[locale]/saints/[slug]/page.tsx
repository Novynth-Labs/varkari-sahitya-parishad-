import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCalendarDays,
  LuLandmark,
  LuMapPin,
  LuUsers,
} from "react-icons/lu";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { PageBanner } from "@/components/layout/PageBanner";
import { Card, TextCard } from "@/components/ui/Card";
import { chipClass } from "@/components/ui/chip";
import { ContentText } from "@/components/ui/ContentText";
import { ArrowLink } from "@/components/ui/links";
import { Photo } from "@/components/ui/Photo";
import { PageHeading } from "@/components/ui/SectionHeading";
import { Link } from "@/i18n/navigation";
import { abhang } from "@/lib/content/abhang";
import { localize } from "@/lib/content/localize";
import { saints } from "@/lib/content/saints";
import type { Saint } from "@/lib/content/schemas";
import { pagePaths } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";

type Props = PageProps<"/[locale]/saints/[slug]">;

const facts = [
  { field: "birth", Icon: LuCalendarDays },
  { field: "birthplace", Icon: LuMapPin },
  { field: "family", Icon: LuUsers },
  { field: "samadhi", Icon: LuLandmark },
] as const;

export function generateStaticParams() {
  return saints.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const saint = saints.find((s) => s.slug === slug);
  if (!saint) {
    const t = await getTranslations("NotFound");
    return { title: t("title"), robots: { index: false } };
  }

  const locale = await getLocale();
  const t = await getTranslations("Saints");
  const name = saint.name[locale];
  return buildMetadata({
    path: `${pagePaths.saints}/${slug}`,
    title: name,
    description: t("description", { name }),
  });
}

export default function SaintPage({ params }: Props) {
  return (
    // All saints share one prefetched shell, so the part that depends on the
    // URL sits behind this fallback. The built HTML has the full page.
    <Suspense fallback={<SaintFallback />}>
      {params.then(({ slug }) => {
        const index = saints.findIndex((saint) => saint.slug === slug);
        // Not notFound(), for the reason given in [...rest]/page.tsx.
        return index === -1 ? (
          <NotFoundContent />
        ) : (
          <SaintDetails
            saint={saints[index]}
            previous={saints[index - 1]}
            next={saints[index + 1]}
          />
        );
      })}
    </Suspense>
  );
}

function SaintFallback() {
  return (
    <div className="min-h-dvh">
      <div className="h-[10.25rem] bg-crimson bg-glow-banner max-lg:[--glow-at:100%_100%]" />
    </div>
  );
}

function SaintDetails({
  saint,
  previous,
  next,
}: {
  saint: Saint;
  previous?: Saint;
  next?: Saint;
}) {
  const locale = useLocale();
  const t = useTranslations("Saints");
  const nav = useTranslations("Nav");
  const famous = abhang.items.find((item) => item.saint === saint.slug);

  return (
    <>
      <PageBanner title={saint.name[locale]}>
        <Breadcrumb
          parents={[{ label: nav("saints"), href: pagePaths.saints }]}
          current={saint.name[locale]}
        />
      </PageBanner>

      <div className="page-container grid gap-x-11 gap-y-9 py-11 md:grid-cols-[15rem_1fr] md:max-lg:gap-x-9 lg:grid-cols-[20rem_1fr]">
        <aside className="grid content-start gap-4 sm:max-md:grid-cols-2">
          <Photo
            src={saint.photo}
            alt={saint.name[locale]}
            label={t("photo")}
            sizes="(min-width: 1920px) 17vw, (min-width: 641px) 320px, 100vw"
            eager
            portrait
            className="aspect-[4/5] rounded-xl"
          />
          <Card className="p-5 lg:p-6">
            <h2 className="text-xl text-crimson-deep">{t("factsTitle")}</h2>
            <dl className="mt-3 grid gap-2 text-ink/85">
              {facts.map(({ field, Icon }) => (
                <div key={field} className="flex gap-2.5">
                  <Icon
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-vermilion"
                  />
                  <div>
                    <dt className="inline">{t(field)}: </dt>
                    <dd className="inline">
                      <ContentText>{localize(saint[field], locale)}</ContentText>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Card>
        </aside>

        <div>
          <section>
            <PageHeading>{t("biography")}</PageHeading>
            <p className="mt-4 text-[1.0625rem] whitespace-pre-line">
              <ContentText>{localize(saint.biography, locale)}</ContentText>
            </p>
            <div className="mt-5 grid gap-[1.125rem] sm:max-md:grid-cols-2 lg:grid-cols-2">
              {(
                [
                  "familyBackground",
                  "spiritualJourney",
                  "contribution",
                  "samadhiInfo",
                ] as const
              ).map((field) => (
                <TextCard key={field} title={t(field)}>
                  <ContentText>{localize(saint[field], locale)}</ContentText>
                </TextCard>
              ))}
            </div>
          </section>

          {famous && (
            <section className="surface-dark mt-[1.375rem] rounded-xl bg-crimson px-6 py-5 text-parchment-card">
              <h2 className="font-body text-[0.9375rem] font-semibold text-gold">
                {t("famousAbhang")}
              </h2>
              <p lang="mr" className="font-heading text-2xl leading-normal">
                {famous.title.mr}
              </p>
              {locale !== "mr" && <p className="italic">{famous.title.en}</p>}
              <p className="mt-1 whitespace-pre-line">
                <ContentText>{localize(famous.meaning, locale)}</ContentText>
              </p>
              <ArrowLink href={`${pagePaths.abhang}#${famous.id}`} dark>
                {t("fullAbhang")}
              </ArrowLink>
            </section>
          )}

          <section className="mt-5">
            <PageHeading>{t("teaching")}</PageHeading>
            <p className="mt-3 text-[1.0625rem] whitespace-pre-line">
              <ContentText>{localize(saint.teaching, locale)}</ContentText>
            </p>
          </section>

          <nav
            aria-label={t("navLabel")}
            className="mt-7 flex flex-wrap justify-between gap-3"
          >
            {previous && (
              <Link
                href={`${pagePaths.saints}/${previous.slug}`}
                prefetch={true}
                className={chipClass}
              >
                <LuArrowLeft aria-hidden className="size-4" />
                {t("previous")}
                <span className="sr-only">: {previous.name[locale]}</span>
              </Link>
            )}
            {next && (
              <Link
                href={`${pagePaths.saints}/${next.slug}`}
                prefetch={true}
                className={`ml-auto ${chipClass}`}
              >
                {t("next")}
                <span className="sr-only">: {next.name[locale]}</span>
                <LuArrowRight aria-hidden className="size-4" />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
