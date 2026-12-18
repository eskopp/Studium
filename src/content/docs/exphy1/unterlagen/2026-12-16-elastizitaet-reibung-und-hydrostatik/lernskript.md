---
title: "Lernskript zur Vorlesung 16.12.2026"
description: "Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen."
weight: 2
---

- **Thema:** Elastizität, Reibung und Hydrostatik
- **Fach:** Experimentalphysik 1
- **Dokument:** Lernskript (Lernfassung)
- **Vorlesung vom:** 16. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

*Zum Lernen und für die Klausurvorbereitung, für Studierende der Technischen Physik*

## Wie du mit diesem Skript arbeitest

Das Lernskript soll dir helfen, den Stoff der Vorlesung zu *verstehen*. Es ist die Lernfassung zur Langfassung („Skript zur Vorlesung vom 16. Dezember 2026“) und ohne sie lesbar. Die Folien stammen aus der Langfassung. Ausführliche Zeitstempel-Verweise, der Exkurs vor der Vorlesung, Tafelfotos und alle Fehler im Transkript stehen nur dort.

**Lernziele.** Nach dem Durcharbeiten kannst du

- die Torsion eines Drahtes herleiten und das Richtmoment $D_r=\frac\pi2G\frac{R^4}{L}$ angeben,

- erklären, was die neutrale Faser ist, und das Biegemoment $M_y=Ebd^3/(12R_\mathrm{K})$ herleiten,

- Arbeit je Volumen und die Fläche der Hystereseschleife deuten,

- Haft-, Gleit- und Rollreibung unterscheiden, ihre Dimensionen nennen und $\mu_H$, $\mu_R$ mit der schiefen Ebene bestimmen,

- die Form einer rotierenden Flüssigkeit (Parabel), den statischen Druck, $\boldsymbol{F}=-\nabla p\,\mathrm dV$, die hydraulische Presse und den Schweredruck herleiten und anwenden.

**Die Kästen.** **Violett** („Besonders wichtig“): vom Dozenten (**D**: roter Rahmen auf der Folie, Unterstreichung oder Rahmen an der Tafel, ausdrückliche Aussage) oder von meiner Mitschrift (**M**: Rahmen, Markierung) hervorgehoben, mit Herkunft unter dem Kasten. **Blau**: Merksätze und eigene Empfehlungen. **Grün**: eigene Ergänzungen, Rechenbeispiele und Musterantworten. **Cyan**: Selbsttests, zuerst ohne Blick in den Text beantworten. **Rot**: typische Fehler. **Orange**: nicht gesichert. Ein Prüfungshinweis wurde in dieser Stunde nicht gegeben.

**Korrektur zum Vortag.** Zum Kreisel stellte der Dozent klar: $\boldsymbol{M}\perp\boldsymbol{L}$, aber $\mathrm d\boldsymbol{L}\parallel\boldsymbol{M}$ (Langfassung, Abschnitt 1.2).

## Übersicht: alle hervorgehobenen Inhalte

| Inhalt | Gleichung | Herkunft |
|:---|:---|:---|
| Torsion, Richtmoment | $M=G\frac{\pi\varphi}{2L}R^4$ | D: Unterstreichung Tafel; M: unterstrichen |
| Biegung | $1/R_\mathrm{K}=12F_0(L-x)/(Ebd^3)$ | D: Tafel „maximale Krümmung bei $x=0$“ |
| Arbeit je Volumen | $W/V_0=\int\sigma\,\mathrm d\varepsilon=\frac12E\varepsilon^2$ | D: „ganz wichtige“ Sache; M: Klammer |
| Haftreibung | $F_H\le\mu_HF_N$, $\mu_H=\tan\alpha_{\max}$ | D: Rahmen Folie 22 |
| Gleitreibung | $F_G=\mu_GF_N$, typisch $\mu_G<\mu_H$ | D: Rahmen Folie 24, ausdrücklich gesagt |
| Rollreibung | $M_R=\mu_RF_N$, $[\mu_R]=\mathrm m$ | D: Rahmen Folie 25 und 27 |
| Rotationsparaboloid | $z=\frac{\omega^2}{2g}r^2+c$ | M: gelb markiert |
| Statischer Druck | $p=F/A$ | D: Rahmen Folie 30 |
| Druckkraft auf Flüssigkeitselement | $\boldsymbol{F}_p=-\nabla p\,\mathrm dV$ | D: gerahmt, „Druckgradient“ |
| Hydraulische Presse | $F_1/F_2=A_1/A_2$ | D: Rahmen Folie 33; M: blauer Rahmen |
| Schweredruck | $p=\rho gH$ | D: Rahmen Folie 34; M: blauer Rahmen |
| Kompressibilität | $\kappa=-\frac1V\frac{\partial V}{\partial p}$ | D: Rahmen Folie 35 |

## 1 Torsion eines Drahtes

