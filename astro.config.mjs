import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.SITO || 'https://officinameccanicasts.it', base: process.env.BASE || '/', trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' }, devToolbar: { enabled: false },
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
});
