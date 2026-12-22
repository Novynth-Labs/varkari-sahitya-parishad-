import "server-only";
import raw from "@content/board.json";
import { loadContent } from "./load";
import { boardSchema } from "./schemas";

export const board = loadContent("board.json", boardSchema, raw);
