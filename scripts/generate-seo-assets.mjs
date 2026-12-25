import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const ogDir = path.join(root, 'public', 'og');

const showcase = (name) => path.join(root, 'public', 'images', 'showcase', name);
const hero = (name) => path.join(root, 'public', 'images', 'hero', name);
const fallback = path.join(root, 'public', 'images', 'showcase', 'slot-16x9.svg');

/** OG JPEG masters (1200×630) — sourced from first-party showcase stills when present. */
const OUTPUT_SOURCES = [
  ['default.jpg', showcase('apex-esp-boxes-vending-area.webp')],
  ['home.jpg', hero('apex-legends-heroes.webp')],
  ['cloud-dma.jpg', showcase('apex-cloud-dma-dashboard-overlay.webp')],
  ['cloud-dma-setup.jpg', showcase('apex-esp-silhouettes-indoor-corridor.webp')],
  ['requirements.jpg', showcase('apex-esp-outdoor-knocked-highlight.webp')],
  ['faq.jpg', showcase('apex-gameplay-canyon-hemlok-hud.webp')],
  ['cheats-review.jpg', showcase('apex-esp-flatline-skeleton-labels.webp')],
];

function resolveSource(candidate) {
  if (candidate && fs.existsSync(candidate)) return candidate;
  if (fs.existsSync(fallback)) return fallback;
  return null;
}

const source = resolveSource(OUTPUT_SOURCES[0][1]);
if (!source) {
  console.error('generate-seo-assets: need at least one showcase WebP or slot-16x9.svg');
  process.exit(1);
}

fs.mkdirSync(ogDir, { recursive: true });

for (const [file, candidate] of OUTPUT_SOURCES) {
  const input = resolveSource(candidate) ?? source;
  const out = path.join(ogDir, file);
  await sharp(input)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(out);
  console.log(`Wrote ${path.relative(root, out)} ← ${path.relative(root, input)}`);
}

console.log('SEO OG assets complete.');