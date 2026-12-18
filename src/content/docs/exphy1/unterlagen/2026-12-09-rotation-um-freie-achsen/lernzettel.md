---
title: "Lernzettel zur Vorlesung 09.12.2026"
description: "Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler."
weight: 3
---

- **Thema:** Rotation starrer Körper um freie Achsen: Trägheitstensor, Hauptachsen und Kreisel
- **Fach:** Experimentalphysik 1
- **Dokument:** Lernzettel (Kurzfassung zum Wiederholen)
- **Vorlesung vom:** 9. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

**Legende.** Violett: vom Dozenten (**D**) hervorgehoben. Blau: Merksätze. Rot: Fehler, auch Fehler der Folien. Orange: nicht gesichert. „Wissen“ steht nur dort, wo der Dozent es so gesagt hat. Herleitungen, Rechnungen und Aufgaben stehen im Lernskript und in der Langfassung zur Vorlesung vom 9. Dezember 2026. Die Markierungen meiner Mitschrift sind für diese Vorlesung in der Langfassung nicht erfasst.

## 1. Feste Achse und Trägheitstensor

Feste Achse: $I=\sum\Delta m_i\,r_{\perp i}^2$ in $\,\mathrm{kg\,m^2}$, $W_\mathrm{rot}=\tfrac12I\omega^2$, $L=I\omega$ (nur die Komponente längs der Achse), $M=I\ddot\varphi=\dot L$.

> [!WICHTIG] Besonders wichtig
> **Satz von Steiner:** $I_B=I_S+m\,a^2$ ($I_S$ um die Achse durch den Schwerpunkt, $I_B$ um die parallele Achse im Abstand $a$, $m$ Masse).
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 0:04]</span> „muss man kennen“, weil Tabellen meist nur $I_S$ angeben.

**Freie Achse:** $\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}$ mit dem Trägheitstensor $\mathbf{I}$ (symmetrische $3\times3$-Matrix in $\,\mathrm{kg\,m^2}$): Diagonale $I_{xx}=\int(y^2+z^2)\,\mathrm{d}m$ usw. (Trägheitsmomente), Nebendiagonale $I_{xy}=I_{yx}=-\int xy\,\mathrm{d}m$ usw. (Deviationsmomente). Die Nebendiagonale koppelt die Komponenten, deshalb gilt im Allgemeinen $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$. Sie sind parallel bei Drehung um eine Hauptachse.

> [!ACHTUNG] Typische Fehler
> Folienfehler: „$I_{xy}=-I_{yx}$“ ist falsch, der Tensor ist *symmetrisch*, $I_{xy}=I_{yx}$. Die Buchstaben $\alpha,\beta$ bedeuten beim Kreisel etwas anderes als bei der Energieformel.

**Rotationsenergie:** $W_\mathrm{rot}=\tfrac12\boldsymbol{\omega}^{\mathsf T}\mathbf{I}\,\boldsymbol{\omega}$. Trägheitsmoment um die momentane Achse mit den Winkeln $\alpha,\beta,\gamma$ zu den Koordinatenachsen: $I=\cos^2\!\alpha\,I_{xx}+\dots+2\cos\alpha\cos\beta\,I_{xy}+\dots$

> [!WICHTIG] Besonders wichtig
> **Trägheitsellipsoid:** $1=\boldsymbol{\varrho}^{\mathsf T}\mathbf{I}\,\boldsymbol{\varrho}$ mit $\boldsymbol{\varrho}=\hat{\boldsymbol{\omega}}/\sqrt I$. $\boldsymbol{\varrho}$ zeigt in Richtung der Drehachse und hat die Länge $1/\sqrt I$, man liest das Trägheitsmoment um jede Achse ab.
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 0:28]</span> für die praktische Ausbildung „richtig wichtig“.

> [!MERKE] Merke
> Lange Halbachse $\Rightarrow$ *kleines* Trägheitsmoment um diese Richtung (Länge $1/\sqrt I$).

## 2. Hauptachsen, Kreiselarten, freie Achsen, Wuchten

