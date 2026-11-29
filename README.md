# ZAVÉRAYA

Website for **ZAVÉRAYA** — an event decoration and production studio serving Lagos, Abuja, and destination venues across weddings, corporate galas and product launches, birthdays and private dinners, naming ceremonies and graduations, and funerals and memorials.

---

## Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI & Styling:** React `19.3.0`, Tailwind CSS v4 `4.3.3`, TypeScript `5.9.3`, Lucide Icons `1.83.0`
- **Typography:** Cormorant Garamond (display) + Manrope (body/UI) via `next/font/google`
- **Animation:** GSAP `3.15.1` + `@gsap/react` `2.1.2` (only animation library)
- **Virtual Studio (3D & 360°):** `three` `0.187.0` + `@react-three/fiber` `9.8.2` (lazy-loaded on `/studio` only, `239.4 KB` gzipped)

See [docs/STACK.md](docs/STACK.md) for full version records and Next.js 16 guardrails.

---

## Quick Start & Deployment

```bash
npm install
npm run dev        # local dev server (http://localhost:3000)
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm run start      # serve production build locally
```

### Deploying to Vercel

- Connect the repository to Vercel with default Next.js build settings (`npm run build`).
- **No environment variables are required** — the site is frontend-only and routes enquiries directly to WhatsApp.

---

## Folder Map

```text
├── public/
│   ├── images/
│   │   ├── about/           # Studio & materials flatlay photos
│   │   ├── events/<slug>/   # 7 WebP photos per event style (105 total)
│   │   ├── past-events/     # 6 selected commission photos
│   │   ├── studio/          # 25 static preview renders + 3 equirectangular 360° panoramas
│   │   ├── hero-poster*.jpg # Hero video start/end frames
│   │   ├── section-poster*.jpg # Showcase video start/end frames
│   │   └── og-image.jpg     # 1200×630 Open Graph image
│   └── videos/              # All-intra MP4s (hero*, section*)
├── reference/               # Raw 1920×1080 source videos (hero-raw.mp4, section-raw.mp4)
├── scripts/
│   ├── encode-hero.sh       # Re-encode hero video + posters
│   ├── encode-section.sh    # Re-encode showcase video + posters
│   ├── check-images.mjs     # Verify all 145 image paths & size budgets
│   └── qa.mjs               # Playwright QA across 390/768/1440 light & dark
├── src/
│   ├── app/                 # App Router pages, sitemap, robots, manifest
│   ├── components/          # UI components grouped by feature
│   ├── config/site.ts       # Brand config, WhatsApp number, contact details, taxonomies
│   ├── data/                # Catalogue, reviews, FAQs, process, past events, studio options
│   ├── lib/                 # gsap, revealOnScroll, WhatsApp URL builder, formatters, capability gate
│   └── types/               # Shared TypeScript interfaces
└── docs/                    # STACK.md, VIDEO.md, QA.md
```

---

## How to Edit Content

All business data lives in `src/config/site.ts` and `src/data/*.ts`.

### Changing the WhatsApp number

Edit `whatsappNumber`, `whatsappDisplay`, `whatsappDigits`, `phone`, and `phoneDisplay` in `src/config/site.ts`. Every WhatsApp CTA uses `buildWhatsAppUrl({ topic, details })` in `src/lib/whatsapp.ts`.

### Adding a catalogue style (`src/data/events.ts`)

1. Add 7 WebP images in `public/images/events/<new-slug>/` (`stage-focal-1.webp`, `stage-focal-2.webp`, `tablescapes-1.webp`, `tablescapes-2.webp`, `florals-1.webp`, `lighting-ceiling-1.webp`, `entrance-details-1.webp`).
2. Append a new `EventItem` object to `events` in `src/data/events.ts`:

```ts
{
  slug: "velvet-courtyard-dinner",
  title: "Velvet Courtyard Dinner",
  eventType: "birthdays-private-dinners",
  summary: "Candlelit courtyard table with deep emerald runners and brass lanterns.",
  description: [
    "First paragraph describing the spatial direction.",
    "Second paragraph describing installation and tableware details.",
  ],
  paletteFamily: "Emerald & Ivory",
  palette: ["Deep Emerald", "Warm Ivory", "Brushed Brass"],
  florals: ["Ivory Garden Roses", "Olive Branches"],
  lighting: ["Candlelight", "Warm String Wash"],
  guestMin: 24,
  guestMax: 60,
  startingFromNgn: 1400000,
  priceBand: "From ₦1,400,000",
  featured: false,
  images: eventImages("velvet-courtyard-dinner", "Velvet Courtyard Dinner"),
  whatsappTopic: "Velvet Courtyard Dinner (Private Dinner)",
}
```

