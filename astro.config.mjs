// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// `site` and `base` are configurable so the same build works on a root domain
// (custom domain) or a GitHub Pages project path (/<repo>/). The deploy workflow
// sets BASE_PATH for Pages; leave it unset for a root deploy.
const SITE = process.env.SITE_URL || 'https://diffill.example.com';
const BASE = process.env.BASE_PATH || undefined;

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
