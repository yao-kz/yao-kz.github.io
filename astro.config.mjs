import { defineConfig } from 'astro/config';

export default defineConfig({
  // The deploy workflow fills these in from the GitHub Pages settings,
  // so a custom domain set there is picked up without editing this file.
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
  },
});
