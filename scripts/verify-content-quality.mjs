import fs from 'node:fs';
import path from 'node:path';
import { INDEXABLE_MONEY_ROUTES, INDEXABLE_SEO_ROUTES } from '../config/site.mjs';

const dist = path.join(process.cwd(), 'dist');
const routes = [...new Set([...INDEXABLE_MONEY_ROUTES, ...INDEXABLE_SEO_ROUTES])];

function readHtml(route) {
  const file = path.join(dist, route === '/' ? 'index.html' : `${route.slice(1)}index.html`);
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, 'utf8');
}

function mainContent(html) {
  return (
    html.match(/<article[\s\S]*?<\/article>/i)?.[0] ??
    html.match(/<main[\s\S]*?<\/main>/i)?.[0] ??
    html
  );
}

function norm(text) {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '');
}

const errors = [];
const h2ByText = new Map();
const h3ByText = new Map();
const paraByText = new Map();

for (const route of routes) {
  const html = readHtml(route);
  if (!html) {
    errors.push(`Missing built page: ${route}`);
    continue;
  }
  const chunk = mainContent(html);
  const words = chunk.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const h2s = [...chunk.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => norm(m[1]));
  const h3s = [...chunk.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) => norm(m[1]));
  const ps = [...chunk.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => norm(m[1]))
    .filter((p) => p.length >= 70);

  const headingCount = h2s.filter(Boolean).length + h3s.filter(Boolean).length;
  if (words > 0 && headingCount / words > 0.05 && words < 700) {
    errors.push(
      `${route}: heading density high (${headingCount} headings in ~${words} words)—merge sections`,
    );
  }

  for (const h of h2s) {
    if (!h) continue;
    const prev = h2ByText.get(h);
    if (prev && prev !== route) errors.push(`Duplicate h2 "${h.slice(0, 56)}" on ${prev} and ${route}`);
    else h2ByText.set(h, route);
  }
  for (const h of h3s) {
    if (!h) continue;
    const prev = h3ByText.get(h);
    if (prev && prev !== route) errors.push(`Duplicate h3 "${h.slice(0, 56)}" on ${prev} and ${route}`);
    else h3ByText.set(h, route);
  }
  for (const p of ps) {
    const prev = paraByText.get(p);
    if (prev && prev !== route) {
      errors.push(`Duplicate paragraph on ${prev} and ${route}: ${p.slice(0, 64)}…`);
    } else paraByText.set(p, route);
  }

  const apexPhrase = (chunk.match(/apex legends/gi) ?? []).length;
  const cheats = (chunk.match(/\bcheats?\b/gi) ?? []).length;
  const hacks = (chunk.match(/\bhacks?\b/gi) ?? []).length;
  if (words >= 80 && apexPhrase / words > 0.07) {
    errors.push(`${route}: "Apex Legends" repeated too often (${apexPhrase} in ${words} words)`);
  }
  if (words >= 80 && (cheats + hacks) / words > 0.1) {
    errors.push(`${route}: cheat/hack keyword density too high (${cheats + hacks} in ${words} words)`);
  }
  if (/placeholder|\[section|\[h1 headline\]/i.test(chunk)) {
    errors.push(`${route}: bracket placeholder copy in HTML`);
  }
  if (/image alt-text suggestions/i.test(chunk)) {
    errors.push(`${route}: editorial alt-text notes in HTML`);
  }
}

if (errors.length) {
  console.error('verify-content-quality failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`verify-content-quality: OK (${routes.length} routes)`);