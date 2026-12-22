# वारकरी साहित्य परिषद, महाराष्ट्र

Website of the Varkari Sahitya Parishad, Maharashtra. Marathi is at `/` and
English at `/en`. Built with Next.js, TypeScript, Tailwind CSS and next-intl.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs dependencies (once) |
| `npm run dev` | Starts the site at http://localhost:3000 |
| `npm run build`, then `npm start` | Builds and serves the live version |
| `npm run typecheck` and `npm run lint` | Check the code |
| `npm run todos` | Lists all content that is missing or needs confirming |

## Where things are

| Path | Contents |
| --- | --- |
| `content/` | The sanstha's facts, as JSON. Each file is checked against a schema in `src/lib/content/schemas.ts`, and a mistake stops the build. |
| `messages/mr.json`, `messages/en.json` | Menu, button and page text in both languages |
| `public/` | Logo, `images/` and `audio/` |
| `src/app/[locale]/` | One folder per page |
| `src/components/` | `layout/` (header, footer, banner), `filter/` (search boxes and filter buttons), `ui/` (shared pieces), and one folder each for parts used by a single page |
| `tailwind.config.ts` | Brand colours and fonts |

## Common changes

| To do this | Edit |
| --- | --- |
| Replace a photo | Put the new file in `public/images/`, write its path in the content file, and delete the old photo's entry from `content/photo-credits.json` |
| Add a photo from the web | As above, and add its source, author and licence to `content/photo-credits.json` |
| Change an icon | `icon` in `content/initiatives.json` or `content/teachings.json`. The names are in `src/lib/content/iconNames.ts`. |
| Add an abhang recording | Put the file in `public/audio/` and write its path as `audio` in `content/abhang.json` |
| Add an event | `content/events.json`. The date can be `2026`, `2026-07` or `2026-07-15`. It moves to past events by itself, within about an hour. |
| Add a sammelan | `content/sammelans.json`. Also change the count in `content/home.json` and `summitsTitle` in `messages/`. |
| Add a saint | `content/saints.json`. The page `/saints/<slug>` is created from it. |

Icons come from `react-icons` (Lucide, and Font Awesome for brand logos). Do not
use emoji or text arrows as icons.

## Photos

The photos are temporary ones from Wikimedia Commons. Their licences require the
credits at the bottom of the gallery page, which are made from
`content/photo-credits.json`. Each `reviewNote` there says which photo of the
sanstha's own should replace it.

## Screen sizes

| Name | From | Layout |
| --- | --- | --- |
| | 280px | Small phones, mostly one column |
| `xs` | 360px | Phones |
| `sm` | 641px | Large phones and small tablets, two columns |
| `md` | 769px | Tablets, side by side as on desktop |
| `lg` | 1025px | Desktop, with the full menu |
| `xl` | 1280px | The width of the design |

From 1920px the root font size grows with the screen, so write sizes in `rem` or
Tailwind's own steps, not in `px`.

## Updating

Content is read when the site is built, so build again after a change.

The contact form opens the visitor's email app with the message filled in. No
mail service is set up, so the site does not send anything itself. See
`src/components/contact/ContactForm.tsx`.

## Missing content

Write missing values as `"TODO: what is needed"`. Development shows
`[what is needed]` and visitors see "माहिती लवकरच". Events without a name or
date, players without a recording and social links without an address are
hidden from visitors. To flag a value that is
shown but not confirmed, add a `"reviewNote": "TODO: ..."` beside it.

Find them all with `npm run todos` or `grep -rn "TODO:" content messages`.

## Settings

`NEXT_PUBLIC_SITE_URL` sets the address used in canonical and sharing links.
The default is the website address in `content/site.json`.
