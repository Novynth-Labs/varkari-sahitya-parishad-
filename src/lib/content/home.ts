import "server-only";
import raw from "@content/home.json";
import { loadContent } from "./load";
import { homeSchema } from "./schemas";

export const home = loadContent("home.json", homeSchema, raw);
