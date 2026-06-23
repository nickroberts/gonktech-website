# Deployment runbook

This site deploys to **Cloudflare Pages** as a static build (`astro build` →
`dist/`). Pushes to `main` auto-deploy; pull requests get preview deployments.

The steps below are a one-time setup. After they're done, deploying is just
`git push`.

## Prerequisites

- The GitHub repo is pushed (`origin` = `nickroberts/gonktech-website`).
- `gonktech.com` is (or will be) a zone on your Cloudflare account — i.e. its
  nameservers point at Cloudflare. If not yet, **Add a Site** in the Cloudflare
  dashboard first, update nameservers at your registrar, and wait for the zone
  to go **Active** before the custom-domain steps.

## A. Connect the repo and first deploy

1. Cloudflare dashboard → **Workers & Pages → Create → Pages tab → Connect to
   Git**.
2. Authorize GitHub if prompted, then select **`nickroberts/gonktech-website`**.
3. Build settings:
   - Production branch: **`main`**
   - Framework preset: **Astro**
   - Build command: **`pnpm build`** (pnpm auto-detected from `pnpm-lock.yaml`)
   - Build output directory: **`dist`**
   - Root directory: default (`/`)
   - Environment variables: **none** — `.node-version` pins the build's Node.
4. **Save and Deploy.** Watch the build log; on success you get a
   **`gonktech-website.pages.dev`** URL.
5. Smoke-test that URL: page renders, logo + theme toggle work, and
   `/favicon.svg` and `/og-image.png` load.

## B. Custom domain (apex)

1. In the Pages project → **Custom domains → Set up a custom domain** → enter
   **`gonktech.com`**.
2. Cloudflare auto-creates the DNS record (apex via CNAME flattening) and
   provisions the SSL certificate. Wait for status **Active**.
3. Verify **`https://gonktech.com`** serves the site over HTTPS.

## C. Redirect www to the apex

Cloudflare Pages `_redirects` files are path-only (no hostname matching), so the
`www` → apex redirect is a zone-level **Redirect Rule**, not a file in the repo.

1. **DNS → Records → Add record:** Type **CNAME**, Name **`www`**, Target
   **`gonktech.com`**, Proxy status **Proxied** (orange cloud). This routes
   `www` through Cloudflare's edge so a rule can act on it.
2. **Rules → Redirect Rules → Create rule:**
   - **If incoming requests match:** `http.host eq "www.gonktech.com"`
   - **Then:** Type **Dynamic**, expression
     `concat("https://gonktech.com", http.request.uri.path)`, status **301**,
     **Preserve query string** on.
   - **Deploy.**
3. Verify: `curl -I https://www.gonktech.com` returns **301** to
   `https://gonktech.com`, and the apex returns **200**.

## D. Optional hardening

- **SSL/TLS → Edge Certificates → Always Use HTTPS: on.**

## Ongoing

- Every push to `main` triggers a production deploy.
- Pull requests get their own preview URLs automatically.

## Troubleshooting

### `EBADENGINE` warning for corepack during build

If the build log warns that `corepack` is unsupported on the installed Node
(e.g. Node 24.13.1 vs. corepack's required `^24.15.0`), it's a **non-fatal
warning** — pnpm still runs. To remove it, pin `.node-version` to an exact patch
above corepack's floor (this repo pins **24.17.0**). Cloudflare downloads exact
versions from nodejs.org, so any real published version works.

### Build uses the wrong Node version

Cloudflare reads **`.node-version`** (and `.nvmrc`). It does **not** read
`mise.toml`. To change the build's Node, edit `.node-version` and push. For the
same version locally under mise, enable idiomatic version files once:

```bash
mise settings idiomatic_version_file_enable_tools=node
```

### Social preview image is missing

The OG image URL is absolute (`https://gonktech.com/og-image.png`), so previews
only resolve once the custom domain (step B) is live. The `*.pages.dev` build
itself is unaffected.
