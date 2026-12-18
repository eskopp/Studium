---
title: "Lernzettel zur Vorlesung 16.12.2026"
description: "Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler."
weight: 3
---

- **Thema:** Elastizität, Reibung und Hydrostatik
- **Fach:** Experimentalphysik 1
- **Dokument:** Lernzettel (Kurzfassung zum Wiederholen)
- **Vorlesung vom:** 16. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

**Legende.** Violett: vom Dozenten (**D**) oder in meiner Mitschrift (**M**) hervorgehoben. Blau: Merksätze. Rot: typische Fehler. Orange: nicht gesichert. Ein Prüfungshinweis wurde nicht gegeben. Herleitungen, Beispiele und Aufgaben stehen im Lernskript und in der Langfassung zur Vorlesung vom 16. Dezember 2026.

## 1. Elastizität

- **Torsion:** Scherung eines Drahtes. $\tau=G\alpha$, $\alpha=r\varphi/L$. Ring: $\mathrm dF=\tau\,2\pi r\,\mathrm dr$, $\mathrm dM=r\,\mathrm dF$. Ergebnis $M=G\frac{\pi\varphi}{2L}R^4$.

- **Biegung:** Oben Dehnung, unten Stauchung, dazwischen die *neutrale Faser* (Länge bleibt). Im Abstand $z$: $\Delta\ell=z\ell/R_\mathrm{K}$, $\sigma=Ez/R_\mathrm{K}$, unten ($z<0$) $p=-\sigma=+E|z|/R_\mathrm{K}$ (Folie 12 und Tafel haben hier einen Vorzeichenfehler). Schicht: $\mathrm dF=\sigma b\,\mathrm dz$, $\mathrm dM_y=z\,\mathrm dF$, Integral von $-d/2$ bis $d/2$.

- **Hysterese:** Entlastung läuft nicht auf der Belastungskurve zurück (plastische Verformung, aber auch viskoelastisches Verhalten ohne bleibende Verformung; bloß nichtlineare reversible Elastizität hat keine Hysterese). Die Fläche der Schleife (im Uhrzeigersinn) ist die dissipierte Energiedichte, sie wird in Wärme umgesetzt.

- **Härte:** Widerstand gegen Eindringen. Ritzen nach Mohs (Skala 1 bis 10), Eindrücken einer Kugel nach Brinell.

> [!WICHTIG] Besonders wichtig
> **Torsion:**$M=D_r\varphi,\quad D_r=\dfrac\pi2G\dfrac{R^4}{L},\quad T=2\pi\sqrt{I/D_r}$.\
> $G$ Schermodul, $R$ Radius, $L$ Länge, $I$ Trägheitsmoment des Schwingers. Gültig im elastischen Bereich, voller Kreisquerschnitt, kleine Scherverformung $R\varphi/L\ll1$ (nicht nur kleines $\varphi$). Rückstellmoment $-D_r\varphi$.
>
> **Herkunft der Hervorhebung:** D: Unterstreichung des Ergebnisses an der Tafel, „Richtmoment“ ausdrücklich genannt. M: Ergebnis unterstrichen.

> [!WICHTIG] Besonders wichtig
> **Biegung:**$M_y=\dfrac{Ebd^3}{12R_\mathrm{K}},\quad\dfrac1{R_\mathrm{K}}=\dfrac{12F_0(L-x)}{Ebd^3}$, maximal bei $x=0$.\
> $R_\mathrm{K}$ Krümmungsradius (auf der Folie $r$). Gültig für kleine Durchbiegung, $d\ll L$, elastisch. Zusatz (eigene Rechnung): $y(L)=4F_0L^3/(Ebd^3)$, $\sigma_{\max}=6F_0L/(bd^2)$.
>
> **Herkunft der Hervorhebung:** D: Tafel „maximale Krümmung $1/r$ liegt an $x=0$“, vom Dozenten mit dem größten Hebelarm erklärt. M: Verweis auf Folien 10 und 11.

> [!WICHTIG] Besonders wichtig
> **Arbeit je Volumen:**$\dfrac W{V_0}=\displaystyle\int_0^\varepsilon\sigma\,\mathrm d\varepsilon'$, für $\sigma=E\varepsilon$ gilt $\dfrac W{V_0}=\dfrac12E\varepsilon^2$ (technische Größen, Ausgangsvolumen $V_0$). Dissipierte Energiedichte $w_\mathrm{diss}=\oint\sigma\,\mathrm d\varepsilon$ (J/m$^3$), dissipierte Energie $V_0w_\mathrm{diss}$.
>
> **Herkunft der Hervorhebung:** D: „eine ganz wichtige“ Sache (Aufnahme). M: Klammer an der Fläche unter der Kurve.

> [!ACHTUNG] Typische Fehler
> $D_r\propto R^4$ (nicht $R^2$), Steifigkeit des Balkens $\propto d^3$. Das Biegemoment ist am Einspannpunkt am größten, im idealen homogenen Balken ohne lokale Materialfehler setzt dort der Bruch an.

