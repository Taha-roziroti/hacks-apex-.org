import { PRODUCT_STILLS } from './productImages';

const heroRoster = {
  src: '/images/hero/apex-legends-heroes.webp',
  alt: 'Apex Legends heroes lineup with official game logo',
} as const;

/** Card and legacy keys mapped to first-party showcase stills (no gray placeholders). */
export const GAMEPLAY_IMAGES = {
  heroWide: PRODUCT_STILLS.espBoxesVending.src,
  featureA: PRODUCT_STILLS.gameplayCanyonHud.src,
  featureB: PRODUCT_STILLS.gameplayIndoorSquad.src,
  featureC: PRODUCT_STILLS.espIndoorAimLine.src,
  menuVisuals: PRODUCT_STILLS.espSkeletonsDoors.src,
  menuAim: PRODUCT_STILLS.aimbotFovSnap.src,
  menuMisc: PRODUCT_STILLS.espOutdoorKnocked.src,
  brandMark: heroRoster.src,
} as const;

export const GAMEPLAY_IMAGE_ALTS = {
  heroWide: PRODUCT_STILLS.espBoxesVending.alt,
  featureA: PRODUCT_STILLS.gameplayCanyonHud.alt,
  featureB: PRODUCT_STILLS.gameplayIndoorSquad.alt,
  featureC: PRODUCT_STILLS.espIndoorAimLine.alt,
  menuVisuals: PRODUCT_STILLS.espSkeletonsDoors.alt,
  menuAim: PRODUCT_STILLS.aimbotFovSnap.alt,
  menuMisc: PRODUCT_STILLS.espOutdoorKnocked.alt,
  brandMark: heroRoster.alt,
} as const;