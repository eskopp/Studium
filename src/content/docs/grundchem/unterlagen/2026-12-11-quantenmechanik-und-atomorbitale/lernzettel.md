---
title: "Lernzettel zur Vorlesung 11.12.2026"
description: "Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler."
weight: 3
---

- **Thema:** Quantenmechanik, Atomorbitale und stehende Wellen
- **Fach:** Grundlagen der Chemie
- **Dokument:** Lernzettel (Kurzfassung zum Wiederholen)
- **Vorlesung vom:** 11. Dezember 2026
- **Gehalten von:** Prof. Scharff
- **Semester:** Wintersemester 2026/27

**Legende.** Violett: vom Dozenten (**D**) oder in meiner Mitschrift (**M**) hervorgehoben. Blau: Merksätze. Rot: Fehler, auch Fehler an der Tafel. Orange: nicht gesichert. „Prüfungsfrage“ und „wissen“ stehen nur dort, wo der Dozent es so gesagt hat. Herleitungen, Rechnungen und Aufgaben stehen im Lernskript und in der Langfassung zur Vorlesung vom 11. Dezember 2026.

## 1. Dualismus, Schrödinger-Gleichung, Dichte

> [!WICHTIG] Besonders wichtig
> **Das Elektron zeigt einen Welle-Teilchen-Dualismus:** weder Teilchen noch Welle, mit Eigenschaften von beiden. Verbindung: $\lambda=h/p\approx h/(m\,v)$ ($v\ll c$), $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$. Quantelung der Bohrschen Bahnen: Es passt ein ganzzahliges Vielfaches der Wellenlänge auf die Bahn (stehende Welle).
>
> **Herkunft der Hervorhebung:** D: roter Rahmen; <span class="zeit">[Aufn. 0:26]</span> „Ganz wichtig, das muss man natürlich wissen“. M: in Rot mit Kreuz im Kreis.

> [!WICHTIG] Besonders wichtig
> $\displaystyle\frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}+\frac{\partial^2\psi}{\partial z^2}+\frac{8\pi^2 m}{h^2}(E-V)\psi=0$ ($x,y,z$ in $\mathrm m$, $\psi$ Wellenfunktion, $m$ Masse, $E$ Gesamtenergie, $V$ potenzielle Energie in $\mathrm J$). Gleichwertig $\hat H\psi=E\psi$. Stationär, nichtrelativistisch. Im Wasserstoffproblem sind die *gebundenen* Zustände ($E<0$) gequantelt, $E_n=-13{,}6\,\mathrm{eV}/n^2$.
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 0:29]</span> „unbedingt auswendig wissen“, an der Tafel ohne Rahmen. M: abgeschrieben, nicht markiert.

> [!WICHTIG] Besonders wichtig
> **Bornsche Deutung:** $\mathrm{d}P\propto\left|\psi\right|^2\mathrm{d}\tau$ ($\mathrm{d}\tau=\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z$). $\left|\psi\right|^2$ ist die Aufenthaltswahrscheinlichkeitsdichte, nie negativ.
>
> **Herkunft der Hervorhebung:** D: roter Rahmen, <span class="zeit">[Aufn. 0:37]</span> „ganz wichtige Geschichte für uns Chemiker“ (keine Prüfungsaussage). M: roter Rahmen, Kreuz im Kreis, „Wichtig“.

| Größe | Zeichen | Einheit | Bedeutung |
|:---|:---|:---|:---|
| Wellenfunktion | $\psi(\mathbf r)$ | $\mathrm m^{-3/2}$ | reelle $\psi$ kann negativ sein (allgemein komplexwertig), keine Wahrscheinlichkeit |
| Dichte | $\left\vert \psi\right\vert ^2$ | $\mathrm m^{-3}$ | Wahrscheinlichkeit je Volumen, $\ge0$ |
| Wahrscheinlichkeit | $P=\int_V\left\vert \psi\right\vert ^2\mathrm{d}\tau$ | ohne | zwischen 0 und 1; $\int\left\vert \psi\right\vert ^2\mathrm{d}\tau=1$ nur für gebundene Zustände |
| Radiale Verteilung | $D(r)=r^2R(r)^2$ | $\mathrm m^{-1}$ | je Abstand $r$; 1s: Maximum von $D$ bei $a_0=0{,}0529\,\mathrm{nm}$, von $\left\vert \psi\right\vert ^2$ am Kern |

Kontur: Es gibt keine 100-Prozent-Kontur (das Orbital reicht unendlich weit), man zeichnet z. B. $97\,\%$ ($1s$: $3{,}49\,a_0=0{,}185\,\mathrm{nm}$). Die Punktwolke zeigt *ein* Elektron. $\psi$ wird nie null, außer auf den Knotenflächen.

