import "server-only";
import raw from "@content/gallery.json";
import { loadContent } from "./load";
import { gallerySchema } from "./schemas";

export const gallery = loadContent("gallery.json", gallerySchema, raw);
