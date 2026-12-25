import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');

/** User-facing output must not mention prices, plans, billing periods, or money amounts. */
const PATTERNS = [
  { re: /\$[0-9]/, label: 'dollar amount' },
  { re: /\bUSD\b/i, label: 'USD' },
  { re: /\bpricing\b/i, label: 'pricing' },
  { re: /\bprices?\b/i, label: 'price' },
  { re: /\bplans?\b/i, label: 'plan' },
  { re: /\bmonthly\b/i, label: 'monthly' },
  { re: /\blifetime\b/i, label: 'lifetime' },
  { re: /\bfees?\b/i, label: 'fee' },
  { re: /\bcosts?\b/i, label: 'cost' },
  { re: /\binvoices?\b/i, label: 'invoice' },
  { re: /\bcoupons?\b/i, label: 'coupon' },
  { re: /checkout totals?/i, label: 'checkout total' },
  { re: /binding quotes?/i, label: 'binding quote' },
  { re: /tax lines?/i, label: 'tax line' },
  { re: /unlimited per/i, label: 'unlimited per (listing)' },
  { re: /\bat checkout\b/i, label: 'at checkout' },
  { re: /access options/i, label: 'access options' },
  { re: /choose a plan/i, label: 'choose a plan' },
  { re: /view plans/i, label: 'view plans' },
];

const SOURCE_FILES = [
  path.join(process.cwd(), 'content'),
  path.join(process.cwd(), 'src', 'config', 'pageSeo.ts'),
  path.join(process.cwd(), 'src', 'data', 'homeProductShowcase.ts'),
  path.join(process.cwd(), 'src', 'components', 'checkout'),
  path.join(process.cwd(), 'src', 'components', 'product'),
  path.join(process.cwd(), 'src', 'components', 'ProductsSection.astro'),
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
    if (/\.(ts|astro|md|mjs)$/.test(root)) out.push(root);
    return out;
  }
  for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
    const p = path.join(root, ent.name);
    if (ent.name === 'node_modules' || ent.name === 'Website_Template') continue;
    walkSourceFiles(p, out);
  }
  return out;
}

const hits = [];

function scanText(rel, text) {
  for (const { re, label } of PATTERNS) {
    re.lastIndex = 0;
    const match = re.exec(text);
    if (match) hits.push(`${rel}: ${label} (…${match[0]}…)`);
  }
}

function isLegacyRedirectStub(text) {
  return text.includes('Redirecting from') && text.includes('http-equiv="refresh"');
}

/** Ignore sitemap changefreq="monthly" in XML if we add xml scan later. */
function stripNonVisibleHtml(text) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<json[\s\S]*?<\/json>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ');
}

for (const file of walk(dist, HTML_EXT)) {
  const raw = fs.readFileSync(file, 'utf8');
  if (isLegacyRedirectStub(raw)) continue;
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  scanText(rel, stripNonVisibleHtml(raw));
}

for (const root of SOURCE_FILES) {
  if (fs.existsSync(root) && fs.statSync(root).isFile()) {
    scanText(path.relative(process.cwd(), root).replace(/\\/g, '/'), fs.readFileSync(root, 'utf8'));
    continue;
  }
  for (const file of walkMd(root)) {
    const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
    scanText(rel, fs.readFileSync(file, 'utf8'));
  }
  if (fs.existsSync(root) && fs.statSync(root).isDirectory() && root.includes('checkout')) {
    for (const file of walkSourceFiles(root)) {
      const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
      scanText(rel, fs.readFileSync(file, 'utf8'));
    }
  }
}

if (hits.length) {
  console.error('verify-no-pricing-copy failed:\n' + hits.map((h) => `  - ${h}`).join('\n'));
  process.exit(1);
}

console.log('verify-no-pricing-copy: OK');