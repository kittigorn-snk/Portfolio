# kittigorn wannathip

Personal portfolio — UX/UI Designer · Design Systems · Design Engineering.

Built with **Next.js (App Router)**, **Tailwind CSS v4**, and **next-themes**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                    # App Router pages
  components/
    ui/                   # Design System primitives (Button, Typography, Card…)
    layout/               # Header, Footer, ThemeToggle
    projects/             # Project presentation components
    contact/              # Contact form
  design-system/
    tokens/               # Color, typography, spacing tokens (TS source of truth)
  data/                   # Placeholder projects & articles
  providers/              # ThemeProvider (next-themes)
  lib/utils.ts            # cn() helper
```

## Design System foundation

- **Tokens** in `src/design-system/tokens` mirror CSS variables in `globals.css`
- **Semantic colors** support light/dark via `class` strategy (`next-themes`)
- **Primitives**: `Button`, `Typography`, `Card`, `Container`, `Tag`
- Public barrel: `src/design-system/index.ts`

## Routes

| Path | Page |
|------|------|
| `/` | Home — featured projects |
| `/projects` | All projects |
| `/projects/[slug]` | Project case study |
| `/articles` | Articles / writing |
| `/about` | About, experience, skills |
| `/contact` | Contact form & links |

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
