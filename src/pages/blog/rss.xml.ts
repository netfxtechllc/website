// Hand-rolled RSS 2.0 feed — no extra dependency for ~30 lines of XML.
import type { APIRoute } from 'astro';
import { SITE } from '../../lib/site';
import { BLOG, getPublishedPosts, postUrl } from '../../lib/blog';

const escape = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();
  const feedUrl = new URL('/blog/rss.xml', site).href;

  const items = posts
    .map((post) => {
      const link = new URL(postUrl(post), site).href;
      return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escape(post.data.description)}</description>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
${post.data.tags.map((tag) => `      <category>${escape(tag)}</category>`).join('\n')}
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${SITE.name} — field notes`)}</title>
    <link>${new URL(BLOG.base, site).href}</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <description>${escape(BLOG.description)}</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
