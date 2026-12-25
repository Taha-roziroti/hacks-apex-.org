import { visit } from 'unist-util-visit';
function normalizeSlug(slug) {
  return slug.endsWith('/') ? slug : `${slug}/`;
}

const DIRECT_CHECKOUT_PAGE = /\/apex-legends-(cloud-dma|hwid-spoofer|skin-changer|game-accounts)\//;

function isDirectCheckoutSlug(slug) {
  return DIRECT_CHECKOUT_PAGE.test(normalizeSlug(slug));
}

function checkoutProductForSlug(slug) {
  const normalized = normalizeSlug(slug);
  if (normalized.includes('cloud-dma')) return 'cloudDma';
  if (normalized.includes('hwid-spoofer')) return 'hwidSpoofer';
  if (normalized.includes('skin-changer')) return 'skinChanger';
  if (normalized.includes('game-accounts')) return 'ugc';
  return 'mainProduct';
}

const PRODUCT_BRIDGE_SLUG = {
  mainProduct: 'main-product',
  cloudDma: 'cloud-dma',
  hwidSpoofer: 'hwid-spoofer',
  skinChanger: 'skin-changer',
  ugc: 'ugc',
};

function checkoutPath(product) {
  const slug = PRODUCT_BRIDGE_SLUG[product] ?? PRODUCT_BRIDGE_SLUG.mainProduct;
  return `/go/${slug}/`;
}

function affiliateHrefForContentSlug(slug) {
  if (isDirectCheckoutSlug(slug)) {
    return checkoutPath(checkoutProductForSlug(slug));
  }
  return '/go/';
}

function slugFromFile(file) {
  const path = (file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
  const m = path.match(/content\/pages\/(.+)\.md$/);
  if (!m) return '/';
  const rel = m[1];
  if (rel === 'home') return '/';
  if (rel.startsWith('blog/')) return `/blog/${rel.slice(5)}/`;
  if (rel.startsWith('forum/')) return `/forum/${rel.slice(6)}/`;
  return `/${rel}/`;
}

export function remarkAffiliate() {
  return (tree, file) => {
    const href = affiliateHrefForContentSlug(slugFromFile(file));
    visit(tree, 'link', (node) => {
      if (node.url === 'CHECKOUT_LINK_PLACEHOLDER') {
        node.url = href;
      }
    });
  };
}