import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    client: z.string(),
    role: z.string(),
    year: z.string(),
    category: z.enum(['AI & LLMs', 'Computer Vision', 'Full-Stack', 'Real-Time']),
    stack: z.array(z.string()),
    theme: z.enum(['cobalt', 'emerald', 'amber', 'violet', 'obsidian']).default('obsidian'),
    variant: z.enum(['dashboard', 'workspace', 'system', 'commerce', 'telemetry']).default('dashboard'),
    urlLabel: z.string(),
    outcome: z.string(),
    image: z.string().optional(),
    featured: z.boolean().default(true),
    order: z.number().default(99),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    readTime: z.string(),
    tag: z.string(),
  }),
});

export const collections = { work, blog };
