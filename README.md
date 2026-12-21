# SprintLab

A clean **Next.js** starter wired up with **Supabase**, **shadcn/ui** (swappable theme), **Tailwind CSS v4**, and **Docker**. It runs with both **Node.js** and **Bun**.

## What's inside

- **Next.js 16** (App Router, TypeScript, standalone output for Docker)
- **React 19**
- **Supabase** ready via `@supabase/supabase-js` + `@supabase/ssr` (browser/server/middleware helpers)
- **shadcn/ui** components (New York style) + **next-themes** light/dark/system toggle
- **Tailwind CSS v4** with CSS-variable theme tokens (easy to swap)
- **ESLint** (Next.js core-web-vitals + TypeScript) + **Prettier** (with Tailwind class sorting)
- **Docker** (multi-stage production image) + **docker-compose**

## Prerequisites

- **Node.js** >= 20.9 (tested with Node 26) **or** **Bun** >= 1.1
- **Docker** (optional, for containerized runs)
- A [Supabase](https://supabase.com) project (optional until you use Supabase features)

## Quick start

### 1. Install dependencies

With npm:

```bash
npm install
```

With Bun:

```bash
bun install
```

### 2. Configure environment (optional, for Supabase)

Copy the example env file and fill in your Supabase project values:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

> You can find these in your Supabase dashboard under **Project Settings → API**.
> The app runs without these values; the Supabase helpers throw a clear error only when you actually call them.

### 3. Run the dev server

```bash
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` / `bun dev` | Start the development server |
| `npm run build` / `bun run build` | Create a production build |
| `npm run start` / `bun run start` | Start the production server |
| `npm run lint` / `bun run lint` | Run ESLint |
| `npm run lint:fix` / `bun run lint:fix` | Run ESLint with auto-fix |
| `npm run typecheck` / `bun run typecheck` | Run TypeScript type checking |
| `npm run format` / `bun run format` | Format with Prettier |
| `npm run format:check` / `bun run format:check` | Check formatting |

## Docker

Build and run the production container:

```bash
docker compose up --build
```

The app will be available at [http://localhost:3000](http://localhost:3000).

The Docker image uses a multi-stage build and Next.js `standalone` output to keep the runtime image small. Environment variables are read from `.env.local` (if present) via `docker-compose.yml`.

To build the image manually:

```bash
docker build -t sprintlab .
docker run -p 3000:3000 --env-file .env.local sprintlab
```

## Theming (shadcn/ui)

The theme is **swappable**. Colors are defined as CSS variables in `src/app/globals.css` under `:root` (light) and `.dark` (dark).

To swap the theme:

1. Pick a theme from [ui.shadcn.com/themes](https://ui.shadcn.com/themes).
2. Replace the `:root` and `.dark` variable blocks in `src/app/globals.css` with the ones from the theme.
3. Keep the `@theme inline` mapping block as-is (it wires the variables into Tailwind).

The app includes a light/dark/system toggle (`src/components/theme-toggle.tsx`) powered by `next-themes`.

## Supabase

Supabase helpers live in `src/lib/supabase/`:

- `client.ts` — browser client (`createBrowserClient`)
- `server.ts` — server client (`createServerClient` + cookies)
- `middleware.ts` — session refresh helper used by `src/middleware.ts`

Usage example (Server Component):

```ts
import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const supabase = await createClient();
  const { data } = await supabase.from("your_table").select();
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```

See the [Supabase + Next.js docs](https://supabase.com/docs/guides/auth/server-side/nextjs) for auth and SSR details.

## Project structure

```
.
├── public/                  # Static assets
├── src/
│   ├── app/                 # App Router pages & layout
│   │   ├── globals.css      # Tailwind + theme tokens
│   │   ├── layout.tsx       # Root layout + ThemeProvider
│   │   └── page.tsx         # Home page (hello world)
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   ├── theme-provider.tsx
│   │   └── theme-toggle.tsx
│   ├── lib/
│   │   ├── supabase/        # Supabase client/server/middleware helpers
│   │   └── utils.ts         # cn() helper
│   └── middleware.ts        # Supabase session refresh
├── .env.example             # Environment variable template
├── components.json          # shadcn/ui config
├── docker-compose.yml
├── Dockerfile
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Adding shadcn/ui components

This project is pre-configured for shadcn/ui. Add components with:

```bash
npx shadcn@latest add <component>
# or
bunx --bun shadcn@latest add <component>
```

Components are generated into `src/components/ui/` and can be customized freely.

## License

Private / educational project.
