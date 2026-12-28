import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://runeengine.org',
  trailingSlash: 'always',
  // English at `/`, Japanese at `/ja/`.
  i18n: { locales: ['en', 'ja'], defaultLocale: 'en' },
  // Nothing inline: the Content-Security-Policy in public/_headers only allows files.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
