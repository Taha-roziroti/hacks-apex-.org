import { PRODUCT_BASE } from '../config/site';
import { SITE_ROUTES } from '../data/placeholders';

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

/** Former URLs → current routes (301 targets match astro.config + scripts/redirects.mjs). */
export const LEGACY_PATH_MAP: Record<string, string> = {
  '/cheats': SITE_ROUTES.home,
  '/cheats/': SITE_ROUTES.home,
  '/cheats/compare': SITE_ROUTES.home,
  '/cheats/compare/': SITE_ROUTES.home,
  '/cloud-dma': SITE_ROUTES.cloudDma,
  '/cloud-dma/': SITE_ROUTES.cloudDma,
  '/hwid-spoofer': SITE_ROUTES.hwidSpoofer,
  '/hwid-spoofer/': SITE_ROUTES.hwidSpoofer,
  '/faq': SITE_ROUTES.blog,
  '/faq/': SITE_ROUTES.blog,
  '/contact': '/support/',
  '/contact/': '/support/',
};

export function normalizeInternalPath(href: string): string {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/go/')) {
    return href;
  }

  const hashIndex = href.indexOf('#');
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';

  let pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  pathname = LEGACY_PATH_MAP[pathname] ?? pathname;

  return withTrailingSlash(pathname) + hash;
}

export const ROUTES = {
  home: SITE_ROUTES.home,
  blog: SITE_ROUTES.blog,
  forum: SITE_ROUTES.forum,
  cloudDma: SITE_ROUTES.cloudDma,
  review: SITE_ROUTES.review,
  products: SITE_ROUTES.home,
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  privacy: '/privacy/',
} as const;

export function blogPostPath(slug: string): string {
  return `/blog/${slug}/`;
}

export function forumThreadPath(slug: string): string {
  return `/forum/${slug}/`;
}

export function cheatPath(slug: string): string {
  return productPath(slug);
}

export function productPath(slug: string): string {
  if (!slug) return PRODUCT_BASE;
  return `${PRODUCT_BASE}${slug.replace(/^\//, '')}`;
}