3. Run `node scripts/check-images.mjs` to verify all images exist and meet size budgets.

### Adding a review, FAQ, or past event

- **Reviews:** edit `src/data/reviews.ts`. Once placeholder reviews are replaced with real verified reviews, set `isPlaceholder: false` and update `siteConfig.reviews` in `src/config/site.ts`.
- **FAQs:** append `{ id, question, answer }` to `faqs` in `src/data/faq.ts`.
- **Past events:** add a WebP image in `public/images/past-events/` and append a `PastEvent` entry in `src/data/past-events.ts`.

---

## Videos & Re-encoding

The two pinned scroll-scrubbed videos require **1920×1080 (1080p)** source files with 100% intra-frames (`I`-frames only) so backward scrubbing is instant.

- **Raw sources:** `reference/hero-raw.mp4` and `reference/section-raw.mp4`
- **Outputs:** `public/videos/hero.mp4` (`<= 12 MB`), `hero-mobile.mp4` (`<= 5 MB`), `section.mp4` (`<= 12 MB`), `section-mobile.mp4` (`<= 5 MB`), plus start/end posters in `public/images/`.

To re-encode after replacing a raw video (requires `ffmpeg` and `ffprobe`):

```bash
bash scripts/encode-hero.sh reference/hero-raw.mp4
bash scripts/encode-section.sh reference/section-raw.mp4
```

See [docs/VIDEO.md](docs/VIDEO.md) for exact flags and troubleshooting.

---

## Images & Size Verification

- Replace or add `.webp` files in `public/images/` and run:

```bash
node scripts/check-images.mjs
```

This checks that all 145+ referenced images exist, no placeholder paths remain, and file sizes stay within budget.

---

## Virtual Studio (`/studio`) & Theme Tokens

- **3D & 360° capability gate (`src/lib/capability.ts`):** `shouldUseStaticFallback()` automatically engages the lightweight static preview / horizontal panorama strip on `prefers-reduced-motion`, `saveData`, `deviceMemory <= 2`, `hardwareConcurrency <= 4`, missing WebGL2, or `webglcontextlost`.
- **Theme tokens (`src/app/globals.css`):** Ivory & Emerald palette (`--surface`, `--surface-elevated`, `--surface-muted`, `--ink`, `--emerald`, `--brass`, `--brass-ink`) with `html.dark` overrides and fixed `--band*` dark architectural tokens.

---

## `TODO(client)` Checklist

Replace or confirm every placeholder item below before launch:

- [ ] **Domain & URL:** `domain` and `url` in `src/config/site.ts` (also used in `src/app/layout.tsx`, `sitemap.ts`, `robots.ts`)
- [ ] **Studio email:** `email` in `src/config/site.ts`
- [ ] **Studio street address & hours:** `address` and `hours` in `src/config/site.ts`, plus `addressLocality` in `src/app/layout.tsx`
- [ ] **Social handles & links:** `socials` (`instagram`, `pinterest`, `tiktok`) in `src/config/site.ts`
- [ ] **Google review link, rating & review count:** `reviews` in `src/config/site.ts`
- [ ] **Verified client reviews:** `reviews` array in `src/data/reviews.ts` (and `isPlaceholder` flag before adding any `AggregateRating` JSON-LD)
- [ ] **Discovery call scheduling link:** `discoveryCallUrl` in `src/config/site.ts`
- [ ] **Starting price bands:** `startingFromNgn` and `priceBand` in `src/data/events.ts`
- [ ] **Past-event specifics:** `pastEvents` titles/seasons in `src/data/past-events.ts`
- [ ] **About page facts:** founding year/team details in `src/app/about/page.tsx`
- [ ] **Legal counsel review:** `src/app/privacy/page.tsx` and `src/app/terms/page.tsx` (deposit %, cancellation windows in `src/data/faq.ts` and `src/app/terms/page.tsx`)

---

## Before Launch Checklist

- [ ] Complete all `TODO(client)` items above
- [ ] Have legal counsel review `/privacy` (NDPA 2023) and `/terms`
- [ ] Connect production domain on Vercel and verify SSL
- [ ] Submit `/sitemap.xml` in Google Search Console
- [ ] Test WhatsApp CTAs on mobile and desktop against `+234 903 306 9636`
- [ ] Confirm written client photo consent for all published event photography
