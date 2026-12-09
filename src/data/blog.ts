import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts publicados, do mais recente ao mais antigo. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const dataLonga = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });

/** Minutos de leitura, a ~200 palavras por minuto, contando só o texto do Markdown. */
export const leitura = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

export const urlPost = (p: Post) => `/blog/${p.id}/`;
export const urlTag = (tag: string) => `/blog/tag/${tag}/`;

/** Até `n` posts com mais tags em comum; empate vai para o mais recente. */
export function relacionados(post: Post, todos: Post[], n = 3): Post[] {
  const tags = new Set(post.data.tags);
  return todos
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, comum: p.data.tags.filter((t) => tags.has(t)).length }))
    .filter(({ comum }) => comum > 0)
    .sort((a, b) => b.comum - a.comum || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, n)
    .map(({ p }) => p);
}
