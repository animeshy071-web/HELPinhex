import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// HELPinhex site — static-first, no backend, $0 hosting.
// Content lives in /content at the repo root (single source of truth).
export default defineConfig({
  // site: set after we buy a domain (used for sitemap/canonical URLs later)
  // Astro 7 removes the space between some words by default. true keeps the spaces.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
