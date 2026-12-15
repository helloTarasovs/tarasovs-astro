// Check the generated HTML, including links and IDs that source-file checks cannot resolve.
// Run after npm run build: node scripts/check-site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';

const root = path.resolve('dist');
const origin = 'https://tarasovs.me';
const files = fs.readdirSync(root, { recursive: true }).filter((file) => file.endsWith('.html'));
const pages = new Map(files.map((file) => [file, load(fs.readFileSync(path.join(root, file), 'utf8'))]));
const errors = new Set();
const fail = (file, message) => errors.add(`${file}: ${message}`);
const idsByPage = new Map();

for (const [file, $] of pages) {
  const ids = new Set();
  $('[id]').each((_, element) => {
    const id = $(element).attr('id');
    if (!id) fail(file, 'Empty id');
    if (ids.has(id)) fail(file, `Duplicate id: ${id}`);
    ids.add(id);
  });
  idsByPage.set(file, ids);
}

const redirects = fs.readFileSync('public/_redirects', 'utf8').split('\n')
  .map((line) => line.trim()).filter((line) => line && !line.startsWith('#'))
  .map((line) => {
    const [from] = line.split(/\s+/);
    return new RegExp(`^${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/:\w+/g, '[^/]+').replace(/\\\*/g, '.*')}$`);
  });

for (const [file, $] of pages) {
  const base = new URL(`/${file.replace(/index\.html$/, '')}`, origin);
  const localUrl = (value) => {
    if (!value) return null;
    try {
      const url = new URL(value, base);
      return url.origin === origin ? url : null;
    } catch {
      fail(file, `Invalid URL: ${value}`);
      return null;
    }
  };

  $('a[href]').each((_, element) => {
    const href = $(element).attr('href');
    const url = localUrl(href);
    if (!url) return;
    const pathname = decodeURIComponent(url.pathname);
    const relative = pathname.slice(1);
    const target = relative.endsWith('/') || !path.extname(relative)
      ? path.posix.join(relative, 'index.html') : relative;
    if (!fs.existsSync(path.join(root, target))) {
      if (!redirects.some((pattern) => pattern.test(pathname))) fail(file, `Missing link target: ${href}`);
      return;
    }
    const fragment = decodeURIComponent(url.hash.slice(1)).split(':~:text=')[0];
    if (fragment && idsByPage.has(target) && !idsByPage.get(target).has(fragment)) {
      fail(file, `Missing anchor: ${href}`);
    }
  });

  const checkAsset = (value) => {
    const url = localUrl(value);
    if (url && !fs.existsSync(path.join(root, decodeURIComponent(url.pathname)))) {
      fail(file, `Missing asset: ${value}`);
    }
  };
  for (const [selector, attribute] of [
    ['img[src], video[src], source[src], script[src]', 'src'],
    ['video[poster]', 'poster'],
    ['link[rel="stylesheet"], link[rel="preload"]', 'href'],
    ['meta[property="og:image"]', 'content'],
  ]) $(selector).each((_, element) => checkAsset($(element).attr(attribute)));

  $('[aria-labelledby]').each((_, element) => {
    for (const id of $(element).attr('aria-labelledby').split(/\s+/).filter(Boolean)) {
      if (!idsByPage.get(file).has(id)) fail(file, `Missing aria-labelledby target: ${id}`);
    }
  });

  const articles = new Set();
  const inspectSchema = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(inspectSchema);
    const types = [node['@type']].flat();
    if (types.some((type) => type === 'Article' || type === 'BlogPosting') && node['@id']) {
      if (articles.has(node['@id'])) fail(file, `Duplicate article schema: ${node['@id']}`);
      articles.add(node['@id']);
    }
    Object.values(node).forEach(inspectSchema);
  };
  $('script[type="application/ld+json"]').each((_, element) => {
    try { inspectSchema(JSON.parse($(element).text())); }
    catch { fail(file, 'Invalid JSON-LD'); }
  });
}

for (const error of errors) console.error(error);
console.log(`${pages.size} HTML files checked: ${errors.size} problems`);
process.exitCode = errors.size ? 1 : 0;
