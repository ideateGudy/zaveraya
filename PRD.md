# PRD.md — ZAVÉRAYA website build plan

> Read `DESIGN.md` first, then this file. Work **one task at a time, starting at T0**.

## Rules for the plan

1. **One section or feature per task.** Do exactly the task in front of you. Do not start the next one.
2. **At the start of every task**, print: `Task: T<n> — <title>` and `Loading: <skill>, <skill>` (max 2 to 3 skills, from the task's list). Install a skill only when its task needs it (rules in `DESIGN.md` section 4).
3. **At the end of every task**: run the Definition of Done in `DESIGN.md` section 7, tick the task's `- [ ] Done when` boxes in this file, commit with `git commit -m "T<n>: <title>"`, then **stop and wait for the user to reply "next"**.
4. Use **real content** (no "lorem ipsum"). Invented facts (phone, address, prices, reviews, team, years in business) are marked `TODO(client)`.
5. Use the **latest stable version of everything** (`@latest`), and verify with `npm view <pkg> version` and `npm ls --depth=0`.
6. All editable data lives in `src/data/*.ts` and `src/config/site.ts`, with TypeScript types in `src/types/`.
7. If a required input file is missing (for example `reference/hero-raw.mp4`), do the parts of the task that do not need it, mark the rest `TODO(client)` in the README task list, tell the user exactly what is missing, and stop.
8. If anything in a skill conflicts with `DESIGN.md` or this file, `DESIGN.md` and this file win.

## Reference: site map and data

**Routes:** `/`, `/events`, `/events/[slug]`, `/studio` (3D configurator tab + 360° walkthroughs tab), `/about`, `/contact`, `/privacy`, `/terms`.
**Main nav:** Home, Events, Studio, About, Contact (+ theme toggle + WhatsApp button).

**Event types (enum `EventType`):** `weddings`, `corporate-launches`, `birthdays-private-dinners`, `naming-graduations`, `funerals-memorials`. Display labels: Weddings; Corporate & Product Launches; Birthdays & Private Dinners; Naming Ceremonies & Graduations; Funerals & Memorials.

**Palette filter families:** Emerald & Ivory; Gold & Brass; White & Sage; Blush & Rose; Midnight & Brass; Monochrome.

**Guest-size filter bands:** Intimate (under 60); Medium (60 to 200); Large (200 to 500); Grand (500+). An item matches a band when its `guestMin`–`guestMax` range overlaps the band.

**Photo tour categories (`PhotoCategory`):** `stage-focal` (Stage & focal décor), `tablescapes` (Tablescapes), `florals` (Florals), `lighting-ceiling` (Lighting & ceiling), `entrance-details` (Entrance & details).

**Image convention:** `public/images/events/<slug>/<category>-<n>.webp`. Per item: `stage-focal` x2, `tablescapes` x2, `florals` x1, `lighting-ceiling` x1, `entrance-details` x1 = 7 images. The card carousel uses all 7 in that order.

**Seed catalogue (15 items, in `src/data/events.ts`):**

| # | slug | Title | Type | Palette family | Guests | Price band (TODO(client)) | featured |
|---|---|---|---|---|---|---|---|
| 1 | `royal-emerald-banquet` | Royal Emerald Banquet | weddings | Emerald & Ivory | 300–800 | From ₦3,500,000 | yes |
| 2 | `gilded-ivory-reception` | Gilded Ivory Reception | weddings | Gold & Brass | 200–500 | From ₦3,000,000 | no |
| 3 | `garden-pavilion-ceremony` | Garden Pavilion Ceremony | weddings | White & Sage | 100–300 | From ₦2,500,000 | yes |
| 4 | `heritage-gold-stage` | Heritage Gold Stage | weddings | Gold & Brass | 400–1000 | From ₦4,000,000 | no |
| 5 | `obsidian-gala-night` | Obsidian Gala Night | corporate-launches | Midnight & Brass | 300–600 | From ₦2,800,000 | yes |
| 6 | `minimal-launch-stage` | Minimal Launch Stage | corporate-launches | Monochrome | 100–400 | From ₦1,800,000 | no |
| 7 | `crystal-awards-evening` | Crystal Awards Evening | corporate-launches | Monochrome | 200–500 | From ₦2,400,000 | no |
| 8 | `candlelit-milestone-dinner` | Candlelit Milestone Dinner | birthdays-private-dinners | Emerald & Ivory | 20–60 | From ₦800,000 | yes |
| 9 | `garden-birthday-brunch` | Garden Birthday Brunch | birthdays-private-dinners | Blush & Rose | 30–100 | From ₦900,000 | no |
| 10 | `rooftop-soiree` | Rooftop Soirée | birthdays-private-dinners | Midnight & Brass | 40–120 | From ₦1,100,000 | no |
| 11 | `soft-white-naming` | Soft White Naming Ceremony | naming-graduations | White & Sage | 60–200 | From ₦1,200,000 | yes |
| 12 | `emerald-graduation-reception` | Emerald Graduation Reception | naming-graduations | Emerald & Ivory | 80–250 | From ₦1,300,000 | yes |
| 13 | `milestone-garden-party` | Milestone Garden Party | naming-graduations | Blush & Rose | 50–150 | From ₦1,000,000 | no |
| 14 | `quiet-tribute-white` | Quiet Tribute in White | funerals-memorials | White & Sage | 50–300 | Enquire for pricing | no |
| 15 | `evening-of-remembrance` | Evening of Remembrance | funerals-memorials | Emerald & Ivory | 40–200 | Enquire for pricing | no |

The agent writes a unique `summary` (one sentence), `description` (two short paragraphs), `florals` tags, `lighting` tags and `whatsappTopic` for each, in the tone of `DESIGN.md` section 1. Memorial items use calm, respectful copy.

**Configurator options (`src/data/studio-options.ts`):**
- Occasions: the 5 event types.
- Palettes: Emerald & Ivory, Gold & Brass, White & Sage, Blush & Rose, Midnight & Brass.
- Floral styles: Cascading, Sculptural minimal, Garden wild, Monochrome white.
- Lighting moods: Warm candlelight, Golden hour, Crisp evening, Soft daylight.
- Layouts: Long banquet, Round tables, Lounge & stage, Intimate cluster.

---

## T0 — Setup and guardrails

**Goal:** an empty, correctly configured Next.js 16 project with every guardrail from `DESIGN.md` section 6.2 in place before any UI exists.

**Skills to load:** andrej-karpathy-skills

**Requirements:**
- Confirm the folder contains `DESIGN.md`, `PRD.md` and optionally `reference/` (raw videos). Do not delete them.
- Run `git init` if needed. Create `.gitignore` (Next.js defaults plus `reference/*.mp4` and `.agent/.skills-source/`).
- Create the app **in the current folder**: `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` (check `--help` for the installed major's flags and accept Tailwind v4 and the App Router). Confirm Next.js 16, React 19, Tailwind v4.
- Install `gsap`, `@gsap/react`, `lucide-react` with `@latest`. **Do not install `three` or `@react-three/fiber` yet** (they arrive at T13). Run `npm ls --depth=0` and record versions in `docs/STACK.md`.
- Read the installed Next.js major's upgrade/release notes (`node_modules/next` docs or the official guide) and note anything affecting `cacheComponents`, `params`, and `useSearchParams` in `docs/STACK.md`.
- `next.config.ts`: enable `cacheComponents: true`. Set `images.formats` to AVIF and WebP.
- Exclude `.agent/**` in `eslint.config.mjs` (global ignores) and in `tsconfig.json` (`exclude`).
- Delete the template SVGs from `public/` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) and the default homepage content and starter CSS.
- Create folders: `src/components`, `src/lib`, `src/data`, `src/config`, `src/types`, `docs`, `scripts`, `public/videos`, `public/images`, `reference`. Add a `.gitkeep` where empty.
- Add scripts to `package.json`: `typecheck` (`tsc --noEmit`) and keep `lint` and `build`.
- Create `.agent/skills/` (empty). Verify no nested `.git` exists anywhere except the root.
- Run `npm run lint`, `npm run typecheck`, `npm run build`. A blank placeholder home page that says only "ZAVÉRAYA" is fine for now.
- First commit.

**Done when:**
- [x] Next.js 16 app runs; `lint`, `typecheck` and `build` pass.
- [x] `.agent/**` excluded from ESLint and tsconfig; `cacheComponents: true` set.
- [x] Template SVGs and starter content removed; folders created; only the root `.git` exists.
- [x] `docs/STACK.md` lists verified versions.

---

## T1 — Config, types, data and helpers

**Goal:** the single source of truth for business data, plus the typed catalogue and the WhatsApp/currency helpers every later task relies on.

**Skills to load:** andrej-karpathy-skills, ponytail

**Requirements:**
- `src/config/site.ts`: brand name `ZAVÉRAYA`, tagline "Every occasion, beautifully staged.", `domain: "zaveraya.ng"` (`TODO(client)`), WhatsApp number `+2349033069636` (display `+234 903 306 9636`), email `hello@zaveraya.ng` (`TODO(client)`), phone (same as WhatsApp unless the client changes it), address "Lagos / Abuja studio" (`TODO(client)`), socials `@zaveraya.ng` (`TODO(client)`), Google review link, rating and review count (`TODO(client)`), discovery-call URL (Calendly placeholder, `TODO(client)`), service-area strip "Lagos • Abuja • Destination & Diaspora", nav items.
- `src/types/`: `EventType`, `PhotoCategory`, `EventItem` (fields: `slug`, `title`, `eventType`, `summary`, `description`, `paletteFamily`, `palette: string[]`, `florals: string[]`, `lighting: string[]`, `guestMin`, `guestMax`, `priceBand`, `featured`, `images: Record<PhotoCategory, ImageRef[]>`, `whatsappTopic`), `Review`, `FaqItem`, `ProcessStep`, `PastEvent`, `StudioOptions`.
- `src/data/events.ts`: all 15 seeded items from the table above, with written copy. Images point to `public/images/_placeholders/<category>.svg` **temporary** placeholder files that T19 removes (mark every placeholder reference with `TODO(client): replace at T19`).
- `src/data/reviews.ts` (6 placeholder reviews, each marked `TODO(client)`, never copied from another business), `faq.ts` (8 real FAQs across all event types, including memorials, diaspora booking, deposits, lead time, private events, travel), `process.ts` ("How we work", 4 steps: Brief, Concept & quote, Build, On the night), `past-events.ts` (6 entries across event types, marked `TODO(client)`), `studio-options.ts` (as listed above).
- `src/lib/whatsapp.ts`: `buildWhatsAppUrl({ topic, details })` using `https://wa.me/<digits>?text=` with `encodeURIComponent`, line-broken messages. Include one unit-style test file or a small script that logs example URLs (no test framework needed unless trivial).
- `src/lib/format.ts`: `formatNaira()` using `Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 })`; `formatGuestRange()`.
- `src/lib/events.ts`: pure functions `filterEvents({ eventType, paletteFamily, guestBand, query })`, `paginate(items, page, perPage = 9)`, `getFeaturedEvents()`, `getEventBySlug()`. Keep them small (ponytail rule).

**Done when:**
- [x] All data files typed, no `any`; 15 events present with unique copy.
- [x] `buildWhatsAppUrl` and `formatNaira` produce correct output for sample inputs.
- [x] Every invented value is marked `TODO(client)`.

---

## T2 — Design tokens, fonts, theme, scrollbar

**Goal:** `globals.css` carries the full light/dark token system from `DESIGN.md`, the fonts load, and the theme never flashes.

**Skills to load:** ui-ux-pro-max-skill, awesome-design-md (reference only), andrej-karpathy-skills

**Requirements:**
- Implement all tokens from `DESIGN.md` section 2 in `src/app/globals.css` (`:root` light, `html.dark` dark, `--band-*` fixed tokens) and expose them to Tailwind v4 via `@theme`.
- Run a contrast check script (`scripts/check-contrast.mjs`) over every text/surface pair in both modes; adjust any failing value minimally; record final values and ratios in a comment at the top of `globals.css` and in `docs/STACK.md`.
- Fonts via `next/font/google`: Cormorant Garamond (400, 500, 600, italic) and Manrope (400, 500, 600, 700), subsets `latin` and `latin-ext`, exposed as CSS variables. Render a test line "ZAVÉRAYA" in Cormorant at several sizes and confirm the É is the same typeface (no fallback glyph).
- Fluid type scale from `DESIGN.md` as CSS variables and utility classes.
- Pre-paint inline `<script>` in `<head>` sets `html.dark` from `localStorage` falling back to `prefers-color-scheme`.
- `scroll-behavior: smooth` in `globals.css` and `data-scroll-behavior="smooth"` on `<html>`.
- 5px custom scrollbar in brass (`--brass`): `::-webkit-scrollbar` rules, Firefox `scrollbar-width`/`scrollbar-color` scoped in `@supports (-moz-appearance: none)`.
- Global focus ring (`--focus`), selection colour, `prefers-reduced-motion` base rules.
- `src/lib/gsap.ts` registers ScrollTrigger once. Add `src/lib/reveal.ts` with the shared self-healing `revealOnScroll()` helper (`onEnter`, `onEnterBack`, `onRefresh` viewport check; translate at most 24px, 500 to 700 ms, `power2.out`).
- A temporary token showcase page at `/_tokens` (delete before T22) displaying every colour, type size and component state in both modes.

**Done when:**
- [x] Light and dark tokens render correctly with no flash; contrast checked and recorded.
- [x] Fonts load; É renders in Cormorant.
- [x] 5px brass scrollbar in Chromium and Firefox; smooth scroll attribute set.
- [x] `revealOnScroll()` exists and is the only reveal helper.

---

## T3 — Logo

**Goal:** the hand-built inline SVG logo system.

**Skills to load:** taste-skill, impeccable

**Requirements:**
- `src/components/brand/Logo.tsx`: props `tone="auto" | "light" | "dark"`, `variant="lockup" | "mark" | "wordmark"`, `className`, `title`.
- Mark: a monogram "Z" built from a draped-fabric / arch silhouette, single consistent stroke weight, balanced counters, clean at **24px**. Wordmark: widely tracked serif capitals "ZAVÉRAYA" converted to **paths** (so the É never depends on font loading), with the accent drawn cleanly.
- `tone="auto"` uses CSS variables / `currentColor`; inside dark bands the light tone is used.
- Accessible: `role="img"` and an accessible name "ZAVÉRAYA", or `aria-hidden` when decorative next to text.
- Generate `src/app/icon.svg` (the mark) for the favicon and `src/app/apple-icon.png` (180px) from the mark.
- Add a logo test row to `/_tokens`: all variants and tones at 24, 32, 64 and 160px on light, dark and band backgrounds.

**Done when:**
- [x] Lockup, mark and wordmark render in all tones; mark legible at 24px.
- [x] Favicon and apple icon generated from the mark.
- [x] Logo visible and correct in light, dark and dark bands.

---

## T4 — Layout shell: nav, theme toggle, footer, floating WhatsApp button, cookie notice

**Goal:** the persistent frame around every page.

**Skills to load:** ui-ux-pro-max-skill, transitions.dev, taste-skill

**Requirements:**
- `Header`: logo lockup (mark only below 400px), nav (Home, Events, Studio, About, Contact), `ThemeToggle`, a "WhatsApp" pill button. Phone and email fallback accessible from a compact menu item or the contact line. Transparent over the hero (light tone), solid `--surface-elevated` after scroll. Mobile menu: full-screen overlay with focus trap, Esc to close, 44px targets, GSAP fade/translate (at most 24px).
- `ThemeToggle`: accessible button (`aria-pressed` or labelled), light/dark/system not required (light/dark is enough), persists to `localStorage`.
- `Footer` (dark band, `--band-*` tokens): logo, tagline, nav, event-type links (to `/events?type=...`), contact (WhatsApp, phone, email, address, socials), "Lagos • Abuja • Destination & Diaspora" strip, Privacy Policy and Booking Terms links, copyright with a **dynamic year** provided by an async Server Component with `"use cache"` (no `new Date()` in a normal Server Component).
- `FloatingWhatsApp`: fixed button on every route using `buildWhatsAppUrl`, 44px+ target, visible focus, never overlapping the cookie notice or footer content (adjust bottom offset), respects safe areas.
- `CookieNotice`: essential-only by default, NDPA-aware wording, "Accept" and "Decline non-essential", stored in `localStorage`, no analytics loaded before consent, keyboard-operable.
- `RouteTransition` per `DESIGN.md` 6.3: **no transform or opacity on the page wrapper**; on `pathname` change only reset scroll and call `ScrollTrigger.refresh()`.
- Skip-to-content link, `<header>`, `<main id="main">`, `<footer>` landmarks. Root layout with metadata defaults (title template, description) from `site.ts`.
- Stub pages for all routes so navigation works (a heading and short text each).

**Done when:**
- [x] All routes navigable; header, footer, theme toggle, floating WhatsApp, cookie notice work at 390 / 768 / 1440.
- [x] Menu, cookie notice and theme toggle fully keyboard-operable.
- [x] Footer year renders without `new Date()` in a normal Server Component.

---

## T5 — Hero video: encode scripts, docs and wiring

**Goal:** both videos' tooling exists, and the hero video is encoded and scrubbing correctly.

**Skills to load:** gsap-skills, playwright-cli (and optionally a verified combo-skills scroll-scrubbed-video skill instead of taste-skill; max 3 total)

**Requirements:**
- Create `scripts/encode-hero.sh` and `scripts/encode-section.sh` (executable, `set -euo pipefail`). Each takes the raw file path as `$1` and: checks `ffmpeg`/`ffprobe` are installed, confirms the source is **1920x1080** (fail with a clear message otherwise), runs the **desktop** and **mobile** encodes exactly as in `DESIGN.md` section 6.1, writes to `public/videos/hero.mp4` + `hero-mobile.mp4` (or `section*.mp4`), verifies **zero P/B frames** with the `ffprobe ... | sort | uniq -c` command (fail if anything other than `I` appears), checks size budgets (desktop at most 12 MB, mobile at most 5 MB; print a hint to raise `-crf` if over), and extracts posters `public/images/hero-poster.jpg` (first frame), `hero-poster-end.jpg` (last frame) (and `section-poster.jpg`, `section-poster-end.jpg`).
- Create `docs/VIDEO.md` documenting: the 1080p source requirement, the intra-frame encode, the exact commands, file names, budgets, verification, how to re-encode, and troubleshooting (choppy backward scrub = not all-intra; blurry mobile = wrong width).
- Run `scripts/encode-hero.sh reference/hero-raw.mp4`. If `reference/hero-raw.mp4` is missing, create the scripts and docs, build the component against the poster images only (use temporary gradient posters marked `TODO(client)`), tell the user the file is missing, and stop.
- `src/components/hero/HeroSection.tsx` (client): pinned video section following `DESIGN.md` 6.1 and 6.3 exactly: muted, `playsInline`, never autoplayed; `currentTime` driven by scroll through GSAP ScrollTrigger (down = forward, up = backward); wait for `loadedmetadata`; clamp time to `[0, duration - 0.05]`; update in `requestAnimationFrame` only when the time changed by at least 1/30 s; mobile source below 768px via `gsap.matchMedia()`; `100svh`; ignore mobile resize jumps; `activeTl` kept inside `matchMedia` and explicitly killed in cleanup (`activeTl?.scrollTrigger?.kill(); activeTl?.kill();`); before pinning call `window.scrollTo({ top: 0, behavior: "instant" })`, set `refreshPriority: 1`, call `ScrollTrigger.refresh()` after creating the pin; pin length about `+=250%` desktop and `+=200%` mobile; reduced-motion or video error shows the static `hero-poster-end.jpg` with no pin.
- Preload the hero first-frame poster in the document head: `<link rel="preload" as="image" href="/images/hero-poster.jpg" fetchPriority="high" />`.
- Must survive React 19 StrictMode (effects twice) with no duplicate triggers or leaked listeners.

**Done when:**
- [x] Both encode scripts and `docs/VIDEO.md` exist; hero encoded with zero P/B frames and within size budgets (or the missing-file stop was reported).
- [x] Hero scrubs forward and backward smoothly on desktop and mobile widths, with no StrictMode leaks.
- [x] Reduced-motion and video-error fallbacks show the end-frame poster, no pin.
- [x] Poster preload is in the head.

---

## T6 — Hero content and CTA

**Goal:** the copy, CTAs and scroll cue layered over the hero video.

**Skills to load:** taste-skill, reverse-engineer-marketing (scoped to hero copy and the WhatsApp CTA only), playwright-cli

**Requirements:**
- Eyebrow: "ZAVÉRAYA · Event décor & production". Headline (Cormorant, `--text-hero`): "Every occasion, beautifully staged." Sub-copy (2 sentences): the studio designs, builds and styles the room for weddings, corporate evenings, private dinners, milestones and memorials, across Lagos, Abuja and destination venues.
- Primary CTA "Plan your occasion on WhatsApp" (uses `buildWhatsAppUrl`); secondary "Explore styles" (to `/events`). Both 44px+ with visible focus.
- Scroll-linked copy states (transform/opacity only, at most 24px): state A visible at the start, fades out by about 35% of the pin progress; state B near the end ("Built around your occasion." plus the CTAs again) fades in over the last 15%.
- **"Scroll" cue is an accessible `<button>`** (`min-h-[44px]`, visible focus ring, label "Scroll to explore") that smoothly scrolls to the next section (`[data-hero-next]`). It fades out after the first scroll.
- Text stays legible over the video (use `--band-*` tokens, a subtle bottom-to-top gradient scrim, AA contrast).
- Hero uses the dark band tokens in both themes. Header is transparent here.
- Home page `src/app/page.tsx` renders `HeroSection` followed by a placeholder `<section data-hero-next>` marker.

**Done when:**
- [x] Hero copy, CTAs and states work at 390 / 768 / 1440 with legible contrast.
- [x] Scroll cue button scrolls smoothly to `[data-hero-next]` and is keyboard-accessible.
- [x] No horizontal overflow; reduced-motion shows the final state statically.

---

## T7 — Home: Occasions and What we do

**Goal:** the first two landing sections after the hero, establishing the multi-occasion positioning.

**Skills to load:** impeccable, taste-skill, gsap-skills

**Requirements:**
- **Occasions section** (id `occasions`, carries `data-hero-next`): eyebrow, headline "One studio. Every kind of occasion.", short intro. Five large tiles, one per event type, each linking to `/events?type=<slug>`: label, one-line description, count of styles from the catalogue (computed). Tile layout: asymmetric editorial grid on desktop (one large tile plus four), single column on mobile. Memorial tile copy is calm and quiet.
- **What we do section**: four capabilities with an icon (lucide) each: Event architecture and staging, Floral and spatial design, Lighting and ceilings, Styling and tablescapes; plus a 3 to 4 line paragraph on in-house studio, install and strike. Link "See our styles" to `/events`.
- Entry animations only through `revealOnScroll()` (translate at most 24px, 500 to 700 ms, `power2.out`).
- Tiles use temporary placeholder imagery from the catalogue (replaced at T19) and image `alt` text.

**Done when:**
- [x] Both sections render correctly in light and dark at 390 / 768 / 1440.
- [x] Tiles link to the filtered catalogue; counts are computed from data.
- [x] Reveals use `revealOnScroll()`; nothing stays at `opacity: 0` after client-side navigation.

---

## T8 — Home: How we work and pricing guidance

**Goal:** process and budget pre-qualification before the WhatsApp conversation.

**Skills to load:** impeccable, reverse-engineer-marketing (scoped to pricing guidance copy only), taste-skill

**Requirements:**
- **How we work** (from `src/data/process.ts`): 4 steps (Brief, Concept & quote, Build, On the night) in a horizontal numbered layout on desktop, vertical on mobile, each with a short line of real copy.
- **Pricing guidance** ("What shapes your quote"): six factors (guest count, venue and access, scale of installations, lighting and rigging, production days, delivery location) as a calm checklist, plus starting-from bands per event type read from the catalogue (all marked `TODO(client)`), with a note that diaspora and destination events are welcome and quoted in ₦ or by agreement. CTA "Get a tailored quote on WhatsApp" using `buildWhatsAppUrl` with topic "Pricing".
- Copy is honest, not salesy; no fake urgency or discounts.
- Reveals through `revealOnScroll()` only.

**Done when:**
- [ ] Both blocks render at 390 / 768 / 1440 in light and dark.
- [ ] Bands come from data, formatted with `formatNaira`; CTA opens a pre-filled WhatsApp message.

---

## T9 — Showcase scroll-video section

**Goal:** the second signature scroll-scrubbed video moment.

**Skills to load:** gsap-skills, playwright-cli, taste-skill

**Requirements:**
- Run `scripts/encode-section.sh reference/section-raw.mp4`. If the file is missing, build against temporary posters (marked `TODO(client)`), tell the user, and stop after building.
- `src/components/showcase/ScrollVideoSection.tsx` (client), pinned, using the same behaviour and cleanup rules as the hero (`DESIGN.md` 6.1 and 6.3): own `activeTl` in `gsap.matchMedia()` with explicit kill in cleanup, `loadedmetadata` wait, clamp, rAF throttle at 1/30 s, mobile source below 768px, `100svh`, reduced-motion/error fallback to `section-poster-end.jpg`. Default `refreshPriority` lower than the hero; call `ScrollTrigger.refresh()` after creating the pin.
- Dark band tokens in both themes. Three captions appear at progress milestones (transform/opacity only): "Rigging & structure" (0 to 33%), "Styling & detail" (33 to 66%), "Lighting & finish" (66 to 100%), each with one real sentence. Small progress indicator (1 / 3).
- Heading above the pin: "Watch a room come together." with a one-line description. After the pin, a CTA "Start your own design in the studio" linking to `/studio` and a WhatsApp secondary.
- Section placed on the home page after "How we work".

**Done when:**
- [ ] Section video encoded with zero P/B frames and within budgets (or the missing-file stop was reported).
- [ ] Scrubs forward and backward smoothly at 390 / 768 / 1440; downstream sections have correct positions after the pin.
- [ ] Reduced-motion and error fallbacks work; no StrictMode leaks.

---

## T10 — Catalogue: `/events` listing

**Goal:** the filterable catalogue with search, pagination and multi-image cards, plus the home "Featured styles" strip.

**Skills to load:** ui-ux-pro-max-skill, taste-skill, playwright-cli (ponytail for filter logic)

**Requirements:**
- `/events` page wrapped in `<Suspense fallback={...}>` where `useSearchParams()` is used. State lives in the URL: `?type=`, `?palette=`, `?guests=`, `?q=`, `?page=`.
- **Event type filter pills** as the primary control (All plus the five types), `aria-pressed`. A collapsible secondary row (Palette select/chips, Guest size select, text search) that collapses behind a "Filters" button on mobile. Result count line (`aria-live="polite"`), "Clear filters" button, and a friendly empty state with a WhatsApp CTA.
- Responsive grid: 1 column on mobile, 2 at tablet, **3 on desktop, 9 per page** (3 by 3). Accessible pagination (prev/next, page numbers, `aria-current`), page change scrolls to the top of the grid.
- **Catalogue cards** (`EventCard`): real-image slots (placeholders until T19), **multiple images per card** with in-card left/right arrows, dot indicators, touch swipe left/right (pointer events, no library), and **click-to-open lightbox** (separate from clicking the title, which opens `/events/[slug]`). Card meta: event-type label, title, one-line summary, guest range, price band (`formatNaira` or "Enquire for pricing"). Arrows and dots are 44px targets and keyboard-operable.
- **Lightbox** component (reused at T11): focus trap, Esc to close, arrow-key navigation, labelled, restores focus.
- **Featured styles strip** on the home page (after "What we do"): the `featured: true` items (6) in a 3-column grid with a "View all styles" link.
- Page `<h1>`, intro line, breadcrumbs not required.

**Done when:**
- [ ] Filters, search and pagination work and persist in the URL; 9 per page.
- [ ] Cards: arrows, dots, swipe and lightbox all work by mouse, touch and keyboard.
- [ ] Featured strip renders on the home page; layouts verified at 390 / 768 / 1440.

---

## T11 — Event detail page, gallery and "Explore this style" modal

**Goal:** `/events/[slug]` with a gallery, details and the categorized photo tour modal.

**Skills to load:** ui-ux-pro-max-skill, transitions.dev

**Requirements:**
- `src/app/events/[slug]/page.tsx`: `generateStaticParams` for all 15 slugs, `await params` inside `<Suspense fallback={...}>`, 404 for unknown slugs, per-item `generateMetadata`.
- Layout: breadcrumb (Events / type / title), `<h1>`, summary, a gallery (lead image large plus thumbnails, opening the shared lightbox), key facts (event type, guest range, palette, florals, lighting, price band), a clean **feature checklist** (kept free of photo clutter), two-paragraph description, and the primary CTA **"Enquire about this style"** (WhatsApp with the item's `whatsappTopic` and title) plus a secondary "Book a Discovery Call". "More from this occasion" row (3 related items of the same type).
- **"Explore this style" button** opens the **categorized photo tour modal**: accessible dialog (focus trap, Esc, labelled), categories `Stage & focal décor`, `Tablescapes`, `Florals`, `Lighting & ceiling`, `Entrance & details` as pills. Modal header and pills use `shrink-0`; the scrollable body uses `min-h-0 flex-1 overflow-y-auto` so pills are never clipped. Selecting a pill shows that category's images in a responsive grid; clicking an image opens the lightbox. Include the photo-consent line "Event photography is shown with the client's permission."
- Modal open/close uses a simple GSAP fade/scale (200 to 300 ms), reduced-motion respected.

**Done when:**
- [ ] All 15 detail pages build and render; unknown slug returns 404.
- [ ] Explore modal: pills never clipped, body scrolls, focus trap and Esc work.
- [ ] CTA messages include the style title and topic; verified at 390 / 768 / 1440.

---

## T12 — `/studio` shell and static configurator (no 3D yet)

**Goal:** the fully working configurator experience using the static fallback path, before any WebGL exists.

**Skills to load:** ui-ux-pro-max-skill, ponytail, taste-skill

**Requirements:**
- `/studio` page with two tabs: "Design your occasion" (default) and "360° venue walkthroughs" (placeholder panel until T14). Tabs are accessible (`role="tablist"`), URL hash or query driven, wrapped in `<Suspense>` if `useSearchParams()` is used.
- Steps/controls: Occasion (5), Palette (5), Floral style (4), Lighting mood (4), Layout (4), as rounded pill selectors (radios in groups, labelled, visible focus, 44px targets). One shared state object (`useReducer` or plain `useState`; keep it minimal).
- **Static preview**: the preview area shows the current combination using pre-rendered images keyed by occasion and palette (temporary placeholders until T19), crossfaded with GSAP (200 to 300 ms) when options change; lighting mood and floral style are shown as overlay/tint and a caption. Works with no WebGL.
- **Summary bar** (sticky bottom on mobile): "Your design: <occasion> · <palette> · <florals> · <lighting> · <layout>" and a primary button **"Send my design on WhatsApp"** using `buildWhatsAppUrl`, plus a secondary "Reset". An `aria-live="polite"` text summary of the current selection.
- Capability gate helper `src/lib/capability.ts`: `shouldUseStaticFallback()` returning true on `prefers-reduced-motion`, `navigator.connection?.saveData`, `navigator.deviceMemory <= 2`, `navigator.hardwareConcurrency <= 4`, no WebGL2 or a context-lost flag. Not used for rendering yet; unit-check it with sample inputs.
- Do not install `three` in this task.

**Done when:**
- [ ] Every option changes the preview and summary; the WhatsApp message contains all five choices.
- [ ] Fully usable by keyboard; `aria-live` summary updates; verified at 390 / 768 / 1440.
- [ ] No Three.js in the bundle.

---

## T13 — `/studio` 3D scene (the Three.js exception)

**Goal:** add the lazy-loaded procedural 3D scene on top of the working static configurator.

**Skills to load:** gsap-skills, ponytail, taste-skill

**Requirements:**
- Install `three` and `@react-three/fiber` with `@latest` (and `@react-three/drei` only if a specific helper is justified in `docs/STACK.md`). Record versions.
- `src/components/studio/StudioScene.tsx` loaded via `next/dynamic` with `ssr: false`, mounted only after the visitor presses "Start designing in 3D" or when `shouldUseStaticFallback()` is false and the studio block is in view. **Never** mounted on first paint of the home page.
- Scene (procedural only): a simple ballroom volume with arches, a stage or table composition that changes by **layout**, drapery planes, instanced low-poly floral clusters that change by **floral style**, point lights and emissive glows that change by **lighting mood**, material colours that change by **palette**. No external 3D model files over 200 KB total. No real-time shadow maps (fake contact shadows).
- Option changes tween plain objects/uniforms with **GSAP** and invalidate the frame. `frameloop="demand"`, `dpr` capped at 1.5, pause when offscreen (IntersectionObserver), dispose geometries/materials/textures on unmount, handle context loss by switching to the static preview.
- If `shouldUseStaticFallback()` is true, keep the static preview and show a small note ("Showing the lightweight preview"). No error states visible to the visitor.
- Canvas has `aria-label`; all controls remain the T12 pills. Orbit/drag is optional and must not trap scroll on touch (page scroll must still work).
- **Bundle check:** run the production build and confirm the three/r3f chunk is **under 300 KB gzipped** and absent from the main bundle and from every route except `/studio` (and the on-demand block). Record sizes in `docs/STACK.md`.

**Done when:**
- [ ] 3D scene responds to all five option groups; sync with the summary bar and WhatsApp message.
- [ ] Static fallback engages under the capability gate and on context loss.
- [ ] Studio chunk under 300 KB gzipped and not in other routes; no console errors; no scroll trapping on mobile.

---

## T14 — `/studio` 360° venue walkthroughs

**Goal:** the second studio tab, replacing the old `/gallery`.

**Skills to load:** ui-ux-pro-max-skill, transitions.dev

**Requirements:**
- Tab "360° venue walkthroughs": a list of 3 walkthrough cards (for example "Grand ballroom", "Garden pavilion", "Intimate dining room"), each opening an equirectangular viewer. The viewer is built on the same Three.js stack (lazy-loaded, same rules as T13: capability gate, dpr cap, dispose, context-loss fallback to a flat panorama strip with drag/scroll). If another library would be required, **ask the user first**.
- Controls: drag/touch to look, keyboard arrows, zoom buttons, "Reset view", a visible "Close" button. Images are optimized equirectangular WebP at most 4096 px wide (placeholders until T19, marked `TODO(client)`).
- Add a "photo-consent" line under the walkthrough cards.
- Add a redirect from `/gallery` to `/studio#walkthroughs` in `next.config.ts` (permanent), so old links keep working.

**Done when:**
- [ ] Three walkthroughs open and navigate by mouse, touch and keyboard.
- [ ] Fallback works without WebGL; `/gallery` redirects to the walkthroughs tab.
- [ ] No console errors; verified at 390 / 768 / 1440.

---

## T15 — Forms: enquiry, discovery call, `/contact`

**Goal:** the compliant enquiry and discovery-call flows, frontend-only, ending in WhatsApp.

**Skills to load:** ui-ux-pro-max-skill, Nigeria_vibe_compliance

**Requirements:**
- `/contact` page, wrapped in `<Suspense>` for `useSearchParams()`. Query `?intent=discovery-call` preselects the discovery-call mode; `?type=` preselects the event type; `?style=<slug>` prefills the style of interest.
- **Enquiry form** fields: name, email, WhatsApp number (validated to a Nigerian or international format, `+234` hint), event type (the five types plus "Other"), location (Lagos, Abuja, Port Harcourt, Destination or diaspora), estimated guest count (band select), target date or season, "tell us about your occasion" (optional textarea), **"Keep my event private / no social posting"** switch (optional), and an unchecked **NDPA consent checkbox** with clear wording and links to `/privacy` and `/terms`. Inline validation with accessible error messages (`aria-describedby`, `aria-invalid`), no placeholder-only labels.
- **Discovery-call mode** fields: name, WhatsApp number, preferred day and time window, topic. If `site.ts` has a Calendly placeholder URL, also show a "Pick a time" link.
- On submit (valid), open WhatsApp with a pre-filled, line-broken message via `buildWhatsAppUrl` (including the private-event answer and the consent statement) and show a calm confirmation panel with the WhatsApp link as a fallback if the popup is blocked. No data is stored or sent anywhere else.
- Contact details panel: WhatsApp, phone, email, address, hours, socials, from `site.ts`. International and diaspora bookings note.
- Reuse the form component on event detail pages where an inline enquiry is wanted only if it adds no extra complexity (otherwise link to `/contact?style=<slug>`).
- Prices, hours and the address are `TODO(client)`.

**Done when:**
- [ ] Both modes validate, require consent, and open a correct WhatsApp message including the private-event answer.
- [ ] Query-param preselection works; fully keyboard- and screen-reader-operable.
- [ ] Verified at 390 / 768 / 1440 with long inputs and error states.

---

## T16 — Reviews section

**Goal:** the pausable two-row marquee and the All Reviews modal.

**Skills to load:** taste-skill, gsap-skills, ui-ux-pro-max-skill

**Requirements:**
- Home section after the showcase: heading "What clients say", rating and review count from `site.ts` (marked `TODO(client)`), a "Review us on Google" pill button (`reviewLink` from `site.ts`).
- **Pausable two-row infinite GSAP marquee** on **both mobile and desktop** (row 2 moves in the opposite direction), seamless loop, **pause on hover, focus and touch**, and a visible pause/play control. Reduced-motion: no movement (static, horizontally scrollable rows).
- Review cards: quote (truncated), name, event type, "Read more" opening the **All Reviews modal**; a "Read all reviews" button opens the same modal. Modal is accessible (focus trap, Esc to close, labelled, scrollable body).
- Reviews in `reviews.ts` are clearly marked placeholders (`TODO(client)`); never copy another business's reviews. **Do not emit AggregateRating or Review JSON-LD** while reviews are placeholders (add a code comment at the T21 hook).
- Entry animation through `revealOnScroll()`.

**Done when:**
- [ ] Marquee loops seamlessly, pauses on hover/focus/touch, and has a working pause control.
- [ ] Modal is accessible; Google pill uses the config link.
- [ ] Verified at 390 / 768 / 1440; reduced-motion shows a static layout.

---

## T17 — About, Past events, FAQ, legal pages

**Goal:** the remaining content pages and sections.

**Skills to load:** impeccable, taste-skill, ui-ux-pro-max-skill

**Requirements:**
- **Past events showcase** (home section and `/about`): 6 entries from `past-events.ts` as a calm image grid with a caption (event type, venue type, guest scale, season), opening the lightbox. Photo-consent line. Marked `TODO(client)` for all invented specifics.
- **FAQ** (home section and `/about`): accessible accordion (button, `aria-expanded`, keyboard operable) from `faq.ts`, 8 real answers.
- **`/about`**: brand story (studio philosophy, in-house design and build team, how occasions of every kind are treated with equal care, including memorials), values (3), the service-area strip, a closing WhatsApp CTA. Invented facts (founding year, team size, awards) are `TODO(client)`.
- **`/privacy`**: a real, readable NDPA-aware privacy policy draft (what the site collects: nothing is stored server-side; WhatsApp message content; cookie notice and local storage; contact for data requests; retention; user rights under the NDPA; photo consent) with a clear note `TODO(client): have counsel review before launch`.
- **`/terms`** ("Booking Terms"): a real draft covering enquiries versus bookings, deposits and payment schedule (placeholders `TODO(client)`), cancellations and postponements, third-party venue and vendor responsibilities, damage and liability, photography consent, force majeure, governing law (Nigeria), also marked `TODO(client): legal review`.
- Both legal pages are linked from the footer and the forms.

**Done when:**
- [ ] About, Past events, FAQ, Privacy and Terms render in light and dark at 390 / 768 / 1440.
- [ ] Accordion and lightbox are keyboard-operable; legal drafts are flagged for review.

---

## T18 — Home page assembly and flow review

**Goal:** the home page reads as one coherent, correctly ordered experience.

**Skills to load:** taste-skill, impeccable, playwright-cli

**Requirements:**
- Final order: Hero (pinned video) → Occasions → What we do → Featured styles → How we work → Pricing guidance → Showcase (pinned video) → Past events → Reviews → FAQ → CTA band ("Tell us about your occasion", dark band, WhatsApp primary and discovery call secondary) → Footer.
- Confirm only **two** pinned sections exist, ScrollTrigger positions are correct after both pins (no overlap, no gaps), and no section is left at `opacity: 0` after client-side navigation away and back.
- Rhythm check: alternate light/dark bands deliberately, consistent section spacing, consistent heading pattern (eyebrow, display headline, intro).
- Review all copy for tone (no banned hype words), multi-occasion balance (no wedding-only assumptions), and the memorial tone.

**Done when:**
- [ ] The home page flows in the specified order at 390 / 768 / 1440 with only two pins.
- [ ] Navigating away and back never leaves content hidden or the page blank.
- [ ] Copy review complete.

---

## T19 — Swap in real photography (no placeholders left)

**Goal:** wire the generated photography into the data files and remove every placeholder.

**Skills to load:** ponytail, andrej-karpathy-skills

**Requirements:**
- Input: the user places the generated images following the Deliverable E manifest into `public/images/` (`events/<slug>/<category>-<n>.webp`, plus feature images). If any are missing, list the missing paths, wire the rest, and stop.
- Update `src/data/events.ts` (all 105 images), `past-events.ts`, occasion tiles, studio static previews, 360° equirectangular images, About imagery and the OG image so they point at real files. Use `next/image` with correct `width`/`height` or `fill` + `sizes`, descriptive `alt`, `priority` only for above-the-fold images, and blur placeholders where practical.
- Verify every referenced file exists with a script (`scripts/check-images.mjs`) that fails on any missing or oversize file (target: card images at most 250 KB, gallery images at most 400 KB, 360° at most 1.5 MB).
- **Delete** `public/images/_placeholders/` and every `TODO(client): replace at T19` reference. Search the repo for leftover placeholder paths and `.svg` placeholder usage; none may remain in production code.
- Confirm no photograph shows people unless the brief allowed it, no text/watermarks, and the set is visually consistent.

**Done when:**
- [ ] `scripts/check-images.mjs` passes; no placeholder files or references remain.
- [ ] All images use `next/image` with alt text; LCP image prioritized.
- [ ] Verified at 390 / 768 / 1440.

---

## T20 — Transitions and micro-interactions

**Goal:** polish within the motion budget.

**Skills to load:** transitions.dev, gsap-skills

**Requirements:**
- Hover/focus states for buttons, cards and pills (transform/opacity only, 200 to 300 ms).
- Image reveal on cards (fade only, at most a 24px translate), menu and modal transitions, filter-change fade on the catalogue grid, lightbox open/close, cookie notice entrance.
- `RouteTransition` stays free of `transform` and `opacity: 0` on the page wrapper (verify again), only resets scroll and refreshes ScrollTrigger on `pathname` change.
- Respect `prefers-reduced-motion` everywhere. No new animation library.
- Audit: search for any animation exceeding 24px translate, 700 ms, or animating layout properties; fix.

**Done when:**
- [ ] All interactions stay within the motion budget; reduced-motion verified.
- [ ] No route navigation leaves a blank `<main>` or stuck opacity.

---

## T21 — SEO, metadata, JSON-LD

**Goal:** production-ready metadata and structured data.

**Skills to load:** andrej-karpathy-skills, plus a verified combo-skills SEO/metadata skill only if it exists and is relevant (max 2 total)

**Requirements:**
- `metadataBase` from `site.ts` (`https://zaveraya.ng`, `TODO(client)`); unique `title` and `description` per route; canonical URLs; Open Graph and Twitter cards using an OG image (1200x630 generated from the brand, then photography); `src/app/sitemap.ts` (all routes including the 15 event slugs), `src/app/robots.ts`, `manifest.ts`.
- JSON-LD: `LocalBusiness` (name, description, areaServed Lagos and Abuja, telephone, sameAs, `TODO(client)` markers for unverified fields), `BreadcrumbList` on detail pages, `FAQPage` on pages showing the FAQ, `ItemList` on `/events`. **Do not** include `AggregateRating`/`Review` while reviews are placeholders (leave the commented hook).
- `lang="en-NG"` on `<html>`, correct heading hierarchy (one `<h1>` per page), descriptive link text, image alt text audit.
- Verify with the built output (`view-source` or fetch of the HTML) that tags are present, and validate the JSON-LD parses.

**Done when:**
- [ ] Every route has unique metadata, canonical and social tags; sitemap and robots work.
- [ ] JSON-LD present and valid; no fake ratings.

---

## T22 — QA, performance, accessibility

**Goal:** prove the whole site meets the bar.

**Skills to load:** playwright-cli, superpowers (debugging and verification), impeccable

**Requirements:**
- Delete the temporary `/_tokens` page.
- Write `scripts/qa.mjs` (Playwright): for every route (`/`, `/events`, three sample `/events/[slug]`, `/studio` both tabs, `/about`, `/contact`, `/privacy`, `/terms`) at **390, 768 and 1440 px**, in light and dark: take screenshots, record console errors and failed requests, check horizontal overflow, check all interactive targets are at least 44px, and run an automated a11y scan (axe-core) with zero serious/critical issues.
- Interaction tests: filters and pagination, card carousel and lightbox, explore modal, reviews modal and marquee pause, forms (valid and invalid), theme toggle without flash, cookie notice, mobile menu, FAQ accordion, studio options and WhatsApp message, client-side navigation away from and back to the home page (no blank screen, no stuck opacity), hard refresh mid-scroll on the pinned sections.
- Performance: Lighthouse mobile on `/`, `/events`, `/events/[slug]`, `/studio`: LCP under 2.5 s, CLS under 0.1, no layout shifts from fonts or images. Confirm the Three.js chunk is only on `/studio` and under 300 KB gzipped; confirm hero and section videos are intra-only (ffprobe) and within size budgets; list the largest 10 assets.
- Hygiene: `npm audit` reviewed, `npm ls --depth=0` recorded, no `any`, no unused template SVGs, only the root `.git`, `.agent/**` excluded, no `TODO(client)` hidden anywhere without being listed in the README.
- Keyboard-only and `prefers-reduced-motion` full pass.
- Fix every failure found, re-run, and record results in `docs/QA.md`.

**Done when:**
- [ ] `scripts/qa.mjs` passes at all three widths in light and dark with zero console errors and zero horizontal overflow.
- [ ] Lighthouse mobile LCP under 2.5 s and CLS under 0.1 on the four checked routes; axe has no serious/critical issues.
- [ ] `docs/QA.md` records results; `lint`, `typecheck` and `build` pass.

---

## T23 — README and handover

**Goal:** the owner can edit and maintain the site without the agent.

**Skills to load:** andrej-karpathy-skills

**Requirements:**
- `README.md` covering: what the site is; stack and versions; how to run, build and deploy to Vercel (no env vars needed); folder map; **how to edit content** (`src/config/site.ts` and each `src/data/*.ts`, with a short example for adding a catalogue item, a review, an FAQ and a past event); **where the videos go** (`reference/*-raw.mp4` raw 1080p sources, `public/videos/*` outputs) and **how to re-encode** (`scripts/encode-hero.sh`, `scripts/encode-section.sh`, `docs/VIDEO.md`); how to add/replace images and run `scripts/check-images.mjs`; how the WhatsApp message builder works; how to change the number; the Three.js studio notes and fallback rules; the theme tokens.
- A **`TODO(client)` checklist**: every placeholder value (domain, email, address, socials, review link/rating/count, reviews text, prices, Calendly link, past-event details, about facts, legal review) with the file where it lives.
- A "Before launch" checklist: replace placeholders, counsel review of Privacy and Terms, connect the domain, set up Search Console, check WhatsApp number, confirm photo consents.

**Done when:**
- [ ] README complete, including the `TODO(client)` checklist and the re-encode instructions.
- [ ] A new developer could add a catalogue item and re-encode a video by following it alone.
