// Erzeugt die Seiten zu den Vorlesungsunterlagen aus dem Repository eskopp/Skripte.
// Aufruf: node scripts/skripte.mjs [--build]
//   SKRIPTE_DIR   Ordner mit dem Skripte-Repository (Standard: ../Skripte)
//   --build       baut die PDFs lokal mit pdflatex in einer Kopie unter .cache/ (in der CI baut der Workflow sie vorher)
//   --cache       nimmt die zuletzt mit --build gebaute Kopie unter .cache/, ohne neu zu bauen
// Es werden nur Dokumente veröffentlicht, zu denen ein gebautes PDF neben der .tex-Datei liegt.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = join(root, 'src/content/docs');
const publicDir = join(root, 'public/skripte');
const faecher = JSON.parse(readFileSync(join(root, 'scripts/skripte-faecher.json'), 'utf8'));
const kinds = JSON.parse(readFileSync(join(root, 'scripts/skripte-dokumente.json'), 'utf8'));

const log = (message) => console.log(`[skripte] ${message}`);
const warn = (message) => console.warn(process.env.GITHUB_ACTIONS ? `::warning::${message}` : `[skripte] Warnung: ${message}`);

function findSource() {
  const dir = resolve(process.env.SKRIPTE_DIR ?? join(root, '../Skripte'));
  if (!existsSync(join(dir, 'README.md'))) {
    throw new Error(`Das Skripte-Repository fehlt unter ${dir}. Mit SKRIPTE_DIR=<Ordner> angeben oder nach ../Skripte klonen.`);
  }
  return dir;
}

function buildLocally(source) {
  const copy = join(root, '.cache/skripte-build');
  rmSync(copy, { recursive: true, force: true });
  cpSync(source, copy, { recursive: true, filter: (path) => !path.split('/').includes('.git') });
  for (const lecture of lectures(copy)) {
    for (const kind of Object.keys(kinds)) {
      const dir = lecture.dirs[kind];
      if (!dir || !existsSync(join(dir, `${kind}.tex`))) continue;
      log(`baue ${dir.slice(copy.length + 1)}`);
      try {
        for (let run = 0; run < 3; run++) {
          execFileSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', `${kind}.tex`], { cwd: dir, stdio: 'ignore' });
        }
      } catch {
        warn(`${dir.slice(copy.length + 1)} lässt sich nicht bauen und wird nicht veröffentlicht.`);
      }
    }
  }
  return copy;
}

// Eine Vorlesung ist ein Ordner <Fach>/Skripte/<Datum>-<Thema>. Lernskript und Lernzettel liegen unter demselben Namen.
function lectures(source) {
  const result = [];
  for (const fach of readdirSync(source, { withFileTypes: true })) {
    if (!fach.isDirectory() || !existsSync(join(source, fach.name, 'Skripte'))) continue;
    for (const entry of readdirSync(join(source, fach.name, 'Skripte'), { withFileTypes: true })) {
      const match = entry.isDirectory() && entry.name.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
      if (!match) continue;
      const dirs = {};
      for (const [kind, info] of Object.entries(kinds)) dirs[kind] = join(source, fach.name, info.ordner, entry.name);
      result.push({ fach: fach.name, folder: entry.name, date: `${match[1]}-${match[2]}-${match[3]}`, dirs });
    }
  }
  return result.sort((a, b) => a.date.localeCompare(b.date) || a.folder.localeCompare(b.folder));
}

const subscripts = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };

// Macht aus dem LaTeX-Text eines Titels oder einer Zusammenfassung lesbaren Text. Bleibt etwas Unbekanntes übrig, ist das Ergebnis null.
function plain(tex) {
  let text = tex
    .replace(/%.*$/gm, '')
    .replace(/\\noindent/g, '')
    .replace(/\s*\(\s*Kapitel~\\ref\{[^}]*\}\s*\)/g, '')
    .replace(/\\enquote\{([^}]*)\}/g, '„$1“')
    .replace(/\\(?:chem|textbf|emph|textit)\{([^}]*)\}/g, '$1')
    .replace(/_\{?(\d)\}?/g, (_, digit) => subscripts[digit])
    .replace(/\\,/g, ' ')
    .replace(/~/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return /\\[a-zA-Z]/.test(text) || /[{}$]/.test(text) ? null : text;
}

function readTitle(skriptTex) {
  const match = skriptTex.match(/\\title\{([\s\S]*?)\}\s*\n\s*\\author/);
  if (!match) return null;
  const lines = match[1].split(/\\\\(?:\[[^\]]*\])?/);
  return plain(lines.at(-1));
}