**Idee.** Die Torsion eines Drahtes ist mechanisch eine Scherung. Man schneidet einen dünnen Hohlzylinder (Radius $r$, Dicke $\mathrm dr$) heraus. Bei Verdrehung um $\varphi$ wandert ein Punkt um den Bogen $b=r\varphi$. Der Scherwinkel ist $\alpha\approx b/L=r\varphi/L$ (kleine Scherverformung), und $\tau=G\alpha=Gr\varphi/L$.

**Herleitung.** Fläche des Rings $\mathrm dA=2\pi r\,\mathrm dr$. Kraft $\mathrm dF=\tau\,\mathrm dA=G\frac{2\pi r^2\varphi}{L}\mathrm dr$. Drehmoment $\mathrm dM=r\,\mathrm dF=G\frac{2\pi r^3\varphi}{L}\mathrm dr$. Integral:

$$
M=G\frac{2\pi\varphi}{L}\int_0^Rr^3\,\mathrm dr=G\frac{\pi\varphi}{2L}R^4 .
$$

<figure id="abb-torsion">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_09_torsion_draht.jpg" alt="Folie 9: Torsion eines Drahtes. Folie des Dozenten." style="width:50%" loading="lazy" />

<figcaption>

Abbildung 1: Folie 9: Torsion eines Drahtes. *Folie des Dozenten.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Richtmoment des Torsionsdrahtes**
>
> $$
> M=D_r\varphi,\qquad D_r=\frac\pi2\,G\,\frac{R^4}{L},\qquad T=2\pi\sqrt{I/D_r}.
> $$
>
> $G$ Schermodul, $R$ Radius, $L$ Länge, $I$ Trägheitsmoment des schwingenden Körpers. Gilt im elastischen Bereich für einen vollen kreisförmigen Querschnitt und kleine Scherverformung $R\varphi/L\ll1$ (nicht zwingend kleines $\varphi$: ein langer dünner Draht darf stärker verdrillt werden). $[D_r]=\mathrm{N\,m}$. Das rückstellende Gegenmoment des Drahtes ist $-D_r\varphi$.
>
> **Herkunft der Hervorhebung:** D: Unterstreichung an der Tafel, „Richtmoment“ ausdrücklich genannt. M: Ergebnis unterstrichen.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Stahldraht
> $G=80\,\mathrm{GPa}$, $R=0{,}5\,\mathrm{mm}$, $L=1\,\mathrm m$: $D_r=7{,}85\cdot10^{-3}\,\mathrm{N\,m/rad}$. Für $0{,}01\,\mathrm{N\,m}$ ergibt sich $\varphi=1{,}27\,\mathrm{rad}$. Mit $I=10^{-5}\,\mathrm{kg\,m^2}$ ist $T=0{,}22\,\mathrm s$. Wegen $R^4$ macht der doppelte Radius den Draht $16$-mal steifer.

> [!ACHTUNG] Vorsicht
> $D_r\propto R^4$, nicht $R^2$: Das Integral hat $r^3\,\mathrm dr$ (ein $r$ vom Umfang, eins von der Spannung, eins vom Hebelarm). Der Hohlzylinder hat $R_a^4-R_i^4$.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Woher kommen die drei Potenzen von $r$ im Integral?
>
> 2.  Was ändert sich am Richtmoment, wenn man den Draht doppelt so lang macht?
>
> **Muster:** (1) $\mathrm dA\propto r$ (Umfang), $\tau\propto r$ (Scherwinkel $\propto r\varphi$), Hebelarm $r$. (2) $D_r\propto1/L$, es halbiert sich.

## 2 Biegung eines Balkens

Ein Balken ($b\cdot d$, Länge $L$) ist bei $x=0$ eingespannt, am Ende wirkt $F_0$. Oben wird er gedehnt, unten gestaucht. Die **neutrale Faser** behält ihre Länge. Im Abstand $z$ über ihr gilt mit dem Krümmungsradius $R_\mathrm{K}$ (auf der Folie $r$)

$$
\Delta\ell(z)=z\varphi=z\frac{\ell}{R_\mathrm{K}},\qquad\sigma=E\frac{\Delta\ell}{\ell}=E\frac{z}{R_\mathrm{K}} .
$$

Unterhalb ($z<0$) ist $\sigma=-E|z|/R_\mathrm{K}<0$ (Stauchung), als positiv gezählter Druck $p=-\sigma=+E|z|/R_\mathrm{K}$. (Folie 12 und Tafel schreiben dafür $-E|z|/r$: Das ist ein Vorzeichenfehler.)

<figure id="abb-faser">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_11_neutrale_faser.jpg" alt="Folie 11: neutrale Faser. Folie des Dozenten." style="width:55%" loading="lazy" />

<figcaption>

Abbildung 2: Folie 11: neutrale Faser. *Folie des Dozenten.*

</figcaption>

</figure>

**Herleitung.** Eine Schicht der Breite $b$ und Höhe $\mathrm dz$ trägt $\mathrm dF=\sigma b\,\mathrm dz=\frac{bE}{R_\mathrm{K}}z\,\mathrm dz$. Das Drehmoment um die $y$-Achse ist

