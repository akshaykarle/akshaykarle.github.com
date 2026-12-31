import type { APIContext } from 'astro';
import { getPosts, postUrl } from '../lib/posts';

export async function GET({ site }: APIContext) {
  const posts = (await getPosts()).map((post) => ({
    path: postUrl(post),
    lastmod: `<lastmod>${post.data.date.toISOString()}</lastmod>`,
  }));
  const pages = ['/', '/about/'].map((path) => ({ path, lastmod: '' }));
  const urls = [...pages, ...posts]
    .map(({ path, lastmod }) => `<url><loc>${new URL(path, site)}</loc>${lastmod}</url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
