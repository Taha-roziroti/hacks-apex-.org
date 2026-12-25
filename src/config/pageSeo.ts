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
    'Apex Hacks | PC Cheats & Add-ons',
    'Apex Hacks sells PC cheats and add-ons. Read each product page, then open checkout.',
  ),
  '/apex-legends-cloud-dma/': t(
    'Cloud DMA for Apex Legends: Product Details',
    'Review Cloud DMA for Apex Legends, its single-PC Hyper-V setup, Windows requirements and published access details.',
  ),
  '/apex-legends-hwid-spoofer/': t(
    'Apex Legends HWID Spoofer: Product Details',
    'Review our Apex HWID utility information, hardware cleaner, TPM 2.0 compatibility, and compatibility categories.',
  ),
  '/apex-legends-skin-changer/': t(
    'Apex Legends Skin Changer | Product Details',
    'Our Apex cosmetic utility: published skin and charm modules, client requirements, and checkout delivery notes.',
  ),
  '/apex-legends-game-accounts/': t(
    'Apex Legends Game Accounts | Product Details',
    'Our Apex account listings: delivery format, credentials handoff, and handoff windows—read before checkout.',
  ),
  '/apex-legends-cheats-review/': t(
    'Apex Software Review | Features & Specs',
    'Summary of our Apex PC modules, Windows requirements, and Cloud DMA dependency—what we publish on this site.',
  ),
  '/blog/': t(
    'Apex Guides | Anti-Cheat & Setup',
    'Long-form guides on Javelin, EA enforcement, ESP and aim labels, Cloud DMA on one PC, and ban vocabulary—for buyers with real concerns.',
  ),
  '/blog/apex-legends-javelin-anticheat-explained/': t(
    'Apex Legends Javelin Anti-Cheat Explained',
    'EA’s Sept 2026 Javelin migration on Apex PC—timeline, EAC context, compatibility tables, and what we refuse to guess.',
  ),
  '/blog/can-you-get-banned-for-apex-legends-cheats/': t(
    'Apex Legends Cheat Ban Risk: EA Rules',
    'EA can restrict accounts using third-party advantage tools—policy, reports, appeals, and why stealth marketing fails.',
  ),
  '/blog/what-is-apex-legends-aimbot/': t(
    'Advanced Aimbot | What We Mean by It',
    'Searchers say aimbot; our SKU lists Advanced Aimbot by name. Labels, patch drift, pairing with No Recoil, and limits of public docs.',
  ),
  '/blog/apex-legends-esp-explained/': t(
    'ESP Labels on Our Apex Build',
    'ESP slang vs our toggle names—player, weapon, loot, boxes, skeletons, clutter, and policy limits in plain language.',
  ),
  '/blog/what-is-cloud-dma/': t(
    'What Is Cloud DMA? Hyper-V on One PC',
    'Cloud DMA here is single-PC Hyper-V with firmware gates, installer phases, and GREENWARD, Static Server, and AWS add-ons.',
  ),
  '/blog/apex-account-ban-vs-hwid-ban/': t(
    "Apex Account Ban vs HWID Ban: What's Different?",
    'Account bans vs hardware ID vocabulary, our HWID field table, TPM notes, Javelin rows, and where EA decides appeals.',
  ),
  '/forum/': t(
    'Apex Forum | Setup & Enforcement',
    'Archived threads on Cloud DMA specs, Javelin sources, HWID tables, and EA appeals—with dated replies and blunt tone.',
  ),
  '/forum/apex-cheat-detection-reports/': t(
    'Anti-Cheat News & Sources | Forum',
    'Share dated links about Apex PC anti-cheat—especially Javelin—not unverified undetected claims.',
  ),
  '/forum/apex-cloud-dma-compatibility/': t(
    'Cloud DMA Specs Q&A | Apex Forum',
    'Ask about our listed Windows builds, VT-x/AMD-V, RAM, and Hyper-V wording—quote the product page when you post.',
  ),
  '/forum/apex-hwid-spoofer-compatibility/': t(
    'HWID Product Labels | Apex Forum',
    'Discuss our HWID utility categories and anti-cheat buckets—compare them to EA’s Javelin timeline before you buy.',
  ),
  '/forum/apex-ban-appeal-questions/': t(
    'Account Actions & EA Appeals | Forum',
    'Community thread for account-ban wording—EA handles appeals; we only sell software and document EA links.',
  ),
  '/about/': t(
    'About HacksApex | PC Software & Guides',
    'What HacksApex sells for Apex PC, how modules are used, Discord delivery, Cloud DMA add-ons, and honest enforcement context.',
  ),
  '/privacy/': t(
    'HacksApex Privacy Policy',
    'How HacksApex.org handles analytics, email, and checkout sessions for United States visitors.',
  ),
  '/terms/': t(
    'HacksApex Terms of Service',
    'Terms for using HacksApex.org and completing checkout for our software.',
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