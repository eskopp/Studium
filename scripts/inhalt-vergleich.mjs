// Inhaltsvergleich: hält den Stand eines gebauten dist/ fest und prüft später, dass nichts fehlt.
//   node scripts/inhalt-vergleich.mjs snapshot <dist> <datei.json>
//   node scripts/inhalt-vergleich.mjs compare <datei.json> <dist> [erlaubt.json]
// erlaubt.json ist eine Liste von Textstücken. Meldungen, die eines davon enthalten, gelten als bewusst entfallen und werden getrennt aufgeführt.
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
// Überschriften der Oberfläche, nicht des Inhalts (früher "Inhalt" über den Kacheln, "Start" als Titel der Startseite).
const CHROME = new Set(['inhalt', 'start']);
const COUNTED = ['canvas', 'svg', 'table', 'img', 'iframe', 'input', 'button', 'details', 'audio', 'video'];
const TOKEN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+|<)/g;

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '' };
const decode = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (all, name) => {
    if (name[0] === '#') {
      const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return String.fromCodePoint(code);
    }
    return entities[name.toLowerCase()] ?? all;
  });

const attr = (attrs, name) => {
  const match = attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match ? decode(match[1] ?? match[2] ?? match[3]) : undefined;
};

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (name === 'pagefind' || name === '_astro') continue;
      yield* walk(path);
    } else if (name === 'index.html') yield path;
  }
}

const urlOf = (dist, file) => {
  const rel = relative(dist, file).replace(/index\.html$/, '');
  return rel === '' ? '/' : `/${rel}`;
};

