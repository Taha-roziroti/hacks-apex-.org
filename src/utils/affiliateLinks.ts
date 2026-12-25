import { checkoutPath, PRIMARY_CHECKOUT_PATH, type CheckoutProduct } from '../config/checkout';
import type { CheckoutProductId } from '../data/checkoutProducts';
import { catalogProductByPagePath } from '../data/checkoutProducts';
import { preprocessMarkdownBody } from './markdownPreprocess';

const CHECKOUT_PLACEHOLDER = 'CHECKOUT_LINK_PLACEHOLDER';

function normalizeSlug(slug: string): string {
  return slug.endsWith('/') ? slug : `${slug}/`;
}

const DIRECT_CHECKOUT_PAGE = /\/apex-legends-(cloud-dma|hwid-spoofer|skin-changer|game-accounts)\//;

/** Product pages skip the chooser and open that product checkout bridge. */
export function isDirectCheckoutSlug(slug: string): boolean {
  return DIRECT_CHECKOUT_PAGE.test(normalizeSlug(slug));
}

export function affiliateHrefForContentSlug(slug: string): string {
  if (isDirectCheckoutSlug(slug)) {
    return checkoutPath(checkoutProductForSlug(slug));
  }
  return PRIMARY_CHECKOUT_PATH;
}

export function injectAffiliateLinks(markdownBody: string, slug: string): string {
  const href = affiliateHrefForContentSlug(slug);
  return preprocessMarkdownBody(markdownBody).split(CHECKOUT_PLACEHOLDER).join(href);
}

/** Content HTML is compiled ahead of render, so the token has to be replaced there too. */
export function injectAffiliateLinksInEntry<T extends { body?: string; rendered?: { html?: string } }>(
  entry: T,
  slug: string,
): T {
  const href = affiliateHrefForContentSlug(slug);
  const swap = (value: string) =>
    preprocessMarkdownBody(value).split(CHECKOUT_PLACEHOLDER).join(href);
  const rendered = entry.rendered?.html
    ? { ...entry.rendered, html: swap(entry.rendered.html) }
    : entry.rendered;
  return {
    ...entry,
    body: entry.body ? swap(entry.body) : entry.body,
    rendered,
  };
}

export function checkoutProductForSlug(slug: string): CheckoutProduct {
  const normalized = normalizeSlug(slug);
  if (normalized.includes('cloud-dma')) return 'cloudDma';
  if (normalized.includes('hwid-spoofer')) return 'hwidSpoofer';
  if (normalized.includes('skin-changer')) return 'skinChanger';
  if (normalized.includes('game-accounts')) return 'ugc';
  return 'mainProduct';
}

/** Sidebar / panel product id for Markdown SEO pages (null → show hub chooser). */
export function checkoutPanelProductId(slug: string): CheckoutProductId | null {
  const match = catalogProductByPagePath(slug);
  return match && match.pagePath !== '/' ? match.id : null;
}