$$
\mathrm dM_y=z\,\mathrm dF=\frac{bE}{R_\mathrm{K}}z^2\mathrm dz,\qquad M_y=\frac{bE}{R_\mathrm{K}}\int_{-d/2}^{d/2}z^2\mathrm dz=\frac{Ebd^3}{12R_\mathrm{K}} .
$$

Im Gleichgewicht ist $M_y=(L-x)F_0$, also $1/R_\mathrm{K}=12F_0(L-x)/(Ebd^3)$.

> [!WICHTIG] Besonders wichtig
> **Biegemoment und Krümmung**
>
> $$
> M_y=\frac{Ebd^3}{12R_\mathrm{K}},\qquad\frac1{R_\mathrm{K}}=\frac{12F_0(L-x)}{Ebd^3},\qquad\text{maximal bei }x=0.
> $$
>
> Gültig für kleine Durchbiegung, linear-elastisches Material, dünnen Balken ($d\ll L$) und $F_0$ senkrecht zur Balkenachse. Die Tafel schreibt mit einem Vorzeichen der Krümmung, der Betrag zählt.
>
> **Herkunft der Hervorhebung:** D: Tafel „maximale Krümmung $1/r$ liegt an $x=0$“, vom Dozenten mit dem größten Hebelarm erklärt. M: nur Verweis auf Folien 10 und 11.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Durchbiegung und Randspannung
> Für kleine Durchbiegung ist $1/R_\mathrm{K}\approx y''$. Zweimal integrieren mit $y(0)=y'(0)=0$ gibt $y(L)=4F_0L^3/(Ebd^3)$. Stahllineal ($E=210\,\mathrm{GPa}$, $L=0{,}3\,\mathrm m$, $b=25\,\mathrm{mm}$, $d=1\,\mathrm{mm}$, $F_0=1\,\mathrm N$): $y(L)=2{,}06\,\mathrm{cm}$. Die Randspannung ist $\sigma_{\max}=6F_0L/(bd^2)$. Im idealisierten homogenen Balken ohne lokale Materialfehler setzt der Bruch dort an, im realen Bauteil kann ein Fehler an anderer Stelle früher versagen.

> [!ACHTUNG] Vorsicht
> Die Steifigkeit wächst mit $d^3$: Doppelte Höhe bedeutet achtfach weniger Durchbiegung. Ein hochkant gestelltes Brett trägt viel mehr als ein flach liegendes.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum ist die Krümmung bei $x=0$ am größten?
>
> 2.  Welche Schicht wird bei der Biegung weder gedehnt noch gestaucht?
>
> **Muster:** (1) Das Moment der Kraft $F_0$ ist $(L-x)F_0$, am Einspannpunkt ist der Hebelarm am längsten. (2) Die neutrale Faser bei $z=0$.

## 3 Arbeit, elastische Hysterese und Härte

Die Arbeit zur Dehnung um $\Delta L$ ist mit der technischen Spannung $\sigma=F/A_0$ (Ausgangsquerschnitt $A_0$), der Dehnung $\varepsilon=\Delta L/L_0$ und $\mathrm dL=L_0\,\mathrm d\varepsilon$

$$
W=\int F\,\mathrm dL=V_0\int_0^\varepsilon\sigma\,\mathrm d\varepsilon'\quad\Rightarrow\quad\frac W{V_0}=\int_0^\varepsilon\sigma\,\mathrm d\varepsilon' ,
$$

wobei $V_0=A_0L_0$ das Ausgangsvolumen ist, die *Fläche unter der $\sigma$-Kurve*. Mit $\sigma=E\varepsilon$ wird daraus $W/V_0=\frac12E\varepsilon^2$. Außerhalb des linearen Bereichs kann die Entlastung auf einer anderen Kurve laufen als die Belastung. Die von der Schleife eingeschlossene Fläche ist die in einem Zyklus *dissipierte Energiedichte* $w_\mathrm{diss}=\oint\sigma\,\mathrm d\varepsilon$ (Einheit $\mathrm{J/m^3}$, im Uhrzeigersinn durchlaufen), die dissipierte Energie ist $W_\mathrm{diss}=V_0w_\mathrm{diss}$. Der Dozent nannte als Ursache die plastische Verformung. Eigene Einordnung: Hysterese gibt es auch ohne bleibende Verformung, zum Beispiel bei viskoelastischem Verhalten (Gummi). Eine bloß *nichtlineare*, aber reversible Elastizität hat keine Hysterese. Die verlorene Energie wird durch innere Reibung und irreversible Materialprozesse in Wärme umgesetzt.

