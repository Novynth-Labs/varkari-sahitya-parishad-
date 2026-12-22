import "server-only";
import raw from "@content/initiatives.json";
import { loadContent } from "./load";
import { initiativesSchema } from "./schemas";

export const initiatives = loadContent("initiatives.json", initiativesSchema, raw);
