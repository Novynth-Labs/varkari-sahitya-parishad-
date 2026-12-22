import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/links";
import { PatakaFlag } from "@/components/ui/PatakaFlag";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/lib/content/photos";
import { site } from "@/lib/content/site";
import { pagePaths } from "@/lib/pages";

export function Hero() {
  const locale = useLocale();
  const t = useTranslations("Home");
  const pages = useTranslations("Pages");

  return (
    <section className="surface-dark relative overflow-hidden bg-crimson bg-glow-banner text-white [--glow-at:75%_45%] max-lg:[--glow-at:100%_100%]">
      <Waves />
      <div className="page-container relative grid items-center gap-10 py-10 sm:py-14 md:grid-cols-[1fr_auto] lg:min-h-[35rem] lg:gap-12">
        <div>
          <p className="flex items-center gap-2.5 text-[0.9375rem] font-semibold text-gold">
            <PatakaFlag />
            {t("heroEyebrow")}
          </p>
          <h1 className="mt-3 max-w-[38.75rem] text-[2.125rem] leading-[1.25] xs:text-[2.5rem] sm:text-[3rem] lg:text-[3.5rem] xl:text-[4rem]">
            {site.name[locale]}
          </h1>
          <p className="mt-6 max-w-[30rem] text-lg leading-[1.7] text-parchment sm:text-xl">
            {pages("home.description")}
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <ButtonLink
              href={`${pagePaths.events}?category=sammelan`}
              variant="gold"
            >
              {t("viewSummits")}
            </ButtonLink>
            <ButtonLink href={pagePaths.about} variant="outline">
              {t("aboutUs")}
            </ButtonLink>
          </div>
        </div>
        {/* The radius is half the width. rounded-t-full would flatten the
            bottom corners. */}
        <div className="mx-auto w-(--arch) rounded-t-[calc(var(--arch)/2)] rounded-b-lg border-2 border-gold p-2.5 [--arch:min(17.5rem,100%)] md:[--arch:16rem] lg:mr-[4.125rem] lg:[--arch:21.125rem]">
          <Photo
            src={photos.hero.src}
            alt={photos.hero.alt[locale]}
            sizes="(min-width: 1920px) 17vw, 316px"
            eager
            className="aspect-[314/420] rounded-t-[calc(var(--arch)/2-0.75rem)] rounded-b-sm"
            placeholderClassName="bg-crimson-dim text-parchment"
          />
        </div>
      </div>
    </section>
  );
}

/** The thin flowing lines behind the hero. They fade out behind the text. */
function Waves() {
  return (
    <svg
      viewBox="0 0 1400 613"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className="absolute inset-0 size-full fill-none stroke-saffron/40 stroke-2 [mask-image:linear-gradient(to_right,transparent_10%,black_65%)]"
    >
      <path d="M0 122C130 72 220 165 340 160S560 18 745 18 985 100 1060 230 1230 490 1340 490s60-70 60-92" />
      <path d="M0 434c50-60 130-72 200-50s150 66 230 62c190-10 250-294 450-294 160 0 200 130 280 230s130 150 195 151c30 0 45-30 45-50" />
      <path d="M0 493c60-66 150-72 230-42s140 50 210 48c210-5 290-279 440-279 150 0 220 80 290 170s130 144 180 144c35 0 50-40 50-60" />
    </svg>
  );
}
