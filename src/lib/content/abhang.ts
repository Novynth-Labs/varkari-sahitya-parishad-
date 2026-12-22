import "server-only";
import raw from "@content/abhang.json";
import { loadContent } from "./load";
import { saints } from "./saints";
import { abhangSchema } from "./schemas";

export const abhang = loadContent(
  "abhang.json",
  abhangSchema(saints.map(({ slug }) => slug)),
  raw,
);
