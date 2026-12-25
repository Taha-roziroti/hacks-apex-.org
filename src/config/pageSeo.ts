/**
 * Central titles/descriptions (mirrors content/pages frontmatter where applicable).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

const t = (title: string, description: string): PageSeoEntry => ({ title, description });

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': t(
    'Apex Legends Hacks for PC | Features & Details',
    'Explore Apex Legends hacks, listed features, Windows requirements and product options. Review the Apex software details.',
  ),
  '/apex-legends-cloud-dma/': t(
    'Cloud DMA for Apex Legends: Product Details',
    'Review Cloud DMA for Apex Legends, its single-PC Hyper-V setup, Windows requirements and published access details.',
  ),
  '/apex-legends-hwid-spoofer/': t(
    'Apex Legends HWID Spoofer: Product Details',
    'Review the published Apex Legends HWID spoofer information, hardware cleaner, TPM 2.0 support and access options.',
  ),
  '/apex-legends-cheats-review/': t(
    'Apex Legends Cheats Review: Features & Details',
    'Review Apex Legends cheat software, its published features, access options and product information from Zadeyo.',
  ),
  '/blog/': t(
    'Apex Legends Guides & Software Explainers',
    'Read Apex Legends guides covering PC anti-cheat, software features, Cloud DMA and account-related terminology.',
  ),
  '/blog/apex-legends-javelin-anticheat-explained/': t(
    'Apex Legends Javelin Anti-Cheat Explained',
    "Learn about Apex Legends Javelin Anti-Cheat, EA's September 2026 announcement and the change to the PC anti-cheat system.",
  ),
  '/blog/can-you-get-banned-for-apex-legends-cheats/': t(
    'Apex Legends Cheat Ban Risk: EA Rules',
    "Read EA's Apex Legends rules on third-party cheats, account enforcement and official support resources.",
  ),
  '/blog/what-is-apex-legends-aimbot/': t(
    'Apex Legends Aimbot Explained',
    'Understand the meaning of Apex Legends aimbot and the Advanced Aimbot terminology used in the Apex product listing.',
  ),
  '/blog/apex-legends-esp-explained/': t(
    'Apex Legends ESP Explained',
    'Learn what ESP means in Apex Legends software terminology and how the term appears in the published product feature list.',
  ),
  '/blog/what-is-cloud-dma/': t(
    'What Is Cloud DMA? Apex PC Requirements',
    'Learn what Cloud DMA means, how Zadeyo describes its Hyper-V environment and which PC requirements appear in its product listing.',
  ),
  '/blog/apex-account-ban-vs-hwid-ban/': t(
    "Apex Account Ban vs HWID Ban: What's Different?",
    'Understand the terminology behind Apex account bans and hardware identification bans, with links to official EA account support.',
  ),
  '/forum/': t(
    'Apex Legends Cheats Forum | Community Discussions',
    'Join Apex Legends discussions about software terminology, Cloud DMA requirements, anti-cheat updates and account questions.',
  ),
  '/forum/apex-cheat-detection-reports/': t(
    'Apex Legends Cheat Detection Reports',
    'Discuss Apex Legends anti-cheat announcements, published software information and community observations.',
  ),
  '/forum/apex-cloud-dma-compatibility/': t(
    'Apex Legends Cloud DMA Compatibility Questions',
    'Discuss Apex Cloud DMA requirements, Windows compatibility and the Hyper-V environment described by the provider.',
  ),
  '/forum/apex-hwid-spoofer-compatibility/': t(
    'Apex Legends HWID Spoofer Compatibility',
    'Discuss Apex HWID spoofer compatibility information, Javelin references and the hardware identification terms in the provider listing.',
  ),
  '/forum/apex-ban-appeal-questions/': t(
    'Apex Legends Ban Appeal Questions',
    'Discuss Apex Legends account actions, EA appeal resources and questions about account-level restrictions.',
  ),
  '/support/': t(
    'HacksApex Support & Site Corrections',
    'Contact HacksApex for broken links or site corrections. Order and license questions go through your checkout provider.',
  ),
  '/about/': t(
    'About HacksApex',
    'Who publishes HacksApex.org, what product information we list, and how to request corrections.',
  ),
  '/privacy/': t(
    'HacksApex Privacy Policy',
    'How HacksApex.org handles analytics, email, and checkout sessions for United States visitors.',
  ),
  '/terms/': t(
    'HacksApex Terms of Service',
    'Terms for using HacksApex.org and linked third-party checkout pages.',
  ),
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}