> [!WICHTIG] Besonders wichtig
> **Wissen:** Hauptachsensystem (Achsen $a,b,c$), Hauptträgheitsmomente $I_a\le I_b\le I_c$ (Eigenwerte, $\mathbf{I}$ diagonal), Hauptachsentransformation (Diagonalisierung). **Nicht verlangt:** die Transformation ausrechnen.
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 0:36]</span> wird in der Experimentalphysik meist nicht explizit durchgerechnet, weder in Übungen noch in Prüfungen; <span class="zeit">[Aufn. 0:37]</span> „man muss aber wissen, was die Begriffe bedeuten“.

Dort ist $\boldsymbol{L}=(I_a\omega_a,I_b\omega_b,I_c\omega_c)$, $W_\mathrm{rot}=\tfrac12\sum I_i\omega_i^2=\sum L_i^2/(2I_i)$.

| Kreisel | Bedingung | Beispiel |
|:---|:---|:---|
| asymmetrisch | $I_a\neq I_b\neq I_c\neq I_a$ | $\mathrm{NO_2}$, Quader mit drei Kantenlängen |
| prolat symmetrisch | $I_a<I_b=I_c$ | Zigarre |
| oblat symmetrisch | $I_a=I_b<I_c$ | Scheibe |
| sphärisch | $I_a=I_b=I_c$ | Kugel, Würfel |

Trägheitssymmetrie ist nicht Körpersymmetrie (Würfel hat kugelförmiges Ellipsoid). Die Folien benennen prolat und oblat uneinheitlich (nur andere Achsenbuchstaben).

> [!WICHTIG] Besonders wichtig
> **Freie Achsen:** Die Hauptträgheitsachsen $a,b,c$ heißen freie Achsen, weil sie auch ohne Lagerung bei fehlendem äußeren Drehmoment raumfest sind. Die ungestörte Drehung um eine freie Achse bleibt raumfest ($\boldsymbol{L}\parallel\boldsymbol{\omega}$, kein Kippmoment). Ob sie auch gegen *kleine Störungen* stabil ist, ist eine andere Frage (siehe den blauen Kasten).
>
> **Herkunft der Hervorhebung:** D: Definition in rotem Rahmen auf der Folie, <span class="zeit">[Aufn. 0:44]</span>.

> [!MERKE] Merke
> „Stabil“ meint in der Definition der Vorlesung die ungestörte Rotation mit $\boldsymbol{L}\parallel\boldsymbol{\omega}$ ohne Kippmoment, nicht die Stabilität gegen Störungen. Gegen kleine Störungen (ideal, ohne Energieverlust) sind die Achsen mit kleinstem und größtem Moment stabil, die mittlere nicht (Näheres in der Vorlesung vom 15. Dezember). Mit Energieverlust bei erhaltenem Gesamtdrehimpuls (innere Dissipation, kein äußeres Drehmoment) ist nur die Achse mit dem *größten* Moment asymptotisch stabil.

**Wuchten.** *Statisch:* Achse durch den Schwerpunkt, keine unwuchtbedingte Lagerkraft (Gewicht trägt das Lager trotzdem). *Dynamisch:* Zentrifugalkräfte schräg zur Achse bilden ein Kräftepaar $M=2dF_\mathrm{TZ}$, das die Achse kippen will. Es verschwindet, wenn die Drehachse eine Hauptachse ist. Man ändert die Massenverteilung (Gewichte an der Felge), bis die Achse eine Hauptachse ist.

## 3. Eulersche Gleichungen und der symmetrische Kreisel

Im Körpersystem $K$ ist $\mathbf{I}$ konstant: $\boldsymbol{M}=\bigl(\,\mathrm{d}\boldsymbol{L}/\,\mathrm{d}t\bigr)_K+\boldsymbol{\omega}\times\boldsymbol{L}=\mathbf{I}\,\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}$ (Folie 66, Beweis nicht gezeigt). Hauptachsenkomponenten:

$$
I_a\dot\omega_a+(I_c-I_b)\omega_b\omega_c=M_a,\quad
  I_b\dot\omega_b+(I_a-I_c)\omega_c\omega_a=M_b,\quad
  I_c\dot\omega_c+(I_b-I_a)\omega_a\omega_b=M_c .
$$

Gekoppelt. $M_a,M_b,M_c$ sind Komponenten im Körpersystem, ein im Laborsystem gegebenes $\boldsymbol{M}$ ist umzurechnen.

