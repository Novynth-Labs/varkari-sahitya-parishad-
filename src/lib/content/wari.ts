import "server-only";
import raw from "@content/wari.json";
import { loadContent } from "./load";
import { wariSchema } from "./schemas";

export const wari = loadContent("wari.json", wariSchema, raw);
