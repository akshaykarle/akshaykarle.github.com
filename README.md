# Akshay Karle's blog

The source of [akshaykarle.github.io](https://akshaykarle.github.io), built with [Astro](https://astro.build).

## Set up

Install the Node version in `.nvmrc`, then:

```sh
npm ci
npm run dev
```

The site is at http://localhost:4321 and reloads as you save.

## Write a post

1. Add a file to `src/content/posts` named `yyyy-mm-dd-post-name.md`.
2. Start it with these details, then write the post in Markdown:

   ```yaml
   ---
   title: Post title
   description: One or two sentences for search results and link previews.
   date: 2027-01-15
   tags: [ai, delivery]
   draft: true
   ---
   ```

3. Preview it with `npm run dev`. Drafts show there, and never on the live site.
4. Remove `draft: true` and push to `master`, or open a pull request. The post is published at `/blog/2027/01/15/post-name/` once the checks pass.

The address comes from `date` and the file name, so don't change either after publishing. Set `category` to replace `blog` in the address.

**Images:** keep them in a folder beside the post and link to them as `![What it shows](./post-name/image.png)`. Astro resizes and compresses them. To give a post its own link preview, set `image: ./post-name/preview.png` and describe it in `imageAlt`.

## Add an interactive piece

Name the post `.mdx` instead of `.md`. Then import a component and use it in the text. `src/content/posts/2027-01-01-interactive-example.mdx` and `src/components/ExampleCounter.astro` are a working example.

JavaScript loads only on pages that use the component. For React or Svelte pieces, run `npx astro add react` or `npx astro add svelte` first. The RSS feed carries the description and a link for these posts.

## Checks

| Command          | What it does                                                 |
| ---------------- | ------------------------------------------------------------ |
| `npm run check`  | Types, code linting, style linting and formatting            |
| `npm run format` | Fixes formatting                                             |
| `npm test`       | Builds the site and runs the browser and accessibility tests |

`npm test` needs a browser the first time: `npx playwright install chromium`.

GitHub Actions runs these and a link check on every pull request, and publishes `master` only if they pass. Pull requests also fail if a package has a known critical vulnerability. Links to other sites are checked weekly, and the results are on that run's summary page.
