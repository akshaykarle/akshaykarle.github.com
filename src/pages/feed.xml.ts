import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHtml, postUrl } from '../lib/posts';
import { site } from '../site';

export async function GET(context: APIContext) {
  const home = context.site!;
  const posts = (await getPosts()).slice(0, 10);

  return rss({
    title: site.title,
    description: site.description,
    site: home,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<atom:link href="${new URL('/feed.xml', home)}" rel="self" type="application/rss+xml" />`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postUrl(post),
      categories: [...new Set([...post.data.tags, post.data.category])],
      // Feed readers need full addresses for images and links
      content: postHtml(post)?.replace(/(src|href)="\//g, `$1="${home}`),
    })),
  });
}
