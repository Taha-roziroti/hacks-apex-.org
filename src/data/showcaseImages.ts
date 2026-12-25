/** Product stills for the hero carousel, feature cards, and page previews. */

import { GAMEPLAY_IMAGES } from './gameplayImages';
import { PRODUCT_STILLS } from './productImages';

export const SHOWCASE_ASSET_ROOT = '/images/showcase/';

export const SHOWCASE_BASE = '/images';

export interface ShowcaseShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  captionDesc?: string;
}

function shot(still: (typeof PRODUCT_STILLS)[keyof typeof PRODUCT_STILLS]): ShowcaseShot {
  return {
    src: still.src,
    alt: still.alt,
    width: still.width,
    height: still.height,
  };
}

/** Metadata for page previews and legacy gallery hooks (no overlap with carousel stills). */
export const SHOWCASE_SHOTS: ShowcaseShot[] = [shot(PRODUCT_STILLS.cloudDmaDashboard)];

const slide = (still: (typeof PRODUCT_STILLS)[keyof typeof PRODUCT_STILLS], caption: string, captionDesc: string) =>
  ({
    src: still.src,
    alt: still.alt,
    caption,
    captionDesc,
    width: still.width,
    height: still.height,
  }) as const;

/** Homepage hero gallery (6 slides, autoplay + fade). */
export const HERO_SHOWCASE_SLIDES = [
  {
    src: '/images/hero/apex-legends-heroes.webp',
    alt: 'Apex Legends heroes lineup with official game logo',
    caption: 'Apex Legends PC roster',
    captionDesc: 'Official Legends promotional artwork on the HacksApex homepage.',
    width: 1024,
    height: 576,
  },
  slide(
    PRODUCT_STILLS.fpsCombatTracers,
    'Combat overlay example',
    'Indoor firefight with tracers and enemy markers.',
  ),
  slide(
    PRODUCT_STILLS.aimbotFovSnap,
    'Aimbot FOV example',
    'FOV ring, snap lines, and labeled enemy boxes.',
  ),
  slide(
    PRODUCT_STILLS.espGlowTracers,
    'ESP glow example',
    'Glowing enemy highlight with tracer lines on a rooftop.',
  ),
  slide(
    PRODUCT_STILLS.cloudDmaDashboard,
    'Cloud DMA dashboard',
    'Hyper-V, TPM, and Secure Boot status in the Cloud DMA panel.',
  ),
  slide(
    PRODUCT_STILLS.gameplayIndoorSquad,
    'Squad combat scene',
    'Indoor Apex firefight with teammates and match HUD.',
  ),
] as const;

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_BRAND_IMAGE = GAMEPLAY_IMAGES.brandMark;

/** Responsive preload for LCP (first hero slide). */
export const HERO_SECTION_LCP_PRELOAD = '/images/hero/apex-legends-heroes-1920.webp';