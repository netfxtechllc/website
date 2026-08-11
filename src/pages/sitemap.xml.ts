import type { APIRoute } from 'astro';
import { getPublishedPosts, isoDate, postUrl } from '../lib/blog';

const pages = [
  '/',
  '/services/',
  '/services/helpdesk-support/',
  '/services/managed-it/',
  '/services/business-systems/',
  '/services/security-compliance/',
  '/how-we-work/',
  '/case-studies/',
  '/blog/',
  '/about/',
  '/contact/',
  '/privacy/',
];

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();

  const entries = [
    ...pages.map((p) => ({ path: p, lastmod: undefined as string | undefined })),
    ...posts.map((post) => ({
      path: postUrl(post),
      lastmod: isoDate(post.data.updatedDate ?? post.data.pubDate),
    })),
  ];

  const urls = entries
    .map(({ path, lastmod }) => {
      const mod = lastmod ? `<lastmod>${lastmod}</lastmod>` : '';
      return `  <url><loc>${new URL(path, site).href}</loc>${mod}</url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
