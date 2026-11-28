// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync } from 'node:fs';

// Blog oculto até o primeiro post publicado: fora do menu e do sitemap.
const temPost = readdirSync('./src/content/blog', { recursive: true })
  .some((f) => String(f).endsWith('.md'));

export default defineConfig({
  site: 'https://gsousadev.github.io',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'pt-br',
    locales: ['pt-br', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => temPost || !page.includes('/blog'),
    }),
  ],
});
