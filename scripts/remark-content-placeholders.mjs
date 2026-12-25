import { visit } from 'unist-util-visit';

const DEFAULT_GAMEPLAY = '/images/showcase/placeholder-16x9.webp';

function imageForFile(file) {
  const p = file ?? '';
  if (p.includes('game-accounts')) return DEFAULT_GAMEPLAY;
  if (p.includes('hwid-spoofer')) return DEFAULT_GAMEPLAY;
  if (p.includes('cloud-dma')) return DEFAULT_GAMEPLAY;
  if (p.includes('skin-changer')) return DEFAULT_GAMEPLAY;
  if (p.includes('cheats')) return DEFAULT_GAMEPLAY;
  if (p.includes('faq.md')) return DEFAULT_GAMEPLAY;
  if (p.includes('support.md')) return DEFAULT_GAMEPLAY;
  if (p.includes('blog/cheat-features')) return DEFAULT_GAMEPLAY;
  if (p.includes('blog/cheat-setup-guide')) return DEFAULT_GAMEPLAY;
  if (p.includes('blog/esp-explained')) return DEFAULT_GAMEPLAY;
  if (p.includes('blog/anti-cheat-detection')) return DEFAULT_GAMEPLAY;
  if (p.includes('forum/')) return DEFAULT_GAMEPLAY;
  if (p.includes('blog.md')) return DEFAULT_GAMEPLAY;
  if (p.includes('forum.md')) return DEFAULT_GAMEPLAY;
  return DEFAULT_GAMEPLAY;
}

export function remarkContentPlaceholders(options = {}) {
  const filePath = options.filePath ?? '';

  return (tree) => {
    visit(tree, 'image', (node) => {
      const alt = node.alt ?? '';
      if (!/\[Image description\]/i.test(alt) && !/\[IMAGE:/i.test(alt)) return;
      const src = imageForFile(filePath);
      node.url = src;
      node.alt = '[Image description]';
    });
  };
}