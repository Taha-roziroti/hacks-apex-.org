import type { BlogPostFull } from './types';
import { PRODUCT_STILLS } from '../productImages';

const card = (
  still: (typeof PRODUCT_STILLS)[keyof typeof PRODUCT_STILLS],
): { image: string; imageAlt: string } => ({
  image: still.src,
  imageAlt: still.alt,
});

export const blogPosts: BlogPostFull[] = [
  {
    tag: 'Anti-cheat',
    title: 'Apex Legends Javelin Anti-Cheat Explained',
    slug: 'apex-legends-javelin-anticheat-explained',
    ...card(PRODUCT_STILLS.gameplayCanyonHud),
    desc: 'EA moved Apex PC to Javelin in late September 2026. This guide spells out the timeline, what changed from Easy Anti-Cheat, and what we refuse to guess.',
    date: '2026-10-01T15:30:00Z',
    readTime: '14 min read',
    featured: true,
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Account risk',
    title: 'Apex Legends Cheat Ban Risk: EA Rules',
    slug: 'can-you-get-banned-for-apex-legends-cheats',
    ...card(PRODUCT_STILLS.gameplayIndoorSquad),
    desc: 'Yes, EA can suspend accounts that use third-party advantage tools. We walk through the published rules, realistic enforcement paths, and why marketing “safe” claims fail.',
    date: '2025-10-09T11:18:00Z',
    readTime: '12 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Features',
    title: 'Apex Legends Aimbot Explained',
    slug: 'what-is-apex-legends-aimbot',
    ...card(PRODUCT_STILLS.aimbotFovSnap),
    desc: 'Searchers say “aimbot”; our catalog lists “Advanced Aimbot” as a feature name. Here is what that label does and does not promise before checkout.',
    date: '2025-03-18T14:22:00Z',
    readTime: '11 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'ESP',
    title: 'Apex Legends ESP Explained',
    slug: 'apex-legends-esp-explained',
    ...card(PRODUCT_STILLS.espFlatlineSkeleton),
    desc: 'ESP is vague slang for on-screen overlays. We map each toggle on our Apex build—boxes, skeletons, loot, distance—and what those names mean in plain English.',
    date: '2025-05-27T09:05:00Z',
    readTime: '12 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Cloud DMA',
    title: 'What Is Cloud DMA?',
    slug: 'what-is-cloud-dma',
    ...card(PRODUCT_STILLS.espSilhouettesIndoor),
    desc: 'Cloud DMA here means a Hyper-V stack on the same PC as the game—not a second tower. Requirements, add-on SKUs, and common failure points explained honestly.',
    date: '2025-07-14T17:40:00Z',
    readTime: '13 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Account enforcement',
    title: "Apex Account Ban vs HWID Ban: What's Different?",
    slug: 'apex-account-ban-vs-hwid-ban',
    ...card(PRODUCT_STILLS.espBoxesVending),
    desc: 'Account bans and hardware-ID talk solve different problems. Learn the vocabulary, what our HWID listing publishes, and where EA—not us—decides appeals.',
    date: '2026-02-06T20:55:00Z',
    readTime: '11 min read',
    author: 'HacksApex editorial',
    body: [],
  },
];