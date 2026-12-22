import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { NotFoundContent } from "@/components/layout/NotFoundContent";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NotFound");
  return { title: t("title"), robots: { index: false } };
}

/**
 * Every URL that matches no page. It does not call notFound(), because Next.js
 * then sends an empty document that needs JavaScript to show anything. The
 * HTTP status is therefore 200, and noindex keeps these URLs out of search.
 */
export default function UnknownPage() {
  return <NotFoundContent />;
}
