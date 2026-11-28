# ZAVÉRAYA — Stack & Verified Versions

Recorded at T0 from `npm ls --depth=0` and `npm view <pkg> version`.

## Core Dependencies

| Package | Installed Version | Notes |
|---|---|---|
| `next` | `16.4.6` | App Router, Turbopack default, `cacheComponents: true`, `partialPrefetching: true` |
| `react` | `19.3.0` | React 19 (StrictMode double-invokes effects in dev) |
| `react-dom` | `19.3.0` | Paired with `react@19.3.0` |
| `gsap` | `3.15.1` | Only animation library (ScrollTrigger registered once in `src/lib/gsap.ts`) |
| `@gsap/react` | `2.1.2` | `useGSAP({ scope })` hook |
| `lucide-react` | `1.83.0` | UI icons |
| `three` | `0.187.0` | Procedural 3D scene for `/studio` only (installed at T13; chunk `239.4 KB` gzipped, `< 300 KB` budget) |
| `@react-three/fiber` | `9.8.2` | React 19 renderer for Three.js on `/studio` (`frameloop="demand"`, `dpr={[1, 1.5]}`) |

## Dev Dependencies

| Package | Installed Version | Notes |
|---|---|---|
| `tailwindcss` | `4.3.3` | Tailwind CSS v4 (`@import "tailwindcss";` + `@theme`) |
| `@tailwindcss/turbopack` | `4.3.3` | Turbopack CSS loader |
| `typescript` | `5.9.3` | `strict: true`, `tsc --noEmit` |
| `eslint` | `9.39.5` | Flat config (`eslint.config.mjs`) |
| `eslint-config-next` | `16.4.6` | `core-web-vitals` + `typescript` presets |
| `playwright` | `1.65.1` | Browser verification & QA (`scripts/qa.mjs` at T22) |
| `@types/node` | `20.19.43` | Node types |
| `@types/react` | `19.3.3` | React 19 types |
| `@types/react-dom` | `19.3.0` | React DOM 19 types |
| `@types/three` | `0.187.0` | Three.js TypeScript types (added at T13) |

## Next.js 16 Guardrails & Breaking Changes

From `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md` and `instant-navigation.md`:

1. **`cacheComponents: true` (and `partialPrefetching: true`):**
   - Dynamic/runtime values (including `new Date()`) must not be called in a normal uncached Server Component. Put dynamic values like the footer copyright year in an async Server Component with `"use cache"`, or wrap uncached runtime reads in `<Suspense>`.
2. **Async Request APIs (`params`, `searchParams`, `cookies()`, `headers()`):**
   - Synchronous access is removed in Next.js 16. Dynamic `[slug]/page.tsx` routes must `await params` (inside `<Suspense fallback={...}>` for instant navigation).
3. **`useSearchParams()` & Instant Navigation:**
   - Client components calling `useSearchParams()` suspend during prerendering and must be wrapped in `<Suspense fallback={...}>` below the shared layout.
4. **Turbopack by default:**
   - `next dev` and `next build` use Turbopack by default. Top-level `turbopack` config is used in `next.config.ts`.
5. **ESLint CLI:**
   - `next lint` is removed in favour of the `eslint` CLI (`eslint.config.mjs`). `.agent/**` is excluded in both `eslint.config.mjs` and `tsconfig.json`.
6. **Smooth scrolling:**
   - Add `data-scroll-behavior="smooth"` to `<html>` whenever `scroll-behavior: smooth` is set in `globals.css`.

## WCAG AA Contrast Adjustments (T2)

Verified via `scripts/check-contrast.mjs`:
- Light `--brass` nudged `#B08D4F` → `#A68242` (3.31:1 on `#FAF6EE`, passing 3:1 large text/UI).
- Dark `--emerald` nudged `#2E8B6A` → `#247A5B` (5.24:1 with `#FFFFFF` text, passing 4.5:1 normal text).
- All remaining pairs pass 4.5:1+ (body) and 3.0:1+ (UI/large).