> [!WICHTIG] Besonders wichtig
> **Arbeit je Volumen und Hystereseverlust**
>
> $$
> \frac W{V_0}=\int_0^\varepsilon\sigma\,\mathrm d\varepsilon'\ \xrightarrow{\ \sigma=E\varepsilon\ }\ \frac12E\varepsilon^2,\qquad w_\mathrm{diss}=\frac{W_\mathrm{diss}}{V_0}=\oint\sigma\,\mathrm d\varepsilon .
> $$
>
> Die erste Formel gilt für beliebiges $\sigma(\varepsilon)$, die zweite Umformung nur im linear-elastischen Bereich. $V_0$ ist das Ausgangsvolumen (technische Spannung und Dehnung).
>
> **Herkunft der Hervorhebung:** D: „eine ganz wichtige“ Sache (Aufnahme). M: Klammer an der Fläche unter der Kurve.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Federenergie
> $E=210\,\mathrm{GPa}$, $\varepsilon=10^{-3}$: $\sigma=210\,\mathrm{MPa}$, $W/V=1{,}05\cdot10^5\,\mathrm{J/m^3}$.

**Härte.** Die Härte ist der Widerstand gegen Eindringen. Ritzverfahren nach Mohs (Skala 1 Talk bis 10 Diamant, Blei $1{,}5$, Chrom $8$), Prüfung nach Brinell mit einer eingedrückten Kugel (Eindruck $d$, Tiefe $h$). Mehr sagte der Dozent nicht.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was bedeutet die Fläche der Hystereseschleife?
>
> 2.  Wie groß ist $W/V$ für $\sigma=E\varepsilon$?
>
> **Muster:** (1) Die bei einem Durchlauf dissipierte Energiedichte (Energie je Ausgangsvolumen). Sie wird in Wärme umgesetzt, bei plastischer Verformung oder bei viskoelastischem Verhalten. (2) $\frac12E\varepsilon^2$.

## 4 Reibung zwischen festen Körpern

| Art | Gleichung | Dimension | hängt ab von |
|:---|:---|:---|:---|
| Haftreibung | $F_H\le\mu_HF_N$, bewegt sich für $F>\mu_HF_N$ | $\mu_H$ keine | Material, Oberfläche |
| Gleitreibung | $F_G=\mu_GF_N$, typisch $\mu_G<\mu_H$ | $\mu_G$ keine | Material, Oberfläche, Relativgeschwindigkeit |
| Rollreibung | $M_R=\mu_RF_N$, $F_R=M_R/r$ | $[\mu_R]=\mathrm m$ | Material, Oberfläche, Relativgeschwindigkeit |

**Bestimmung von $\mu_H$.** Auf der schiefen Ebene gleitet der Körper, wenn $mg\sin\alpha_{\max}=\mu_Hmg\cos\alpha_{\max}$, also $\mu_H=\tan\alpha_{\max}$. Die Masse fällt heraus. Der Dozent zeigte den Versuch mit einem Klotz aus glattem Holz und mit Schmirgelpapier: Das Schmirgelpapier braucht einen größeren Winkel.

> [!WICHTIG] Besonders wichtig
> **Reibungsgesetze**
>
> $$
> F_H\le\mu_HF_N,\qquad F_G=\mu_GF_N\ (\text{typisch }\mu_G<\mu_H),\qquad M_R=\mu_RF_N\ ([\mu_R]=\mathrm m).
> $$
>
> $F_H$ ist die tatsächliche Haftreibungskraft, sie gleicht die äußere Kraft aus. Nur am Grenzpunkt (Losrutschen) gilt $F_H=\mu_HF_N$. $\mu_G<\mu_H$ ist eine typische Beobachtung, kein Gesetz, und die Unabhängigkeit von der scheinbaren Auflagefläche ist eine Näherung des Coulombschen Modells. $F_N$ ist die Normalkraft. Für Haft- und Gleitreibung ist $\mu$ eine Zahl, für die Rollreibung eine Länge, weil $\mu_RF_N$ ein Drehmoment ist.
>
> **Herkunft der Hervorhebung:** D: roter Rahmen auf Folie 22 (Haftreibung), Folie 24 (Gleitreibung, $\mu_G<\mu_H$ auch ausdrücklich gesagt) und Folie 25 (Rollreibung); Hinweis, dass $\mu_R$ dimensionsbehaftet ist. M: nur die Skizze eines großen Rades auf einem Feld.

**Rollreibung.** Das Rad verformt die Unterlage (Versuch: Zylinder auf hartem Boden gegen auf Schwamm). Die Verformung ist nicht vollständig elastisch, deshalb ist der Druck vor dem tiefsten Punkt größer als dahinter (asymmetrische Druckverteilung, Energie geht durch Hysterese verloren). Die Normalkraft greift um $\mu_R$ vor dem Auflagepunkt an, daher das Drehmoment $M_R=\mu_RF_N$ und die Kraft $F_R=M_R/r$. Ein großes Rad kommt leichter über Unebenheiten, weil $F_R\propto1/r$ ist. Auf der schiefen Ebene gilt $\mu_R=r\tan\alpha_{\max}$ (Momente um den Auflagepunkt: $mg\sin\alpha\cdot r=\mu_Rmg\cos\alpha$). Technische Anwendung: Kugellager.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Zahlen
> $\mu_H=0{,}5$ gibt $\alpha_{\max}=26{,}6^\circ$, $\mu_H=0{,}8$ gibt $38{,}7^\circ$. Ein Wagenrad mit $\mu_R=2\,\mathrm{mm}$, $F_N=10\,000\,\mathrm N$, $r=0{,}35\,\mathrm m$ braucht $F_R=57\,\mathrm N$.

