import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
/** User-facing output must not mention affiliate relationships or paid-link labeling. */
const FORBIDDEN =
  /\baffiliat(?:e|ion|ed|ing)s?\b|\bcommissions?\b|\bsponsored\b|affiliate[\s-]disclosure/i;

const EXT = new Set(['.html', '.xml', '.json', '.txt', '.js', '.css']);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (EXT.has(path.extname(ent.name).toLowerCase())) out.push(p);
  }
  return out;
}

const hits = [];
for (const file of walk(dist)) {
  const text = fs.readFileSync(file, 'utf8');
  const match = FORBIDDEN.exec(text);
  if (match) {
    const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
    hits.push(`${rel}: …${match[0]}…`);
  }
}

if (hits.length) {
  console.error('verify-no-affiliation-copy failed:\n' + hits.map((h) => `  - ${h}`).join('\n'));
  process.exit(1);
}

console.log('verify-no-affiliation-copy: OK');