import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Minden termék egy Markdown fájl a src/content/termekek/ mappában.
 * Új termék = új .md fájl, nincs adatbázis, nincs admin felület.
 */
const termekek = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/termekek' }),
  schema: ({ image }) =>
    z.object({
      nev: z.string(),
      rovidLeiras: z.string(),
      sorrend: z.number().default(99),
      kategoria: z.enum(['kolbász', 'szalonna', 'sonka', 'egyéb']),
      kiszereles: z.string(),
      osszetevok: z.array(z.string()),
      allergenek: z.array(z.string()).default([]),
      eltarthatosag: z.string(),
      elerhetoseg: z.enum(['állandó', 'szezonális', 'elfogyott']).default('állandó'),
      fustoles: z.string(),
      kep: image().optional(),
      kepAlt: z.string().default(''),
    }),
});

export const collections = { termekek };
