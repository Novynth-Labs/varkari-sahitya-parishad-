import { useTranslations } from "next-intl";
import { isTodo, todoLabel } from "@/lib/content/todo";

/**
 * Prints text that may still be a "TODO: ..." placeholder. Development shows
 * [the label]. Visitors see "माहिती लवकरच".
 */
export function ContentText({ children }: { children: string }) {
  const t = useTranslations("Common");
  if (!isTodo(children)) return children;
  return process.env.NODE_ENV === "development"
    ? `[${todoLabel(children)}]`
    : t("comingSoon");
}
