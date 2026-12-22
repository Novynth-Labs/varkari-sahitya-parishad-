import "server-only";
import raw from "@content/events.json";
import { loadContent } from "./load";
import { eventsSchema } from "./schemas";

export const events = loadContent("events.json", eventsSchema, raw);
