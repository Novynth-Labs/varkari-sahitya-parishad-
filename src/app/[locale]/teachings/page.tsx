import { useLocale, useTranslations } from "next-intl";
import { LuQuote } from "react-icons/lu";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageBanner } from "@/components/layout/PageBanner";
import { TextCard } from "@/components/ui/Card";
import { contentIcons } from "@/components/ui/contentIcons";
import { ContentText } from "@/components/ui/ContentText";
import { localize } from "@/lib/content/localize";
import { teachings } from "@/lib/content/teachings";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("teachings");

export default function TeachingsPage() {
  const locale = useLocale();
  const nav = useTranslations("Nav");
  const pages = useTranslations("Pages");
  const { topics, quote } = teachings;

  return (
    <>
      <PageBanner title={pages("teachings.title")}>
        <Breadcrumb current={nav("teachings")} />
      </PageBanner>

      <ul className="page-container grid gap-4 py-11 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map(({ id, icon, title, text }) => (
          <li key={id}>
            <TextCard
              title={title[locale]}
              icon={contentIcons[icon]}
              headingLevel="h2"
              className="h-full"
            >
              <ContentText>{localize(text, locale)}</ContentText>
            </TextCard>
          </li>
        ))}
        <li>
          <TextCard
            title={quote.line[locale]}
            icon={LuQuote}
            headingLevel="h2"
            tone="crimson"
            className="h-full"
          >
            {quote.text[locale]}
          </TextCard>
        </li>
      </ul>
    </>
  );
}
