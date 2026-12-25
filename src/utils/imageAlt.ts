/** Consistent alt strings for branded and blog imagery. */

import { PLACEHOLDER_COPY } from '../data/placeholders';

export const SITE_LOGO_ALT = `${PLACEHOLDER_COPY.siteName} logo`;

export const HERO_BACKGROUND_ALT = '[Image description]';

export function blogFeaturedImageAlt(title: string, imageAlt?: string): string {
  if (imageAlt?.trim()) return imageAlt.trim();
  const cleaned = title.replace(/\s+/g, ' ').trim();
  return cleaned || 'Apex Legends guide illustration';
}