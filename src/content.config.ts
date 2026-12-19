import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const citationSchema = z.object({
	title: z.string(),
	url: z.string().url(),
});

const articleSchema = z.object({
	title: z.string(),
	description: z.string(),
	pubDate: z.coerce.date(),
	updatedDate: z.coerce.date().optional(),
	published: z.boolean().default(false),
	category: z.string(),
	tags: z.array(z.string()).default([]),
	thumbnail: z.string(),
	thumbnailAlt: z.string(),
	visualProvenance: z.string(),
	readingTime: z.number().int().positive(),
	featured: z.boolean().default(false),
	citations: z.array(citationSchema).default([]),
});

const insights = defineCollection({
	loader: glob({ base: './src/content/insights', pattern: '**/*.{md,mdx}' }),
	schema: articleSchema,
});

const tutorials = defineCollection({
	loader: glob({ base: './src/content/tutorials', pattern: '**/*.{md,mdx}' }),
	schema: articleSchema,
});

export const collections = { insights, tutorials };