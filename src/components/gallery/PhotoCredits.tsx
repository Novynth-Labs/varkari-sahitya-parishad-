import { useTranslations } from "next-intl";
import { PageHeading } from "@/components/ui/SectionHeading";
import { photoCredits } from "@/lib/content/photoCredits";

const link = "underline underline-offset-4 wrap-anywhere hover:text-crimson";

/**
 * Photographers and licences of the photos taken from the web. Most of the
 * licences require this list, so an entry stays for as long as its photo does.
 */
export function PhotoCredits() {
  const t = useTranslations("Gallery");
  if (photoCredits.length === 0) return null;

  return (
    <section id="credits" className="mt-12 scroll-mt-6">
      <PageHeading>{t("creditsTitle")}</PageHeading>
      <p className="mt-2 text-ink/85">{t("creditsText")}</p>
      <ul className="mt-4 gap-x-9 text-sm sm:columns-2 lg:columns-3">
        {photoCredits.map(({ file, title, author, license, source }) => (
          <li key={file} className="break-inside-avoid pb-2.5">
            {/* Titles and names are kept as the photographer wrote them. */}
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              {title}
              <span className="sr-only"> ({t("newTab")})</span>
            </a>
            <br />
            {author},{" "}
            {license.url ? (
              <a
                href={license.url}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {license.name}
                <span className="sr-only"> ({t("newTab")})</span>
              </a>
            ) : (
              license.name
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
