import "server-only";
import raw from "@content/history.json";
import { loadContent } from "./load";
import { historySchema } from "./schemas";

export const history = loadContent("history.json", historySchema, raw);
