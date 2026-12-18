# Studium

Mitschriften, Übungen und Unterlagen zum Physikstudium (TU Ilmenau, Technische Physik). Die Seite liegt unter https://studium.erikskopp.de und ist mit Astro und dem Theme [AstroStudium](https://github.com/eskopp/AstroStudium) gebaut.

Das Grundpraktikum liegt separat in `Grundpraktikum-der-Physik-1`.

## Aufbau

- `src/content/docs/`: die Artikel, ein Ordner je Bereich und Modul, Startseite in `src/content/docs/index.mdx`. Artikel haben die kurze URL `/<modul>/<artikel>/`. Ein Modul hat Abschnitte aus den Ordnern `skript/`, `uebung/`, `hausaufgaben/` und `praktikum/`, es gibt nur die mit Inhalt
- `src/components/`: interaktive Widgets für einzelne Artikel (`Dichte.astro`, `Torsion.astro`) und die Karten für die Vorlesungsunterlagen (`Dokumente.astro`, `UnterlagenListe.astro`)
- `scripts/`: `skripte.mjs` erzeugt die Seiten zu den Vorlesungsunterlagen (siehe unten), die zwei JSON-Dateien daneben ordnen die Fächer und Dokumentarten zu
- `public/`: Dateien, die unverändert veröffentlicht werden (Favicon, Logo, `CNAME`, Bilder)
- `astro.config.mjs`: Konfiguration des Themes (Name, Logo, Bearbeiten-Link, Fußzeile), `redirects.json`: alte Adressen und ihre neuen Ziele
- `scripts/inhalt-vergleich.mjs`: vergleicht ein gebautes `dist/` mit einem früheren Stand und meldet fehlende Inhalte
- `.github/workflows/deploy.yml`: baut die Seite bei jedem Push auf `main` und veröffentlicht sie auf GitHub Pages

## Vorlesungsunterlagen aus eskopp/Skripte

Die Langfassungen, Lernskripte und Lernzettel kommen aus dem Repository [eskopp/Skripte](https://github.com/eskopp/Skripte) und werden hier nicht von Hand gepflegt. `scripts/skripte.mjs` liest dort die Ordner `<Fach>/Skripte/<Datum>-<Thema>`, bestimmt Datum, Titel (aus `\title` der Langfassung), Kurzbeschreibung (Zeile `% Kurzbeschreibung:` in `skript.tex`, sonst die Zusammenfassung) und Semester (aus dem Datum) und erzeugt daraus unter `src/content/docs/<modul>/unterlagen/` je eine Seite pro Vorlesung. Die PDFs landen in `public/skripte/`. Beides steht in `.gitignore`.

- Veröffentlicht wird nur ein Dokument, zu dem ein gebautes PDF neben der `.tex`-Datei liegt. Fehlt jedes PDF, bricht der Aufbau ab.
- In `scripts/skripte-faecher.json` steht, welcher Skripte-Ordner zu welchem Modul gehört. Ein neues Fach braucht dort eine Zeile und, falls es das Modul noch nicht gibt, eine `index.md` mit `bereich`. Ein unbekanntes Fach wird mit Warnung übersprungen.
- Handgeschriebene Artikel zur selben Stunde werden automatisch verlinkt, wenn ihr Titel `Vorlesung TT.MM.JJJJ` enthält.
- In der CI (`deploy.yml`) holt der Workflow das Skripte-Repository, baut die PDFs mit derselben LaTeX-Action wie dort und startet danach den Seitenaufbau. Er läuft bei jedem Push, per Hand und täglich um 4:17 Uhr (UTC), neue Skripte erscheinen also spätestens am nächsten Tag.

Lokal:

```bash
npm run skripte:bauen   # PDFs mit pdflatex in .cache/ bauen (dauert gut eine Minute) und Seiten erzeugen
npm run build:lokal     # Seite bauen mit den zuletzt gebauten PDFs
npm run dev             # Vorschau, nutzt ebenfalls die zuletzt gebauten PDFs
```

`SKRIPTE_DIR=<Ordner>` zeigt auf einen anderen Ort des Skripte-Repositories (Standard `../Skripte`). Ein einfaches `npm run build` braucht dort bereits gebaute PDFs, so wie in der CI.

## Lokal bauen

```bash
npm install
npm run dev      # Vorschau unter http://localhost:4321
npm run build    # fertige Seite in dist/
```

Die Suche gibt es nur in der gebauten Seite (`npm run build`, dann `npm run preview`).

## Theme aktualisieren

Das Theme ist per Git-Abhängigkeit eingebunden, die `.npmrc` erlaubt das mit `allow-git=all`. Der Stand steckt in `package-lock.json`.

```bash
npm update astrostudium
```
