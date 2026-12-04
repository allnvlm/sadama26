# Sadama 26 — marketing website

Marketing site for **Sadama 26 (Mereääre Apartment)**, a 47 m² sea-view apartment for two in Haapsalu, Estonia.
Built to bring visitors from Google and from AI assistants (ChatGPT, Perplexity, Gemini, Claude) to the Airbnb listing.

- Design: Brand Estonia Digital Design System (DDS 2.0) — Aino typeface, Brand Estonia blues, curved image edges and blurred "boulder" shapes.
- Stack: [Astro](https://astro.build) static site. No JavaScript is shipped to visitors; every page is plain HTML.
- Live domain: `https://haapsalu.valm.pro` (replaces the old site there).

## Pages

| URL | Purpose |
|---|---|
| `/` | The apartment: photos, facts, reviews, FAQ, what's on |
| `/haapsalu` | Haapsalu for two — weekend plan, year calendar, measured walking times |
| `/getting-here` | Routes from Helsinki, Stockholm, Riga and Tallinn |
| `/whats-on` | Events, winter 2026 → summer 2027 |
| `/fi`, `/fi/haapsalu`, `/fi/matka-haapsaluun`, `/fi/tapahtumat` | The same four pages in Finnish |
| `/llms.txt` | Plain-text facts for AI assistants (generated from the data file) |
| `/robots.txt`, `/sitemap-index.xml` | Generated on build |

Old `/blog/...` URLs from the previous site redirect to the closest new page (`astro.config.mjs` and `public/_redirects`).

## Run it locally

Requires Node.js 22.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/ locally
```

## Updating content

- **Facts and numbers** (size, rating, check-in, address, amenities) live in **`src/data/site.ts`** and are shared by every language.
- **All visible text** lives per language in **`src/i18n/en.ts`** and **`src/i18n/fi.ts`**: page copy, distances, routes, events, reviews and FAQ. The two files have the same shape; TypeScript (`npx astro check`) reports any part missing from the Finnish file.

Pages, structured data (JSON-LD) and `/llms.txt` all read from these files, so a change there updates everything at once.

- **Events:** update `events.items` and `events.seasons` monthly in **both** `en.ts` and `fi.ts`, and set `checkedOn.events` in `site.ts` to the date you checked.
- **Ratings:** copy them from Airbnb (`listing.rating`, `listing.reviewCount`). Never round up.
- **Distances:** measured on OpenStreetMap routing on 2 Dec 2026 from the building's pin (`site.geo`). Re-measure if you add a place.
- **Photos:** in `src/assets/photos/`. Astro converts them to AVIF/WebP in several sizes on build.

## Deploying

Any static host works. Build command `npm run build`, output folder `dist`.

- **Netlify or Cloudflare Pages (recommended):** connect this GitHub repo and they deploy on every push. Both read `public/_redirects`, so old URLs get real 301 redirects.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds and publishes on every push to `main`. In Settings → Pages, set Source to **GitHub Actions** (not "Deploy from a branch", which runs Jekyll and fails on this project) and enter the custom domain there. Old URLs redirect with meta-refresh pages, and Pages on a private repo needs a paid GitHub plan.

Then point `haapsalu.valm.pro` at the new host, and submit `https://haapsalu.valm.pro/sitemap-index.xml` in Google Search Console.

## Launch checklist

1. Confirm the Aino font licence for a private business with Brand Estonia (fonts in `public/fonts/`).
2. Point the Visit Estonia "Mereääre Apartment" listing's website link at this site.
3. No Google Business Profile: Google's rules exclude vacation homes. Map visibility comes via booking sites integrated with Google vacation rentals.
4. Submit the sitemap in Search Console and Bing Webmaster Tools.
5. Each month: update What's on, then ask the same ten questions in ChatGPT, Perplexity, Gemini and Claude and note whether Sadama 26 is named.

## Languages

English (default, at `/`) and Finnish (at `/fi`). Every page links to its other-language version in the header and footer, and tells search engines about it with `hreflang` tags (also in the sitemap).

- Page markup is shared: `src/views/*.astro`. The files in `src/pages/` and `src/pages/fi/` only pick the language.
- Page addresses per language are in `src/i18n/paths.json`.
- Finnish formats: decimal comma (1,2 km), times with a period (18.00), dates like 16.–17.7.2027. The Finnish text addresses the couple as *te*.

To add a language (e.g. Estonian or Latvian): add it to `langs` and `langMeta` in `src/i18n/config.ts`, add its addresses to `paths.json`, copy `fi.ts` to `<lang>.ts` and translate it, register it in `src/i18n/index.ts`, and add four thin pages under `src/pages/<lang>/`.

## Rights

Photos and video are the owner's. Do not add Visit Estonia image-bank photos: their terms don't allow use to sell a specific product.
