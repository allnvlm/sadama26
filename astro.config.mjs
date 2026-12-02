// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old haapsalu.valm.pro URLs → closest new page.
// Static hosting gets meta-refresh pages from these; public/_redirects gives real 301s on Netlify / Cloudflare Pages.
const oldBlog = [
  'birdwatching-haapsalu-matsalu', 'haapsalu-romantic-getaway-2026', 'things-to-do-haapsalu', 'where-to-eat-haapsalu',
  'haapsalu-vs-parnu-couples', 'haapsalu-anniversary-weekend', 'haapsalu-spa-and-wellness-guide',
];
const redirects = Object.fromEntries([
  ['/blog', '/haapsalu'],
  ['/blog/driving-to-haapsalu-parking', '/getting-here'],
  ...oldBlog.map((s) => [`/blog/${s}`, '/haapsalu']),
]);

export default defineConfig({
  site: 'https://haapsalu.valm.pro',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.includes('/blog') && !page.includes('/404') })],
  redirects,
});
