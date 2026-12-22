import "server-only";
import raw from "@content/teachings.json";
import { loadContent } from "./load";
import { teachingsSchema } from "./schemas";

export const teachings = loadContent("teachings.json", teachingsSchema, raw);