function parsePage(html) {
  const redirect = html.match(/<meta[^>]+http-equiv=["']refresh["'][^>]*content=["']\d+;\s*url=([^"']+)["']/i);
  if (redirect) return { redirect: decode(redirect[1]) };

  const page = { title: '', words: [], headings: [], formulas: [], images: [], links: [], counts: {} };
  const title = html.match(/<title>([\s\S]*?)<\/title>/i);
  page.title = title ? decode(title[1]).trim() : '';

  const stack = [];
  let inMain = 0;
  let heading = null;
  let mainDepth = -1;
  let formula = null;
  let skip = 0;
  let skipDepth = -1;
  let hidden = 0;
  let hiddenDepth = -1;
  let text = '';

  for (const match of html.matchAll(TOKEN)) {
    const [, closing, rawName, attrs, chars] = match;
    if (chars !== undefined) {
      if (inMain && !skip) {
        if (formula !== null) formula += chars;
        else if (!hidden) {
          text += ` ${chars}`;
          if (heading !== null) heading += chars;
        }
      }
      continue;
    }
    if (!rawName) continue;
    const name = rawName.toLowerCase();
    if (closing) {
      while (stack.length) {
        const top = stack.pop();
        if (top.name === 'annotation' && formula !== null) {
          page.formulas.push(decode(formula).trim());
          formula = null;
        }
        if (/^h[1-6]$/.test(top.name) && heading !== null) {
          page.headings.push(decode(heading).replace(/\s+/g, ' ').trim());
          heading = null;
        }
        if (skip && stack.length === skipDepth) skip = 0;
        if (hidden && stack.length === hiddenDepth) hidden = 0;
        if (inMain && stack.length === mainDepth) inMain = 0;
        if (top.name === name) break;
      }
      continue;
    }
    const classes = attr(attrs, 'class') ?? '';
    if (name === 'main') {
      inMain = 1;
      mainDepth = stack.length;
    }
    if (inMain) {
      if (COUNTED.includes(name) && !hidden) page.counts[name] = (page.counts[name] ?? 0) + 1;
      if (name === 'img') {
        const src = attr(attrs, 'src');
        if (src) page.images.push(src.replace(/^https?:\/\/[^/]+(?=\/)/, ''));
      }
      if (name === 'a' && !hidden) {
        const href = attr(attrs, 'href');
        if (href && !href.startsWith('#') && !href.startsWith('mailto:')) page.links.push(href);
      }
      if (name === 'annotation' && attr(attrs, 'encoding') === 'application/x-tex') formula = '';
      if (/^h[1-6]$/.test(name) && !hidden) heading = '';
    }
    if (VOID.has(name) || attrs.endsWith('/')) continue;
    stack.push({ name });
    if (name === 'script' || name === 'style') {
      skip = 1;
      skipDepth = stack.length - 1;
    }
    if (!hidden && /\b(no-print|katex-html|katex-mathml)\b/.test(classes)) {
      hidden = 1;
      hiddenDepth = stack.length - 1;
    }
  }

  page.words = decode(text)
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? [];
  return page;
}

function readSite(dist) {
  const pages = {};
  for (const file of walk(dist)) pages[urlOf(dist, file)] = parsePage(readFileSync(file, 'utf8'));
  return pages;
}

const count = (items) => {
  const map = new Map();
  for (const item of items) map.set(item, (map.get(item) ?? 0) + 1);
  return map;
};

const missing = (oldItems, newItems) => {
  const have = count(newItems);
  const lost = [];
  for (const [item, n] of count(oldItems)) {
    const diff = n - (have.get(item) ?? 0);
    if (diff > 0) lost.push(diff > 1 ? `${item} (x${diff})` : item);
  }
  return lost;
};

const removeOnce = (items, remove) => {
  const rest = [...items];
  for (const item of remove) {
    const index = rest.indexOf(item);
    if (index !== -1) rest.splice(index, 1);
  }
  return rest;
};

const normalize = (url) => {
  const clean = url.replace(/#.*$/, '').replace(/\?.*$/, '');
  return clean;
};

function compare(baselineFile, dist, allowedFile) {
  const allowed = allowedFile ? JSON.parse(readFileSync(allowedFile, 'utf8')) : [];
  const baseline = JSON.parse(readFileSync(baselineFile, 'utf8'));
  const site = readSite(dist);

  const resolve = (url) => {
    let current = normalize(url);
    for (let i = 0; i < 6; i++) {
      const page = site[current];
      if (!page) return undefined;
      if (!page.redirect) return { url: current, page };
      current = normalize(new URL(page.redirect, `https://studium.erikskopp.de${current}`).pathname);
    }
    return undefined;
  };

  const fileExists = (path) => existsSync(join(dist, decodeURIComponent(path)));
  const problems = [];
  const notes = [];
  let checked = 0;

  for (const [url, old] of Object.entries(baseline.pages)) {
    const target = resolve(url);
    if (!target) {
      problems.push(`${url}: URL nicht mehr erreichbar`);
      continue;
    }
    if (old.redirect) continue;
    checked += 1;
    const now = target.page;
    const where = target.url === url ? url : `${url} -> ${target.url}`;

    for (const tex of missing(old.formulas, now.formulas)) problems.push(`${where}: Formel fehlt: ${tex.slice(0, 80)}`);
    for (const heading of missing(old.headings.filter((h) => !CHROME.has(h.toLowerCase())), now.headings)) problems.push(`${where}: Überschrift fehlt: ${heading}`);
    for (const image of missing(old.images, now.images)) problems.push(`${where}: Bild fehlt: ${image}`);
    for (const [kind, n] of Object.entries(old.counts)) {
      if (['svg', 'button', 'img', 'input', 'canvas', 'table', 'details', 'iframe', 'audio', 'video'].includes(kind) && (now.counts[kind] ?? 0) < n) {
        notes.push(`${where}: weniger <${kind}> (${now.counts[kind] ?? 0} statt ${n})`);
      }
    }

    for (const link of old.links) {
      if (/^https?:\/\//.test(link)) {
        if (!now.links.includes(link)) problems.push(`${where}: externer Link fehlt: ${link}`);
        continue;
      }
      const resolved = resolve(new URL(link, `https://studium.erikskopp.de${url}`).pathname);
      if (!resolved && !fileExists(new URL(link, `https://studium.erikskopp.de${url}`).pathname)) {
        problems.push(`${where}: interner Link führt ins Leere: ${link}`);
      }
    }
    const oldTargets = new Set(old.links.map((l) => normalize(l)));
    const nowTargets = new Set(
      now.links.map((l) => normalize(/^https?:\/\//.test(l) ? l : new URL(l, `https://studium.erikskopp.de${target.url}`).pathname)),
    );
    for (const link of oldTargets) {
      if (!/^https?:\/\//.test(link)) {
        const abs = new URL(link, `https://studium.erikskopp.de${url}`).pathname;
        const mapped = resolve(abs)?.url ?? abs;
        if (!nowTargets.has(abs) && !nowTargets.has(mapped) && !/\.(pdf|md)$/.test(abs)) notes.push(`${where}: Link nicht mehr auf der Seite: ${link}`);
        if (/\.pdf$/.test(abs) && !nowTargets.has(abs)) problems.push(`${where}: PDF-Link fehlt: ${link}`);
      }
    }

    const chromeWords = old.headings.filter((h) => CHROME.has(h.toLowerCase())).map((h) => h.toLowerCase());
    const lostWords = missing(removeOnce(old.words, chromeWords), now.words);
    if (lostWords.length) problems.push(`${where}: ${lostWords.length} Wörter fehlen, z. B. ${lostWords.slice(0, 12).join(', ')}`);
  }

  const lostPdfs = (baseline.files ?? []).filter((f) => !existsSync(join(dist, f)));
  for (const f of lostPdfs) problems.push(`Datei fehlt: ${f}`);

  console.log(`Seiten geprüft: ${checked} von ${Object.keys(baseline.pages).length} Einträgen, ${baseline.files?.length ?? 0} Dateien`);
  if (notes.length) console.log(`\nHinweise (${notes.length}):\n${notes.map((n) => `  - ${n}`).join('\n')}`);
  const dropped = problems.filter((p) => allowed.some((a) => p.includes(a)));
  const open = problems.filter((p) => !dropped.includes(p));
  if (dropped.length) console.log(`\nBewusst entfallen (${dropped.length}):\n${dropped.map((p) => `  - ${p}`).join('\n')}`);
  if (open.length) {
    console.log(`\nProbleme (${open.length}):\n${open.map((p) => `  - ${p}`).join('\n')}`);
    process.exit(1);
  }
  console.log('\nKein Inhalt fehlt.');
}

function listFiles(dist) {
  const files = [];
  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) {
        if (name === 'pagefind' || name === '_astro') continue;
        visit(path);
      } else if (/\.(pdf|png|jpe?g|svg|webp|gif|json)$/i.test(name) && !/^(android-chrome|favicon|apple-touch)/.test(name)) files.push(relative(dist, path));
    }
  };
  visit(dist);
  return files.sort();
}

const [mode, a, b] = process.argv.slice(2);
if (mode === 'snapshot' && a && b) {
  const pages = readSite(a);
  writeFileSync(b, JSON.stringify({ pages, files: listFiles(a) }));
  console.log(`${Object.keys(pages).length} Seiten festgehalten.`);
} else if (mode === 'compare' && a && b) {
  compare(a, b, process.argv[5]);
} else {
  console.error('Aufruf: inhalt-vergleich.mjs snapshot <dist> <datei> | compare <datei> <dist> [erlaubt.json]');
  process.exit(2);
}
