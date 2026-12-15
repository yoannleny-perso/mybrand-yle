// @ts-check
import { defineConfig } from 'astro/config';

import rehypeComparisons from './src/lib/rehype-comparisons.mjs';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://yoannleny.com',
  devToolbar: { enabled: false },
  markdown: { rehypePlugins: [rehypeComparisons] },
  integrations: [mdx()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'es'],
    routing: {
      prefixDefaultLocale: false
    }
  },

  vite: {
    plugins: [tailwindcss()]
  }
});
