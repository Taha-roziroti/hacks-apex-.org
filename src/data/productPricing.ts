/**
 * Checkout handles billing; this site does not list prices or plan names.
 */

export const MONTHLY_ACCESS_DAYS = 31;

export type ProductPlanId = 'standard';

export interface ListedPrice {
  label: string;
  priceUsd: number;
}

export const LISTED_PRODUCT_PRICES: Record<string, ListedPrice[]> = {
  'main-product': [],
  'cloud-dma': [],
  'hwid-spoofer': [],
  'skin-changer': [],
  'game-accounts': [],
};

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceUsd: number;
  priceNote: string;
}

export function listedPrices(_productSlug: string): ListedPrice[] {
  return [];
}

export function fromPriceUsd(_productSlug: string): number {
  return 0;
}

export function priceSummary(_productSlug: string): string {
  return '';
}

export function formatPlanPrice(_usd: number): string {
  return '';
}

export function getProductPlans(_productSlug: string): ProductPlan[] {
  return [];
}