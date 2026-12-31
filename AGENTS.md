# Working on this blog

Akshay Karle's personal blog, live at https://akshaykarle.github.io. It is a static [Astro](https://astro.build) site in TypeScript, hosted on GitHub Pages. This repository is public, so keep anything private out of files, commits and pull requests.

`README.md` explains how to write a post, add an interactive piece and run the checks. This file covers what you need to know before changing something.

## Commands

Use the Node version in `.nvmrc`.

| Command          | Use it to                                                    |
| ---------------- | ------------------------------------------------------------ |
| `npm ci`         | Install the locked packages                                  |
| `npm run dev`    | Preview at http://localhost:4321, including drafts           |
| `npm run format` | Fix formatting                                               |
| `npm run check`  | Check types, code, styles and formatting                     |
| `npm test`       | Build the site, then run the browser and accessibility tests |
| `npm run build`  | Build the site into `dist`, exactly as it will be published  |

Run `npm run check` and `npm test` before opening a pull request.

## Where things are

| Path                        | What it holds                                                                     |
| --------------------------- | --------------------------------------------------------------------------------- |
| `src/site.ts`               | Blog title, tagline, social names, default preview image and analytics settings   |
| `src/content/posts/`        | Posts, as `.md`, or `.mdx` when they contain an interactive piece                 |
| `src/content.config.ts`     | The details every post must have. The build fails if they are missing or unknown  |
| `src/lib/posts.ts`          | Post order, drafts, addresses, reading time and the text used in the feed         |
| `src/layouts/Base.astro`    | The shell around every page. `Page.astro` is for Markdown pages such as About     |
| `src/components/Head.astro` | Titles, descriptions, link previews, analytics and the script that sets the theme |
| `src/pages/`                | The home page, About, posts (`[...path].astro`), `/feed.xml` and `/sitemap.xml`   |
| `src/styles/main.css`       | All shared styles, with colours and fonts as variables at the top                 |
| `public/`                   | Files served as they are: older post images, fonts, `robots.txt`                  |
| `tests/site.spec.ts`        | Browser and accessibility tests                                                   |

## Rules to keep

**Addresses**

- Never change the address of a published page. A post's address is `/<category>/<yyyy>/<mm>/<dd>/<name>/`, from its `category`, `date` and file name.
- Feed entries use the address as their identifier, so changing one also shows the post as new to subscribers.
- `existingAddresses` in `tests/site.spec.ts` lists addresses that must keep working. Add to it, and don't remove entries to make a test pass.
- Keep `public/googleec38992cef8082df.html`, and `googleVerification` in `src/site.ts`. Google Search Console uses them to confirm who owns the site.
- When you add a page, also add it to `src/pages/sitemap.xml.ts`, and to `src/components/Header.astro` if it belongs in the menu. The tests read the sitemap to find pages.

**Privacy**

- Don't put an email address or `mailto:` link anywhere on the site or in this repository's files.
- GoatCounter, loaded in `Head.astro`, is the only tracking and the only script from another site. Don't add others unless Akshay asks.
- The tests replace the GoatCounter script with an empty one, so they never count as visits. Keep that in new test files.

**Writing**

- Posts, the bio and descriptions are in Akshay's voice: plain spoken English, short sentences, real examples and no hype. Don't publish new wording in Akshay's name without their review.
- Don't rewrite the older posts. They are a record of their time.
- Every post needs its own `description`. It appears in search results, link previews and the feed.
- Start new posts with `draft: true`. Drafts show in `npm run dev` and never on the live site.
- Start headings inside a post at `##`, and don't skip a level.

**Design**

- The design is text first, with one warm colour (marigold), light and dark themes, Bricolage Grotesque headings and Source Serif body text. It avoids card grids and thumbnails.
- Use the variables in `main.css` instead of fixed colours, and check both themes.
- Every page must fit screens from 320 pixels wide.

**Interactive pieces**

- Start with an Astro component and a little JavaScript. `ExampleCounter.astro` and the draft `2027-01-01-interactive-example.mdx` show how. The tests use both, so keep them.
- Add React or Svelte only when a post needs it.
- Pages without an interactive piece should load no JavaScript beyond the theme code and GoatCounter.
- Interactive posts appear in the feed as their description and a link, because feed readers can't run them.

## Checks and publishing

- `.github/workflows/site.yml` runs on every pull request and every push to `master`. A push to `master` is published to GitHub Pages only if the checks pass.
- The browser tests cover Chrome, Firefox and Safari's engine, on desktop, phone and tablet sizes, in both themes.
- `.github/workflows/links.yml` checks links to other sites every Monday. It never blocks publishing.
- Fix the cause of a failing check. Don't skip or weaken it.

## Packages and security

- Every GitHub Action is pinned to a full commit, with its version in a comment. Pin new ones the same way.
- `.npmrc` turns off package install scripts. Keep it that way.
- Lychee, the link checker, runs in its own job because its download isn't verified. Keep it away from the job that builds the published site.
- Keep TypeScript on version 6 until `@astrojs/check` supports 7, and `@types/node` on the major version in `.nvmrc`.
- Prefer a few lines of code to a new package.

## Decisions already made

- The site stays on GitHub Pages at the `github.io` address. A custom domain was considered and put off.
- Astro replaced Jekyll at the end of 2026, mainly to allow interactive posts.
- GoatCounter counts visits, because it is free for a personal blog and uses no cookies. It replaced Google Analytics.
