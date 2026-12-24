import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, relative, extname, sep } from 'node:path';

const root = resolve('dist');
const origin = 'https://docs.invalid';
const pages = [];
const errors = new Set();
const decode = (value) => value.replaceAll('&amp;', '&');

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (extname(path) === '.html') pages.push(path);
  }
}

await walk(root);
const documents = new Map(await Promise.all(pages.map(async (path) => [path, await readFile(path, 'utf8')])));
let checked = 0;

for (const [path, html] of documents) {
  const pathname = '/' + relative(root, path).split(sep).join('/');
  const base = new URL(pathname.endsWith('/index.html') ? pathname.slice(0, -10) : pathname, origin);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = decode(match[1]);
    if (!href || /^(?:https?:|mailto:|tel:|data:|blob:|javascript:|\/\/)/i.test(href)) continue;
    const url = new URL(href, base);
    if (url.origin !== origin) continue;
    let target = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (target !== root && !target.startsWith(root + sep)) {
      errors.add(`${pathname}: outside output directory: ${href}`);
      continue;
    }
    try {
      if ((await stat(target)).isDirectory()) target = resolve(target, 'index.html');
      await stat(target);
    } catch {
      errors.add(`${pathname}: missing target: ${href}`);
      continue;
    }
    checked++;
    if (url.hash && extname(target) === '.html') {
      const targetHtml = documents.get(target) ?? await readFile(target, 'utf8');
      const ids = new Set([...targetHtml.matchAll(/\bid="([^"]+)"/g)].map((id) => decode(id[1])));
      if (!ids.has(decodeURIComponent(url.hash.slice(1)))) errors.add(`${pathname}: missing anchor: ${href}`);
    }
  }
}

if (errors.size) {
  console.error([...errors].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${checked} local links and assets across ${pages.length} pages.`);
}
