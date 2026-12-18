---
title: "Lernzettel zur Vorlesung 15.12.2026"
description: "Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler."
weight: 3
---

- **Thema:** Kreisel, Stabilität freier Drehachsen und Elastizität
- **Fach:** Experimentalphysik 1
- **Dokument:** Lernzettel (Kurzfassung zum Wiederholen)
- **Vorlesung vom:** 15. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

**Legende.** Violett: vom Dozenten (**D**) oder in meiner Mitschrift (**M**) hervorgehoben. Blau: Merksätze und eigene Empfehlungen. Rot: Fehler. Orange: nicht gesichert. Herleitungen, Rechnungen und Aufgaben stehen im Lernskript („Lernskript zur Vorlesung vom 15. Dezember 2026“) und in der Langfassung.

## 1. Drei Bewegungen eines Kreisels

| Bewegung | Was bewegt sich? | Ursache | Beispiel |
|:---|:---|:---|:---|
| **Eigenrotation** $\omega$ | Körper dreht um die Figurenachse | Anwerfen, liefert $L$ | Fahrradrad |
| **Präzession** $\omega_P$ | Figurenachse wandert langsam um die Vertikale | äußeres Drehmoment $M\neq0$ (im Sinn der Vorlesung) | Rad in der Schlinge, Kinderkreisel, Erdachse |
| **Nutation** | Figurenachse nickt um die raumfeste Drehimpulsachse | Anstoß, *kein* Drehmoment nötig | Kreisel auf der Spitze, Farbscheibe |

> [!MERKE] Merke
> $\mathrm{d}\boldsymbol{L}/\mathrm{d}t=\boldsymbol{M}$: $\boldsymbol{L}$ ändert sich in Richtung von $\boldsymbol{M}$, nicht in Richtung der Kraft. Drehmomentfrei: $\boldsymbol{L}=\text{const}$. Kardanischer Kreisel: drehmomentfrei, die *resultierende* Kraft ist null, einzelne Kräfte (Schwerkraft, Lagerkräfte) wirken und heben sich auf. $\boldsymbol{L}\parallel\boldsymbol{\omega}$ nur auf Hauptachsen. Bei fester Achse gilt $L_{\mathrm{Achse}}=I_{\mathrm{Achse}}\omega$. Eulersche Gleichungen: $\mathbf{I}\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}=\boldsymbol{M}$, alle Größen im körperfesten System.

## 2. Schwerer Kreisel

> [!WICHTIG] Besonders wichtig
> **Präzessionskreisfrequenz:** $\displaystyle\omega_P=\frac{M}{L}=\frac{M}{I\omega}$ für waagerechte Figurenachse, geneigt $\displaystyle\omega_P=\frac{M}{I\omega\sin\alpha}=\frac{mgr}{I\omega}$ ($\sin\alpha\neq0$).\
> $M$ in $\mathrm{N\,m}$, $I$ in $\mathrm{kg\,m^2}$ um die *Figurenachse*, $\omega,\omega_P$ in $\mathrm{s^{-1}}$, $r$ Abstand Massenmittelpunkt zu Aufhängepunkt. **Gültig** für symmetrischen Kreisel, festen Aufhängepunkt, $\omega_P\ll\omega$. Schnelleres Drehen $\Rightarrow$ langsamere Präzession.
>
> **Herkunft der Hervorhebung:** D: gerahmte Formel auf Folie 77, Klammer an der Tafel, Bedingung ausdrücklich gesagt <span class="zeit">[Aufn. 0:28]</span>. M: Randnotiz, Rahmen um die Bemerkung.

## 3. Stabilität freier Drehachsen ($\boldsymbol{M}=\boldsymbol{0}$, $I_a<I_b<I_c$)

> [!WICHTIG] Besonders wichtig
> $\displaystyle A=\frac{I_b-I_c}{I_a},\; B=\frac{I_a-I_c}{I_b},\; C=\frac{I_a-I_b}{I_c}$, alle $\le0$, dimensionslos. Damit $\dot\omega_a=A\omega_b\omega_c$, $\dot\omega_b=-B\omega_a\omega_c$, $\dot\omega_c=C\omega_a\omega_b$. Also $AB,BC,AC\ge0$.
>
> **Herkunft der Hervorhebung:** D: Rahmen an der Tafel um die Definitionen.

