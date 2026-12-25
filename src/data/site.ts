/** Canonical SEO / site identity — host from config/site.mjs. */

import { SITE_HOST as CANONICAL_HOST, SITE_URL as CANONICAL_URL, buildSitemapImages } from '../../config/site.mjs';
import { PLACEHOLDER_COPY, SITE_ROUTES } from './placeholders';

export const SITE_HOST = CANONICAL_HOST;
export const SITE_URL = CANONICAL_URL;

export const SITE_NAME = PLACEHOLDER_COPY.siteName;
export const SITE_BRAND = SITE_NAME;
export const SUPPORT_EMAIL = `support@${SITE_HOST}`;

export const PRODUCT_BASE = SITE_ROUTES.home;
export const TITLE_PREFIX = PLACEHOLDER_COPY.title;

export const PRODUCT_ID = `${SITE_URL}/#product`;

export const SITE_PURPOSE =
  'HacksApex publishes United States PC research on Apex Legends third-party software, Cloud DMA requirements, and account-risk explainers.';

export const SITE_ABOUT = [
  'Apex Legends software overview',
  'Cloud DMA requirements',
  'Anti-cheat explainers',
  'Community forum',
  'Windows PC',
  'Account risk guides',
] as const;

export const LISTED_PRICES = {
  monthlyUsd: 0,
  lifetimeUsd: 0,
  cloudDmaLifetimeUsd: 0,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': 'Apex Legends hacks, Apex Legends cheats, Apex hack, Apex cheats for PC',
  [SITE_ROUTES.cloudDma]: 'Cloud DMA for Apex Legends',
  [SITE_ROUTES.review]: 'Apex Legends cheats review',
  [SITE_ROUTES.blog]: 'Apex Legends guides',
  [SITE_ROUTES.blogJavelin]: 'Apex Legends Javelin anti-cheat',
  [SITE_ROUTES.blogBanRisk]: 'Apex Legends cheat ban risk',
  [SITE_ROUTES.blogAimbot]: 'Apex Legends aimbot explained',
  [SITE_ROUTES.blogEsp]: 'Apex Legends ESP explained',
  [SITE_ROUTES.blogCloudDma]: 'What is Cloud DMA',
  [SITE_ROUTES.blogHwidBan]: 'Apex account ban vs HWID ban',
  [SITE_ROUTES.forum]: 'Apex Legends cheats forum',
  [SITE_ROUTES.forumDetection]: 'Apex Legends cheat detection reports',
  [SITE_ROUTES.forumCloudDma]: 'Apex Legends Cloud DMA compatibility',
  [SITE_ROUTES.forumHwid]: 'Apex Legends HWID spoofer compatibility',
  [SITE_ROUTES.forumAppeals]: 'Apex Legends ban appeal questions',
  '/support/': 'HacksApex support',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  [SITE_ROUTES.cloudDma]: og('cloud-dma.jpg'),
  [SITE_ROUTES.review]: og('cheats-review.jpg'),
  [SITE_ROUTES.blog]: og('default.jpg'),
  [SITE_ROUTES.blogJavelin]: og('default.jpg'),
  [SITE_ROUTES.blogBanRisk]: og('default.jpg'),
  [SITE_ROUTES.blogAimbot]: og('default.jpg'),
  [SITE_ROUTES.blogEsp]: og('default.jpg'),
  [SITE_ROUTES.blogCloudDma]: og('cloud-dma-setup.jpg'),
  [SITE_ROUTES.blogHwidBan]: og('default.jpg'),
  [SITE_ROUTES.forum]: og('default.jpg'),
  [SITE_ROUTES.forumDetection]: og('default.jpg'),
  [SITE_ROUTES.forumCloudDma]: og('default.jpg'),
  [SITE_ROUTES.forumHwid]: og('default.jpg'),
  [SITE_ROUTES.forumAppeals]: og('default.jpg'),
  '/support/': og('default.jpg'),
  '/about/': og('default.jpg'),
  default: og('default.jpg'),
};

export function ogImageForPath(pathname: string): string {
  const path = pathname.endsWith('/') || pathname === '' ? pathname || '/' : `${pathname}/`;
  return OG_IMAGES[path] ?? OG_IMAGES.default!;
}

export const SITEMAP_IMAGES = buildSitemapImages();