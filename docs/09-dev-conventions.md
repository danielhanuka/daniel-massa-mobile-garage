# 09 · Dev conventions

Short and binding. Read with `CLAUDE.md` and `docs/06-tech-spec.md`.

## Stack

Next.js 16 (App Router, Turbopack, `cacheComponents: true`), React 19, TypeScript, Tailwind CSS v4, `motion` 15, Playwright 1.63 + axe. Next 16 differs from older versions: check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Layout and ownership

```
app/                    routes. layout.tsx owns <html>, fonts, skip link, Header/Footer/EmergencyBar slots
components/ui/          one component per file, PascalCase (Button.tsx, JobCard.tsx …)
components/layout/      Header, NavDrawer, EmergencyBar, Footer
components/sections/    home-page sections (Cover, WhatHappened …)
components/motion/      Unfold, PopUp, Parallax, useReducedMotion
content/*.json          data. Edit wording only with Daniel's approval
lib/content.ts          types + typed data + missing-data helpers (import data ONLY from here)
lib/contact.ts          tel / WhatsApp links
lib/analytics.ts        track()
lib/fonts.ts            next/font setup
styles/globals.css      Tailwind import + @theme token mapping + base styles
styles/tokens.css       verbatim copy of design/tokens.css (see Tokens)
public/media/…          photos and loops; JSON paths are "media/…", render with mediaSrc()
tests/                  *.spec.ts = browser (mobile-375 + desktop), *.unit.spec.ts = Node only
```

Imports use the `@/` alias (`@/lib/contact`, `@/components/ui/Button`). Mark client components with `"use client"` only when they need state, effects or `motion`.

## Tokens

- Source of truth: `design/tokens.css`. `styles/tokens.css` is a byte-for-byte copy imported by the app. To change a token: edit `design/tokens.css`, then `cp design/tokens.css styles/tokens.css`. `npm run lint` fails if they differ.
- Tailwind's default palette, spacing, type scale, radii, shadows and easings are **switched off**. Only the utilities below exist; `bg-red-500`, `p-2.5`, `shadow-lg`, `rounded-lg` generate nothing.
- ESLint (app/, components/) rejects physical-direction classes and arbitrary values with raw numbers/colours (`p-[13px]`, `bg-[#fff]`). For a token without a named utility use the variable shorthand: `w-(--measure)`, `rotate-(--tilt-2)`, `[transition-delay:calc(var(--stagger)*2)]`.
- Inline `style={{…}}` may only reference `var(--token)`.

## Utilities

| Kind | Utilities |
|---|---|
| Colour (`bg-` `text-` `border-` `outline-` `fill-` `stroke-` `decoration-`…) | `paper` `paper-2` `kraft` `ink` `ink-soft` `signal` `volt` `petrol` `mint` `white` `whatsapp` · semantic: `bg` `muted` `action` `action-text` `link` `focus` `error` · built-in `transparent` `current` `inherit` |
| Font family | `font-display` (Karantina) · `font-body` (Heebo, default) · `font-serif` (Frank Ruhl Libre) · `font-label` (Miriam Libre) |
| Font weight | `font-normal` 400 · `font-medium` 500 · `font-bold` 700 (only weights loaded) |
| Font size | `text-xs` `text-sm` `text-base` `text-lg` `text-xl` `text-2xl` `text-3xl` `text-hero` (sets leading-display too) `text-phone` |
| Leading / tracking | `leading-display` `leading-tight` `leading-body` · `tracking-label` |
| Spacing (`p` `m` `gap` `inset` `w` `h` `size` `translate` `space`…) | `1`–`10` = `--space-1`…`--space-10` (e.g. `p-5` = 1.5rem). `0`, `px`. Named: `gutter` (page gutter), `touch` (44px), `header`, `emergency` (bar height). Negative: `-mt-2`, `-translate-y-1` |
| Width | `max-w-content` (76rem) · `max-w-measure` (body text) · fractions/`full`/`screen` built-in |
| Radius | `rounded-paper` (2px) · `rounded-sticker` (pill) · `rounded-none` |
| Shadow | `shadow-lift-0`…`shadow-lift-4` (sheet height) · `shadow-sticker` · `shadow-sticker-hover` |
| Rule (border) | `rule` `rule-thick` `rule-dashed` · sides `rule-t` `rule-b` `rule-s` `rule-e` · `rule-dashed-t` `rule-dashed-b` |
| Tilt | `rotate-tilt-1` `rotate-tilt-2` `rotate-tilt-3` (desktop only), negate with `-rotate-tilt-1` |
| Motion | `ease-paper` `ease-press` `ease-fold` · `duration-press` `duration-hover` `duration-enter` `duration-fold` · `delay-stagger`. Bare `transition-*` defaults to `duration-hover` + `ease-press`. Durations collapse automatically under `prefers-reduced-motion` (tokens.css) |
| Breakpoints | Tailwind defaults `sm` 40rem · `md` 48rem · `lg` 64rem · `xl` 80rem (mobile first; design target 375px) |
| Z layer | `z-page` `z-raised` `z-tabs` `z-header` `z-emergency` `z-drawer` |

