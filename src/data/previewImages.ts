import type { ProductSlide } from './products';
import { SHOWCASE_SHOTS } from './showcaseImages';
import { PRODUCT_STILLS } from './productImages';
import { SITE_ROUTES } from './placeholders';

export const PRIMARY_PREVIEW_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const PREVIEW_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? '[Card caption]',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PREVIEW_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

const cloudStill = PRODUCT_STILLS.cloudDmaDashboard;

export const PAGE_PREVIEW: Record<string, string> = {
  [SITE_ROUTES.cloudDma]: cloudStill.src,
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  [SITE_ROUTES.cloudDma]: cloudStill.alt,
};