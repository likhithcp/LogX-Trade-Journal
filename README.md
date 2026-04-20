# LogX — AI-Powered Trade Journal

LogX is a trade journaling platform built for Zerodha traders. It helps you log trades, tag your mental state, and discover patterns between your psychology and performance through AI-driven insights.

---

## Features

- **Dashboard** — Live KPI cards (net P&L, win rate, R:R ratio, max drawdown), equity curve, active trade log, and pending trade queue
- **Trade Tagging** — Tag each trade with emotional/strategic labels (up to 5) and rate psychological dimensions (Confidence, Stress, Focus, Market Clarity, Patience) using sliders
- **Journal** — Full trade history grouped by date with P&L, tags, and metadata
- **Journey** — Visual timeline for a single trade showing entry, mid-trade, and exit nodes with notes and slider snapshots
- **Insights** — Win rate breakdown by tag, slider-to-outcome correlations (Pearson r), best/worst psychological state comparison, radar charts, and scatter plots with AI-generated alerts

---

## Tech Stack

### Frontend (`artifacts/logx-demo`)
| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Routing | Wouter |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Charts | Recharts |
| UI Components | Radix UI + shadcn/ui |
| Forms | React Hook Form + Zod |

**Fonts:** DM Sans (body), DM Serif Display (headings & notes), IBM Plex Mono (numbers & data)  
**Theme:** Dark-only · Base `#080c12` · Teal accent `#00c896`

### Backend (`artifacts/api-server`)
| Layer | Technology |
|---|---|
| Runtime | Node.js 24 |
| Framework | Express 5 |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| Validation | Zod v4 + drizzle-zod |
| API Spec | OpenAPI (Orval codegen) |

### Shared Libraries (`lib/`)
| Package | Purpose |
|---|---|
| `@workspace/db` | Drizzle schema + DB client |
| `@workspace/api-spec` | OpenAPI spec + Orval config |
| `@workspace/api-zod` | Generated Zod schemas from OpenAPI |
| `@workspace/api-client-react` | Generated React Query hooks from OpenAPI |

---

## Repository Structure

```
LogX-Trade-Journal/
├── artifacts/
│   ├── logx-demo/          # React frontend (demo)
│   ├── api-server/         # Express API server
│   └── mockup-sandbox/     # Design/mockup sandbox
├── lib/
│   ├── db/                 # Drizzle ORM schema + DB client
│   ├── api-spec/           # OpenAPI spec + Orval config
│   ├── api-zod/            # Generated Zod schemas
│   └── api-client-react/   # Generated React Query hooks
├── scripts/                # Workspace utility scripts
├── tsconfig.base.json      # Shared TypeScript config
└── pnpm-workspace.yaml     # pnpm workspace definition
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 24
- **pnpm** (required — `npm` and `yarn` are disabled)
- **PostgreSQL** database (for the API server)

### Installation

```bash
pnpm install
```

### Running the Demo Frontend (no backend needed)

The demo uses hardcoded seed data and works entirely without a database.

```bash
pnpm --filter @workspace/logx-demo run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Running the API Server

1. Set the `DATABASE_URL` environment variable:

```bash
export DATABASE_URL=postgresql://user:password@localhost:5432/logx
```

2. Push the database schema:

```bash
pnpm --filter @workspace/db run push
```

3. Start the server:

```bash
pnpm --filter @workspace/api-server run dev
```

---

## Key Commands

| Command | Description |
|---|---|
| `pnpm run build` | Typecheck + build all packages |
| `pnpm run typecheck` | Full TypeScript typecheck across all packages |
| `pnpm --filter @workspace/logx-demo run dev` | Run the demo frontend |
| `pnpm --filter @workspace/api-server run dev` | Run the API server |
| `pnpm --filter @workspace/db run push` | Push DB schema changes (dev only) |
| `pnpm --filter @workspace/api-spec run codegen` | Regenerate API hooks and Zod schemas from OpenAPI spec |

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page — hero, features, testimonials |
| `/login` | Two-column login with animated radar chart |
| `/dashboard` | KPI cards, equity curve, trade log, pending queue |
| `/tag` | Trade tagging form with emotional sliders (max 5 tags) |
| `/journal` | Full trade history grouped by date |
| `/journey` | Trade journey timeline with entry/mid/exit node panels |
| `/insights` | Win rate table, slider correlations, radar & scatter charts |

---

## Insights: How It Works

LogX correlates your psychological state at trade time with your outcomes:

- **Tags** (e.g. *Confident*, *FOMO*, *Calm*) are labeled at entry, mid-trade, and exit
- **Sliders** rate dimensions like Confidence (1–10) and Stress (1–10) for each node
- **Pearson correlation** between slider values and trade P&L surfaces which mental states predict winning or losing trades
- **AI alerts** flag patterns such as *"FOMO state → avg −₹1,662 per trade"*

---

## License

MIT
