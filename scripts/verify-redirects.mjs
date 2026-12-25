import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';
import { checkoutRedirectLines } from '../src/config/checkout-redirects.mjs';

const KEYWORD_REDIRECTS = [
  ['/buy-apex-legends-cheats', '/'],
  ['/buy-apex-legends-cheats/', '/'],
  ['/buy-apex-legends-cheat', '/'],
  ['/buy-apex-legends-cheat/', '/'],
  ['/best-apex-legends-cheats', '/apex-legends-cheats-review/'],
  ['/best-apex-legends-cheats/', '/apex-legends-cheats-review/'],
  ['/apex-legends-cheats', '/'],
  ['/apex-legends-cheats/', '/'],
  ['/buy-mw4-cheats', '/'],
  ['/buy-mw4-cheats/', '/'],
  ['/buy-mw4-cheat', '/'],
  ['/buy-mw4-cheat/', '/'],
  ['/mw4-aimbot', '/blog/what-is-apex-legends-aimbot/'],
  ['/mw4-aimbot/', '/blog/what-is-apex-legends-aimbot/'],
  ['/mw4-esp', '/blog/apex-legends-esp-explained/'],
  ['/mw4-esp/', '/blog/apex-legends-esp-explained/'],
  ['/contact', '/go/'],
  ['/contact/', '/go/'],
  ['/support', '/'],
  ['/support/', '/'],
  ['/cloud-dma-setup', '/blog/what-is-cloud-dma/'],
  ['/cloud-dma-setup/', '/blog/what-is-cloud-dma/'],
  ['/guides/cloud-dma-setup', '/blog/what-is-cloud-dma/'],
  ['/guides/cloud-dma-setup/', '/blog/what-is-cloud-dma/'],
  ['/guides/system-requirements', '/blog/what-is-cloud-dma/'],
  ['/guides/system-requirements/', '/blog/what-is-cloud-dma/'],
  ['/cheats', '/'],
  ['/cheats/', '/'],
  ['/pricing/', '/'],
  ['/faq/', '/blog/'],
  ['/cloud-dma/', '/apex-legends-cloud-dma/'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];

const ASTRO_REDIRECTS = [
  ["'/guides/system-requirements/': '/blog/what-is-cloud-dma/'", 'legacy system requirements'],
  ["'/guides/cloud-dma-setup/': '/blog/what-is-cloud-dma/'", 'legacy cloud setup'],
  ["'/pricing/': '/'", 'legacy pricing'],
  ["'/features/': '/blog/what-is-apex-legends-aimbot/'", 'features alias'],
  ["'/esp/': '/blog/apex-legends-esp-explained/'", 'esp alias'],
  ["'/contact/': '/go/'", 'contact alias'],
  ["'/support/': '/'", 'support removed'],
  ["'/cheats/': '/'", 'legacy cheats catalog'],
  ["'/faq/': '/blog/'", 'legacy help hub'],
];

const errors = [];

const astroConfig = fs.readFileSync(path.join(process.cwd(), 'astro.config.mjs'), 'utf8');
for (const [snippet, label] of ASTRO_REDIRECTS) {
  if (!astroConfig.includes(snippet)) {
    errors.push(`astro.config.mjs missing ${label}: ${snippet}`);
  }
}

for (const [from, to] of KEYWORD_REDIRECTS) {
  const mapped = PATH_REDIRECTS.get(from);
  if (mapped !== to) {
    errors.push(`PATH_REDIRECTS["${from}"] expected "${to}" got "${mapped ?? 'undefined'}"`);
  }
}

const redirectsFile = path.join(process.cwd(), 'public', '_redirects');
if (!fs.existsSync(redirectsFile)) {
  errors.push('public/_redirects missing');
} else {
  const text = fs.readFileSync(redirectsFile, 'utf8');
  for (const [from, to] of KEYWORD_REDIRECTS) {
    if (!text.includes(from) || !text.includes(to)) {
      errors.push(`_redirects missing alias ${from} → ${to}`);
    }
  }

  for (const line of checkoutRedirectLines()) {
    const [from, to] = line.split(/\s+/);
    if (!text.includes(from) || !text.includes(to)) {
      errors.push(`_redirects missing checkout ${from} → ${to}`);
    }
  }

  const seen = new Map();
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (/https?:\/\//i.test(line)) {
      errors.push(`_redirects absolute URL is rejected by Cloudflare static assets: ${line}`);
    }
    const from = line.split(/\s+/)[0];
    seen.set(from, (seen.get(from) ?? 0) + 1);
  }
  for (const [from, count] of seen) {
    if (count > 1) errors.push(`_redirects duplicate rule for ${from} (${count}x)`);
  }
}

if (errors.length) {
  console.error('verify-redirects failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log('verify-redirects: OK');