import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      edition: z.string().optional(),
      description: z.string(),
      date: z.coerce.date(),
      startTime: z.string().optional(),
      endTime: z.string().optional(),
      status: z.enum(['upcoming', 'past']).optional(),
      venue: z.string(),
      venueAddress: z.string().optional(),
      venueMapUrl: z.url().optional(),
      fee: z.string().optional(),
      capacity: z.string().optional(),
      tags: z.array(z.string()).default([]),
      hashtags: z.array(z.string()).default(['#GDGOita']),
      connpassUrl: z.url().optional(),
      bevyUrl: z.url().optional(),
      cover: image().optional(),
      ogImage: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { events };
