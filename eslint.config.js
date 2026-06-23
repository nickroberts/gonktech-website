// Flat ESLint config. Covers .ts/.js, .astro, and .svelte; Prettier owns all
// formatting (the prettier configs below switch off stylistic rules).
import js from '@eslint/js';
import ts from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import svelte from 'eslint-plugin-svelte';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default ts.config(
  {
    ignores: ['dist/', '.astro/', 'node_modules/', 'public/'],
  },

  js.configs.recommended,
  ...ts.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-recommended'],
  ...svelte.configs.recommended,

  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },

  // Keep formatting concerns out of ESLint — Prettier handles them.
  prettier,
  ...svelte.configs.prettier,
);