> [!ACHTUNG] Vorsicht
> Verwechsle nicht die Dimensionen: $\mu_H$, $\mu_G$ sind Zahlen, $\mu_R$ ist eine Länge. Die Rollreibungskraft ist $\mu_RF_N/r$, nicht $\mu_RF_N$.

> [!UNSICHER] Noch nicht sicher
> Die Kraftwerte beim Rollreibungsversuch (hartes Papier etwa $0{,}2\,\mathrm N$, Schwamm bis etwa $2\,\mathrm N$) sind aus einem verstümmelten Transkript abgeleitet und nicht gesichert.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum rutschen ein leichter und ein schwerer Klotz aus demselben Material beim gleichen Winkel?
>
> 2.  Welche Einheit hat $\mu_R$, und warum?
>
> **Muster:** (1) Die Masse kürzt sich in $mg\sin\alpha=\mu_Hmg\cos\alpha$, $\mu_H=\tan\alpha_{\max}$. (2) Meter, weil $\mu_RF_N$ ein Drehmoment ist.

## 5 Ruhende Flüssigkeiten: Paraboloid und statischer Druck

In einer *idealen Flüssigkeit* (keine Reibung, keine Oberflächeneffekte) steht die Oberfläche senkrecht zur Gesamtkraft. Bei Rotation mit $\omega$ wirken auf ein Teilchen $mg$ nach unten und $m\omega^2r$ nach außen:

$$
\frac{\mathrm dz}{\mathrm dr}=\tan\alpha=\frac{\omega^2r}{g}\quad\Rightarrow\quad z(r)=\frac{\omega^2}{2g}r^2+c .
$$

> [!WICHTIG] Besonders wichtig
> **Rotationsparaboloid**$z(r)=\dfrac{\omega^2}{2g}\,r^2+c$.\
> Gilt für eine ideale Flüssigkeit, die wie ein starrer Körper mitrotiert.
>
> **Herkunft der Hervorhebung:** M: gelb markiert, „Ast einer Parabel“. Vom Dozenten nicht ausdrücklich hervorgehoben.

**Statischer Druck und Kraft auf ein Teilchen.** $p=F/A$ mit $F\perp A$, $[p]=\mathrm{N/m^2}=\mathrm{Pa}$. Für einen Quader $\mathrm dx\,\mathrm dy\,\mathrm dz$ ist $F_x=p\,\mathrm dy\,\mathrm dz-(p+\partial_xp\,\mathrm dx)\,\mathrm dy\,\mathrm dz=-\partial_xp\,\mathrm dV$, also

$$
\boldsymbol{F}=-\nabla p\,\mathrm dV .
$$

Dabei ist $\nabla=(\partial_x,\partial_y,\partial_z)$ der Nabla-Operator und $\nabla p$ der Gradient: Er zeigt in die Richtung des stärksten Druckanstiegs. Das ist nur die *Druckkraft*. Kommt die Gewichtskraft $\rho\boldsymbol{g}\,\mathrm dV$ dazu, lautet das Gleichgewicht $-\nabla p\,\mathrm dV+\rho\boldsymbol{g}\,\mathrm dV=0$, also $\nabla p=\rho\boldsymbol{g}$ und mit $z$ nach oben $\mathrm dp/\mathrm dz=-\rho g$. Nur ohne Körperkräfte folgt $\nabla p=0$ (konstanter Druck). *Isotrop* heißt etwas anderes: Der Druck in einem Punkt ist unabhängig von der Orientierung der Fläche. Er kann trotzdem vom Ort abhängen. (Folie 31 hat einen Beschriftungsfehler: An der $y$-Fläche muss $p+\partial_yp\,\mathrm dy$ stehen, nicht $\partial_zp$.)

> [!WICHTIG] Besonders wichtig
> **Druck und Druckkraft**
>
> $$
> p=\frac FA,\qquad\boldsymbol{F}_p=-\nabla p\,\mathrm dV,\qquad\nabla p=\rho\boldsymbol{g}\ \text{(mit Schwerkraft)},\qquad\nabla p=0\ \text{(ohne Körperkräfte)} .
> $$
>
> Eine Druckkraft auf das Flüssigkeitselement gibt es nur bei einem Druckgradienten. Ohne Körperkräfte ist der Druck in der ruhenden Flüssigkeit konstant, mit Schwerkraft nimmt er nach oben ab.
>
> **Herkunft der Hervorhebung:** D: roter Rahmen auf Folie 30 ($p=F/A$) und gerahmte Formel $\boldsymbol{F}=-\nabla p\,\mathrm dV$ auf Folie 31 und an der Tafel, ausdrücklich „es braucht einen Druckgradienten“. M: ohne Markierung.

