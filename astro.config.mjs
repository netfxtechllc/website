// @ts-check
import { defineConfig } from 'astro/config';

// Set this to the final production origin before building for deploy.
// It is used for canonical URLs, og:url, sitemap entries, and JSON-LD.
export default defineConfig({
  site: 'https://www.netfxtech.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
