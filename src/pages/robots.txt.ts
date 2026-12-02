import type { APIRoute } from 'astro';
import { site } from '../data/site';

// Open to search engines and AI assistants alike.
const agents = ['*', 'Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot'];
export const GET: APIRoute = () =>
  new Response(`${agents.map((a) => `User-agent: ${a}\nAllow: /`).join('\n\n')}\n\nSitemap: ${site.url}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
