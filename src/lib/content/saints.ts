import "server-only";
import raw from "@content/saints.json";
import { loadContent } from "./load";
import { saintsSchema } from "./schemas";

export const saints = loadContent("saints.json", saintsSchema, raw);