**Hydraulische Presse.** Wegen der Isotropie ist $p=F_1/A_1=F_2/A_2$, also $F_1/F_2=A_1/A_2$. Was man an Kraft gewinnt, verliert man am Weg: $A_1s_1=A_2s_2$, die Arbeit bleibt im idealen Fall erhalten, mit Reibung ist die abgegebene Arbeit kleiner. Kraftverstärkung ist kein Energiegewinn.

> [!WICHTIG] Besonders wichtig
> **Kraftverhältnis**$\dfrac{F_1}{F_2}=\dfrac{A_1}{A_2}$ (ruhende, inkompressible Flüssigkeit, ideale Druckübertragung ohne Reibungsverluste, Kolben auf gleicher Höhe oder Höhenunterschied berücksichtigt: Liegt Kolben 1 um $h$ höher, ist $F_2/A_2=F_1/A_1+\rho gh$).
>
> **Herkunft der Hervorhebung:** D: Rahmen auf Folie 33. M: blauer Rahmen mit eingekreistem Kreuz („Maschine: Hydraulische Presse“).

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Presse und Kaffeetasse
> $A_1=2\,\mathrm{cm^2}$, $A_2=200\,\mathrm{cm^2}$, $F_2=5000\,\mathrm N$: $F_1=50\,\mathrm N$, der kleine Kolben bewegt sich $100\,\mathrm{cm}$, wenn sich der große um $1\,\mathrm{cm}$ hebt. Eine Tasse (Radius $4\,\mathrm{cm}$) mit $2$ Umdrehungen pro Sekunde hat einen $\Delta z=\omega^2R^2/(2g)=1{,}3\,\mathrm{cm}$ höheren Rand.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum steht die Oberfläche einer idealen Flüssigkeit senkrecht zur Gesamtkraft?
>
> 2.  Wann ist der Druck in einer ruhenden Flüssigkeit konstant, und was gilt mit Schwerkraft?
>
> **Muster:** (1) Eine Kraftkomponente parallel zur Oberfläche würde die Teilchen verschieben, bis sie verschwindet. (2) Ohne Körperkräfte ist $-\nabla p\,\mathrm dV=0$, also $\nabla p=0$. Mit Schwerkraft gilt $\nabla p=\rho\boldsymbol{g}$, der Druck nimmt nach oben ab.

## 6 Schweredruck und Anwendungen

Mit der Tiefe $h$ (nach unten gemessen) ist für ein Volumenelement $\mathrm dV=\mathrm dA\,\mathrm dh$ der Druckzuwachs $\mathrm dp=\rho g\,\mathrm dV/\mathrm dA=\rho g\,\mathrm dh$. Integration über die Tiefe $H$ bei konstanter Dichte:

$$
p-p_0=\int_0^H\rho g\,\mathrm dh=\rho gH,\qquad p(z)=p_0+\rho g(H-z)\ \ (z\text{ nach oben}) .
$$

> [!WICHTIG] Besonders wichtig
> **Schweredruck und Kompressibilität**
>
> $$
> p=\rho gH\ (\text{Überdruck}),\quad p_\mathrm{abs}=p_0+\rho gH,\qquad\kappa=-\frac1V\frac{\partial V}{\partial p},\quad\kappa_\mathrm{Wasser}\approx5\cdot10^{-10}\,\mathrm{m^2/N}=5\cdot10^{-10}\,\mathrm{Pa^{-1}}.
> $$
>
> $\kappa$ gilt bei fester Temperatur (isotherm) oder fester Entropie (adiabatisch). Folie 34 und die Tafel schreiben $p=\rho gH$ für den Überdruck gegenüber der Oberfläche; die Tafel zählt dabei $z$ nach unten, Folie 34 nach oben. Der Schweredruck gilt für konstante Dichte und ruhende Flüssigkeit und hängt nicht von der Gefäßform ab. Flüssigkeiten sind kaum kompressibel, Gase dagegen sehr.
>
> **Herkunft der Hervorhebung:** D: roter Rahmen auf Folie 34, „nur von der Höhe, nicht von der Fläche“ ausdrücklich gesagt; roter Rahmen um $\kappa$ auf Folie 35. M: blauer Rahmen um $p=\rho gH$.

**Staumauer.** Auf ein Flächenelement $L\,\mathrm dz$ wirkt $\mathrm dF=p\,L\,\mathrm dz=\rho g(H-z)L\,\mathrm dz$. Die Gesamtkraft ist

$$
F=\rho gL\int_0^H(H-z)\,\mathrm dz=\tfrac12\rho gLH^2 .
$$

