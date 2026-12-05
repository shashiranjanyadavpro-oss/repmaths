import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://repmaths.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});