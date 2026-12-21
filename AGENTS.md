# AGENTS.md — SprintLab

Guidance for AI coding agents working in this repository.

## Project overview

**SprintLab** is a Next.js (App Router) TypeScript starter using Supabase, shadcn/ui, Tailwind CSS v4, and Docker. It is designed to run with both **Node.js** and **Bun**.

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 (CSS variables, `@theme inline`), `tw-animate-css`
- **UI:** shadcn/ui (New York style), Radix UI primitives, lucide-react icons
- **Theming:** `next-themes` (class strategy, light/dark/system). Theme tokens live in `src/app/globals.css`.
- **Backend:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`) — helpers in `src/lib/supabase/`
- **Lint/format:** ESLint 9 (flat config, `eslint-config-next` core-web-vitals + typescript) + Prettier + `prettier-plugin-tailwindcss`
- **Runtime:** Node >= 20.9 or Bun >= 1.1
- **Deploy:** Docker multi-stage build, `next.config.ts` uses `output: "standalone"`

## Key commands

```bash
npm install          # install deps (or: bun install)
npm run dev          # dev server at http://localhost:3000
npm run lint         # eslint .
npm run typecheck    # tsc --noEmit
npm run build        # production build (standalone)
npm run format       # prettier --write .
npm run format:check # prettier --check .
```

Run `npm run lint` and `npm run typecheck` before considering a change complete. Run `npm run build` for changes that affect routing, config, or build output.

## Project layout

- `src/app/` — App Router routes, layouts, pages, and global styles
- `src/components/ui/` — shadcn/ui components (generated; customize freely)
- `src/components/` — app-level components (theme provider/toggle, etc.)
- `src/lib/supabase/` — Supabase client (`client.ts`), server (`server.ts`), middleware session refresh (`middleware.ts`)
- `src/lib/utils.ts` — `cn()` class merge helper
- `src/middleware.ts` — Next.js middleware; refreshes Supabase auth session
- `public/` — static assets

## Conventions

- **TypeScript strict mode.** No `any` unless unavoidable; prefer explicit types at module boundaries.
- **App Router only.** Use server components by default; add `"use client"` only when needed (state, effects, browser APIs).
- **Imports:** use the `@/*` path alias (maps to `src/*`).
- **Styling:** Tailwind utility classes. Use `cn()` for conditional/merged classes. Prefer existing shadcn/ui components over custom primitives.
- **Theming:** don't hardcode colors; use semantic tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `bg-primary`, etc.) so theme swaps work.
- **Components:** shadcn/ui components go in `src/components/ui/`. App-specific components go in `src/components/`.
- **Supabase:** never expose secret keys to the browser. Use `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for client-safe access and keep service/secret keys server-only. Use the helpers in `src/lib/supabase/` instead of creating ad-hoc clients.
- **Env vars:** document new variables in `.env.example`. Never commit `.env.local` or secrets.

## Adding a shadcn/ui component

```bash
npx shadcn@latest add button
```

The config is in `components.json` (style: new-york, RSC enabled, Tailwind v4, css variables).

## Changing the theme

Edit the `:root` and `.dark` CSS variable blocks in `src/app/globals.css`. You can paste a theme from https://ui.shadcn.com/themes (keep the `@theme inline` mapping intact).

## Docker notes

- Multi-stage `Dockerfile` (deps → builder → runner) using `node:22-alpine`.
- `next.config.ts` sets `output: "standalone"` so the runner image only contains the traced app.
- `docker-compose.yml` loads `.env.local` when present.
- When adding files that must exist at runtime (outside `.next/standalone`), copy them explicitly in the runner stage.

## Agent workflow

1. Read the relevant files before editing.
2. Keep changes small and consistent with existing patterns.
3. After code changes, run:
   - `npm run lint`
   - `npm run typecheck`
   - `npm run build` (when appropriate)
4. Don't commit secrets. Don't revert unrelated user changes.
