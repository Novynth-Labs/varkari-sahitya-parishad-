import { z } from "zod";
import { iconNames } from "./iconNames";
import { isTodo } from "./todo";

const text = z.string().trim().min(1);

/** Text in both languages. Either side may be a "TODO: ..." string. */
export const localizedText = z.strictObject({ mr: text, en: text });
export type LocalizedText = z.infer<typeof localizedText>;

/** Accepts a "TODO: ..." string anywhere the real value is still missing. */
const orTodo = <T extends z.ZodType>(schema: T) =>
  z.union([schema, text.refine(isTodo, "Expected a real value or 'TODO: ...'")]);

/** Note for editors. Never shown on the site. */
const reviewNote = text.optional();

/** A file under /public, such as "/images/saints/tukaram.jpg". */
const filePath = orTodo(
  z.string().regex(/^\/[^/]/, "Start the path with one '/', as in /images/x.jpg"),
);

/** "2025", "2025-11" or "2025-11-09", as exact as is known. */
const partialDate = z
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/, "Use YYYY, YYYY-MM or YYYY-MM-DD");

/** One of the names in ./iconNames.ts. */
const icon = z.enum(iconNames);

const slug = z.string().regex(/^[a-z0-9-]+$/, "Use a-z, 0-9 and '-' only");

const photo = z.strictObject({ src: filePath, alt: localizedText, reviewNote });

const phoneNumber = z.string().regex(/^\d{10}$/, "Use 10 digits, no spaces");

export const siteSchema = z.strictObject({
  name: localizedText,
  shortName: localizedText,
  logo: z.strictObject({ src: z.string().startsWith("/"), reviewNote }),
  registrationNumber: text,
  establishedOn: z.iso.date(),
  address: localizedText,
  phones: z.array(z.strictObject({ number: phoneNumber, reviewNote })).min(1),
  email: z.email(),
  website: text,
  whatsapp: orTodo(phoneNumber),
  social: z.strictObject({
    facebook: orTodo(z.url()),
    youtube: orTodo(z.url()),
    instagram: orTodo(z.url()),
  }),
});
export type Site = z.infer<typeof siteSchema>;

export const photosSchema = z.strictObject({
  hero: photo,
  about: photo,
  history: photo,
});

/** Where a photo from the web came from, and on what terms it may be used. */
export const photoCreditsSchema = z.array(
  z.strictObject({
    file: filePath,
    title: text,
    author: text,
    license: z.strictObject({
      name: text,
      url: z.url({ protocol: /^https$/ }).optional(),
    }),
    source: z.url({ protocol: /^https$/ }),
    reviewNote,
  }),
);

export const homeSchema = z.strictObject({
  stats: z
    .array(z.strictObject({ value: z.int().positive(), label: localizedText }))
    .length(4),
  moments: z.array(photo).length(5),
});

export const sammelansSchema = z.array(
  z.strictObject({
    number: z.int().positive(),
    place: localizedText,
    date: partialDate,
    photo: filePath.optional(),
  }),
);

export const initiativesSchema = z.array(
  z.strictObject({
    id: slug,
    icon,
    title: localizedText,
    shortTitle: localizedText.optional(),
    text: localizedText,
  }),
);

export const boardSchema = z.array(
  z.strictObject({
    name: localizedText,
    role: localizedText,
    photo: filePath,
    reviewNote,
  }),
);

export const historySchema = z.strictObject({
  origin: orTodo(localizedText),
  pandharpur: orTodo(localizedText),
  timeline: z.array(
    z.strictObject({ date: partialDate, event: localizedText }),
  ),
});

export const saintCategories = ["sant", "kavayitri", "samakalin"] as const;

export const saintsSchema = z
  .array(
    z.strictObject({
      slug,
      category: z.enum(saintCategories),
      name: localizedText,
      shortName: localizedText,
      intro: orTodo(localizedText),
      photo: filePath,
      birth: orTodo(localizedText),
      birthplace: orTodo(localizedText),
      family: orTodo(localizedText),
      samadhi: orTodo(localizedText),
      biography: orTodo(localizedText),
      familyBackground: orTodo(localizedText),
      spiritualJourney: orTodo(localizedText),
      contribution: orTodo(localizedText),
      samadhiInfo: orTodo(localizedText),
      teaching: orTodo(localizedText),
      reviewNote,
    }),
  )
  .min(1)
  .refine(
    (saints) => new Set(saints.map((s) => s.slug)).size === saints.length,
    "Two saints have the same slug",
  );
export type Saint = z.infer<typeof saintsSchema>[number];

/** A photo is a file under /public. A video is a link, such as YouTube. */
const media = {
  id: slug,
  caption: localizedText,
  reviewNote,
};
const photoItem = z.strictObject({
  ...media,
  type: z.literal("photo"),
  src: filePath,
});
const videoItem = z.strictObject({
  ...media,
  type: z.literal("video"),
  src: orTodo(z.url({ protocol: /^https$/ })),
  poster: filePath.optional(),
});
const mediaItem = z.discriminatedUnion("type", [photoItem, videoItem]);
export type MediaItem = z.infer<typeof mediaItem>;

export const wariSchema = z.strictObject({
  palkhis: z.array(
    z.strictObject({
      id: slug,
      title: localizedText,
      text: localizedText,
      photo: filePath,
    }),
  ),
  kartiki: orTodo(localizedText),
  dindi: orTodo(localizedText),
  route: z.strictObject({
    mauliStart: localizedText,
    mauliHalt: orTodo(localizedText),
    tukobaStart: localizedText,
    tukobaHalt: orTodo(localizedText),
    sharedHalt: orTodo(localizedText),
    end: localizedText,
  }),
  media: z.array(mediaItem),
});
export type WariRoute = z.infer<typeof wariSchema>["route"];

export const teachingsSchema = z.strictObject({
  topics: z.array(
    z.strictObject({
      id: slug,
      icon,
      title: localizedText,
      text: orTodo(localizedText),
      reviewNote,
    }),
  ),
  quote: z.strictObject({
    line: localizedText,
    text: localizedText,
    reviewNote,
  }),
});

/** `saintSlugs` makes a mistyped saint stop the build. */
export const abhangSchema = (saintSlugs: string[]) =>
  z.strictObject({
    /** Saints offered in the filter, in this order. */
    filterSaints: z.array(z.enum(saintSlugs)),
    items: z.array(
      z.strictObject({
        id: slug,
        saint: z.enum(saintSlugs),
        /** First line. "en" is the same line in Latin letters. */
        title: localizedText,
        text: orTodo(localizedText),
        meaning: orTodo(localizedText),
        /** Leave out when there will be no recording. */
        audio: filePath.optional(),
      }),
    ),
  });

export const eventCategories = [
  "sammelan",
  "bhajan",
  "dharmik",
  "samajik",
] as const;

export const eventsSchema = z.array(
  z.strictObject({
    id: slug,
    title: orTodo(localizedText),
    date: orTodo(partialDate),
    place: orTodo(localizedText).optional(),
    category: z.enum(eventCategories).optional(),
    photo: filePath.optional(),
    reviewNote,
  }),
);

export const galleryCategories = [
  "wari",
  "palkhi",
  "sammelan",
  "utsav",
] as const;

const galleryExtras = {
  category: z.enum(galleryCategories),
  size: z.enum(["large", "wide", "tall"]).optional(),
};
export const gallerySchema = z.array(
  z.discriminatedUnion("type", [
    photoItem.extend(galleryExtras),
    videoItem.extend(galleryExtras),
  ]),
);
