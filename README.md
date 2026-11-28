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
- `public/cv.pdf` é a versão pública do currículo, sem telefone e sem e-mail.
