/** Short copy above the product picker on pages without a single default checkout SKU. */

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {};

export const GO_CHECKOUT_INTRO =
  'Select a product below, then continue to checkout for billing and delivery details.';

export function checkoutChooserIntroForSlug(slug: string): string | undefined {
  return CHECKOUT_CHOOSER_INTRO[slug];
}