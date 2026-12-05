# JOURNAL

## 2026-12-05 — scaffold

- Created a pnpm + Turborepo monorepo with `apps/web` (Astro 5 + React + TS).
- Built a pg-lang.com-inspired minimalist index feed and added `/labs`, `/artifacts`, `/writing`, `/academic`, `/photo/video` (alias `/media`), `/cv`.
- Content is data-driven (`apps/web/src/data/*`); React island example at `apps/web/src/layers/SignalLayer.tsx`.
- Verified: `pnpm --filter @pg/web build` (11 pages, static).

## 2026-12-05 — one-pager refinement

- Collapsed site into one-page anchor sections (`#labs #artifacts #writing #academic #media #cv`) with shared 2-column editorial grid.
- Proofread copy and normalized dates; tightened typography tokens, baseline alignment, focus/reduced-motion rules, and minimal link/image/nav micro-interactions.
- Verified: `pnpm --filter @pg/web check` (0 errors), `pnpm --filter @pg/web build` (2 pages). Pushed `59bd151`; deployed https://pg-lang-portfolio.vercel.app.