> [!UNSICHER] Noch nicht sicher
> *Nicht gesichert:* Ob das rote Kreuz bei <span class="zeit">[Aufn. 1:09]</span> bis <span class="zeit">[Aufn. 1:10]</span> („ganz fundamentale Geschichte, die man wissen muss“) zur Aussage „Punktdichte entspricht der Aufenthaltswahrscheinlichkeit“ gehört (Transkript verstümmelt, nicht an der Tafel). Die Aussage ist fachlich richtig. Die Mücke an der Laterne ist nur ein Bild, das Elektron hat im Orbital keinen scharfen Ort.

## 2. Produktansatz und Quantenzahlen

$\psi_{nlm}=R_{nl}(r)\cdot Y_l^m(\theta,\varphi)$, $Y=\Theta\cdot\Phi$. Radialteil: Größe (gehört zu $n$). Winkelteil: Form und Ausrichtung, trigonometrische Funktionen.

> [!ACHTUNG] Typische Fehler
> Tafelfehler: „$R(r)=$ Abstand“ (der Abstand ist $r$, $R(r)$ ist eine Funktion) und „$\Theta-\Phi$“ (es gehört ein *Produkt* dazwischen). Hinter $n$ stand „Anzahl der Knotenflächen“: falsch, gesamt $n-1$.

> [!WICHTIG] Besonders wichtig
> $n=1,2,3,\dots$ (Hauptquantenzahl, Größe), $l=0,\dots,n-1$ (Nebenquantenzahl, Form), $m=-l,\dots,+l$ (Magnetquantenzahl, Ausrichtung). Je $l$ gibt es $2l+1$ Orbitale (s 1, p 3, d 5, f 7), je $n$ gibt es $n^2$.
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 0:47]</span> „müssten Sie schon auch wissen“, Tabelle ohne Rahmen. M: Kreuz im Kreis, in der Zeile $n=2$, $l=1$ die Werte $-1,0,+1$ gelb.

> [!MERKE] Merke
> $\left|\mathbf L\right|=\sqrt{l(l+1)}\,\hbar$ gilt für alle Orbitale zu $l$ (auch $p_x$, $p_y$). $L_z=m\hbar$ ist scharf bei den komplexen $Y_l^m$ und bei allen reellen Orbitalen mit $m=0$ (s, $p_z$, $d_{z^2}$), nicht bei $p_x$, $p_y$. Spin $m_s=\pm\frac12$ wurde beobachtet, Pauli: höchstens zwei Elektronen je Orbital, $2n^2$ je Schale. Bohrsche Bedingung $m\,v\,r=n\hbar$ ist Modell mit Kreisbahnen, in der Quantenmechanik ist $\left|\mathbf L\right|$ im Grundzustand null.

## 3. Formen, Vorzeichen, Knoten

> [!WICHTIG] Besonders wichtig
> **Wissen:** Winkelanteile sind trigonometrische Funktionen. **Nicht wissen:** welche.
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 0:48]</span> „es wäre gut zu wissen, dass es trigonometrische Funktionen sind, aber welche, das müssen Sie nicht auswendig wissen, zumindest nicht in meiner Prüfung“. M: abgeschrieben, ohne Kreuz.

> [!WICHTIG] Besonders wichtig
> **Prüfungsfrage:** Warum haben Orbitallappen unterschiedliche Vorzeichen? **Antwort:** Es ist nicht die Ladung, sondern das *Vorzeichen der Wellenfunktion* $\psi$. Beim Wechsel von $+$ nach $-$ geht $\psi$ durch null (Knotenfläche). Das relative Vorzeichen entscheidet später über bindend (gleich) und antibindend (entgegengesetzt).
>
> **Herkunft der Hervorhebung:** D: nannte die Frage als Prüfungsfrage <span class="zeit">[Aufn. 1:12]</span> (Transkript verstümmelt): „Nicht etwa Ladung“, „es ist nur das Vorzeichen der Wellenfunktion. Das muss man einfach wissen“. M: „Prüfungsfrage: Warum $-$ und $+$?“

> [!WICHTIG] Besonders wichtig
> **Das Ausrechnen der Wertetabelle zu $3d_{z^2}$ und das Zeichnen daraus ist nicht Prüfungsstoff.** Verstehen: Aus Produktansatz und Winkelfunktion entsteht die Gestalt ($d_{z^2}$: zwei Keulen $+$, ein Ring $-$, Kegel bei $54{,}74^\circ$ und $125{,}26^\circ$).
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 1:02]</span> „Außerdem wird niemand verlangen, dass Sie es ausrechnen“ (Transkript lückenhaft), „ich werde es eh nie machen“. M: Vermerk mit Smiley, sinngemäß: nicht in der Prüfung.

