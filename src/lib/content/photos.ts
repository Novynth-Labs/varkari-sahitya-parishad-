import "server-only";
import raw from "@content/photos.json";
import { loadContent } from "./load";
import { photosSchema } from "./schemas";

export const photos = loadContent("photos.json", photosSchema, raw);
