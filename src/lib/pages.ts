/**
 * Every top-level page. Labels are in messages/*.json under "Nav", and
 * titles and descriptions under "Pages", both by the same key.
 */
export const pagePaths = {
  home: "/",
  about: "/about",
  history: "/history",
  saints: "/saints",
  wari: "/wari",
  teachings: "/teachings",
  abhang: "/abhang",
  events: "/events",
  gallery: "/gallery",
  contact: "/contact",
} as const;

export type PageKey = keyof typeof pagePaths;

/** The menu sits on either side of the centred logo. */
export const navLeft = [
  "home",
  "about",
  "history",
  "saints",
  "wari",
] as const satisfies readonly PageKey[];

export const navRight = [
  "teachings",
  "abhang",
  "events",
  "gallery",
  "contact",
] as const satisfies readonly PageKey[];
