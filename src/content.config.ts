import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['pt-br', 'en']).default('pt-br'),
    tags: z.array(z.string()).default([]),
    // Capa 1200×630 em public/ (vira og:image e aparece no topo do post).
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // Rascunho não é publicado nem entra no RSS.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
