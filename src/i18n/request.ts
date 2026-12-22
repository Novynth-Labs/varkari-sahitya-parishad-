import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { messages } from "./messages";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale: override }) => {
  // Route handlers have no root params, so they must pass a locale:
  // getTranslations({ locale, namespace }).
  const requested = override ?? (await rootLocale());
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return { locale, messages: messages[locale], timeZone: "Asia/Kolkata" };
});