## 2. Reibung zwischen festen Körpern

| Art | Gleichung | Dimension | Bestimmung |
|:---|:---|:---|:---|
| Haftreibung | $F_H\le\mu_HF_N$ (bewegt sich für $F>\mu_HF_N$) | $\mu_H$ keine | $\mu_H=\tan\alpha_{\max}$ |
| Gleitreibung | $F_G=\mu_GF_N$, typisch $\mu_G<\mu_H$ | $\mu_G$ keine | hängt von der Relativgeschwindigkeit ab |
| Rollreibung | $M_R=\mu_RF_N$, $F_R=M_R/r$ | $[\mu_R]=\mathrm m$ | $\mu_R=r\tan\alpha_{\max}$ |

> [!WICHTIG] Besonders wichtig
> $F_H\le\mu_HF_N$ (Gleichheit nur am Grenzpunkt), $\quad F_G=\mu_GF_N$ mit typisch $\mu_G<\mu_H$, $\quad M_R=\mu_RF_N$ mit $[\mu_R]=\mathrm m$.\
> $\mu$ hängt vom Material und von der Oberfläche ab, in der Coulomb-Näherung nicht von der scheinbaren Auflagefläche. $\mu_G<\mu_H$ ist eine typische Beobachtung, kein Gesetz. Schiefe Ebene: $mg\sin\alpha_{\max}=\mu_Hmg\cos\alpha_{\max}$, die Masse kürzt sich.
>
> **Herkunft der Hervorhebung:** D: roter Rahmen Folie 22 (Haftreibung), Folie 24 ($\mu_G<\mu_H$, auch ausdrücklich gesagt) und Folie 25 sowie 27 (Rollreibung); Hinweis zur Dimension von $\mu_R$. M: nur eine Skizze (großes Rad auf dem Feld).

**Rollreibung:** Das Rad verformt die Unterlage (Versuch: Zylinder auf Schwamm). Die Verformung ist nicht ganz elastisch, die Druckverteilung asymmetrisch (vorn größer), und die Normalkraft greift um $\mu_R$ vor dem Auflagepunkt an. Großes Rad: $F_R\propto1/r$, leichter über Unebenheiten. Technische Anwendung: Kugellager.

> [!ACHTUNG] Typische Fehler
> $\mu_R$ ist eine *Länge*, $\mu_H$ und $\mu_G$ sind Zahlen. $F_R=\mu_RF_N/r$, nicht $\mu_RF_N$.

> [!UNSICHER] Noch nicht sicher
> Kraftwerte beim Schwammversuch (grob $0{,}2\,\mathrm N$ auf hartem Papier, bis etwa $2\,\mathrm N$ auf Schwamm) stammen aus einem verstümmelten Transkript, nicht gesichert.

## 3. Hydrostatik

- **Ideale Flüssigkeit:** keine Reibung, keine Oberflächeneffekte. Oberfläche senkrecht zur Gesamtkraft. Rotierend: $\tan\alpha=\mathrm dz/\mathrm dr=\omega^2r/g$, also eine Parabel.

- **Druck:** $p=F/A$, $F\perp A$, Einheit Pa. Druckkraft auf ein Teilchen: $F_x=-\partial_xp\,\mathrm dV$, also $\boldsymbol{F}_p=-\nabla p\,\mathrm dV$ ($\nabla$ Nabla-Operator, $\nabla p$ zeigt zum stärksten Druckanstieg).

- **Gleichgewicht:** Mit Gewichtskraft $\nabla p=\rho\boldsymbol{g}$, also $\mathrm dp/\mathrm dz=-\rho g$ ($z$ nach oben). Nur ohne Körperkräfte $\nabla p=0$. *Isotrop* heißt: Druck in einem Punkt unabhängig von der Flächenorientierung, nicht räumlich konstant. Anwendung: hydraulische Presse.

- **Schweredruck:** $\mathrm dp=\rho g\,\mathrm dh$ ($h$ Tiefe), $p=\rho gH$ (Überdruck), $p_\mathrm{abs}=p_0+\rho gH$, nur von der Tiefe abhängig.

- **Staumauer:** $\mathrm dF=p\,L\,\mathrm dz$ mit $p=\rho g(H-z)$ (Überdruck, $z$ nach oben).

- **Folgerungen:** hydrostatisches Paradoxon, kommunizierende Röhren, Schlauchwasserwaage, Weinheber.

> [!WICHTIG] Besonders wichtig
> **Rotationsparaboloid:**$z(r)=\dfrac{\omega^2}{2g}r^2+c$ (ideale Flüssigkeit, starre Mitrotation).
>
> **Herkunft der Hervorhebung:** M: gelb markiert, „Ast einer Parabel“. Vom Dozenten nicht hervorgehoben.

