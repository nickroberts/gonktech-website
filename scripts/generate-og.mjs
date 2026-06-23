// Generates public/og-image.png (1200×630) — the social/OpenGraph card.
// Pure Node: composes an SVG (brand background + outlined logo lockup + IBM Plex
// Mono tagline) and rasterizes it with @resvg/resvg-js. No browser required.
//
// Regenerate with:  pnpm og
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Brand palette (source: ~/Workspace/gonktech/assets/README.txt)
const BASE = '#1A1410';
const PRIMARY = '#FF6B1A';
const MUTED = '#9A8C7A';

const W = 1200;
const H = 630;

// On-dark outlined lockup (vector — renders without any font).
let logo = readFileSync(join(root, 'public/gonktech-lockup-dark.svg'), 'utf8');

// Intrinsic size of the lockup; scale it to a target width and center it.
const LOGO_W = 380;
const LOGO_H = Math.round((LOGO_W * 170) / 218); // viewBox is 218×170
const logoX = (W - LOGO_W) / 2;
const logoY = 128;

// Position the lockup by rewriting its root <svg> width/height + adding x/y.
logo = logo.replace(
  /^<svg([^>]*?)width="218" height="170"/,
  `<svg$1x="${logoX}" y="${logoY}" width="${LOGO_W}" height="${LOGO_H}"`,
);

const dividerY = logoY + LOGO_H + 30;
const taglineY = dividerY + 50;
const urlY = H - 52;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BASE}"/>

  <!-- subtle inset frame -->
  <rect x="22" y="22" width="${W - 44}" height="${H - 44}" rx="18"
        fill="none" stroke="#2a2018" stroke-width="2"/>

  ${logo}

  <!-- small orange divider -->
  <rect x="${(W - 56) / 2}" y="${dividerY}" width="56" height="3" rx="1.5" fill="${PRIMARY}"/>

  <!-- tagline -->
  <text x="${W / 2}" y="${taglineY}" text-anchor="middle"
        font-family="IBM Plex Mono" font-weight="500" font-size="27"
        letter-spacing="6" fill="${MUTED}">CLOUD · AI · SOFTWARE · INFRA</text>

  <!-- url -->
  <text x="${W / 2}" y="${urlY}" text-anchor="middle"
        font-family="IBM Plex Mono" font-weight="500" font-size="19"
        letter-spacing="4" fill="${PRIMARY}">gonktech.com</text>
</svg>`;

const { Resvg } = await import('@resvg/resvg-js');

const fontPath = join(
  root,
  'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
);

const resvg = new Resvg(svg, {
  fitTo: { mode: 'original' },
  font: {
    fontBuffers: [readFileSync(fontPath)],
    defaultFontFamily: 'IBM Plex Mono',
    loadSystemFonts: false,
  },
});

const png = resvg.render().asPng();
const out = join(root, 'public/og-image.png');
writeFileSync(out, png);
console.log(`wrote ${out} (${png.length} bytes, ${W}x${H})`);
