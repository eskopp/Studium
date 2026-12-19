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

Zu jeder Vorlesung und jedem Vortrag gibt es genau eine Seite, die vollständige Langfassung, direkt im Browser lesbar. Sie liegt als Markdown unter `src/content/docs/<modul>/unterlagen/<datum>-<thema>.md` (Titel, Beschreibung und `datum:` im Frontmatter, danach die Metadaten, Kapitel und am Ende das Kapitel mit den weiteren Übungen, Selbsttests, Wissensfragen und Rechenbeispielen). Die Fotos und Zeichnungen liegen in `public/abbildungen/<modul>/<datum>-<thema>/`. Lernskripte und Lernzettel gibt es auf der Website nicht, ihre eigenen Inhalte stehen im letzten Kapitel der Langfassung. Das Repository `eskopp/Skripte` pflegt alle drei Varianten als LaTeX und PDF und ist unabhängig von dieser Seite, es gibt keine Verbindung beim Bauen.

Zeitstempel der Aufnahme stehen als `<span class="zeit">[Aufn. 0:19]</span>`, Hervorhebungen als Kästen (`> [!WICHTIG]`, `> [!MERKE]`, `> [!UNSICHER]`, `> [!ERGAENZUNG]`, `> [!ACHTUNG]`, `> [!SELBSTTEST]`, `> [!VERTIEFUNG]`). Abbildungen sind `<figure>` mit `<img>` und `<figcaption>`. Die Fotos von Folien und Tafeln gehören dem Dozenten, die Seiten stellen sie nur zum Nacharbeiten bereit. Die alten Adressen der Lernskripte, Lernzettel und PDFs leiten in `redirects.json` auf die Langfassung um.

## Applets: kleine hier, große im Applets-Portal

Kleine didaktische Applets stehen direkt in den Artikeln. Neue Applets sind TypeScript-Module `src/applets/<name>.applet.ts` mit einer Funktion `mount(root)`. Man bettet sie in jeder Markdown-Seite mit `<div data-applet="<name>"><noscript>…</noscript></div>` ein, `src/applets/loader.ts` lädt sie bei Bedarf. Gemeinsame Bausteine (`slider`, `choice`, `el`, `fitCanvas`, Farben) stehen in `src/applets/lib.ts`, die Stile in `applet.css` (Präfix `sa-`). Die reine Mathematik liegt daneben in `*-math.ts` und hat Tests (`npm test`, `node:test`, die Tests importieren mit der Endung `.ts`, Module, die Tests laden, müssen untereinander ebenfalls mit `.ts` importieren). Die älteren Applets sind Astro-Komponenten in `src/components/`. Kein Rust und kein WebAssembly. Große, eigenständige Simulationen (Kreisel, kardanisch aufgehängter Kreisel, Mehrkörperprobleme, numerische Differentialgleichungen, Quanten, 3D-Orbitale, Moleküldynamik) liegen im eigenständigen Repository [eskopp/Applets](https://github.com/eskopp/Applets) unter https://applets.erikskopp.de. Beide Projekte sind unabhängig, es gibt keine Build-Abhängigkeit. Sie verlinken sich gegenseitig mit absoluten HTTPS-Links direkt auf die passende Seite, nur auf Seiten, die es gibt.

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

### Vorhandene kleine Applets

- Mathematik: Winkelfunktionen und Orbitalformen, komplexe Zahlen (Polarform), Venn-Diagramme, injektiv und surjektiv, Verkettung, Potenzen in Eulerform, n-te Wurzeln.
- Physik: Kräfteaddition, Gauß- und Poisson-Verteilung, Fehlerfortpflanzung, Flächensatz, Haft- und Gleitreibung, hydrostatischer Druck, Hookesches Gesetz mit Querkontraktion, dazu die Komponenten Bahn, Pendel, Stoß, Wurf, Dichte und Torsion.
- Chemie: Bohrsches Atommodell, Wasserstoffserien, Rotations-Schwingungs-Spektrum, Wasserhärte, Oxidationsstufen des Schwefels, Energieprofil mit Katalysator.

Zu jedem großen Applet im Portal gibt es im passenden Artikel oder in der passenden Vorlesungsseite einen Kasten `> [!TIP] Mehr dazu in der großen Simulation` mit absolutem Link. Vor dem Merge die Ziele mit `curl` prüfen (müssen 200 liefern).
