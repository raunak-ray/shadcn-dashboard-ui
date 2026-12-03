# shadcn-dashboard-ui

A dummy project built while studying the shadcn/ui documentation. The goal was to learn how shadcn components work by putting together a simple dashboard page, not to ship a production app.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- shadcn/ui components
- Recharts for charts
- TanStack Table for the user table
- Biome for linting and formatting

## Running the project

```bash
bun install
bun dev
```

Open http://localhost:3000. The home page links to the dashboard at `/dashboard`.

Other scripts:

```bash
bun run build   # production build
bun run lint    # biome check
bun run format  # biome format --write
```

## What is included

The dashboard page (`src/app/dashboard/page.tsx`) has:

- A sidebar layout with navigation
- Stats cards
- A revenue chart
- A user table
- Light, dark, and palette theme switching

All shadcn/ui components live in `src/components/ui` and were added through the shadcn CLI.

## Purpose

This repo exists for learning only. It is a place to read the shadcn docs, copy patterns, break things, and see how the components fit together in a real page.