Oben ist der Überdruck null, unten am größten, deshalb wird die Mauer nach unten breiter. Der Angriffspunkt liegt bei $H/3$ über dem Boden (eigene Rechnung: $M=\rho gLH^3/6$, $M/F=H/3$). *Voraussetzungen:* senkrechte, ebene Wand der Länge $L$, ruhendes Wasser mit konstanter Dichte, $p$ als Überdruck (der Luftdruck wirkt auch auf der Luftseite und hebt sich auf).

**Weitere Folgerungen.**

- *Hydrostatisches Paradoxon:* Bei gleicher Füllhöhe und Bodenfläche ist die Bodenkraft $\rho gHA$ in allen Gefäßen gleich, auch bei verschiedener Wassermenge. Sie ist nicht notwendigerweise gleich dem Gewicht des Wassers: Die schräge Gefäßwand trägt einen Teil.

- *Kommunizierende Röhren:* Der Druck unten muss überall gleich sein, daher steht die Flüssigkeit überall gleich hoch. Anwendung: Schlauchwasserwaage.

- *Weinheber:* Ist der Schlauch einmal gefüllt, läuft er von allein. Die Drücke auf Folie 41 ($p_0-\rho gh_1$ und $p_0-\rho gh_2$) sind die hydrostatischen Drücke der beiden getrennt betrachteten Säulen. An einer Stelle gibt es nur *einen* Druck. Mit Bernoulli (stationär, reibungsfrei, inkompressibel): $v=\sqrt{2g\,\Delta h}$ ($\Delta h$ Höhe des Spiegels über dem Auslauf) und der Druck am Scheitel $p_S=p_0-\rho gh_2$ ($h_2$ Scheitelhöhe über dem Auslauf). Bei $p_S<p_\mathrm{Dampf}$ reißt die Säule ab, daher $h_2\le(p_0-p_D)/(\rho g)\approx10\,\mathrm m$ für Wasser (idealisierter Grenzwert, in der Praxis kleiner). Wie man den Schlauch füllt, gehört nicht zur Vorlesung, Ansaugen mit dem Mund wird nicht empfohlen.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Zahlen
> $10\,\mathrm m$ Wasser erzeugen $p=9{,}81\cdot10^4\,\mathrm{Pa}$. Eine Staumauer mit $H=50\,\mathrm m$, $L=200\,\mathrm m$ erfährt $F=2{,}45\cdot10^9\,\mathrm N$ bei $16{,}7\,\mathrm m$ Höhe. Bei $\Delta p=10^7\,\mathrm{Pa}$ schrumpft Wasser um nur $0{,}5\,\%$.

> [!ACHTUNG] Vorsicht
> Der Schweredruck hängt von der Höhe der Säule ab, nicht von ihrer Breite oder Form. Die Gesamtkraft (Überdruck) auf eine senkrechte Wand ist $\frac12\rho gLH^2$, nicht $\rho gH\cdot LH$: Der Druck ändert sich mit der Tiefe, man muss integrieren.

> [!UNSICHER] Noch nicht sicher
> Die Hydraulische Presse im Hörsaal war kaputt, ihre Vorführung und der Auftrieb sollen erst im neuen Jahr folgen. Warum Staumauern gewölbt sind (Folie 37), erklärte der Dozent nicht.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum ist die Kraft auf die Staumauer nicht $\rho gH\cdot LH$?
>
> 2.  Wie groß ist die Kraft auf den Boden eines Gefäßes mit $A=0{,}01\,\mathrm{m^2}$ bei $H=0{,}5\,\mathrm m$ Wasser?
>
> **Muster:** (1) Der Druck ist oben null und wächst linear, nur der Mittelwert $\frac12\rho gH$ zählt. (2) $\rho gHA=1000\cdot9{,}81\cdot0{,}5\cdot0{,}01=49\,\mathrm N$.

## 7 Aufgaben

1.  Ein Draht ($G=80\,\mathrm{GPa}$) mit $R=0{,}2\,\mathrm{mm}$ und $L=0{,}5\,\mathrm m$ wird mit $2\cdot10^{-4}\,\mathrm{N\,m}$ verdrillt. Berechne $D_r$ und $\varphi$.

2.  Ein Balken ($E=70\,\mathrm{GPa}$, $b=2\,\mathrm{cm}$, $d=1\,\mathrm{cm}$, $L=0{,}5\,\mathrm m$) wird am Ende mit $F_0=20\,\mathrm N$ belastet. Berechne $y(L)$ und $\sigma_{\max}$.

3.  Aluminium wird um $\varepsilon=2\cdot10^{-3}$ gedehnt ($E=70\,\mathrm{GPa}$). Berechne $\sigma$ und $W/V$.

4.  Ein Klotz rutscht bei $\alpha_{\max}=22^\circ$. Berechne $\mu_H$. Welcher Winkel gilt bei $\mu_H=0{,}9$?

5.  Ein Rad ($r=0{,}25\,\mathrm m$) rollt auf einer schiefen Ebene bei $1{,}5^\circ$ gerade an. Berechne $\mu_R$ und für $F_N=800\,\mathrm N$ die Kraft $F_R$ auf waagerechter Bahn.

