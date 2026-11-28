# ZAVÉRAYA — QA, Performance & Accessibility Report

Verified against production build (`next build` + `next start -p 3100`).

## 1. Automated Matrix (`scripts/qa.mjs`)

- **Routes checked:** `/`, `/events`, `/events/royal-emerald-banquet`, `/events/obsidian-gala-night`, `/events/evening-of-remembrance`, `/studio`, `/studio?tab=walkthroughs`, `/about`, `/contact`, `/privacy`, `/terms`
- **Viewports:** `390×844`, `768×1024`, `1440×900`
- **Themes:** `light` and `dark` (66 route × viewport × theme combinations, screenshots saved to `.qa-screenshots/`)
- **Console errors:** `0`
- **Failed HTTP requests (`>= 400`):** `0`
- **Horizontal overflow:** `0`
- **Interactive tap targets `< 44px`:** `0` (fixed `View all` on `/events/[slug]` and email links on `/privacy` and `/terms`)
- **Interactions verified:**
  - Theme toggle (`html.dark` + `localStorage`), Cookie notice (`Accept all`), hard refresh mid-scroll on `/`, client-side navigation (`/ → /events → /`), filters & pagination, card arrows/dots/Lightbox, Explore modal, Reviews marquee Pause/Play & All Reviews modal, Enquiry/Discovery forms, FAQ accordion, Studio 3D/static & 360° walkthroughs.

## 2. Mobile (`390×844`) Core Web Vitals

| Route | LCP (target `< 2500 ms`) | CLS (target `< 0.1`) |
|---|---|---|
| `/` | `832 ms` | `0` |
| `/events` | `300 ms` | `0` |
| `/events/royal-emerald-banquet` | `156 ms` | `0` |
| `/studio` | `308 ms` | `0` |

*(Initial `/events` and `/studio` `<Suspense>` fallback height was updated with `min-h-[1100px]` / `min-h-[900px]` to eliminate footer shift during streaming, reducing CLS from `0.38`/`0.45` to `0`.)*

## 3. Asset, Video & Bundle Budgets

- **Three.js / R3F chunk (`/studio` only):** `239.4 KB` gzipped (`< 300 KB` budget), absent from `/` and `/events`.
- **Scroll-scrubbed videos (100% intra-frames verified via `ffprobe`):**
  - `public/videos/hero.mp4`: `6.39 MB` (`<= 12 MB`)
  - `public/videos/hero-mobile.mp4`: `2.62 MB` (`<= 5 MB`)
  - `public/videos/section.mp4`: `6.18 MB` (`<= 12 MB`)
  - `public/videos/section-mobile.mp4`: `2.72 MB` (`<= 5 MB`)
- **Images (`scripts/check-images.mjs`):** `145` referenced paths verified on disk; `public/images/_placeholders/` deleted.
- **Largest 10 assets in `public/`:**
  1. `public/videos/hero.mp4` — `6,702,006 B`
  2. `public/videos/section.mp4` — `6,478,107 B`
  3. `public/videos/section-mobile.mp4` — `2,854,763 B`
  4. `public/videos/hero-mobile.mp4` — `2,747,800 B`
  5. `public/images/events/garden-birthday-brunch/entrance-details-1.webp` — `255,412 B`
  6. `public/images/events/garden-pavilion-ceremony/entrance-details-1.webp` — `253,296 B`
  7. `public/images/events/milestone-garden-party/tablescapes-1.webp` — `252,864 B`
  8. `public/images/events/milestone-garden-party/stage-focal-2.webp` — `252,826 B`
  9. `public/images/events/milestone-garden-party/florals-1.webp` — `249,002 B`
  10. `public/images/events/crystal-awards-evening/lighting-ceiling-1.webp` — `244,160 B`

## 4. Hygiene & Security

- `npm run lint`: passed (`0` errors, `0` warnings)
- `npm run typecheck`: passed (`0` errors, no `any`)
- `npm run build`: passed (31 routes)
- `npm audit --omit=dev`: `0` vulnerabilities
- `.agent/` contains zero nested `.git` folders and is excluded from ESLint and TypeScript.
- Temporary `/_tokens` page removed.
