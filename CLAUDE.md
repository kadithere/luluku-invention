# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Critical: read the bundled Next.js docs first

@AGENTS.md

This is **Next.js 16.2.10 with the App Router** — a version newer than most training data. APIs, conventions, and file layout may differ from what you remember. Before writing any Next.js code (routing, data fetching, caching, server/client components, route handlers, metadata), read the relevant guide under `node_modules/next/dist/docs/01-app/`. Heed deprecation notices.

## Commands

```bash
npm run dev     # start dev server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint (flat config, eslint-config-next core-web-vitals + typescript)
```

There is no test runner configured yet. TypeScript is `strict` and `noEmit` — type-check with `npx tsc --noEmit`.

## Project state & architecture

LULUKU is a mobile-first waste-management web app for Denpasar (Bahasa Indonesia UI). It was ported from a Claude Design project (the app prototype "LULUKU App.html" + the "Landing LULUKU" page); see the PRD for the full feature spec. It is a self-contained client demo — all data is static and lives in `src/lib/`, there is no backend.

### Routing convention (important)

Next.js requires each route file to be named `page.tsx`, but here **every `page.tsx` is a one-line re-export** (`export { default } from "./<feature>"`) and the real component lives in a **feature-named file** beside it. So you edit `dashboard.tsx`, `peta.tsx`, `landing.tsx` — never a wall of identical `page.tsx` tabs. When adding a route, follow the same pattern: `<feature>.tsx` holds the component, `page.tsx` re-exports it.

Two shells, split by a route group:

- **`src/app/page.tsx` → `src/app/landing.tsx`** — the public marketing landing at `/`. It has its **own** navbar + footer and is **not** wrapped in the app shell.
- **`src/app/(app)/`** — a route group (the `(app)` segment is invisible in the URL) whose `layout.tsx` wraps children in `<AppShell>`. Contains the app routes, each as `<feature>/page.tsx` (stub) + `<feature>/<feature>.tsx` (component): `dashboard`, `peta`, `jadwal`, `solusi`, `direktori`, `setor`, `kalkulator`, `lapor`, `karbon` (static, no `"use client"`), `bot`. Each is a client component owning its own local state.

### Layout of the code

- **`src/lib/data.ts`** — the single source of truth for domain data (`LOCS`, `CATMETA`, `STATUSMETA`, `SCHED`, `RATES`), the decision-tree config, wizard slots, the Luku Bot answer function, and pure helpers (`enrich`, `fmtRp`, `buildIcs`). Add/adjust app data here, not inside components.
- **`src/app/globals.css`** — the design system's home: the Fresh Forest palette lives in an `@theme` block that exposes each colour as a Tailwind utility (`--color-primary` → `bg-primary`/`text-primary`, `--color-leaf`, `--color-line2`, `--color-accent-ink`, …), plus the `lk*` keyframes surfaced as `animate-*` utilities (`animate-fade`, `animate-pulse-soft`, `animate-scan`, `animate-float`, `animate-spin-slow`), the base reset, and a few helper classes (`.no-scrollbar`, `.lk-carousel`, Leaflet overrides). Add new brand colours or animations here so they stay available as utilities. (There is no `theme.ts` — colours come from Tailwind utilities, not a JS palette object.)
- **`src/components/AppShell.tsx`** — `"use client"` responsive shell for the `(app)` group: sticky desktop top-nav + "Lainnya" dropdown, and a mobile header + fixed bottom tab bar. Desktop vs mobile is pure CSS via Tailwind's `lg:` prefix (`hidden … lg:block` for the desktop nav, `lg:hidden` for the mobile chrome) — there is **no** JS device toggle (the prototype's simulator was intentionally dropped). Active nav state comes from `usePathname`. The app home is `/dashboard`; `/` is the landing.
- **`src/components/Reveal.tsx`** — `"use client"` scroll-reveal (fade + rise) driven by GSAP ScrollTrigger (dynamically imported), used across the landing and kept in sync with its ScrollSmoother. Falls back to visible if GSAP can't run (reduced motion, import failure).

### Feature dependencies

Installed for this app; reach for these rather than adding alternatives: **leaflet** (maps — see below), **chart.js**/**react-chartjs-2** (charts; current karbon view uses hand-rolled CSS bars), **date-fns**, **fuse.js** (fuzzy search), **ics**/`buildIcs` (`.ics` calendar export in `/jadwal`), **html2canvas** (share-card capture), **gsap** (ScrollSmoother smooth-scrolling on the landing — fixed chrome must stay outside `#smooth-content`).

### Leaflet (the one real gotcha)

`/peta` uses raw Leaflet, not `react-leaflet`. Leaflet touches `window` at import time, so it is **never** imported at module scope — the CSS is imported statically (`import "leaflet/dist/leaflet.css"`) but the library is loaded inside `useEffect` via `(await import("leaflet")).default`. Marker/layer objects live in refs (outside React); `renderMarkers` is a stable `useCallback` reading the active category from a ref. Keep this pattern for any new map work.

## Conventions

- **Import alias:** `@/*` maps to the repo root (see `tsconfig.json`), so imports read `@/src/lib/...`, `@/src/components/...`.
- **Styling:** the app is styled with **Tailwind v4 utility classes** (`@import "tailwindcss"` in `globals.css`) using the Fresh Forest colours defined in the `@theme` block — write `className="bg-primary text-white"`, `border-line2`, `bg-leaf`, `text-accent-ink`, `animate-fade`, etc., and match the surrounding utility approach. Arbitrary values are used freely for one-off sizing/shadows (`text-[19px]`, `rounded-[14px]`, `shadow-[0_24px_60px_rgba(14,61,36,.16)]`). Reach for an inline `style={{}}` object only for genuinely dynamic values (computed widths, per-item gradients) that can't be a static class. Prefer adding a new colour/animation token to the `@theme` block over hardcoding a hex.
- **React 19 hook rules are enforced** by `eslint-config-next` and will fail `npm run lint`: no `setState` synchronously in an effect body (the localStorage restore in `/jadwal` is the one justified exception, scoped with an inline disable), and no writing refs during render. Run `npm run lint` before finishing.
- **Fonts:** Plus Jakarta Sans via `next/font/google` in `layout.tsx`, exposed as `--font-jakarta` and applied through `body`. The Tabler icon webfont (`ti ti-*` glyphs, used everywhere) is **self-hosted**: `layout.tsx` imports `@tabler/icons-webfont/dist/tabler-icons.min.css` so the font ships from our own origin (`/_next/static/media/…`). Do **not** revert this to a `cdn.jsdelivr.net` `<link>` — a CDN dependency makes every icon vanish on restricted/offline networks, which breaks the whole UI (and contradicts the "berfungsi tanpa koneksi" promise).