| Drehung nahe der Achse mit | Gleichung der Störung | Ergebnis |
|:---|:---|:---|
| $I_a$ (kleinstes) | $\ddot\omega_b+BC\,\omega_a^2\,\omega_b=0$ | Schwingung, $\sqrt{BC}\,\left\vert \omega_a\right\vert $: **stabil** |
| $I_b$ (mittleres) | $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$ | $\lambda=\sqrt{AC}\,\left\vert \omega_b\right\vert $: **instabil**. Mit $\omega_c(0)=0$ und kleinem $\omega_a(0)$ ist $\omega_a=\omega_a(0)\cosh\lambda t$ |
| $I_c$ (größtes) | $\ddot\omega_a+AB\,\omega_c^2\,\omega_a=0$ | Schwingung, $\sqrt{AB}\,\left\vert \omega_c\right\vert $: **stabil** |

> [!MERKE] Merke
> Stabil: kleinstes und größtes Trägheitsmoment. Instabil: das mittlere. Die Rechnung gilt für *kleine* Störungen ($\omega_b\omega_c\approx0$, linearisiert). Ideal (ohne Reibung): $\boldsymbol{L}$ und Energie erhalten, der Körper schlägt typischerweise periodisch um und stellt sich *nicht* auf die $a$-Achse ein. Mit Energieverlust bei erhaltenem $\boldsymbol{L}$: Ziel ist die Achse mit dem *größten* $I$. $A$, $B$, $C$ sind Zahlen, keine Achsen.

## 4. Kreisel unter Zwang und Erde

**Gefesselter Kreisel:** Achse $B$ fest an die drehende Plattform gebunden. Die Kreiselachse stellt sich zur Plattformachse ein, Endlage: $\boldsymbol{\omega}$, $\boldsymbol{L}$ und $B$-Achse komplanar. Idealisiert zeigt der Kreiselkompass zum geographischen Norden (technisch: Meridianrichtung, mit Dämpfung und Schwerkraftkopplung).

> [!WICHTIG] Besonders wichtig
> **Äquatorwulst:** Die Präzession der Erdachse setzt einen Äquatorwulst voraus. Bei einer idealen Kugel heben sich die Drehmomente auf, es gäbe keine Präzession.
>
> **Herkunft der Hervorhebung:** D: ausdrückliche Aussage <span class="zeit">[Aufn. 1:10]</span>, Transkript teilweise verstümmelt.

Platonisches Jahr $25\,850$ Jahre (Folie), $\omega_P/\omega\approx10^{-7}$. Sonne und Mond tragen bei (Mond etwa $2{,}2$-fach: $34{,}46''$ und $15{,}95''$ pro Jahr, Williams 1994). Nutation der Erdachse: Hauptanteil $18{,}6$ Jahre. Das Drehmoment ist über das Jahr nicht konstant: Das von der *Sonne* ausgeübte Drehmoment auf die Erdachse ist an den Äquinoktien (21. März, 23. September) null und an den Solstitien nicht. Der Beitrag des Mondes folgt dem nicht.

## 5. Elastizität

> [!WICHTIG] Besonders wichtig
> **Hookesches Gesetz:** $\displaystyle\frac FA=\sigma=E\,\varepsilon=E\,\frac{\Delta L}{L}$. $F$ *senkrecht* zur Fläche $A$. $\sigma,E$ in $\mathrm{N/m^2}$, $\varepsilon$ dimensionslos. Gilt für einachsige Spannung im Proportionalitätsbereich.
>
> **Herkunft der Hervorhebung:** D: gerahmte Formel auf Folie 3, Hinweis zur senkrechten Kraft <span class="zeit">[Aufn. 1:19]</span>. M: blauer Rahmen um $F/A$.

> [!WICHTIG] Besonders wichtig
> **Kompressibilität:** $\displaystyle\kappa=\frac1K=\frac{3}{E}(1-2\mu)$, $K=-\dfrac{\Delta p}{\Delta V/V}$, $\mu=-\dfrac{\Delta D/D}{\Delta L/L}$. $\kappa$ in $\mathrm{m^2/N}$. Isotrop, kleine Verformung, $-1<\mu<\tfrac12$.
>
> **Herkunft der Hervorhebung:** M: blauer Rahmen um die Gleichung, „Definitionen vervollständigen“. Vom Dozenten nicht hervorgehoben.

