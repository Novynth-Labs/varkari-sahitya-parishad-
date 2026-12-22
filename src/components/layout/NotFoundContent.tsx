import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/links";
import { PageBanner } from "./PageBanner";

export function NotFoundContent() {
  const t = useTranslations("NotFound");

  return (
    <>
      <PageBanner title={t("title")} />
      <div className="page-container py-16">
        <p>{t("body")}</p>
        <ButtonLink href="/" variant="crimson" className="mt-6">
          {t("home")}
        </ButtonLink>
      </div>
    </>
  );
}
