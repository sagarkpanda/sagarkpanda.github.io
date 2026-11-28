// Builds static/icons/tech.svg: one cached sprite holding every tech icon, so the icon
// paths are not repeated inside each page's HTML. Icon names -> simple-icons keys live in
// src/lib/tech-icons.json. Runs automatically before `build`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as si from 'simple-icons';

const root = path.dirname(fileURLToPath(import.meta.url));
const map = JSON.parse(readFileSync(path.join(root, 'src', 'lib', 'tech-icons.json'), 'utf8'));

// Not part of simple-icons, so the path is kept here.
const extra = {
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V8.997h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.289zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.559 20.452h3.557V8.997H3.559v11.455z'
};

const symbols = new Map();
for (const key of new Set(Object.values(map))) {
  const d = key in extra ? extra[key] : si[key]?.path;
  if (!d) throw new Error(`generate-icon-sprite: no icon data for "${key}"`);
  symbols.set(key, d);
}

const out =
  '<svg xmlns="http://www.w3.org/2000/svg">\n' +
  [...symbols].sort(([a], [b]) => a.localeCompare(b))
    .map(([id, d]) => `<symbol id="${id}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`)
    .join('\n') +
  '\n</svg>\n';

mkdirSync(path.join(root, 'static', 'icons'), { recursive: true });
writeFileSync(path.join(root, 'static', 'icons', 'tech.svg'), out);
console.log(`Generated static/icons/tech.svg with ${symbols.size} icons`);