const skip = /^(Das Skript|Grundlage|Wo |Alle Rechnungen|Zahlenwerte|Mehrere|Die Aufnahme)/;

function readDescription(skriptTex) {
  const short = skriptTex.match(/^% Kurzbeschreibung: (.+)$/m)?.[1];
  if (short) return short.trim();
  const match = skriptTex.match(/\\begin\{abstract\}([\s\S]*?)\\end\{abstract\}/);
  if (!match) return null;
  const sentences = match[1]
    .replace(/\n/g, ' ')
    .split(/(?<=[a-zäöüß)])\.\s+(?=[A-ZÄÖÜ])/)
    .map((sentence) => plain(sentence.replace(/\.$/, '')))
    .filter((sentence) => sentence && !skip.test(sentence));
  const chosen = [];
  for (const sentence of sentences) {
    if ([...chosen, sentence].join('. ').length > 300 && chosen.length > 0) break;
    chosen.push(sentence);
  }
  return chosen.length ? `${chosen.join('. ')}.` : null;
}

// Bei Vorträgen steht der Vortragende im Titelblock der Langfassung ("Gehalten von", optional "Fachgebiet").
function readSpeaker(skriptTex) {
  const row = (label) => skriptTex.match(new RegExp(`${label}:\\s*&\\s*([^\\\\]+)\\\\\\\\`))?.[1];
  const name = row('Gehalten von');
  if (!name) return null;
  const field = row('Fachgebiet');
  return plain(field ? `${name}, Fachgebiet ${field}` : name);
}

function semester(date) {
  const [year, month] = date.split('-').map(Number);
  const short = (value) => String(value % 100).padStart(2, '0');
  return month >= 10 ? `WS ${short(year)}/${short(year + 1)}` : month <= 3 ? `WS ${short(year - 1)}/${short(year)}` : `SS ${short(year)}`;
}

const weekdays = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const germanDate = (date) => date.split('-').reverse().join('.');

function pageCount(pdf) {
  try {
    return Number(execFileSync('pdfinfo', [pdf], { encoding: 'utf8' }).match(/^Pages:\s+(\d+)/m)?.[1]) || null;
  } catch {
    return null;
  }
}

// Artikel tief in einem Modul haben die kurze URL /<modul>/<artikel>/ (so wie das Theme sie bildet), Serien wie uebung/01 behalten den Pfad.
const seriesFolders = ['uebung', 'hausaufgaben', 'praktikum', 'unterlagen'];
function articleUrl(folderUrl, name) {
  const [modul, ...rest] = folderUrl.split('/').filter(Boolean);
  return rest.length >= 1 && !seriesFolders.includes(rest[0]) ? `/${modul}/${name}/` : `${folderUrl}${name}/`;
}

// Handgeschriebene Artikel zur selben Vorlesung finden, ohne eine Zuordnung zu pflegen: Titel "Vorlesung TT.MM.JJJJ: ..."
function articlesFor(modul, date) {
  const found = [];
  const walk = (dir, url) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (entry.name !== 'unterlagen') walk(join(dir, entry.name), `${url}${entry.name}/`);
      } else if (/\.mdx?$/.test(entry.name)) {
        const title = readFileSync(join(dir, entry.name), 'utf8').match(/^title:\s*"?(.*?)"?\s*$/m)?.[1];
        if (title && title.includes(`Vorlesung ${germanDate(date)}`)) {
          found.push({ title, href: entry.name.startsWith('index.') ? url : articleUrl(url, entry.name.replace(/\.mdx?$/, '')) });
        }
      }
    }
  };
  walk(join(docsDir, modul), `/${modul}/`);
  return found;
}

const q = (value) => JSON.stringify(value);

function lecturePage({ lecture, fach, title, description, documents, articles, speaker, weight }) {
  const heading = `${fach.art} ${germanDate(lecture.date)}: ${title}`;
  const weekday = weekdays[new Date(`${lecture.date}T12:00:00Z`).getUTCDay()];
  return `---
title: ${q(heading)}
description: ${q(description)}
weight: ${weight}
datum: ${lecture.date}
tiles: false
---
import Dokumente from '../../../../components/Dokumente.astro';

<Dokumente
  datum={${q(`${weekday}, ${germanDate(lecture.date)}`)}}
  modul={${q(fach.name)}}
  semester={${q(semester(lecture.date))}}
  art={${q(fach.art)}}
  vortragende={${q(fach.art === 'Vortrag' ? speaker : null)}}
  dokumente={${JSON.stringify(documents)}}
  artikel={${JSON.stringify(articles)}}
/>

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.
`;
}

