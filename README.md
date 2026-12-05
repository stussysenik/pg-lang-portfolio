# pg-lang portfolio

A small Astro + React + TypeScript monorepo template for a minimalist studio/personal portfolio.

## Structure

```text
.
├── apps/
│   └── web/                 # Astro site
│       ├── public/
│       └── src/
│           ├── components/  # UI building blocks
│           ├── data/        # editable content
│           ├── layers/      # React islands / interactive layers
│           ├── layouts/
│           ├── pages/       # routes
│           └── styles/
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Routes

- `/` — index / feed (pg-lang.com-inspired)
- `/labs` — experiments
- `/artifacts` — selected work
- `/writing` — notes / essays
- `/writing/[slug]` — post page
- `/academic` — papers / talks / teaching
- `/media` — photo / video archive
- `/cv` — resume

## Dev

```bash
pnpm install
pnpm dev
```

Build:

```bash
pnpm build
pnpm preview
```

## Customize

- Edit site metadata in `apps/web/src/data/site.ts`
- Edit home feed in `apps/web/src/data/feed.ts`
- Edit section content in `apps/web/src/data/*.ts`
- Add React interactive islands under `apps/web/src/layers/`
- Global style tokens live in `apps/web/src/styles/global.css`

## Notes

- Uses Astro for fast static pages and React for optional islands.
- Package manager is pnpm; task runner is Turborepo.
- Bun is installed on the machine and can run scripts, but this template pins pnpm workspaces for Turbo compatibility.
