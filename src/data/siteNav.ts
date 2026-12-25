import type { NavLink } from '../i18n/types';

/** Single primary nav list — used by the header and footer so every page matches. */
export const PRIMARY_SITE_NAV: readonly NavLink[] = [
  {
    href: '/',
    label: 'Apex software',
    shortLabel: 'Software',
    ariaLabel: 'Apex Legends software homepage',
  },
  {
    href: '/apex-legends-cloud-dma/',
    label: 'Cloud DMA',
    shortLabel: 'Cloud DMA',
    ariaLabel: 'Cloud DMA for Apex Legends',
  },
  {
    href: '/apex-legends-hwid-spoofer/',
    label: 'HWID Spoofer',
    shortLabel: 'HWID',
    ariaLabel: 'HWID Spoofer product page',
  },
  {
    href: '/apex-legends-skin-changer/',
    label: 'Skin Changer',
    shortLabel: 'Skins',
    ariaLabel: 'Skin Changer product page',
  },
  {
    href: '/apex-legends-game-accounts/',
    label: 'Game Accounts',
    shortLabel: 'Accounts',
    ariaLabel: 'Game Accounts product page',
  },
  {
    href: '/blog/',
    label: 'Guides',
    shortLabel: 'Guides',
    ariaLabel: 'Apex Legends guides',
  },
  {
    href: '/forum/',
    label: 'Forum',
    shortLabel: 'Forum',
    ariaLabel: 'Apex Legends community forum',
  },
] as const;