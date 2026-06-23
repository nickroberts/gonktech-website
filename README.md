# GonkTech Website

Marketing site for **GonkTech LLC** — technology consulting for cloud, AI,
software, and infrastructure architecture.

Static, content-light, dark by default with a light/dark toggle.

## Stack

- **[Astro](https://astro.build)** — static site framework, zero JS by default.
- **[Svelte](https://svelte.dev)** — interactive islands only (e.g. the theme
  toggle; a contact form later). The site is **not** a Svelte app.
- **[Tailwind CSS v4](https://tailwindcss.com)** — styling, via the
  `@tailwindcss/vite` plugin (no `tailwind.config.js`; theme lives in
  `src/styles/global.css`).
- **Self-hosted [IBM Plex](https://www.ibm.com/plex/)** webfonts via
  `@fontsource` (Sans for body, Mono for display) — latin subset only.
- **Deploy:** Cloudflare Pages (static build).

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

Common tasks are also exposed through [`just`](https://github.com/casey/just):

```bash
just            # list all recipes
just dev        # dev server
just build      # production build -> dist/
just check      # astro check (types + diagnostics)
just fmt        # format with Prettier
just lint       # ESLint
just ci         # fmt-check + lint + check
just og         # regenerate public/og-image.png
```

(`pnpm` script equivalents exist: `dev`, `build`, `preview`, `check`,
`format`, `lint`, `og`.)

## Project structure

```text
public/                 static assets (logo SVGs, favicon, og-image.png)
src/
  components/           reusable + island components (ThemeToggle.svelte)
  layouts/              BaseLayout.astro — <head>, meta, fonts, theme script
  pages/                index.astro — the landing page
  styles/               global.css — Tailwind entry + brand theme
scripts/                generate-og.mjs — OpenGraph image generator
```

## Brand & assets

The brand source-of-truth lives **outside this repo** in a sibling `assets/`
folder (`../assets`, i.e. `~/Workspace/gonktech/assets`) — see its `README.txt`
for the full palette, type, and logo guidance.

- **Logo:** we use the **outlined** perched-line lockup
  (`svg-outlined/gonktech-lockup-perched-line-on-{dark,light}-outlined.svg`),
  copied into `public/gonktech-lockup-{dark,light}.svg`. Outlined = the wordmark
  is converted to vector paths, so it renders identically **without loading any
  font**. The `-on-dark` / `-on-light` variants swap with the theme.
- **Fonts** are loaded only for real text (headings/body/display), never for the
  logo — that's the whole point of the outlined SVG.
- **Brand palette** is defined as CSS variables in `src/styles/global.css` and
  mapped into the Tailwind theme. Dark is the default; the `.light` class flips
  the semantic `--bg` / `--text` tokens.
- **OG image** (`public/og-image.png`, 1200×630) is generated from the logo +
  tagline by `scripts/generate-og.mjs` (`just og`). Overwrite the file to swap
  in a hand-designed version.

## Code quality

- **Prettier** (with Astro / Svelte / Tailwind plugins — auto-sorts utility
  classes) for formatting.
- **ESLint** (flat config, Astro + Svelte + TypeScript) for linting.
- **markdownlint-cli2** and **yamllint** for docs/config.
- **[prek](https://github.com/j178/prek)** runs the above as pre-commit hooks.
  Install them with `just hooks`.

## Deployment

Deploys to **Cloudflare Pages** as a static build:

- **Build command:** `pnpm build` (`astro build`)
- **Output directory:** `dist`
- **Node:** pinned to 24 via `.node-version` (read by both mise locally and
  Cloudflare's build image). Astro 7 requires Node ≥ 22.12.

The GitHub repo is connected to a Pages project in the Cloudflare dashboard;
pushes to `main` auto-deploy.

### Domains

Canonical host is the apex `gonktech.com`; `www.gonktech.com` 301-redirects to
it. Cloudflare Pages `_redirects` files are **path-only** (no hostname
matching), so the www→apex redirect is a zone-level **Redirect Rule**, not a
file in this repo:

1. Add `gonktech.com` as the Pages project's custom domain. Ensure a **proxied**
   (orange-cloud) DNS record exists for `www` so requests reach Cloudflare's edge.
2. Dashboard → the `gonktech.com` zone → **Rules → Redirect Rules → Create**.
   - **If incoming requests match:** `http.host eq "www.gonktech.com"`
   - **Then:** Type _Dynamic_, expression
     `concat("https://gonktech.com", http.request.uri.path)`, status **301**,
     **Preserve query string** on.

Path-level redirects (if ever needed) would live in `public/_redirects`.

### Out of scope (planned)

- Contact form (Svelte island + Cloudflare Worker/Pages Function).
- Brand-guidelines pages (possibly a subdomain).
