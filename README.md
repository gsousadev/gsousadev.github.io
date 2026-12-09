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

## Homologação (`/homolog/`)

- A branch `homolog` é publicada em `https://gsousadev.github.io/homolog/` pelo mesmo deploy da `main` (`.github/workflows/deploy.yml`). Um push na `homolog` redispara o workflow na `main`, porque o ambiente `github-pages` só aceita deploy da branch padrão. Sem a branch, `/homolog/` sai como cópia da `main`.
- Fluxo: `git switch -c homolog origin/main`, commitar e dar push na `homolog`; quando aprovado, abrir PR da `homolog` para a `main`.
- `scripts/homolog.mjs` pós-processa o build: reescreve os links de raiz para `/homolog/`, põe `noindex, nofollow`, tira o GoatCounter e o sitemap e injeta um gate de senha. `robots.txt` da raiz tem `Disallow: /homolog/`.
- O gate é ofuscação, não controle de acesso: compara o SHA-256 da senha no navegador e guarda o hash no `localStorage`. O HTML continua acessível a quem ler o código-fonte. Para trocar a senha, crie a variável de Actions `HOMOLOG_SENHA_SHA256` (`echo -n 'senha' | sha256sum`).
