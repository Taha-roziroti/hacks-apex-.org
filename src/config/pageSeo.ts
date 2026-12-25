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
    'Review our Apex HWID utility information, hardware cleaner, TPM 2.0 support, and compatibility categories.',
  ),
  '/apex-legends-skin-changer/': t(
    'Apex Legends Skin Changer | Product Details',
    'Our Apex cosmetic utility: published skin and charm modules, client requirements, and checkout delivery notes.',
  ),
  '/apex-legends-game-accounts/': t(
    'Apex Legends Game Accounts | Product Details',
    'Our Apex account listings: delivery format, credentials handoff, and support windows—read before checkout.',
  ),
  '/apex-legends-cheats-review/': t(
    'Apex Software Review | Features & Specs',
    'Summary of our Apex PC modules, Windows requirements, and Cloud DMA dependency—what we publish on this site.',
  ),
  '/blog/': t(
    'Apex Guides | Anti-Cheat & Setup',
    'Short guides on Javelin, Cloud DMA, ESP and aim terminology, and account enforcement—tied to the software we sell.',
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
    'Advanced Aimbot | What We Mean by It',
    'Aimbot is generic third-party talk; our SKU only promises the Advanced Aimbot toggle name on the Apex product page.',
  ),
  '/blog/apex-legends-esp-explained/': t(
    'ESP Labels on Our Apex Build',
    'ESP is industry slang for extra on-screen info; we split it into player, weapon, health, distance, box, skeleton, and loot toggles.',
  ),
  '/blog/what-is-cloud-dma/': t(
    'What Is Cloud DMA? Hyper-V on One PC',
    'Cloud DMA is our single-PC Hyper-V stack: installer flow, RAM and firmware requirements, and how GREENWARD fits the cart.',
  ),
  '/blog/apex-account-ban-vs-hwid-ban/': t(
    "Apex Account Ban vs HWID Ban: What's Different?",
    'Understand the terminology behind Apex account bans and hardware identification bans, with links to official EA account support.',
  ),
  '/forum/': t(
    'Apex Forum | Setup & Enforcement',
    'Community threads on Cloud DMA specs, Javelin news, HWID wording, and EA account appeals—cite sources, stay on topic.',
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
    'About HacksApex | Publisher Info',
    'Who publishes HacksApex.org, what product information we list, and how to request corrections.',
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