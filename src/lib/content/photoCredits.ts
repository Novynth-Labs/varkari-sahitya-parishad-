import "server-only";
import raw from "@content/photo-credits.json";
import { loadContent } from "./load";
import { photoCreditsSchema } from "./schemas";

export const photoCredits = loadContent(
  "photo-credits.json",
  photoCreditsSchema,
  raw,
);
