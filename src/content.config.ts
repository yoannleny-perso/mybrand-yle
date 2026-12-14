import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Use the relative path as the collection id. A shared public slug alone would
// cause the content loader to overwrite one language with another.
const localizedFiles = (base: string) => glob({
  pattern: '**/*.{md,mdx}',
  base,
  generateId: ({ entry }) => entry.replace(/\.mdx?$/, ''),
});

const conceptsCollection = defineCollection({
  loader: localizedFiles('./src/content/concepts'),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    cluster: z.enum(['data-architecture', 'data-engineering', 'bi-analytics', 'agentic-ai']).optional(),
    depth: z.enum(['core', 'intermediate', 'advanced', 'foundational']).optional(),
    definition: z.string().optional(),
    readingTime: z.union([z.string(), z.number()]).optional(),
    lastReviewed: z.string().optional(),
    relatedConcepts: z.array(z.string()).optional(),
    relatedCaseStudies: z.array(z.string()).optional(),
  })
});

const caseStudiesCollection = defineCollection({
  loader: localizedFiles('./src/content/case-studies'),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    client: z.string().optional(),
    sector: z.string().optional(),
    yearStart: z.number().optional(),
    yearEnd: z.number().optional(),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
    relatedConcepts: z.array(z.string()).optional(),
    heroImage: z.string().optional(),
  })
});

const insightsCollection = defineCollection({
  loader: localizedFiles('./src/content/insights'),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    dek: z.string().optional(),
    cluster: z.string().optional(),
    publishedAt: z.string().optional(),
    readingTime: z.union([z.string(), z.number()]).optional(),
    tags: z.array(z.string()).optional(),
    heroImage: z.string().optional(),
  })
});

export const collections = {
  'concepts': conceptsCollection,
  'case-studies': caseStudiesCollection,
  'insights': insightsCollection,
};
