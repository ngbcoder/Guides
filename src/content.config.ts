import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  // Files starting with _ (like _template.md) are ignored.
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['sideloading', 'jailbreaking', 'rooting', 'custom-roms', 'general']),
    platform: z.string(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
