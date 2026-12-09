# gsousadev.github.io

Site pessoal de Guilherme Santos: currículo vivo, projetos e blog. Astro estático, publicado no GitHub Pages pelo GitHub Actions.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

- Conteúdo da experiência: `src/data/experiencia.ts` (espelha a versão de mercado do currículo).
- Dados gerais e links: `src/data/site.ts` (inclui o código do GoatCounter).
- Blog: arquivos `.md` em `src/content/blog/`. Fica fora do menu e do sitemap até existir o primeiro post; `draft: true` não publica.
- Listagem do blog em cards (`src/pages/blog/index.astro`): o post mais recente ocupa a linha inteira. A capa vem de `image` no frontmatter (1200×630); sem ela, o card usa `CapaTrace`, um trace gerado a partir do slug nas cores do site.
- Post (`src/pages/blog/[...slug].astro`): JSON-LD `BlogPosting` ligado ao `Person` da home por `@id`, metas `article:*`, trilha, autor, relacionados por tag e anterior/próximo. A capa não aparece no post (o H1 já tem o título); fica para o card e o `og:image`. `seoTitle` opcional encurta o `<title>`.
- Tags viram páginas em `/blog/tag/<tag>/`. Tag com um post só leva `noindex` e fica fora do sitemap; o sitemap usa `updatedDate`/`pubDate` como `lastmod` (`astro.config.mjs`).
- `public/cv.pdf` é a versão pública do currículo, sem telefone e sem e-mail.
