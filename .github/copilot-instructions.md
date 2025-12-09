## Purpose
Give an AI coding agent the minimal, high-value knowledge to be productive in this repository.

## Quick facts
- Project: Vite + React + TypeScript frontend
- Start (dev): `npm run dev` (runs `vite`)
- Build: `npm run build` (runs `vite build`); preview: `npm run preview`
- Lint: `npm run lint` (ESLint)

## Where to start (entry points)
- App entry: `src/main.tsx` -> mounts `src/App.tsx`.
- App shell & routing: `src/App.tsx` and `src/components/AppLayout.tsx`.

## High-level architecture
- UI: shadcn-style component library in `src/ui/` (reusable building blocks). Use these for forms, dialogs, tables, etc.
- Features: per-domain feature components live in `src/components/hris/` (e.g. `Analytics.tsx`, `CallLogCard.tsx`). Follow these patterns when adding features.
- State & auth: `src/contexts/` contains `AuthContext.tsx` and `AppContext.tsx`. Auth is provided via `AuthProvider` and consumed with `useAuth()`.
- Data access: `src/lib/supabase.ts` exports a Supabase client used across the app (direct DB calls appear in contexts and components).

## Important repository-specific patterns
- Path alias: `@/*` maps to `./src/*` (see `tsconfig.json`). Use `@/` in imports (e.g. `@/lib/supabase`).
- Styling: Tailwind CSS with utility classes is used everywhere; many components follow shadcn patterns (compound components + CVA).
- Local session: Authentication persists a user object in `localStorage` under the key `hris_user` (see `AuthContext.tsx`). Rely on this when modifying session logic.
- Role checks: Authorization is implemented in `AuthContext.canEditLog(assignedOfficer)` (Admin vs Support Officer). Reuse this helper for permission checks.

## Data & integration notes
- Supabase client: `src/lib/supabase.ts` — the client is created and exported. Components query tables directly (example: `users` table is read in `AuthContext.login`).
- Demo secrets: this repo currently contains a hard-coded supabase URL + key and a demo password (`uhas2024`) in `AuthContext.tsx`. Treat these as demo/test values. When implementing secure features, replace with environment variables and Vault/secrets.
- Data shapes: primary domain types live in `src/types/` (e.g. `callLog.ts`) and `src/data/mockCallLogs.ts` contains sample data used by components.

## Conventions for making changes
- When adding a feature: create a feature folder under `src/components/hris/` (follow existing filenames), add UI using `src/ui/*` atoms, and add any new types to `src/types/`.
- Authorization must use `useAuth()` from `src/contexts/AuthContext.tsx` rather than duplicating role logic.
- Prefer using the exported `supabase` client from `src/lib/supabase.ts` for DB access.
- Persist user/session only to `localStorage` key `hris_user` to maintain compatibility with existing code.

## Developer workflows & commands
- Dev server (fast feedback / HMR): `npm run dev` — use this for iterative UI work.
- Build for production: `npm run build` then `npm run preview` to locally preview the output.
- Linting: `npm run lint` (ESLint is configured). Run it before opening PRs.

## Files you will likely edit or read
- `src/main.tsx`, `src/App.tsx` — app bootstrap
- `src/contexts/AuthContext.tsx`, `src/contexts/AppContext.tsx` — auth & app-level state
- `src/lib/supabase.ts` — DB client
- `src/components/hris/*` — feature UI and pages
- `src/ui/*` — shared UI primitives (shadcn-style)
- `src/types/*` and `src/data/mockCallLogs.ts` — domain types & fixtures

## Safety & verification checks for PRs
- Ensure imports use the `@/` alias where appropriate.
- Confirm no accidental secrets are introduced; sensitive keys should be replaced with env vars and removed from commits.
- Smoke test dev server after changes (`npm run dev`) and check that the main page loads and `AuthProvider` doesn't crash.

## Example patterns (copyable)
- Use the auth hook for permission checks:
  const { user, canEditLog } = useAuth();
  if (!canEditLog(log.assignedOfficer)) return null;

- Use supabase client for simple reads:
  const { data } = await supabase.from('users').select('*').eq('email', email).single();

## What I didn't find (ask the user)
- No tests directory or test runner configured — confirm if unit tests are expected and which framework to use.
- No CI config present in the repo root — confirm preferred CI provider and lint/build steps to run in PRs.

If anything above is incorrect or you want me to include CI/test instructions, say so and I will update or merge this file.
