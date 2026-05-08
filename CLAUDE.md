# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager: **pnpm** (see `pnpm-workspace.yaml` and `pnpm-lock.yaml`).

- `pnpm dev` — Astro dev server with HMR
- `pnpm build` — static build to `./dist` (runs `astro check` via the `@astrojs/check` integration if invoked through Astro)
- `pnpm preview` — preview the static build locally via Astro
- `pnpm pages:dev` — run `wrangler pages dev` against the local source (Cloudflare Pages emulator)
- `pnpm pages:preview` — `pnpm build && wrangler pages dev` (preview the production build under Pages runtime)
- `pnpm deploy` — `pnpm build && wrangler pages deploy` (publish `./dist` to Cloudflare Pages)

There is no test suite, lint config, or formatter wired in — don't invent commands for those.

## Architecture

Astro 5 static site (`output: "static"` in `astro.config.mjs`) hosted on Cloudflare Pages (`wrangler.toml` points `pages_build_output_dir` at `./dist`). React 18 islands are mounted with `client:load` for interactivity; everything else is pre-rendered HTML. Tailwind v4 is wired in as a Vite plugin (no `tailwind.config.*` — theme tokens live in `src/styles/global.css` under `@theme`).

**Content is the source of truth.** Each "recipe" is a JSON file in `src/content/recipes/`, validated at build time by the Zod schema in `src/content.config.ts` (Astro Content Collections, `glob` loader). The schema defines the shape of an access-control matrix (5 access rows × 5 audience columns, plus `joinPolicy`, `allowExternal`, optional `caveat`/`notes`). Adding a recipe = drop a JSON file; no code change. Schema changes must be made in `content.config.ts` **and** mirrored in the `Recipe` type in `src/components/RecipeExplorer.tsx` (the page passes `r.data` straight into the component, so the two definitions need to stay aligned).

**Page flow** (`src/pages/index.astro`): loads the collection via `getCollection("recipes")`, pins `FEATURED_ID` first then sorts the rest alphabetically, and hands the array to `<RecipeExplorer client:load>`. The Explorer renders a grid of `Card`s and a single `Spotlight` underneath; clicking a card swaps the spotlight in place using Motion's `AnimatePresence` + `layoutId` for the active-card border. There is one page — all interaction is intra-page state, no routing.

**External links** (GitHub PR template, issue template, repo URL) are centralized in `src/config.ts` and read `import.meta.env.PUBLIC_REPO_URL` / `PUBLIC_REPO_BRANCH` so the deployed site can override the defaults via Cloudflare Pages env vars without a code change. `newRecipePrUrl()` builds a GitHub "new file" URL with a JSON template URL-encoded into the editor — keep the template in sync with the schema.

**Typography/theme.** The design leans hard on the Fraunces variable font with custom `font-variation-settings` exposed as Tailwind `@utility` classes (`fraunces-soft`, `fraunces-wonk`, `fraunces-display`, `fraunces-display-wonk`, `fraunces-soft-mid`) in `src/styles/global.css`. Color tokens (`--color-paper`, `--color-ink`, `--color-accent`, etc.) and the cookbook palette also live there under `@theme`. Prefer these tokens/utilities over hardcoded hexes or arbitrary `font-variation-settings` strings.

## Conventions worth knowing

- Repo name is intentionally `gg-reciepts` (typo preserved across `package.json`, `wrangler.toml`, and the deployed Pages URL).
- The `notes` and `caveat` fields are optional and rendered conditionally — don't assume they exist when editing recipe-rendering code.
- `manageMembers` audience omits `external` (managers can't be external) — the Zod schema enforces this; the `Recipe` type in `RecipeExplorer.tsx` mirrors it via `ManageAudience = Omit<Audience, "external">`.
