// Shared blog helpers, used by the index, the post pages, the RSS feed, and the sitemap.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const BLOG = {
  base: '/blog/',
  // Nav/section label for the blog. The runbook motif calls posts "field notes".
  label: 'field notes',
  code: '08',
  title: 'Field notes from the systems we run',
  description:
    'Plain-language notes on backups, IT vendors, ERP upgrades, and email fraud, written for the people who have to make the call.',
} as const;

export const postUrl = (post: Post) => `${BLOG.base}${post.id}/`;

/** Newest first. Drafts are visible in `astro dev` and dropped from production builds. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.PROD !== true || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Dates are authored as plain `YYYY-MM-DD`, so read them back in UTC or they shift a day. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function readingTime(body: string | undefined): string {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 225))} min read`;
}
