import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    order: z.number(),
    status: z
      .enum(['Experimental', 'In development', 'Early development', 'Personal project'])
      .optional(),
    source: z.url().optional(),
  }),
});

export const collections = { projects };