> [!WICHTIG] Besonders wichtig
> **Scherung:** $\displaystyle\tau=\frac FA=G\,\alpha$, $F$ *tangential* zur Fläche, $\alpha$ Scherwinkel in rad, $\tau,G$ in $\mathrm{N/m^2}$. Gültig für kleine Scherwinkel ($\tan\alpha\approx\alpha$) und linear-elastisches Material.
>
> **Herkunft der Hervorhebung:** M: blaue Ellipse um den Abschnitt. D: Hinweis, dass die Kraft tangential angreift <span class="zeit">[Aufn. 1:23]</span>.

Beziehungen (isotrop): $G=\dfrac{E}{2(1+\mu)}$, $K=\dfrac{E}{3(1-2\mu)}$. Proportionalitätsgrenze $\to$ Elastizitätsgrenze $\to$ Fließgrenze (danach plastisch). Federmodell: $k=EA/L$. Bei den üblichen Materialien $\mu>0$ (Querkontraktion), auxetische Materialien haben $\mu<0$.

## 6. Typische Fehler

> [!ACHTUNG] Typische Fehler
> - Tafel: „$\boldsymbol{M}\parallel\boldsymbol{L}$“ ist falsch, es gilt $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}\perp\boldsymbol{L}$. Links steht $\left|\mathrm{d}\boldsymbol{L}/\mathrm{d}t\right|$, der Betrag $L$ bleibt konstant.
>
> - $I$ in $\omega_P=M/(I\omega)$ ist das Trägheitsmoment um die *Figurenachse*. Die Form $M/(I\omega)$ gilt nur für waagerechte Achse.
>
> - Nutation (kein Drehmoment, um $\boldsymbol{L}$) nicht mit Präzession (Drehmoment, um die Vertikale) verwechseln.
>
> - Zugspannung: Kraft *senkrecht*. Schubspannung: Kraft *tangential*.
>
> - Mittlere Achse = mittleres Trägheitsmoment. Hookesches Gesetz nur im Proportionalitätsbereich.

## 7. Wissensfragen

| Frage | Antwort |
|:---|:---|
| Warum fällt das drehende Rad nicht? | $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t\perp\boldsymbol{L}$: $\boldsymbol{L}$ dreht seitlich weg, die Achse präzediert. |
| Wie ändert sich $\omega_P$ bei doppelter Drehzahl? | Sie halbiert sich ($\omega_P\propto1/\omega$). |
| Welche Achse ist instabil, warum? | Die mittlere: $\ddot\omega_a-AC\omega_b^2\omega_a=0$, Exponentialfunktion. |
| Was bedeutet „nahezu gleich $b$-Achse“? | $\omega_b$ groß, $\omega_a,\omega_c$ klein, Produkte vernachlässigt. |
| Wo steht der Kreiselkompass nach dem Einstellen? | Achse parallel zur Plattformachse (Erde: Nord, Meridian). |
| Warum präzediert die Erdachse? | Drehmoment von Sonne und Mond auf den geneigten Äquatorwulst. |
| Zugspannung gegen Schubspannung? | $\sigma=F_\perp/A$, $\tau=F_\parallel/A$. |
| Wie lautet $K$ in $E$ und $\mu$? | $K=E/\bigl(3(1-2\mu)\bigr)$, $\kappa=1/K$. |

> [!WICHTIG] Besonders wichtig
> **Klausur:** 120 Minuten, nicht 90. Es gibt immer *genau eine* „Wir wissen was“-Aufgabe (auswendig Gelerntes), sie soll man „auf jeden Fall machen“. Die übrigen Aufgaben liegen auf dem Niveau der Übungsaufgaben.
>
> **Herkunft der Hervorhebung:** D: ausdrückliche Aussagen in der Aufnahme <span class="zeit">[Aufn. 1:26]</span> bis <span class="zeit">[Aufn. 1:27]</span>.

> [!UNSICHER] Noch nicht sicher
> Termin (5. März 2027) und Zahl der Aufgaben sind *nicht gesichert* (Transkript verstümmelt). Der Dozent nannte keine Themen ausdrücklich „prüfungsrelevant“.
