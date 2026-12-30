# Repository Guidelines

## Project Structure & Module Organization
- `app/` contains App Router routes, metadata, and page-level layouts. Keep route logic thin—delegate reusable UI to components.
- `components/` houses shared UI (including shadcn-derived primitives); co-locate variants under the same folder when they share styling.
- `lib/` and `hooks/` store data utilities, integrations (Medium, Raindrop.io), and client hooks. Keep external API access inside `lib/` to centralize secrets.
- `public/` serves static assets such as the Open Graph image; `types/` defines shared TypeScript contracts.

## Build, Test, and Development Commands
- The project needs Node 22.18+ (`engines.node`).
- `npm run dev` launches the Next.js dev server with hot reload.
- `npm run build` produces the production bundle and catches type-level issues.
- `npm run start` serves the built app locally for smoke-testing.
- `npm run typecheck` runs `tsc --noEmit`.
- `npm run smoke` starts the built app (run `npm run build` first) and checks headers, routes and URL filtering. It fails if the build is older than the sources. Bookmark checks need `RAINDROP_ACCESS_TOKEN`; without it they are reported as SKIPPED and the run fails unless `SMOKE_ALLOW_SKIP=1` is set.

## Coding Style & Naming Conventions
- Use TypeScript with strict typing; prefer `PascalCase` for components and `camelCase` for helpers, matching existing files.
- Follow the established two-space indentation and single quotes for imports; JSX attributes stay double quoted for Tailwind classes.
- Tailwind utility-first styling is the norm—group related utilities and keep custom CSS in `tailwind.config.ts` when needed.

## Testing Guidelines
- Run `npm run typecheck`, `npm run build` and `npm run smoke` before submitting. Smoke checks live in `scripts/smoke.mjs`; there is no unit test framework.
- When adding tests, colocate them beside the feature (e.g. `component.test.tsx`) and use React Testing Library patterns for user-facing behavior.
- UI changes should include manual verification notes or screenshots in the PR description.

## Commit & Pull Request Guidelines
- Follow the existing `<type>: <summary>` pattern (`fix:`, `chore:`, `feat:`) observed in Git history.
- Scope each commit to a single concern and reference related paths. Avoid noisy formatting-only commits unless intentional.
- PRs should include a clear summary, linked issue or task, the commands/tests executed, and screenshots for visual updates.

## Security & Configuration Tips
- Store secrets in `.env.local`; never commit tokens such as `RAINDROP_ACCESS_TOKEN` or `PLAYAI_API_KEY`.
- When introducing new integrations, document required environment variables in both this guide and `README.md`.
