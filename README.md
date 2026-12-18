# Studium

Mitschriften, Übungen und Unterlagen zum Physikstudium (TU Ilmenau, Technische Physik). Die Seite liegt unter https://studium.erikskopp.de und ist mit Astro und dem Theme [AstroStudium](https://github.com/eskopp/AstroStudium) gebaut.

Das Grundpraktikum liegt separat in `Grundpraktikum-der-Physik-1`.

## Aufbau

- `src/content/docs/`: die Artikel, ein Ordner je Bereich und Modul, Startseite in `src/content/docs/index.mdx`. Artikel haben die kurze URL `/<modul>/<artikel>/`. Ein Modul hat Abschnitte aus den Ordnern `skript/`, `uebung/`, `hausaufgaben/` und `praktikum/`, es gibt nur die mit Inhalt
- `src/components/`: interaktive Widgets für einzelne Artikel (`Dichte.astro`, `Torsion.astro` und die Applets)
- `scripts/`: `inhalt-vergleich.mjs` vergleicht ein gebautes `dist/` mit einem früheren Stand und meldet fehlende Inhalte
- `public/`: Dateien, die unverändert veröffentlicht werden (Favicon, Logo, `CNAME`, Bilder)
- `astro.config.mjs`: Konfiguration des Themes (Name, Logo, Bearbeiten-Link, Fußzeile), `redirects.json`: alte Adressen und ihre neuen Ziele
- `.github/workflows/deploy.yml`: baut die Seite bei jedem Pull Request und bei jedem Push auf `main` und veröffentlicht sie von `main` auf GitHub Pages. Es braucht nur Node, kein LaTeX

## Vorlesungsunterlagen

Zu jeder Vorlesung und jedem Vortrag gibt es drei Seiten, die direkt im Browser gelesen werden: Langfassung, Lernskript und Lernzettel. Sie liegen als Markdown in `src/content/docs/<modul>/unterlagen/<datum>-<thema>/` (eine `index.md` für die Stunde und `langfassung.md`, `lernskript.md`, `lernzettel.md`), die Fotos und Zeichnungen in `public/abbildungen/<modul>/<datum>-<thema>/`. Die Seiten sind von Hand gepflegte Inhalte wie alle anderen Artikel. Das Repository `eskopp/Skripte` mit den druckbaren LaTeX-Fassungen ist unabhängig davon, es gibt keine Verbindung beim Bauen.

Zeitstempel der Aufnahme stehen als `<span class="zeit">[Aufn. 0:19]</span>`, Hervorhebungen als Kästen (`> [!WICHTIG]`, `> [!MERKE]`, `> [!UNSICHER]`, `> [!ERGAENZUNG]`, `> [!ACHTUNG]`, `> [!SELBSTTEST]`, `> [!VERTIEFUNG]`). Abbildungen sind `<figure>` mit `<img>` und `<figcaption>`. Die Fotos von Folien und Tafeln gehören dem Dozenten, die Seiten stellen sie nur zum Nacharbeiten bereit.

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
