import type { CheckoutProductId } from '../components/checkout/CheckoutProductPicker.astro';
import { checkoutPartnerUrl } from '../config/checkout';
import { productSchema } from './schema';

const LISTED_PRODUCT_PAGES = new Set(['/', '/apex-legends-cloud-dma/']);

export function productJsonLdForRoute(
  route: string,
  name: string,
  description: string,
  _checkout: CheckoutProductId,
): Record<string, unknown> | null {
  if (!LISTED_PRODUCT_PAGES.has(route)) return null;

  const isCloudDma = route === '/apex-legends-cloud-dma/';

  return productSchema({
    name,
    description,
    url: route,
    offerUrl: checkoutPartnerUrl(isCloudDma ? 'cloudDma' : 'mainProduct'),
    sku: isCloudDma ? 'cloud-dma' : 'apex-legends-software',
    omitOffers: true,
  });
}