# CLAUDE.md

Guidance for working in this repo. See `README.md` for the human-facing overview.

## What this is

Marketing site for GonkTech LLC. Astro (static output) + a few Svelte islands +
Tailwind v4, deployed to Cloudflare Pages. Keep it minimal — no bloat, no unused
boilerplate.

## Commands

```bash
pnpm dev          # or: just dev
pnpm build        # or: just build  -> dist/
just ci           # fmt-check + lint + astro check (run before committing)
just og           # regenerate public/og-image.png
```

Package manager is **pnpm**. Node is pinned to `24.17.0` via `.node-version`.
Deployment steps live in `docs/DEPLOY.md`.

## Architecture & conventions

- **Astro is the framework; Svelte is for interactive islands only.** Do not
  convert pages to Svelte — add a `.svelte` component with a `client:*` directive
  (see `ThemeToggle.svelte`). Most of the site should ship zero JS.
- **Tailwind v4** via the `@tailwindcss/vite` plugin — there is no
  `tailwind.config.js`. The theme and brand palette live in
  `src/styles/global.css`.
- **Theme:** dark is the default (no class). A `.light` class on `<html>` flips
  the semantic `--bg` / `--text` tokens; the brand palette variables stay
  constant. A no-flash inline script in `BaseLayout.astro` applies the saved
  theme before paint.

## Brand assets (important)

- Source of truth is **outside the repo** in a sibling `assets/` folder
  (`../assets`) — read its `README.txt` before touching anything brand-related.
- **The logo is an outlined SVG** (`public/gonktech-lockup-{dark,light}.svg`):
  the wordmark is vector paths, so it renders with **no font loaded**. The
  dark/light variants swap with the theme.
- **Fonts (IBM Plex, self-hosted via `@fontsource`, latin subset) are for real
  text only** — headings/body/display. Never add a font dependency just to
  render the logo; that defeats the outlined SVG. Import only the weights used.
- **OG image** is generated, not hand-edited: `scripts/generate-og.mjs`
  (`just og`) composes it from the logo + tagline. To swap in a designed
  version, overwrite `public/og-image.png` (1200×630).

## Code quality

Prettier + ESLint + markdownlint-cli2 + yamllint run via **prek** pre-commit
hooks (`just hooks` to install). Formatting is owned by Prettier — don't add
stylistic ESLint rules. Run `just ci` before committing.

## Deployment

Cloudflare Pages, static build (`astro build` → `dist`). Canonical host is the
apex `gonktech.com`; `www` → apex is a zone-level **Redirect Rule**, not a
`_redirects` file (Pages `_redirects` is path-only). No SSR adapter — keep output
static.

## Out of scope (planned — note as TODO, don't build unprompted)

- Contact form: Svelte island + Cloudflare Pages Function.
- Brand-guidelines pages (possibly a subdomain).
