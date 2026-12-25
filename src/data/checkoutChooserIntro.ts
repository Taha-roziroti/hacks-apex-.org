/** Short copy above the product picker on pages without a single default checkout SKU. */

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {};

export const GO_CHECKOUT_INTRO =
  '[Section paragraph] Select a catalog SKU. Plan length and billing are handled on the checkout site.';

export function checkoutChooserIntroForSlug(slug: string): string | undefined {
  return CHECKOUT_CHOOSER_INTRO[slug];
}