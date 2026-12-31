import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

/** Published posts, newest first. Drafts are included only in local previews. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => showDrafts || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The address of a post without the outer slashes: category/yyyy/mm/dd/name */
export function postPath({ id, data }: Post): string {
  const day = data.date.toISOString().slice(0, 10).replaceAll('-', '/');
  return `${data.category}/${day}/${id.replace(/^\d{4}-\d{2}-\d{2}-/, '')}`;
}

export const postUrl = (post: Post): string => `/${postPath(post)}/`;

const isInteractive = (post: Post): boolean => post.filePath?.endsWith('.mdx') ?? false;

/** The post as HTML for the feed. Interactive posts have none, as feed readers can't run them. */
export function postHtml(post: Post): string | undefined {
  return isInteractive(post) ? undefined : post.rendered?.html;
}

export function readingMinutes(post: Post): number {
  const text = (postHtml(post) ?? post.body ?? '').replace(/<[^>]*>/g, '');
  return Math.floor(text.split(/\s+/).filter(Boolean).length / 200) + 1;
}

/** The opening paragraph for the home page, or the description for interactive posts. */
export function postIntro(post: Post): string {
  return postHtml(post)?.match(/<p>[\s\S]*?<\/p>/)?.[0] ?? post.data.description;
}
