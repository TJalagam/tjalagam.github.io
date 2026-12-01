import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, writingTypes, publicationStatuses } from './lib/taxonomy';

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '*.md' }),
  schema: z.object({
    title: z.string().trim().min(1),
    subtitle: z.string().trim().min(1).optional(),
    description: z.string().trim().min(1),
    date: z.string().regex(/^\d{4}(-\d{2}-\d{2})?$/).refine((date) => {
      if (date.length === 4) return true;
      const parsed = new Date(date + 'T00:00:00Z');
      return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
    }, 'Use a valid YYYY-MM-DD date or a YYYY year').optional(),
    category: z.enum(categories),
    type: z.enum(writingTypes),
    publication: z.string().trim().min(1).optional(),
    printEdition: z.string().trim().min(1).optional(),
    listingOnly: z.boolean().default(false),
    publicationStatus: z.enum(publicationStatuses),
    recognition: z.string().trim().min(1).optional(),
    externalUrl: z.url({ protocol: /^https?$/ }).optional(),
    featured: z.boolean().default(false),
    editorialOrder: z.number().int().positive().default(Number.MAX_SAFE_INTEGER),
    draft: z.boolean().default(true),
    visibility: z.enum(['public', 'private']).default('private'),
    permissionStatus: z.enum(['pending', 'granted', 'denied']).default('pending'),
  }),
});

export const collections = { writing };
