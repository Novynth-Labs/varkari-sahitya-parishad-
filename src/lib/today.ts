import { cacheLife } from "next/cache";

/**
 * Today in India as "2026-01-31". Cached, so pages that use it stay static and
 * are refreshed about once an hour.
 */
export async function getToday(): Promise<string> {
  "use cache";
  cacheLife("hours");
  // The en-CA date format is YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
    new Date(),
  );
}
