import type { ProductSlide } from './products';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import type { IconName } from '../components/icons/types';
import { PLACEHOLDER_COPY, SITE_ROUTES } from './placeholders';
import { HERO_SHOWCASE_SLIDES } from './showcaseImages';

export interface LandingCatalogProduct {
  slug: string;
  label: string;
  title: string;
  href: string;
  buyUrl: string;
  features: string[];
  more: number;
  icon: IconName;
  badge?: string;
  variant?: 'essential' | 'popular' | 'limited';
}

export const heroSlides: ProductSlide[] = HERO_SHOWCASE_SLIDES;

export const landingProducts: LandingCatalogProduct[] = [
  {
    slug: 'main-product',
    label: '[Card label] Catalog',
    title: PLACEHOLDER_COPY.productName,
    href: SITE_ROUTES.home,
    buyUrl: PRIMARY_CHECKOUT_PATH,
    variant: 'popular',
    icon: 'coreProduct',
    badge: '[Badge]',
    features: [
      '[Bullet one] Placeholder feature line',
      '[Bullet two] Placeholder feature line',
      '[Bullet three] Placeholder feature line',
      '[Bullet four] Placeholder feature line',
    ],
    more: 0,
  },
  {
    slug: 'guides',
    label: '[Card label] Guides',
    title: '[Card title] Article library',
    href: SITE_ROUTES.blog,
    buyUrl: SITE_ROUTES.blog,
    variant: 'essential',
    icon: 'dmaHardware',
    badge: '[Badge]',
    features: [
      '[Bullet one] Placeholder guide topic',
      '[Bullet two] Placeholder guide topic',
      '[Bullet three] Placeholder guide topic',
      '[Bullet four] Placeholder guide topic',
    ],
    more: 0,
  },
];

export const guideCards = [
  {
    title: 'Javelin anti-cheat explained',
    desc: '[Card paragraph] Placeholder summary for the feature article.',
    href: SITE_ROUTES.blogJavelin,
    readLabel: 'Read Javelin explainer',
  },
  {
    title: 'Apex Legends ESP explained',
    desc: 'Player, loot, box, and skeleton ESP terminology tied to the published product listing.',
    href: SITE_ROUTES.blogEsp,
    readLabel: 'Read ESP guide',
  },
  {
    title: 'What is Cloud DMA?',
    desc: 'Single-PC Hyper-V model, Windows requirements, and how it differs from external DMA hardware.',
    href: SITE_ROUTES.blogCloudDma,
    readLabel: 'Read Cloud DMA guide',
  },
] as const;