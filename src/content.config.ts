import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // one line for the card
      type: z.enum(['client', 'own-product', 'open-source', 'personal']),
      status: z.enum(['completed', 'in-progress']),
      role: z.string(),
      year: z.string(),
      // Tabs on /work. A project can be in more than one.
      categories: z.array(z.enum(['web', 'devops', 'ai-automation', 'networking'])).min(1),
      stack: z.array(z.string()),
      highlights: z.array(z.string()).length(3), // exactly 3 proof points
      cover: image().optional(), // screenshot; without it the card shows a typographic cover
      // Device frame around the screenshot: a laptop (websites) or a browser with the extension popup open.
      frame: z.enum(['laptop', 'extension']).default('laptop'),
      live: z.url().optional(),
      repo: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number(), // lower = earlier
      draft: z.boolean().default(false),
    }),
});

export const collections = { work };
