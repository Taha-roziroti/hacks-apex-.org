import type { IconName } from '../components/icons/types';
import { SITE_DOMAIN } from '../config/site';
import { normalizeInternalPath } from '../utils/path';
import { SITE_ROUTES } from './placeholders';

export type FaqTopic =
  | 'all'
  | 'catalog'
  | 'esp'
  | 'scripts'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'features-meaning',
    topic: 'products',
    icon: 'faqStatus',
    q: '[FAQ question] What do feature labels mean?',
    a: a(
      `[FAQ answer] Placeholder answer with a link to ${link('Javelin anti-cheat explainer', SITE_ROUTES.blogJavelin)}.`,
    ),
  },
  {
    id: 'requirements',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: '[FAQ question] Where are PC requirements listed?',
    a: a(
      `[FAQ answer] Placeholder answer linking to ${link('Cloud DMA explainer', SITE_ROUTES.blogCloudDma)} and the ${link('Cloud DMA compatibility thread', SITE_ROUTES.forumCloudDma)}.`,
    ),
  },
  {
    id: 'detection',
    topic: 'safety',
    icon: 'faqComparePlans',
    q: '[FAQ question] Are third-party tools detected?',
    a: a(
      `[FAQ answer] Placeholder safety answer with ${link('[Link label] anti-cheat guide', SITE_ROUTES.blogAntiCheat)} and ${link('[Link label] detection thread', SITE_ROUTES.forumDetection)}.`,
    ),
  },
];

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: '[Section title] Frequently asked questions',
  subtitle: '[Section paragraph] Placeholder FAQ intro with links to guides and community threads.',
} as const;

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: '[Section title] Questions on this page',
  subtitle: '[Section paragraph] Placeholder contextual FAQ intro.',
} as const;

export const SITE_FAQ_FILTER_TOPICS = ['all', 'setup', 'products', 'safety'] as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

const PRODUCT_EMBED_FAQ_SKIP = new Set(['risk-disclaimer', 'windows-reqs', 'feature-pages']);

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const general = siteFaqs.filter((f) => !f.scopes && !PRODUCT_EMBED_FAQ_SKIP.has(f.id));
  const combined = kind === 'tier' ? [...scoped, ...general] : [...scoped, ...general.slice(0, 4)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

const blogTopicFaqs: Record<string, SiteFaqItem[]> = {};

export function faqItemsForBlogTag(tag: string): SiteFaqItem[] {
  return blogTopicFaqs[tag] ?? [];
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs;
}

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.slice(0, 4);
}

export function getContentPageFaqs(route: string): SiteFaqItem[] {
  return siteFaqs.filter((item) => item.scopes?.includes(route));
}

export function getBlogFaqs(_tag: string, _slug: string): SiteFaqItem[] {
  return [];
}