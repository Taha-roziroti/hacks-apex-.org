import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
const WORD = /\bsupport\b/i;

const SOURCE_ROOTS = [
  path.join(process.cwd(), 'content'),
  path.join(process.cwd(), 'src', 'i18n', 'en.ts'),
  path.join(process.cwd(), 'src', 'config', 'pageSeo.ts'),
  path.join(process.cwd(), 'src', 'components', 'LegalPage.astro'),
  path.join(process.cwd(), 'src', 'components', 'Footer.astro'),
  path.join(process.cwd(), 'src', 'components', 'HeroSection.astro'),
  path.join(process.cwd(), 'src', 'components', 'ProductPageHero.astro'),
  path.join(process.cwd(), 'src', 'components', 'checkout'),
  path.join(process.cwd(), 'src', 'data', 'blog', 'posts.ts'),
];

const HTML_EXT = new Set(['.html']);

function walk(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, exts, out);
    else if (exts.has(path.extname(ent.name).toLowerCase())) out.push(p);
  }
  return out;
}

function walkMd(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkMd(p, out);
    else if (ent.name.endsWith('.md')) out.push(p);
  }
  return out;
}

function walkSourceFiles(root, out = []) {
  if (!fs.existsSync(root)) return out;
  const stat = fs.statSync(root);
  if (stat.isFile()) {
    if (/\.(ts|astro|md)$/.test(root)) out.push(root);
    return out;
  }
  for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
    const p = path.join(root, ent.name);
    if (ent.name === 'node_modules') continue;
    walkSourceFiles(p, out);
  }
  return out;
}

const hits = [];

function scanText(rel, text) {
  WORD.lastIndex = 0;
  const match = WORD.exec(text);
  if (match) {
    const idx = match.index;
    const snippet = text.slice(Math.max(0, idx - 24), idx + 40).replace(/\s+/g, ' ');
    hits.push(`${rel}: …${snippet}…`);
  }
}

function isLegacyRedirectStub(text) {
  return text.includes('Redirecting from') && text.includes('http-equiv="refresh"');
}

function stripNonVisibleHtml(text) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ');
}

for (const file of walk(dist, HTML_EXT)) {
  const raw = fs.readFileSync(file, 'utf8');
  if (isLegacyRedirectStub(raw)) continue;
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  scanText(rel, stripNonVisibleHtml(raw));
}

for (const root of SOURCE_ROOTS) {
  if (!fs.existsSync(root)) continue;
  if (fs.statSync(root).isFile()) {
    scanText(path.relative(process.cwd(), root).replace(/\\/g, '/'), fs.readFileSync(root, 'utf8'));
    continue;
  }
  for (const file of walkMd(root)) {
    const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
    scanText(rel, fs.readFileSync(file, 'utf8'));
  }
  for (const file of walkSourceFiles(root)) {
    const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
    scanText(rel, fs.readFileSync(file, 'utf8'));
  }
}

if (hits.length) {
  console.error('verify-no-support-copy failed:\n' + hits.map((h) => `  - ${h}`).join('\n'));
  process.exit(1);
}

console.log('verify-no-support-copy: OK');