> [!WICHTIG] Besonders wichtig
> **Der Kreisel ist drehmomentfrei, nicht kräftefrei.** Es dürfen Kräfte wirken, nur ihr Drehmoment um den Schwerpunkt muss null sein.
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 1:03]</span> ausdrücklicher Hinweis auf einen häufigen Sprachfehler; <span class="zeit">[Aufn. 1:02]</span> „Beispiele sind wichtig“.

Symmetrisch: $I_a=I_b\neq I_c$, Figurenachse $c$. Mit $M=0$ sind $\boldsymbol{L}$ und $W_\mathrm{rot}$ konstant, $L_a^2+L_b^2+L_c^2=C_1$, $\sum L_i^2/I_i=C_2$. Dann $\omega_c=C=\text{konst.}$ und

$$
\omega_a=A\cos\Omega t,\quad\omega_b=A\sin\Omega t,\quad\Omega=\frac{I_c-I_a}{I_a}\,\omega_c .
$$

$\boldsymbol{\omega}$ läuft im Körpersystem auf einem Kreis um die Figurenachse: **Nutation** mit der Kreisfrequenz $\Omega$ (in der Literatur oft „freie Präzession“). Drei Kegel: *Nutationskegel* (Figurenachse um $\boldsymbol{L}$, Öffnungswinkel $2\alpha$), *Raumkegel* (Rastpolkegel, $\boldsymbol{\omega}$ um $\boldsymbol{L}$) und *Körperkegel* (Gangpolkegel), der auf dem Raumkegel abrollt. Winkel: $\tan\alpha=\dfrac{I_a}{I_c}\tan\beta$, $\sin\beta=A/\omega$ konstant ($\alpha$: Figurenachse zu $\boldsymbol{L}$, $\beta$: $\boldsymbol{\omega}$ zur Figurenachse). Gültig für $M=0$, $I_a=I_b\neq I_c$. Sphärischer Kreisel: $\Omega=0$, keine Nutation.

> [!WICHTIG] Besonders wichtig
> **Probeklausur:** Montag 14. Dezember 2026, 15:00 bis 16:30 Uhr, in der Übung. Das Stoffgebiet ist „etwas größer als bisher“. Das Format („Klausur mit Test“) ist unklar.
>
> **Herkunft der Hervorhebung:** D: ausdrückliche Aussagen <span class="zeit">[Aufn. 1:28]</span>.

## 4. Typische Fehler und Wissensfragen

> [!ACHTUNG] Typische Fehler
> - $\boldsymbol{L}=I\boldsymbol{\omega}$ mit einer Zahl gilt nur für die Achsenkomponente oder auf einer Hauptachse, sonst $\mathbf{I}$ (Matrix).
>
> - „Kräftefrei“ statt „drehmomentfrei“.
>
> - Das Trägheitsellipsoid hat die Halbachse $1/\sqrt I$, nicht $I$.
>
> - Trägheitssymmetrie (gleiche $I$) ist nicht Körpersymmetrie. Statisches Wuchten genügt nicht, die Achse muss eine Hauptachse sein.

| Frage | Antwort |
|:---|:---|
| Wann gilt $\boldsymbol{L}\parallel\boldsymbol{\omega}$? | Bei Drehung um eine Hauptachse (alle Nebenelemente null) oder Kugelsymmetrie. |
| Was zeigt das Trägheitsellipsoid? | Länge $1/\sqrt I$ in Richtung der Drehachse, damit $I$ um jede Achse. |
| Was ist eine freie Achse? | Eine Hauptträgheitsachse, raumfest bei fehlendem Drehmoment. |
| Kreiselarten? | asymmetrisch, prolat ($I_a<I_b=I_c$), oblat ($I_a=I_b<I_c$), sphärisch. |
| Was vereinfacht sich beim symmetrischen, drehmomentfreien Kreisel? | $\omega_c$ konstant, $\omega_a,\omega_b$ schwingen mit $\Omega=\frac{I_c-I_a}{I_a}\omega_c$ (Nutation). |
| Unterschied statisches und dynamisches Wuchten? | Statisch: Achse durch den Schwerpunkt. Dynamisch: zusätzlich Achse $=$ Hauptachse, kein Kippmoment. |