function indexPage(fach, entries) {
  const noun = fach.art === 'Vortrag' ? 'Vorträge' : 'Vorlesungen';
  return `---
title: "Unterlagen"
description: ${q(`Langfassung, Lernskript und Lernzettel zu allen ${noun} als PDF.`)}
weight: 5
tiles: false
---
import UnterlagenListe from '../../../../components/UnterlagenListe.astro';

Zu jedem Eintrag gibt es drei Dokumente. Die **Langfassung** arbeitet die Stunde vollständig nach. Das **Lernskript** erklärt den Stoff zum Lernen, mit Übungen und Lösungen. Der **Lernzettel** fasst alles auf wenigen Seiten für die letzten Tage vor der Klausur zusammen. Die Einträge sind nach Datum sortiert, der älteste steht oben.

<UnterlagenListe eintraege={${JSON.stringify(entries)}} />

Die Quelltexte liegen im Repository [eskopp/Skripte](https://github.com/eskopp/Skripte). Die PDFs werden bei jedem Aufbau der Seite neu gebaut, deshalb zeigen sie immer den aktuellen Stand.
`;
}

function main() {
  let source = process.argv.includes('--cache') ? join(root, '.cache/skripte-build') : findSource();
  if (process.argv.includes('--build')) source = buildLocally(source);
  if (!existsSync(source)) throw new Error('Die Kopie unter .cache/ fehlt. Zuerst npm run skripte:bauen ausführen.');

  for (const fach of Object.keys(faecher)) {
    rmSync(join(docsDir, faecher[fach].modul, 'unterlagen'), { recursive: true, force: true });
  }
  rmSync(publicDir, { recursive: true, force: true });

  const byFach = new Map();
  const missing = [];
  for (const lecture of lectures(source)) {
    const fach = faecher[lecture.fach];
    if (!fach) {
      warn(`Das Fach ${lecture.fach} steht nicht in scripts/skripte-faecher.json, die Unterlagen werden nicht veröffentlicht.`);
      continue;
    }
    const documents = [];
    for (const [kind, info] of Object.entries(kinds)) {
      const pdf = join(lecture.dirs[kind], `${kind}.pdf`);
      if (!existsSync(pdf)) {
        missing.push(`${lecture.fach}/${info.ordner}/${lecture.folder}`);
        continue;
      }
      const target = join(publicDir, fach.modul, lecture.folder.toLowerCase(), `${kind}.pdf`);
      mkdirSync(dirname(target), { recursive: true });
      cpSync(pdf, target);
      documents.push({
        art: kind,
        href: `/skripte/${fach.modul}/${lecture.folder.toLowerCase()}/${kind}.pdf`,
        datei: `${fach.modul}-${lecture.folder.toLowerCase()}-${kind}.pdf`,
        seiten: pageCount(pdf),
        kb: Math.round(statSync(pdf).size / 1024),
      });
    }
    if (documents.length === 0) continue;
    const texts = readFileSync(join(lecture.dirs.skript, 'skript.tex'), 'utf8');
    const title = readTitle(texts) ?? lecture.folder.slice(11).replace(/-/g, ' ');
    const description = readDescription(texts) ?? `${fach.art} vom ${germanDate(lecture.date)}.`;
    if (!byFach.has(lecture.fach)) byFach.set(lecture.fach, []);
    byFach.get(lecture.fach).push({ lecture, fach, title, description, documents, speaker: readSpeaker(texts), articles: articlesFor(fach.modul, lecture.date) });
  }

  if (missing.length > 0 && byFach.size > 0) {
    warn(`Kein gebautes PDF, nicht veröffentlicht: ${missing.join(', ')}`);
  }
  if (byFach.size === 0) {
    throw new Error(`Unter ${source} liegt kein gebautes PDF. Lokal: npm run build:lokal. In der CI baut der Workflow die PDFs vor dem Aufruf.`);
  }

  for (const [name, items] of byFach) {
    const fach = faecher[name];
    const base = join(docsDir, fach.modul, 'unterlagen');
    mkdirSync(base, { recursive: true });
    const entries = items.map((item, index) => {
      const slug = item.lecture.folder.toLowerCase();
      const weight = index + 1;
      writeFileSync(join(base, `${slug}.mdx`), lecturePage({ ...item, weight }));
      return {
        href: `/${fach.modul}/unterlagen/${slug}/`,
        datum: germanDate(item.lecture.date),
        titel: item.title,
        beschreibung: item.description,
        dokumente: item.documents,
      };
    });
    writeFileSync(join(base, 'index.mdx'), indexPage(fach, entries));
    log(`${fach.modul}: ${entries.length} Einträge`);
  }
}

main();
