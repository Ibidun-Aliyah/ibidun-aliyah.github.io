import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date(),
    // What kind of post it is (see src/lib/kinds.ts).
    kind: z.enum(['work', 'compete', 'build', 'learn', 'teach', 'organise', 'life']).default('life'),
    // Topic pages this post shows up on (see src/lib/topics.ts).
    topics: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
    // Project card on the home page ("Things I've built"). Only used when card is true.
    card: z.boolean().default(false),
    cardName: z.string().optional(),
    cardText: z.string().optional(),
    badge: z.string().optional(),
    tech: z.array(z.string()).default([]),
    icon: z.string().default('spark'),
    rare: z.boolean().default(false),
  }),
});

export const collections = { blog };
