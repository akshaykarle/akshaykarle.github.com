import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const posts = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        description: z.string().min(1),
        date: z.coerce.date(),
        // First part of the post's address, e.g. /blog/2027/01/15/post-name/
        category: z
          .string()
          .regex(/^[a-z0-9-]+$/)
          .default('blog'),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
        image: image().optional(),
        imageAlt: z.string().optional(),
      })
      .strict()
      .refine((post) => !post.image || post.imageAlt, {
        message: 'Describe the image in imageAlt',
        path: ['imageAlt'],
      }),
});

export const collections = { posts };