Focus ring (`:focus-visible`, 3px petrol, 3px offset) is global from tokens.css; do not remove outlines. Use `motion-reduce:` / `motion-safe:` variants for CSS motion and `useReducedMotion` for `motion` components. Animate only `transform`, `opacity`, `clip-path`.

## RTL

- `dir="rtl"` is on `<html>`. Logical utilities only: `ms-` `me-` `ps-` `pe-` `start-` `end-` `text-start` `text-end` `rule-s` `rule-e` `rounded-s-…`. Never `ml-` `mr-` `pl-` `pr-` `left-` `right-` `text-left` `text-right` (lint error).
- Phone numbers, URLs and Latin model names: wrap in `<span dir="ltr">` or `<bdi>`.
- Directional icons (arrows) are mirrored; use `rtl:-scale-x-100` only on icons whose meaning is direction.

## Content and missing data

```ts
import { site, services, faq, completeFaq, gallery, reviews, pickerServices,
         getService, present, isMissing, containsMissing, mediaSrc } from "@/lib/content";
```

- A value is **missing** when empty or starting with `[למלא`. Never render it and never invent a value: `const area = present(site.serviceArea); if (!area) return null;`.
- `containsMissing(text)` catches placeholders in the middle of a string (several FAQ answers). `completeFaq` is the FAQ already filtered.
- `reviews` empty → the reviews section renders nothing (no sample reviews, ever). Same for `gallery`.
- Texts come from `docs/04-copy-he.md` or the JSON; do not reword.

## Contact links

```ts
import { telHref, whatsappHref, phoneDisplay } from "@/lib/contact";
telHref(): string | null              // "tel:+972…"
whatsappHref(text?: string): string | null  // "https://wa.me/972…?text=" + encode(text + " " + site.whatsappSuffix)
phoneDisplay(): string | null         // "050-…", render inside dir="ltr"
```

Each returns `null` when the number is missing → hide the element. Pass a service's `whatsappText` as `text`; the "אשלח מיקום" suffix is added for you.

**Dev placeholder:** `.env.development` (committed; `.gitignore` allows only this env file, never put secrets in it) sets `NEXT_PUBLIC_DEV_PLACEHOLDER_CONTACT=1`. Under `npm run dev` a missing number falls back to the fake `050-0000000` / `+972500000000`. Production builds never load that file, so missing numbers stay hidden. Real numbers in `site.json` always win.

## Analytics

`track("call_click" | "whatsapp_click" | "form_submit", { source: "hero", … })` from `@/lib/analytics`. Call it in the click handler of every call/WhatsApp link. No-op until phase 6.

## Commands

`npm run dev` · `npm run build` · `npm run start` · `npm run lint` (ESLint + token sync) · `npm run format` · `npm test` / `npx playwright test` (builds and serves on :3100; `--project=mobile-375|desktop|unit`). Chromium is pre-installed: do not run `playwright install`, and keep `@playwright/test` pinned to the installed version.

New pages: add a smoke test in `tests/` with axe (`@axe-core/playwright`, tags wcag2a/aa + wcag21a/aa).

## Media (added after Daniel supplied artwork)

Real artwork now exists under `public/media/{illustrations,decor,photos-bw,textures}`. Import it only through `lib/media.ts`:

```ts
import { illustrations, decor, photos, textures, textureUrl } from "@/lib/media";
<Image src={illustrations["service-battery"].src} width={…} height={…} alt="" />
<div style={{ backgroundImage: textureUrl("paper-graph") }} />   // inline style is allowed for texture URLs
```

- `illustrations`: 9 `service-<slug>` icons, `picker-other`, `step-1-call` / `step-2-location` / `step-3-fix`, `story-garage`, `area-map` (opaque, 1600×1200), `404-fuel-gauge`, `about-certificates`, `placeholder-car`, `placeholder-motorcycle`, `og-background` (JPG).
- `decor`: `tape-01..03`, `photo-corner`, `pushpin-red`, `map-pin`, `paperclip`, `stamp-ring`, `stamp-rect`, `hand-line`, `sticker-third-generation`, `sticker-certified`, `sticker-service` (blank areas: Hebrew lettering is added in HTML on top, never baked in).
- `photos`: `hero-work` (1600×2000 portrait) and `service-<slug>` (1600×1200) for all nine services, `tools-flatlay`. These are generic mood photos without faces, temporary until real photos arrive: always show them through `PhotoFrame` (B&W + halftone, colour reveal allowed). Never caption them as Daniel, as a specific customer job, or with a car model/year.
- `textures`: `paper-cream`, `paper-kraft`, `paper-graph`, `paper-lined`, `paper-receipt`, `paper-album`, `cork`, `halftone-dots`.
- Decorative images get `alt=""`; meaningful ones get a Hebrew alt describing what is seen.
- Still missing (keep labelled placeholders / hide): real photos of Daniel, family photos, gallery cars, video loops, reviews.