6.  Eine Flüssigkeit rotiert mit $\omega=10\,\mathrm{s^{-1}}$. Wie groß ist der Höhenunterschied zwischen $r=0$ und $r=5\,\mathrm{cm}$?

7.  Eine Presse hat $A_1=5\,\mathrm{cm^2}$ und $A_2=250\,\mathrm{cm^2}$. Wie groß ist $F_2$ bei $F_1=80\,\mathrm N$, und welchen Weg macht der große Kolben bei $10\,\mathrm{cm}$ Weg des kleinen?

8.  Berechne die Kraft auf einen Damm mit $L=30\,\mathrm m$ und $H=8\,\mathrm m$ sowie die Höhe des Angriffspunkts.

**Lösungen.**

1.  $D_r=\frac\pi2\cdot80\cdot10^9\cdot(0{,}2\cdot10^{-3})^4/0{,}5=4{,}02\cdot10^{-4}\,\mathrm{N\,m/rad}$, $\varphi=2\cdot10^{-4}/4{,}02\cdot10^{-4}=0{,}50\,\mathrm{rad}$ (etwa $28{,}5^\circ$).

2.  $y(L)=4\cdot20\cdot0{,}5^3/(70\cdot10^9\cdot0{,}02\cdot10^{-6})=7{,}14\,\mathrm{mm}$. $\sigma_{\max}=6\cdot20\cdot0{,}5/(0{,}02\cdot10^{-4})=30\,\mathrm{MPa}$.

3.  $\sigma=140\,\mathrm{MPa}$, $W/V=\frac12\cdot70\cdot10^9\cdot4\cdot10^{-6}=1{,}4\cdot10^5\,\mathrm{J/m^3}$.

4.  $\mu_H=\tan22^\circ=0{,}404$. Für $0{,}9$ ist $\alpha_{\max}=42{,}0^\circ$.

5.  $\mu_R=0{,}25\cdot\tan1{,}5^\circ=6{,}5\,\mathrm{mm}$, $F_R=\mu_RF_N/r=6{,}5\cdot10^{-3}\cdot800/0{,}25=21\,\mathrm N$.

6.  $\Delta z=\omega^2R^2/(2g)=100\cdot0{,}0025/19{,}62=1{,}27\,\mathrm{cm}$.

7.  $F_2=80\cdot250/5=4000\,\mathrm N$, Weg $s_2=10\,\mathrm{cm}\cdot5/250=0{,}2\,\mathrm{cm}$.

8.  $F=\frac12\cdot1000\cdot9{,}81\cdot30\cdot64=9{,}42\cdot10^6\,\mathrm N$, Angriffspunkt $8/3=2{,}67\,\mathrm m$.

## 8 Zusammenfassung

| Begriff | Formel und Größen | Gültigkeit |
|:---|:---|:---|
| Torsion | $D_r=\frac\pi2G\frac{R^4}{L}$, $T=2\pi\sqrt{I/D_r}$ | kleine Winkel, voller Kreisquerschnitt |
| Biegung | $M_y=\frac{Ebd^3}{12R_\mathrm{K}}$, $\frac{1}{R_\mathrm{K}}\propto(L-x)$ | kleine Durchbiegung, $d\ll L$, elastisch |
| Arbeit je Volumen | $\frac WV=\int\sigma\,\mathrm d\varepsilon=\frac12E\varepsilon^2$ | zweite Form nur linear |
| Hysterese | $w_\mathrm{diss}=\oint\sigma\,\mathrm d\varepsilon$, $W_\mathrm{diss}=V_0w_\mathrm{diss}$ | plastisch oder viskoelastisch, technische Größen |
| Reibung | $F_H\le\mu_HF_N$, $F_G=\mu_GF_N$, $M_R=\mu_RF_N$ | Coulomb-Näherung, $\mu_G<\mu_H$ typisch, $[\mu_R]=\mathrm m$ |
| Haft-, Rollreibung bestimmen | $\mu_H=\tan\alpha_{\max}$, $\mu_R=r\tan\alpha_{\max}$ | schiefe Ebene, Winkel am Rutschen |
| Rotierende Flüssigkeit | $z=\frac{\omega^2}{2g}r^2+c$ | ideale Flüssigkeit, starre Mitrotation |
| Druck | $p=F/A$, $\boldsymbol{F}_p=-\nabla p\,\mathrm dV$, $\nabla p=\rho\boldsymbol{g}$ | ruhende Flüssigkeit, mit Körperkraft |
| Hydraulische Presse | $F_1/F_2=A_1/A_2$ | inkompressibel, ideal, gleiche Höhe |
| Schweredruck | $p=p_0+\rho gH$, $\kappa=-\frac1V\frac{\partial V}{\partial p}$ | konstante Dichte, $\kappa$ isotherm oder adiabatisch |
| Staumauer | $F=\frac12\rho gLH^2$, Angriffspunkt $H/3$ | senkrechte ebene Wand, Überdruck |