> [!WICHTIG] Besonders wichtig
> **f-Orbitale** (sieben, noch komplexere Form) sind für diese Vorlesung nicht wichtig. Das ist meine Einordnung, kein Ausschluss durch den Dozenten.
>
> **Herkunft der Hervorhebung:** M (nur Mitschrift): „f-Orbital nicht“, nach meiner Angabe nicht wichtig. D: <span class="zeit">[Aufn. 0:01]</span> nur „zum Anschauen“, keine Aussage zur Prüfung.

Formen: s Kugel; p drei Hanteln entlang $x,y,z$ mit Knotenebene und entgegengesetzten Vorzeichen; d fünf Orbitale, vier Kleeblätter ($d_{xy},d_{xz},d_{yz},d_{x^2-y^2}$, nur gegeneinander gedreht), $d_{z^2}$ fällt heraus (Keulen und Ring). Der Polarplot einer Winkelfunktion ist keine 97-Prozent-Kontur.

> [!WICHTIG] Besonders wichtig
> **Knotenfläche:** $\psi=0$, Vorzeichenwechsel, $\left|\psi\right|^2=0$. **Tafel (falsch in dieser Form):** innere Knoten $n-1$, ebene Knoten $l$. **Korrekt** (reelle wasserstoffartige Orbitale):
>
> $$
> \underbrace{n-l-1}_{\text{radial (Kugelschalen)}}+\underbrace{l}_{\text{Winkelknoten (Ebenen oder Kegel)}}=\underbrace{n-1}_{\text{gesamt}}.
> $$
>
>
> **Herkunft der Hervorhebung:** D: beide Aussagen an der Tafel mit Rahmen und rotem Kreuz im Kreis; <span class="zeit">[Aufn. 1:03]</span> „sehr, sehr wichtig“; <span class="zeit">[Aufn. 1:15]</span> „das muss man ganz deutlich unterscheiden: innere Knoten und ebene Knoten“. Der Dozent bemerkte selbst, dass die Formeln nicht stimmen <span class="zeit">[Aufn. 1:20]</span> bis <span class="zeit">[Aufn. 1:24]</span>. M: roter Rahmen, Kreuz, später „Falsch“, „wahrsch.: $n-l-1$“.

| Orbital    | radial $n-l-1$ | Winkel $l$ | gesamt $n-1$ |      Hinweis       |
|:-----------|:----------------:|:------------:|:--------------:|:------------------:|
| 1s, 2s, 3s |     0, 1, 2      |      0       |    0, 1, 2     |                    |
| 2p, 3p     |       0, 1       |      1       |      1, 2      |                    |
| 3d, 4d     |       0, 1       |      2       |      2, 3      | $d_{z^2}$: Kegel |

Bei den komplexen $Y_l^m$ hat die Dichte nur die $l-\left|m\right|$ Kegel, die $\left|m\right|$ Ebenen gibt es nur im Real- und Imaginärteil. Merke zuerst $n-1$, dann die Aufteilung, und prüfe an $1s$, $2p$, $3d$.

## 4. Typische Fehler und Wissensfragen

> [!ACHTUNG] Typische Fehler
> - $\psi$ ist keine Wahrscheinlichkeit. Erst $\int\left|\psi\right|^2\mathrm{d}\tau$ über ein Volumen ist eine.
>
> - Das Maximum von $D(r)$ ist nicht der Ort der größten Dichte.
>
> - Die Quantelung gilt im Wasserstoffproblem für gebundene Zustände, nicht für $E>0$. Streuzustände sind nicht auf $1$ normierbar.
>
> - $n$ ist nicht die Zahl der Knotenflächen. Nicht alle d-Orbitale haben dieselbe Form.

| Frage | Antwort |
|:---|:---|
| Warum haben Orbitallappen verschiedene Vorzeichen? | Vorzeichen von $\psi$, nicht Ladung. |
| Wie viele Orbitale gehören zu $n=3$? | $n^2=9$ ($1+3+5$). |
| Was legen $n$, $l$, $m$ fest? | Größe und Energie, Form und $\left\vert \mathbf L\right\vert $, Ausrichtung und $L_z$. |
| Knoten von $4d$? | radial $1$, Winkel $2$, gesamt $3$. |
| Was bedeutet $\left\vert \psi\right\vert ^2\mathrm{d}\tau$? | Wahrscheinlichkeit, das Elektron im Volumen $\mathrm{d}\tau$ zu finden (dimensionslos). |
| Warum keine 100-Prozent-Kontur? | $P(r<R)<1$ für jedes endliche $R$. |
