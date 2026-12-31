import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://akshaykarle.github.io',
  trailingSlash: 'always',
  integrations: [mdx()],
  // Code colours come from the --astro-code-* variables in src/styles/main.css
  markdown: { shikiConfig: { theme: 'css-variables' } },
});
