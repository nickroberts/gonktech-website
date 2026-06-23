// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// Static output (default) — deploys to Cloudflare Pages as a static build.
// Svelte is added for interactive islands only (e.g. a future contact form);
// the site itself ships zero JS by default.
export default defineConfig({
  site: 'https://gonktech.com',
  integrations: [svelte()],
  vite: {
    plugins: [tailwindcss()],
  },
});
