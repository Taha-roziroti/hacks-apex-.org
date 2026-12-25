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
    desc: "Learn about Apex Legends Javelin Anti-Cheat, EA's September 2026 announcement and the change to the PC anti-cheat system.",
    date: '2026-09-30',
    readTime: '8 min read',
    featured: true,
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Account risk',
    title: 'Apex Legends Cheat Ban Risk: EA Rules',
    slug: 'can-you-get-banned-for-apex-legends-cheats',
    ...card(PRODUCT_STILLS.gameplayIndoorSquad),
    desc: "Read EA's Apex Legends rules on third-party cheats, account enforcement and official support resources.",
    date: '2026-10-02',
    readTime: '7 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Features',
    title: 'Apex Legends Aimbot Explained',
    slug: 'what-is-apex-legends-aimbot',
    ...card(PRODUCT_STILLS.aimbotFovSnap),
    desc: 'Understand the meaning of Apex Legends aimbot and the Advanced Aimbot terminology used in the Apex product listing.',
    date: '2026-10-05',
    readTime: '6 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'ESP',
    title: 'Apex Legends ESP Explained',
    slug: 'apex-legends-esp-explained',
    ...card(PRODUCT_STILLS.espFlatlineSkeleton),
    desc: 'Learn what ESP means in Apex Legends software terminology and how the term appears in the published product feature list.',
    date: '2026-10-08',
    readTime: '7 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Cloud DMA',
    title: 'What Is Cloud DMA?',
    slug: 'what-is-cloud-dma',
    ...card(PRODUCT_STILLS.espSilhouettesIndoor),
    desc: 'Learn what Cloud DMA means, how we describe our Hyper-V environment and which PC requirements appear in our product listing.',
    date: '2026-10-10',
    readTime: '9 min read',
    author: 'HacksApex editorial',
    body: [],
  },
  {
    tag: 'Account enforcement',
    title: "Apex Account Ban vs HWID Ban: What's Different?",
    slug: 'apex-account-ban-vs-hwid-ban',
    ...card(PRODUCT_STILLS.espBoxesVending),
    desc: 'Understand the terminology behind Apex account bans and hardware identification bans, with links to official EA account support.',
    date: '2026-10-12',
    readTime: '6 min read',
    author: 'HacksApex editorial',
    body: [],
  },
];