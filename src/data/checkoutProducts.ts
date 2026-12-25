import { checkoutPathForProductId } from '../config/checkout';

export type CheckoutProductId =
  | 'main-product'
  | 'cloud-dma'
  | 'hwid-spoofer'
  | 'skin-changer'
  | 'game-accounts';

export interface CheckoutCatalogProduct {
  id: CheckoutProductId;
  label: string;
  detail: string;
  pagePath: string;
}

/** All sellable SKUs: one public page each, checkout via /go/[slug]/ bridges. */
export const CHECKOUT_CATALOG_PRODUCTS: CheckoutCatalogProduct[] = [
  {
    id: 'main-product',
    label: 'Apex Legends cheats',
    detail: 'Billing is completed on the checkout site.',
    pagePath: '/',
  },
  {
    id: 'cloud-dma',
    label: 'Cloud DMA',
    detail: 'Billing is completed on the checkout site.',
    pagePath: '/apex-legends-cloud-dma/',
  },
  {
    id: 'hwid-spoofer',
    label: 'HWID Spoofer',
    detail: 'Billing is completed on the checkout site.',
    pagePath: '/apex-legends-hwid-spoofer/',
  },
  {
    id: 'skin-changer',
    label: 'Skin Changer',
    detail: 'Billing is completed on the checkout site.',
    pagePath: '/apex-legends-skin-changer/',
  },
  {
    id: 'game-accounts',
    label: 'Game Accounts',
    detail: 'Billing is completed on the checkout site.',
    pagePath: '/apex-legends-game-accounts/',
  },
];

export function checkoutHrefForProductId(id: CheckoutProductId): string {
  return checkoutPathForProductId(id);
}

export function catalogProductByPagePath(path: string): CheckoutCatalogProduct | undefined {
  const normalized = path.endsWith('/') || path === '/' ? path : `${path}/`;
  return CHECKOUT_CATALOG_PRODUCTS.find((p) => p.pagePath === normalized);
}

export function catalogProductById(id: CheckoutProductId): CheckoutCatalogProduct {
  return CHECKOUT_CATALOG_PRODUCTS.find((p) => p.id === id) ?? CHECKOUT_CATALOG_PRODUCTS[0]!;
}