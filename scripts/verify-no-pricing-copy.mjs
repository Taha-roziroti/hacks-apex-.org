import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
const sourceRoots = [
  path.join(process.cwd(), 'content', 'pages'),
  path.join(process.cwd(), 'src', 'i18n', 'en.ts'),
];

/** User-facing copy must not mention prices, plans, or billing periods. */
const PATTERNS = [
  { re: /\$[0-9]/, label: 'dollar amount' },
  { re: /\bpricing\b/i, label: 'pricing' },
  { re: /\bplans?\b/i, label: 'plan' },
  { re: /\bmonthly\b/i, label: 'monthly' },
  { re: /\blifetime\b/i, label: 'lifetime' },
  { re: /\bat checkout\b/i, label: 'at checkout (price phrasing)' },
  { re: /access options/i, label: 'access options' },
  { re: /choose a plan/i, label: 'choose a plan' },
  { re: /view plans/i, label: 'view plans' },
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

for (const file of walk(dist, HTML_EXT)) {
  const text = fs.readFileSync(file, 'utf8');
  if (isLegacyRedirectStub(text)) continue;
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  scanText(rel, text);
}

for (const root of sourceRoots) {
  if (root.endsWith('.ts')) {
    if (fs.existsSync(root)) {
      scanText(path.relative(process.cwd(), root).replace(/\\/g, '/'), fs.readFileSync(root, 'utf8'));
    }
    continue;
  }
  for (const file of walkMd(root)) {
    const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
    scanText(rel, fs.readFileSync(file, 'utf8'));
  }
}

if (hits.length) {
  console.error('verify-no-pricing-copy failed:\n' + hits.map((h) => `  - ${h}`).join('\n'));
  process.exit(1);
}

console.log('verify-no-pricing-copy: OK');