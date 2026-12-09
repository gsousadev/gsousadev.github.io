// Pós-processa o build da branch de homologação para servir em /homolog/.
//
// Uso: node scripts/homolog.mjs <dir-do-build> [base]
//
// O build já sai com `--base /homolog/`, que resolve os assets do Astro. Este
// script cobre o resto, sem exigir que o código do site conheça a homologação:
//   1. reescreve links absolutos de raiz (href="/x") para a base;
//   2. injeta noindex e o gate de senha em toda página;
//   3. remove o analytics (para não sujar as métricas de produção);
//   4. apaga sitemap e robots.txt (só valem na raiz do domínio).
//
// O gate é ofuscação, não segurança: o HTML continua público para quem
// souber a URL e ler o código-fonte. Ver o PR que criou este arquivo.

import { readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
const base = (process.argv[3] ?? '/homolog/').replace(/\/?$/, '/');
if (!dir) {
  console.error('uso: node scripts/homolog.mjs <dir-do-build> [base]');
  process.exit(1);
}

// SHA-256 da senha de homologação. Para trocar, defina a variável de Actions
// HOMOLOG_SENHA_SHA256 (echo -n 'senha' | sha256sum).
const HASH_PADRAO = 'c2b7d425aa9e5f63099ab09a36a9230826b884c5a738bcec555aa01d8c8f5c3f';
const hash = (process.env.HOMOLOG_SENHA_SHA256 || HASH_PADRAO).trim().toLowerCase();

const prefixo = base.replace(/\/$/, ''); // "/homolog"

// "/x" vira "/homolog/x"; mantém "//host", "/homolog/..." e "#ancora".
function reescrever(url) {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  if (url === prefixo || url.startsWith(base)) return url;
  return prefixo + url;
}

const gate = `
<meta name="robots" content="noindex, nofollow" />
<style>
html.hg-bloq body > :not(#hg-gate){display:none!important}
#hg-gate{position:fixed;inset:0;display:grid;place-items:center;background:#0e1828;color:#e6edf5;font:16px/1.5 system-ui,sans-serif;z-index:2147483647}
#hg-gate form{display:grid;gap:.75rem;width:min(20rem,90vw)}
#hg-gate input,#hg-gate button{font:inherit;padding:.5rem .75rem;border:1px solid #3a4a63;background:#16233a;color:inherit}
#hg-gate button{cursor:pointer}
#hg-gate p{margin:0;min-height:1.5em;color:#f2a3a3}
</style>
<script>
(function(){
  var H='${hash}',K='homolog-auth',d=document.documentElement;
  try{if(localStorage.getItem(K)===H)return;}catch(e){}
  d.classList.add('hg-bloq');
  function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})}
  document.addEventListener('DOMContentLoaded',function(){
    var g=document.createElement('div');g.id='hg-gate';
    g.innerHTML='<form><label for="hg-senha">Homologação: senha</label><input id="hg-senha" type="password" autocomplete="current-password" autofocus required><button>Entrar</button><p role="alert"></p></form>';
    document.body.prepend(g);
    g.querySelector('form').addEventListener('submit',function(ev){
      ev.preventDefault();
      sha(g.querySelector('input').value).then(function(h){
        if(h!==H){g.querySelector('p').textContent='Senha incorreta.';return;}
        try{localStorage.setItem(K,H);}catch(e){}
        g.remove();d.classList.remove('hg-bloq');
      });
    });
  });
})();
</script>`;

function html(src) {
  return src
    // Remove o robots da página (será substituído pelo noindex do gate).
    .replace(/<meta name="robots"[^>]*>/gi, '')
    // Sitemap não existe na homologação.
    .replace(/<link rel="sitemap"[^>]*>/gi, '')
    // Analytics fora da homologação.
    .replace(/<script[^>]*data-goatcounter[^>]*><\/script>/gi, '')
    // Atributos com URL única.
    .replace(/\b(href|src|action|poster)="([^"]*)"/g, (_, a, u) => `${a}="${reescrever(u)}"`)
    // srcset: lista "url descritor, url descritor".
    .replace(/\bsrcset="([^"]*)"/g, (_, v) =>
      `srcset="${v.split(',').map((p) => p.trim().replace(/^\S+/, reescrever)).join(', ')}"`)
    .replace(/<head>/i, `<head>${gate}`);
}

function css(src) {
  return src.replace(/url\((['"]?)(\/[^'")]*)\1\)/g, (_, q, u) => `url(${q}${reescrever(u)}${q})`);
}

let paginas = 0;
for (const rel of readdirSync(dir, { recursive: true })) {
  const f = join(dir, String(rel));
  if (/^(sitemap.*\.xml|robots\.txt)$/.test(String(rel))) {
    rmSync(f);
  } else if (f.endsWith('.html')) {
    writeFileSync(f, html(readFileSync(f, 'utf8')));
    paginas++;
  } else if (f.endsWith('.css')) {
    writeFileSync(f, css(readFileSync(f, 'utf8')));
  }
}
console.log(`homolog: ${paginas} página(s) processada(s) em ${dir} (base ${base})`);
