# SEO Super Booster — HacksApex (`hacksapex.org`)

Implementation playbook for this Astro site. Core checks run on **`npm run build`** via `verify-seo.mjs`, `verify-redirects.mjs`, `verify-images.mjs`, and `verify-anchor-text.mjs`.

## 1. Single canonical host

- **Canonical host:** `hacksapex.org` (apex, no `www`) in `config/site.mjs` → `SITE_URL` / `SITE_HOST`, mirrored in `src/data/site.ts` and `src/i18n` domain strings.
- **`functions/_middleware.js`:** 301 `http` → `https`, `www.` → apex host.
- **HTML:** self-referencing `rel=canonical` on every indexable page (`canonicalUrl()` in `src/config/seo.ts`).
- **Language:** US English only — `lang="en-US"` on `<html>`. **No `hreflang`** tags (see `cursor-seo-audit-prompt.md`).

## 2. Page-level metadata discipline

- **One `<h1>`** per indexed page; unique `<title>` and meta description across `INDEXABLE_SEO_ROUTES` (enforced by `verify-seo.mjs`).
- **`og:title` / `og:description`** must match `<title>` / description exactly.
- **`og:image` / `twitter:image`:** absolute `https://hacksapex.org/og/*.jpg` at **1200×630** with `og:image:width` / `height` (`BaseLayout.astro`).
- **`rel=image_src`** on indexable pages (points at the same OG asset).
- **`robots` (indexable):** `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`. Draft routes (e.g. HWID spoofer) use frontmatter `noindex`.
- **Disallowed:** `meta keywords`, `SearchAction` JSON-LD, invented `Review` / `AggregateRating`, `AggregateOffer`, `HowTo`.

## 3. Structured data graph

- **Every page:** `Organization` + `WebSite` via `siteIdentityGraph()` in `BaseLayout.astro`.
- **`SITE_PURPOSE` / `SITE_ABOUT`:** Apex Legends–focused copy; exactly **6** `knowsAbout` terms in `SITE_ABOUT` (`src/data/site.ts`).
- **`Product` JSON-LD:** only on **`/`** and **`/apex-legends-cloud-dma/`** (`verify-seo.mjs`). Shared commercial context uses `PRODUCT_ID` (`https://hacksapex.org/#product`) where applicable.
- **`FAQPage`:** from real on-page FAQ markdown on routes that include enough Q&A pairs (home, product pages) — not a duplicate sitewide FAQ graph.
- **Forum / blog hubs:** `BreadcrumbList` + `WebPage` as wired per route in page `index.astro` files.
- **No fake reviews** or fabricated aggregate scores.

## 4. Intent map (copy planning — not rendered as keywords)

Use `SEO_ROUTE_INTENTS` in `src/data/site.ts` and `keywords.json` when drafting or auditing copy.

| Route | Focus |
|-------|--------|
| `/` | Apex Legends hacks, ESP, aimbot, Windows requirements, provider feature names |
| `/apex-legends-cloud-dma/` | Cloud DMA, Hyper-V, single-PC setup |
| `/apex-legends-cheats-review/` | Commercial investigation, published feature list |
| `/blog/*` | Javelin, ban risk, aimbot/ESP terminology, Cloud DMA explainer |
| `/forum/*` | Detection, Cloud DMA compatibility, HWID, appeals |
| `/support/`, `/about/` | Site support and editorial scope |

**Commercial alias URLs** (301 only, not indexable templates):

| Alias | Target |
|-------|--------|
| `/buy-apex-legends-cheats/` | `/` |
| `/buy-apex-legends-cheat/` | `/` |
| `/best-apex-legends-cheats/` | `/apex-legends-cheats-review/` |
| `/apex-legends-cheats/` | `/` |
| `/guides/apex-legends-cheats-pc/` | `/` |
| `/guides/apex-legends-cheats-undetected/` | `/blog/apex-legends-javelin-anticheat-explained/` |

Legacy template paths (MW4, R6, `/cheats/`, `/pricing/`, etc.) are listed in `scripts/redirects.mjs` and `public/_redirects`.

## 5. Media, OG, and thumbnails

**First-party stills (this project):**

- Masters live under `public/images/showcase/apex-*.webp` and `public/images/hero/apex-legends-heroes.webp` (see `src/data/productImages.ts`).
- Responsive widths: `node scripts/optimize-images.mjs` (invoked in `npm run build`).
- **On-page:** markdown figures in `content/pages/**`, hero carousel (`HERO_SHOWCASE_SLIDES`), and `HomeProductShowcase` — each file **once** site-wide.

**Open Graph JPEGs:**

```bash
node scripts/generate-seo-assets.mjs   # also runs at start of npm run build
```

- Reads showcase/hero WebPs → writes `public/og/*.jpg` (1200×630).
- Route mapping: `OG_IMAGES` in `src/data/site.ts` (`home.jpg`, `cloud-dma.jpg`, `cheats-review.jpg`, etc.).

**Sitemap image namespace:**

- `buildSitemapImages()` in `config/site.mjs` attaches `image:image` per URL in `scripts/generate-sitemaps.mjs`.
- Prefer the same first-party still as the page when one exists; otherwise `placeholder-16x9.webp`.

## 6. Sitemap

- **Output:** single `dist/sitemap.xml` urlset (styled with `<?xml-stylesheet href="/sitemap.css"?>`).
- **Regenerated** on build after Astro’s `sitemap-0.xml` is post-processed.
- **Every indexable URL** in `INDEXABLE_SEO_ROUTES` must include ≥1 `image:image` (`verify-seo.mjs`).
- **No hreflang** in XML.

## 7. Crawl rules

- **`public/robots.txt`:** `Sitemap: https://hacksapex.org/sitemap.xml`, `Allow: /sitemap.xml`, explicit `Googlebot` block.
- **No `/videos/` tree** on this deployment (video sitemap entries not used).
- **Checkout** paths under `/go/` are excluded from the Astro sitemap filter.

## 8. Keyword redirects

- **Source of truth:** `scripts/redirects.mjs` → `PATH_REDIRECTS` (checked by `verify-redirects.mjs`).
- **Static host copy:** `public/_redirects` (Cloudflare Pages / Netlify style).
- **Astro dev/build:** subset in `astro.config.mjs` `redirects` for high-traffic legacy paths.
- **Sitemap aliases:** `/sitemap-index.xml`, `/sitemap-0.xml` → `/sitemap.xml`.

## 9. Build commands

```bash
npm run build              # redirects → OG assets → images → astro → sitemaps → full verify suite
node scripts/generate-seo-assets.mjs
node scripts/generate-sitemaps.mjs   # requires dist/ from astro build first
node scripts/seo-audit.mjs           # optional broader audit
```

## 10. Rebrand or IA change checklist

1. Update `config/site.mjs` (`SITE_HOST`, `INDEXABLE_SEO_ROUTES`, sitemap image map).
2. Update `src/data/site.ts` (`SITE_PURPOSE`, `SEO_ROUTE_INTENTS`, `OG_IMAGES`).
3. Replace showcase/hero assets; run `optimize-images.mjs` and `generate-seo-assets.mjs`.
4. Sync `content/pages/**`, redirects, and `keywords.json`.
5. Run `npm run build` until all verify scripts pass.