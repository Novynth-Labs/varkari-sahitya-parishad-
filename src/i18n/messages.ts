import en from "../../messages/en.json";
import mr from "../../messages/mr.json";
import type { AppLocale } from "./routing";

export type Messages = typeof mr;

// Marathi is the source of truth. A key missing from en.json is a type error.
export const messages: Record<AppLocale, Messages> = { mr, en };
