// Content collections. Blog posts are Markdown files in src/content/blog/.
// The filename becomes the URL slug: `restore-drill.md` -> /blog/restore-drill/.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    // Used as the <h1> and the browser/OG title (suffixed with the site name).
    title: z.string(),
    // One or two plain sentences. Doubles as the meta description and the lede.
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('NetFX Tech'),
    // Lowercase, shown as mono labels. Not linked — no tag archive pages.
    tags: z.array(z.string()).default([]),
    // Drafts render in `npm run dev` and are excluded from production builds.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
