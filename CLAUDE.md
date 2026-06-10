# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

> The line above imports the Next.js 16 warning — read it. This is **not** the
> Next.js most training data describes. Before writing Next.js code, consult the
> bundled docs at `node_modules/next/dist/docs/`; they are authoritative for the
> installed version (currently 16.2.7).

## Commands

Run all commands from this directory (`toy-gemach/`), not the parent.

- `npm run dev` — dev server (Turbopack) at http://localhost:3000. Not persistent; restart it each session.
- `npm run build` — production build.
- `npm start` — serve the production build.
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript).

There is **no test framework** in this project.

Every script is wrapped with `cross-env NODE_OPTIONS=--use-system-ca`. This is required on the corporate network — without it Node's HTTPS (Google Fonts, Supabase) fails with a self-signed-cert error. Keep that wrapper if you add scripts.

If port 3000 is taken by a stale server: `taskkill /IM node.exe /F`, then `npm run dev`.

## Environment

`.env.local` holds `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. The backend is a hosted Supabase project (id `vrbghrveexzgukjdqdtm`, Postgres 17) — reachable via the Supabase MCP tools. There is no local Supabase stack.

## What this is

A bilingual (Hebrew-default / English) web app for managing a "toy gemach" — a free toy lending/giveaway library. Visitors browse a public catalog; a single manager logs in to do CRUD on toys and the category/age lists. Stack: Next.js 16 App Router + React 19, Tailwind v4, `@supabase/ssr`, TypeScript. Path alias `@/*` → `./src/*`.

## Architecture

### Routes
- `/` — welcome screen ([HomeHero](src/components/HomeHero.tsx) + a contact section).
- `/catalog` — public catalog: server-fetches toys + lists, hands off to the client [Catalog](src/components/Catalog.tsx) for search/filter.
- `/admin/login` — manager login. Lives **outside** the `(panel)` route group so it isn't behind the auth gate.
- `/admin` and `/admin/lists` — manager UI, inside the `(panel)` group whose [layout.tsx](src/app/admin/(panel)/layout.tsx) enforces auth.

### Three Supabase clients (do not mix them up)
All in [src/lib/supabase/](src/lib/supabase/), all typed with `Database` from [database.types.ts](src/lib/database.types.ts):
- [client.ts](src/lib/supabase/client.ts) — `createBrowserClient`, for Client Components.
- [server.ts](src/lib/supabase/server.ts) — `createServerClient` over `await cookies()`, for Server Components / Server Actions. `cookies()` is async (Next 16).
- [proxy.ts](src/lib/supabase/proxy.ts) — refreshes the auth session on every request. Called from the root [src/proxy.ts](src/proxy.ts) (Next 16's replacement for `middleware.ts`). **Don't insert code between `createServerClient` and `getUser()`** there — it causes random logouts (per the official @supabase/ssr pattern).

### Auth: single manager, three layers of defense
"Manager" = any authenticated user; signups are disabled in the Supabase dashboard. Access is gated three times, intentionally redundant:
1. **Proxy** ([proxy.ts](src/lib/supabase/proxy.ts)) — optimistic redirect of unauthenticated `/admin` hits to `/admin/login`.
2. **Server layout** ([(panel)/layout.tsx](src/app/admin/(panel)/layout.tsx)) — re-checks `getUser()` and redirects.
3. **Database RLS** — anon can read; only authenticated can write. Server Actions also call `requireManager()` before any mutation.

### Server Actions
Mutations live in `actions.ts` files marked `"use server"` ([(panel)/actions.ts](src/app/admin/(panel)/actions.ts), [login/actions.ts](src/app/admin/login/actions.ts)). Conventions in this codebase:
- Every mutating action starts with `await requireManager()`.
- After a successful write, call `revalidateAll()` (revalidates `/admin`, `/admin/lists`, `/catalog`).
- A toy's `code` is unique — Postgres error `23505` is caught and surfaced as a `duplicate_code` form-state error rather than thrown.
- "Give one out" uses the `decrement_stock(toy_id)` RPC for an atomic stock −1 (won't go below 0), not a read-modify-write.
- Deleting a category/age range relies on the FK being `ON DELETE RESTRICT`; the UI also disables delete for in-use items.

### i18n (no library)
[src/i18n/](src/i18n/): a typed dictionary ([dictionaries.ts](src/i18n/dictionaries.ts)) plus a client [LanguageProvider](src/i18n/LanguageProvider.tsx) exposing `t()`. Flow: the root [layout.tsx](src/app/layout.tsx) reads the `locale` cookie server-side, sets `<html lang dir>`, and passes the locale down. Toggling writes the cookie, flips `dir` immediately, then `router.refresh()` to re-render server components. **Only the UI and the fixed lists are translated** — toy names/descriptions display exactly as the manager entered them. Categories and age ranges carry both `*_he` and `*_en` columns and pages fetch both, so the toggle is instant with no refetch.

### Styling
Tailwind v4 with **no config file** — the theme is CSS `@theme` tokens in [globals.css](src/app/globals.css) (color tokens like `brand`, `sky`, `teddy`; `--font-sans` bound to the Varela Round next/font). Design is a playful kids' palette, RTL-first.

## Database schema
- `toys` — `code` (unique), `name`, `description`, `room`, `shelf`, `stock`, `condition` (one of `ok` / `missing_parts` / `broken`), FKs `category_id` → `categories`, `age_range_id` → `age_ranges` (both `ON DELETE RESTRICT`).
- `categories` — `name_he`, `name_en`, `sort_order`.
- `age_ranges` — `label_he`, `label_en`, `sort_order`.
- `decrement_stock(toy_id)` RPC — atomic stock decrement.

Regenerate [database.types.ts](src/lib/database.types.ts) after any schema change (Supabase MCP `generate_typescript_types`).
