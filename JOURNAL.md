# JOURNAL

## 2026-12-05 — scaffold

- Created a pnpm + Turborepo monorepo with `apps/web` (Astro 5 + React + TS).
- Built a pg-lang.com-inspired minimalist index feed and added `/labs`, `/artifacts`, `/writing`, `/academic`, `/photo/video` (alias `/media`), `/cv`.
- Content is data-driven (`apps/web/src/data/*`); React island example at `apps/web/src/layers/SignalLayer.tsx`.
- Verified: `pnpm --filter @pg/web build` (11 pages, static).
