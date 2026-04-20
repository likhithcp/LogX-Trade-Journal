# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### LogX Demo (artifacts/logx-demo) — previewPath: /
Complete static demo website for LogX — AI-powered trade journaling platform for Zerodha traders.
- **Tech**: React + Vite, Wouter routing, Framer Motion, Tailwind CSS
- **Fonts**: DM Sans (body), DM Serif Display (headings/notes), IBM Plex Mono (numbers/data)
- **Theme**: Dark only (#080c12 base), teal accent (#00c896), profit/loss colors
- **Pages**:
  - `/` — Landing page with hero, features, testimonials
  - `/login` — Two-column login with animated radar chart
  - `/dashboard` — KPI cards, equity curve, trade log, pending queue
  - `/tag` — Interactive tag form with sliders, max 5 tag enforcement
  - `/journal` — Full trade history grouped by date
  - `/journey` — Trade journey timeline with node detail panels
  - `/insights` — Win rate table, slider correlations, radar + scatter charts
- **Data**: All hardcoded from `src/data/seed.ts` — no backend needed
