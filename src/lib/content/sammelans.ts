import "server-only";
import raw from "@content/sammelans.json";
import { loadContent } from "./load";
import { sammelansSchema } from "./schemas";

export const sammelans = loadContent("sammelans.json", sammelansSchema, raw);
