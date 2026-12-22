import "server-only";
import raw from "@content/site.json";
import { loadContent } from "./load";
import { siteSchema } from "./schemas";

export const site = loadContent("site.json", siteSchema, raw);
