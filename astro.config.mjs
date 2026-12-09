// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://gsousadev.github.io';
const BLOG = './src/content/blog';
const arquivos = readdirSync(BLOG, { recursive: true }).map(String).filter((f) => f.endsWith('.md'));

// Blog oculto até o primeiro post publicado: fora do menu e do sitemap.
const temPost = arquivos.length > 0;

// lastmod do sitemap: updatedDate (ou pubDate) de cada post, lido do frontmatter.
// A listagem do blog herda a data do post mais recente.
const lastmod = new Map();
// Tag com um post só é página rala: fica fora do sitemap (e com noindex, em [tag].astro).
const postsPorTag = new Map();
for (const f of arquivos) {
  const fm = readFileSync(`${BLOG}/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  if (/^draft:\s*true/m.test(fm)) continue;
  const campo = (k) => fm.match(new RegExp(`^${k}:\\s*["']?([0-9-]+)`, 'm'))?.[1];
  const data = campo('updatedDate') ?? campo('pubDate');
  const tags = fm.match(/^tags:\s*\[([^\]]*)\]/m)?.[1].split(',').map((t) => t.trim().replace(/^["']|["']$/g, '')).filter(Boolean) ?? [];
  for (const t of tags) postsPorTag.set(t, (postsPorTag.get(t) ?? 0) + 1);
  if (!data) continue;
  lastmod.set(`${SITE}/blog/${f.replace(/\.md$/, '')}/`, data);
  if (!lastmod.has(`${SITE}/blog/`) || data > lastmod.get(`${SITE}/blog/`)) lastmod.set(`${SITE}/blog/`, data);
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'pt-br',
    locales: ['pt-br', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        if (!temPost && page.includes('/blog')) return false;
        const tag = page.match(/\/blog\/tag\/([^/]+)\//)?.[1];
        return !tag || (postsPorTag.get(decodeURIComponent(tag)) ?? 0) >= 2;
      },
      serialize: (item) => (lastmod.has(item.url) ? { ...item, lastmod: lastmod.get(item.url) } : item),
    }),
  ],
});
