/**
 * Prettier config. The Astro/Svelte plugins teach Prettier those file formats;
 * the Tailwind plugin auto-sorts `class` utility lists (must be listed LAST).
 * @type {import("prettier").Config}
 */
export default {
  singleQuote: true,
  semi: true,
  printWidth: 100,
  tabWidth: 2,
  trailingComma: 'all',

  plugins: ['prettier-plugin-astro', 'prettier-plugin-svelte', 'prettier-plugin-tailwindcss'],

  // Tailwind v4 has no JS config, so point the class-sorter at the CSS entry
  // that imports `tailwindcss` (where the theme lives).
  tailwindStylesheet: './src/styles/global.css',

  overrides: [
    { files: '*.astro', options: { parser: 'astro' } },
    { files: '*.svelte', options: { parser: 'svelte' } },
  ],
};
