import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    subtitle: z.string().nullable().optional(),
    // The CMS writes `2026-12-07` unquoted, which YAML reads as a date.
    published_date: z
      .union([z.string(), z.date()])
      .transform((d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d)),
    published_date_raw: z.string(),
    published_date_day: z.string(),
    published_date_month: z.string(),
    category_slug: z.string().nullable(),
    category_title: z.string().nullable(),
    author_slug: z.string().nullable(),
    author_id: z.number().nullable(),
    hero_image: z.string().nullable().optional(),
    hero_alt: z.string().default(''),
    thumbnail: z.string().nullable().optional(),
    thumbnail_alt: z.string().default(''),
    brief: z.string().default(''),
    meta_title: z.string(),
    meta_desc: z.string().default(''),
    /**
     * Slug of the post this one duplicates. Set it and search engines are told
     * to credit that post instead, so the two URLs stop competing.
     */
    canonical_slug: z.string().nullable().optional(),
    original_url: z.string().nullable().optional(),
    body_html: z.string(),
  }),
});

const authors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/authors' }),
  schema: z.object({
    id: z.number(),
    slug: z.string(),
    name: z.string(),
    position: z.string().nullable().optional(),
    bio_html: z.string().default(''),
    photo: z.string().nullable().optional(),
    photo_alt: z.string().default(''),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categories' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
  }),
});

export const collections = { blog, authors, categories };