> [!WICHTIG] Besonders wichtig
> $p=\dfrac FA,\qquad\boldsymbol{F}_p=-\nabla p\,\mathrm dV,\qquad\dfrac{F_1}{F_2}=\dfrac{A_1}{A_2}$\
> Gültig für ruhende, inkompressible Flüssigkeit; Presse: ideale Übertragung ohne Reibung, Kolben auf gleicher Höhe. Was man an Kraft gewinnt, verliert man am Weg ($A_1s_1=A_2s_2$): Kraftverstärkung ist kein Arbeitsgewinn.
>
> **Herkunft der Hervorhebung:** D: roter Rahmen Folie 30 ($p=F/A$), gerahmt $\boldsymbol{F}=-\nabla p\,\mathrm dV$ (Folie 31 und Tafel), ausdrücklich „es braucht einen Druckgradienten“; Rahmen Folie 33 (Presse). M: blauer Rahmen und eingekreistes Kreuz bei der Presse.

> [!WICHTIG] Besonders wichtig
> $p=\rho gH\ (p_\mathrm{abs}=p_0+\rho gH),\qquad\kappa=-\dfrac1V\dfrac{\partial V}{\partial p},\quad\kappa_\mathrm{Wasser}\approx5\cdot10^{-10}\,\mathrm{Pa^{-1}}$\
> Konstante Dichte, ruhende Flüssigkeit, unabhängig von der Gefäßform. $\kappa$ isotherm oder adiabatisch. Flüssigkeiten sind kaum kompressibel, Gase sehr.
>
> **Herkunft der Hervorhebung:** D: roter Rahmen Folie 34 ($p=\rho gH$), „nur von der Höhe, nicht von der Fläche“ ausdrücklich gesagt; Rahmen Folie 35 ($\kappa$). M: blauer Rahmen um $p=\rho gH$.

> [!MERKE] Merke
> **Staumauer** (eigene Zusammenfassung der Tafelrechnung): $F=\rho gL\int_0^H(H-z)\,\mathrm dz=\frac12\rho gLH^2$. Oben ist der Überdruck null, unten am größten, die Mauer wird nach unten breiter. Voraussetzung: senkrechte, ebene Wand, konstante Dichte. Angriffspunkt bei $H/3$ (eigene Rechnung). Bodenkraft eines Gefäßes: $\rho gHA$, unabhängig von der Form (Paradoxon).

> [!ACHTUNG] Typische Fehler
> Die Kraft auf eine Wand ist $\frac12\rho gLH^2$, nicht $\rho gH\cdot LH$: Der Druck wächst mit der Tiefe, man muss integrieren. Die Bodenkraft ist nicht notwendigerweise das Gewicht des Wassers.

> [!UNSICHER] Noch nicht sicher
> Die Vorführung der hydraulischen Presse fiel aus. Der Auftrieb folgt erst im neuen Jahr. Warum Staumauern gewölbt sind (Folie 37), erklärte der Dozent nicht. Weinheber (eigene Ausarbeitung): Bernoulli $v=\sqrt{2g\Delta h}$, Scheiteldruck $p_S=p_0-\rho gh_2$ ($h_2$ Scheitel über dem Auslauf). Die zwei Drücke der Folie 41 sind hypothetische hydrostatische Drücke der getrennten Säulen. Grenze $h_2\lesssim10\,\mathrm m$ für Wasser (idealisiert). Folie 31 hat einen Indexfehler ($\partial_z$ statt $\partial_y$ an der $y$-Fläche). Kein Ansaugen mit dem Mund.

## 4. Wissensfragen

| Frage | Antwort |
|:---|:---|
| Wie lautet das Richtmoment eines Drahtes? | $D_r=\frac\pi2G R^4/L$, $\propto R^4$, $\propto1/L$. |
| Was ist die neutrale Faser? | Die Schicht des gebogenen Balkens, die ihre Länge behält, bei $z=0$. |
| Wo ist die Krümmung des Balkens am größten? | Am Einspannpunkt $x=0$, größter Hebelarm $L-x$. |
| Was ist die Fläche der Hystereseschleife? | Verlorene Arbeit je Volumen, geht in plastische Verformung. |
| Welche Dimension hat $\mu_R$? | Meter, weil $\mu_RF_N$ ein Drehmoment ist. |
| Wie bestimmt man $\mu_H$? | Schiefe Ebene, $\mu_H=\tan\alpha_{\max}$. |
| Warum ist die Oberfläche einer ruhenden Flüssigkeit waagerecht? | Sie steht senkrecht zur Gesamtkraft, sonst würden die Teilchen verschoben. |
| Warum ist der Druck in einer ruhenden Flüssigkeit konstant? | $\boldsymbol{F}=-\nabla p\,\mathrm dV=0$, also $\nabla p=0$. |
| Wie funktioniert die hydraulische Presse? | Isotroper Druck, $F_1/F_2=A_1/A_2$. |
| Wovon hängt der Schweredruck ab? | Nur von der Höhe der Säule, $p=\rho gH$. |
| Wie groß ist die Kraft auf die Staumauer? | $F=\frac12\rho gLH^2$, Angriffspunkt $H/3$. |
