import { checkoutPath, PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { CLOUD_DMA_CHECKOUT, MAIN_PRODUCT_CHECKOUT } from '../data/productCatalog';
import { PRODUCT_ID, SITE_URL } from '../data/site';
import {
  breadcrumbSchema,
  guideArticleSchema,
  productSchema,
  webPageSchema,
  type BreadcrumbItem,
} from './schema';

export function breadcrumbsForRoute(route: string): BreadcrumbItem[] {
  if (route === '/') return [{ name: 'Home', path: '/' }];
  if (route === '/apex-legends-cloud-dma/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Cloud DMA for Apex', path: '/apex-legends-cloud-dma/' },
    ];
  }
  if (route === '/apex-legends-hwid-spoofer/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'HWID Spoofer', path: '/apex-legends-hwid-spoofer/' },
    ];
  }
  if (route === '/apex-legends-skin-changer/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Skin Changer', path: '/apex-legends-skin-changer/' },
    ];
  }
  if (route === '/apex-legends-game-accounts/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Game Accounts', path: '/apex-legends-game-accounts/' },
    ];
  }
  if (route === '/apex-legends-cheats-review/') {
    return [
      { name: 'Home', path: '/' },
      { name: 'Apex cheats review', path: '/apex-legends-cheats-review/' },
    ];
  }
  return [{ name: 'Home', path: '/' }];
}

export function jsonLdForContentPage(input: {
  route: string;
  seoTitle: string;
  metaDescription: string;
  schemaTypes: string[];
  articlePublished?: string;
}): Record<string, unknown>[] {
  const breadcrumbs = breadcrumbsForRoute(input.route);
  const blocks: Record<string, unknown>[] = [];

  if (input.schemaTypes.includes('Product')) {
    if (input.route === '/') {
      blocks.push(
        productSchema({
          name: 'Apex Hacks',
          description: input.metaDescription,
          url: '/',
          offerUrl: MAIN_PRODUCT_CHECKOUT,
          sku: 'apex-legends-software',
          productId: PRODUCT_ID,
          omitOffers: true,
        }),
      );
    } else if (input.route === '/apex-legends-cloud-dma/') {
      blocks.push(
        productSchema({
          name: 'Cloud DMA for Apex Legends',
          description: input.metaDescription,
          url: '/apex-legends-cloud-dma/',
          offerUrl: CLOUD_DMA_CHECKOUT,
          sku: 'cloud-dma',
          productId: `${SITE_URL}/apex-legends-cloud-dma/#product`,
          omitOffers: true,
        }),
      );
    }
  }

  if (input.schemaTypes.includes('WebPage')) {
    blocks.push(
      webPageSchema({
        name: input.seoTitle,
        description: input.metaDescription,
        url: input.route,
      }),
    );
  }

  if (input.schemaTypes.includes('Article') && input.articlePublished) {
    blocks.push(
      guideArticleSchema({
        name: input.seoTitle,
        description: input.metaDescription,
        url: input.route,
        datePublished: input.articlePublished,
      }),
    );
  }

  if (input.schemaTypes.includes('BreadcrumbList')) {
    blocks.push(breadcrumbSchema(breadcrumbs));
  }

  return blocks;
}

export function defaultEndCtaHref(
  route: string,
  checkout?: 'main-product' | 'cloud-dma' | 'hwid-spoofer',
): string {
  if (checkout === 'cloud-dma') return checkoutPath('cloudDma');
  if (checkout === 'hwid-spoofer') return checkoutPath('hwidSpoofer');
  if (checkout === 'main-product') return checkoutPath('mainProduct');
  if (route.includes('apex-legends-cloud-dma')) return checkoutPath('cloudDma');
  return PRIMARY_CHECKOUT_PATH;
}
