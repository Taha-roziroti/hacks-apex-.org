/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'hacksapex.org';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = ['/'];

/** Canonical SEO pages included in sitemap.xml (noindex routes omitted). */
export const INDEXABLE_SEO_ROUTES = [
  '/',
  '/apex-legends-cloud-dma/',
  '/apex-legends-skin-changer/',
  '/apex-legends-game-accounts/',
  '/apex-legends-cheats-review/',
  '/blog/',
  '/blog/apex-legends-javelin-anticheat-explained/',
  '/blog/can-you-get-banned-for-apex-legends-cheats/',
  '/blog/what-is-apex-legends-aimbot/',
  '/blog/apex-legends-esp-explained/',
  '/blog/what-is-cloud-dma/',
  '/blog/apex-account-ban-vs-hwid-ban/',
  '/forum/',
  '/forum/apex-cheat-detection-reports/',
  '/forum/apex-cloud-dma-compatibility/',
  '/forum/apex-hwid-spoofer-compatibility/',
  '/forum/apex-ban-appeal-questions/',
  '/about/',
];

const SHOWCASE = '/images/showcase';
const PLACEHOLDER_16x9 = `${SHOWCASE}/placeholder-16x9.webp`;

/** First-party stills for sitemap image namespace (matches on-page art where available). */
const SITEMAP_IMAGE_FILES = {
  '/': `${SHOWCASE}/apex-fps-combat-tracers-indoor.webp`,
  '/apex-legends-cloud-dma/': `${SHOWCASE}/apex-cloud-dma-dashboard-overlay.webp`,
  '/apex-legends-skin-changer/': `${SHOWCASE}/apex-esp-enemy-glow-tracers.webp`,
  '/apex-legends-game-accounts/': `${SHOWCASE}/apex-gameplay-canyon-hemlok-hud.webp`,
  '/apex-legends-cheats-review/': `${SHOWCASE}/apex-esp-flatline-skeleton-labels.webp`,
  '/blog/apex-legends-javelin-anticheat-explained/': `${SHOWCASE}/apex-gameplay-canyon-hemlok-hud.webp`,
  '/blog/can-you-get-banned-for-apex-legends-cheats/': `${SHOWCASE}/apex-gameplay-indoor-squad-combat.webp`,
  '/blog/what-is-apex-legends-aimbot/': `${SHOWCASE}/apex-aimbot-fov-snap-lines.webp`,
  '/blog/apex-legends-esp-explained/': `${SHOWCASE}/apex-esp-skeletons-through-doorways.webp`,
  '/forum/apex-cheat-detection-reports/': `${SHOWCASE}/apex-hud-ring-warning-distance-tags.webp`,
  '/blog/what-is-cloud-dma/': `${SHOWCASE}/apex-esp-silhouettes-indoor-corridor.webp`,
  '/blog/apex-account-ban-vs-hwid-ban/': `${SHOWCASE}/apex-esp-boxes-vending-area.webp`,
  '/blog/': `${SHOWCASE}/apex-gameplay-canyon-hemlok-hud.webp`,
  '/forum/': `${SHOWCASE}/apex-esp-indoor-corridor-aim-line.webp`,
  '/forum/apex-cloud-dma-compatibility/': `${SHOWCASE}/apex-esp-indoor-corridor-aim-line.webp`,
  '/forum/apex-hwid-spoofer-compatibility/': `${SHOWCASE}/apex-fps-combat-tracers-indoor.webp`,
  '/forum/apex-ban-appeal-questions/': `${SHOWCASE}/apex-gameplay-indoor-squad-combat.webp`,
  '/about/': '/images/hero/apex-legends-heroes.webp',
};

const SITEMAP_IMAGE_TITLES = {
  '/': 'Apex Legends indoor combat view with match HUD elements',
  '/apex-legends-cloud-dma/':
    'Cloud DMA dashboard overlay on Apex Legends gameplay showing Hyper-V and firmware status',
  '/apex-legends-skin-changer/':
    'Apex Legends first-person view with glowing enemy outlines and tracer fire',
  '/apex-legends-game-accounts/':
    'First-person Apex Legends rocky canyon fight with standard match HUD',
  '/apex-legends-cheats-review/':
    'Apex Legends down-sights view with skeleton ESP labels and distance tags',
  '/blog/': 'Apex Legends guide hub with software explainers',
  '/blog/apex-legends-javelin-anticheat-explained/':
    'Apex Legends canyon firefight with standard match HUD',
  '/blog/can-you-get-banned-for-apex-legends-cheats/':
    'Indoor Apex Legends squad firefight with teammate HUD',
  '/blog/what-is-apex-legends-aimbot/':
    'Apex Legends first-person view with FOV ring and enemy snap lines',
  '/blog/apex-legends-esp-explained/':
    'Apex Legends hallway with skeleton outlines visible through doors',
  '/blog/what-is-cloud-dma/': 'Cloud DMA single-PC Hyper-V environment illustration',
  '/blog/apex-account-ban-vs-hwid-ban/':
    'Apex account ban versus hardware restriction comparison graphic',
  '/forum/': 'Apex Legends community forum discussion preview',
  '/forum/apex-cheat-detection-reports/':
    'Apex Legends match HUD with ring warning and enemy distance tags',
  '/forum/apex-cloud-dma-compatibility/': 'Cloud DMA compatibility discussion preview',
  '/forum/apex-hwid-spoofer-compatibility/': 'Apex HWID spoofer compatibility discussion preview',
  '/forum/apex-ban-appeal-questions/': 'Apex Legends account appeal discussion preview',
  '/about/': 'About HacksApex editorial policy',
};

export function buildSitemapImages(siteUrl = SITE_URL) {
  const image = (file, title) => ({ loc: `${siteUrl}${file}`, title });
  const out = {};
  for (const route of INDEXABLE_SEO_ROUTES) {
    const title =
      SITEMAP_IMAGE_TITLES[route] ??
      'Apex Legends software documentation illustration';
    const file = SITEMAP_IMAGE_FILES[route] ?? PLACEHOLDER_16x9;
    out[route] = [image(file, title)];
  }
  return out;
}