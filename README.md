# vibed.cekask.in

Vasili Cekaskin's playground: whatever he vibecodes for fun ends up here.
Games, toys and silly experiments, built with AI coding agents. Next.js 16
(App Router), TypeScript, plain CSS Modules, three.js for the office. Fully
static, no database, no tracking, no cookies.

The serious site with the CV is **cekask.in** (`../portfolio`). Its Impressum
and Datenschutz cover this site too; the footer and the cookie banner link
there (`CV_URL` in `content/profile.ts`). This site has no legal pages of its
own. When something new here stores or sends data, update the privacy policy
on cekask.in.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build (all routes prerendered as static)
pnpm lint
npx tsc --noEmit  # typecheck
```

## Languages

English and German, under `/en/…` and `/de/…`. `proxy.ts` sends bare URLs to
the browser's language without a cookie. Locales live in `i18n/config.ts`.

## Adding a new vibecoded thing

1. Build it (a component, or a motto in `themes/<id>/`, see below).
2. Add it to `content/<locale>/projects.ts` in both languages. The mottos
   list those entries where a price used to go (receipt lines, RPG quests,
   classifieds, recipe side dishes …), and the terminal has a `projects`
   command.
3. If it is an app on the in-game computer, add it in
   `themes/overview/Overview.tsx`.

## Editing content

All personal facts live in `content/`. Components only render what's there.

| File | What it holds |
|---|---|
| `content/profile.ts` | Facts that are the same in every language: name, domain, photo, the cartoon faces, email, social links, and the two green flags |
| `content/<locale>/site.ts` | Role, headline, intro, job-search flag text, SEO title and description |
| `content/<locale>/projects.ts` | The three facts under the intro and the list of vibecoded side projects |
| `content/<locale>/mottos.ts` | Texts of every motto and the spin button; `pro` holds the CV facts the mottos quote |
| `content/<locale>/fun.ts` | All the playful text: face speech bubbles, stickers, ticker, the "don't press" surprise, the game, peek-a-boo |
| `content/<locale>/contact.ts` | Contact block for job offers: heading, one sentence, button label, email subject, note |
| `content/<locale>/ui.ts` | Interface labels and screen reader text |

Conventions:

- **`null` hides things.** A link with `url: null` is never rendered, so a
  missing profile URL can't show up as a broken link.
- **`TODO` comments** mark facts that still need confirming.
- `profile.openToWork = false` hides the "open to a new role" flag (also on
  the link preview card).
- **Faces:** the big grinning faces (hero, surprise, game, peek-a-boo,
  contact) are placeholder cartoons in `public/faces/` (`grin`, `wink`,
  `shock`). To use real pictures, drop roughly square images (transparent
  PNGs look best) into `public/faces/` and point `profile.faces` at them.
- **Game ad:** record your ad, put it in `public/` (e.g. `ad.mp4`) and set
  `profile.adVideo = { src: "/ad.mp4" }`. It autoplays in the ad break.
- Keep every offer to one line per field.
- When you change text in one language, change the other one too.

## Mottos

The home page starts in the walkable 3D office (`components/office/`). The
computer on the desk opens ten mottos: the same facts told in a different
concept, look and fonts. The 🎰 button in the header spins to the next one
(every motto comes up once before any repeats).

| Motto | Folder | What it is |
|---|---|---|
| Voll vibecoded | `themes/vibe` | The loud sticker app: poke-the-face, stickers, "don't press", Whack-a-Vasili with paywall + ad, peek-a-boo |
| Terminal | `themes/terminal` | Interactive shell (`help`, `skills`, `projects`, `hire`, `spin` …), with tap-able command chips |
| Der Tagesvasili | `themes/paper` | Tabloid front page with classifieds (the services), weather, horoscope |
| Kassenbon | `themes/receipt` | Vasili as a till receipt, with a barcode |
| Charakterbogen | `themes/rpg` | RPG character sheet: level, attribute bars, inventory, services as quests |
| Steckbrief | `themes/wanted` | Western "wanted" poster; reward: one job interview |
| Chat | `themes/chat` | Messenger conversation with quick-reply questions |
| Rezept | `themes/recipe` | Cookbook recipe for a strong dev team, on a checkered tablecloth |
| Bordkarte | `themes/boarding` | Boarding pass, flight VC 007 from DUS to your team |

The RPG attribute values are playful self-ratings; adjust them in
`content/<locale>/mottos.ts`.

How it fits together:

- `components/MottoStage.tsx` gets every motto pre-rendered from the server
  and mounts only the active one. It sets `html[data-motto]`.
- `lib/motto.ts` holds the current motto (in memory only).
- `app/globals.css` defines the design tokens per motto, so the shared
  header and footer change with it. The base tokens are a plain light look,
  used by the office overlay and the 404.
- Texts live in `content/<locale>/mottos.ts`; the vibecoded toys' texts in
  `content/<locale>/fun.ts`. The side projects and the email come from the
  shared content, so they're the same in every motto.
- Adding a motto: add its id to `MottoId` in `content/types.ts` and to
  `MOTTOS` in `lib/motto.ts`, its texts to both `mottos.ts` files, its
  tokens to `globals.css`, a component in `themes/<id>/`, and an entry in
  `app/[locale]/page.tsx`.
- Konami code (↑ ↑ ↓ ↓ ← → ← → B A) toggles party mode in every motto.
- Motion respects `prefers-reduced-motion`.
- Link previews: `app/[locale]/opengraph-image.tsx` renders a 1200×630 card
  per language at build time, using static font copies in `assets/og-fonts`.
- Fonts live in `app/fonts` (SIL Open Font License) and load with
  `next/font/local`, so no font provider is contacted.

## Cookie banner

`components/ConsentBanner.tsx` + `lib/consent.ts`. The site sets no cookies;
the only optional storage is game progress in `localStorage`
(`whack-a-vasili-best`, `office-eggs`), written only after consent and deleted
when consent is withdrawn. Decline and Accept look the same, nothing is
pre-ticked, the banner never blocks the page, and "Cookie settings" in the
footer reopens the choice. Anything new that stores data on the device must go
through `hasStorageConsent()`, be listed in `OPTIONAL_KEYS`, and be added to
the privacy policy on cekask.in.

## DIY with AI

The guides at https://diywithai.cekask.in are linked from the header, the
footer and the in-game computer (`DIY_URL` in `content/profile.ts`).

## Rules for this site

- No services, prices or offers: this is a playground, not a shop.
- No TrackDemos.
- Facts about Vasili (dates, employers, skills) must match the CV on
  cekask.in. The mottos quote them from `mottos.pro` in
  `content/<locale>/mottos.ts`.
