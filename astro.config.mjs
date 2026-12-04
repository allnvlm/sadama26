// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import paths from './src/i18n/paths.json';

const SITE = 'https://haapsalu.valm.pro';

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

// Sitemap: list each page's language versions (xhtml:link hreflang), since the Finnish addresses differ from the English ones.
/** @type {Record<string, { lang: string; url: string }[]>} */
const alternates = {};
for (const versions of Object.values(paths)) {
  const links = [
    ...Object.entries(versions).map(([lang, p]) => ({ lang, url: new URL(p, SITE).href })),
    { lang: 'x-default', url: new URL(versions.en, SITE).href },
  ];
  for (const p of Object.values(versions)) alternates[new URL(p, SITE).href] = links;
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/blog') && !page.includes('/404'),
      serialize(item) {
        const links = alternates[item.url] ?? alternates[item.url.replace(/\/$/, '')];
        return links ? { ...item, links } : item;
      },
    }),
  ],
  redirects,
});
