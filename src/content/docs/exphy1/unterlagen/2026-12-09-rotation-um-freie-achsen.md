---
title: "Vorlesung 09.12.2026: Rotation starrer Körper um freie Achsen: Trägheitstensor, Hauptachsen und Kreisel"
description: "Rotation starrer Körper um freie Achsen: Trägheitstensor, Trägheitsellipsoid, Hauptachsen, Eulersche Gleichungen und der drehmomentfreie Kreisel mit Nutation."
weight: 1
datum: 2026-12-09
---

- **Thema:** Rotation starrer Körper um freie Achsen: Trägheitstensor, Hauptachsen und Kreisel
- **Fach:** Experimentalphysik 1
- **Vorlesung vom:** 9. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

*Zum Nacharbeiten, für Studierende der Technischen Physik*

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.


## Zusammenfassung

Das Skript arbeitet die Vorlesung vom 9. Dezember 2026 nach. Sie behandelte die Rotation eines starren Körpers um eine freie Achse. Dabei sind Drehimpuls und Drehachse im Allgemeinen nicht mehr parallel, und aus dem Trägheitsmoment wird der Trägheitstensor. Das Skript folgt dem Gang der Vorlesung: Trägheitstensor, Rotationsenergie, Trägheitsellipsoid, Hauptachsen, Wuchten, Eulersche Gleichungen und der drehmomentfreie symmetrische Kreisel mit seiner Nutationsbewegung. Grundlage sind Folien, Tafelbilder, eigene Mitschrift und die Tonaufnahme. Alle Rechnungen wurden nachgerechnet. Wo die Folien einen Fehler enthalten oder die Aufnahme unklar ist, steht das im Text.

## Hinweise zur Benutzung

Die Vorlesung „Experimentalphysik 1“ hält Prof. Dr. Jörg Kröger. Wo im Skript „der Dozent“ steht, ist er gemeint.

**Woher stammen die Aussagen?** Jede Aussage gehört zu einer von drei Sorten, die man am Aussehen erkennt:

- **Normaler Text** gibt den Inhalt der Vorlesung wieder. Wo möglich, steht dahinter ein Zeitstempel <span class="zeit">[Aufn. 0:19]</span> auf der Tonaufnahme.

- **Grüne Kästen** sind eigene Ergänzungen: Standardwissen der Mechanik und eigene Rechnungen. Sie standen nicht in der Vorlesung. Die Formeln und Zahlen sind nachgerechnet, aber nicht gegen ein Lehrbuch geprüft.

- **Orange Kästen** („Noch nicht sicher“) enthalten Unsicheres. Hier war die Aufnahme nicht zu verstehen, oder ich konnte eine Aussage nicht prüfen.

Blaue Kästen enthalten Merksätze, rote Kästen Warnungen vor typischen Fehlern.

**Zeitangaben.** Die Aufnahme begann um 13:00 Uhr. Ein Stempel <span class="zeit">[Aufn. 1:12]</span> bedeutet 1 Stunde 12 Minuten nach Beginn, also 14:12 Uhr. Die Fotos tragen die Uhrzeit ihrer Aufnahme. Zwischen 0:56 und 1:00 ist in der Aufnahme eine Lücke, in der der Dozent die Tafel wischte.

**Abweichungen von den Folien.** Die Folien enthalten an einzelnen Stellen Schreibfehler oder uneinheitliche Bezeichnungen. Das ist jeweils ausdrücklich vermerkt, ebenso kleine Korrekturen, die der Dozent in der Vorlesung selbst gemacht hat.

**Schreibweise.** Vektoren stehen fett ($\boldsymbol{L}$, $\boldsymbol{\omega}$), der Trägheitstensor als fetter Großbuchstabe ($\mathbf{I}$), seine Zahlenwerte und die Trägheitsmomente als normale Buchstaben ($I$, $I_{xx}$, $I_a$). Der Schwerpunkt heißt auch Massenmittelpunkt und wird mit $S$ bezeichnet. Die Achsen des Hauptachsensystems heißen $a$, $b$, $c$ (auf den Folien auch $\xi$, $\eta$, $\zeta$).

**Quellen.** Das Quellenverzeichnis am Ende nennt Folien, Fotos, Mitschrift, Aufnahme und Literatur. Zwei Quellen sind fehleranfällig: das automatische Transkript der Aufnahme und die automatisch erzeugte Zusammenfassung. Formeln daraus habe ich nur übernommen, wenn sie mit den Tafelfotos oder einer eigenen Rechnung übereinstimmen.

<a id="chap-rueckblick"></a>

## 1 Rückblick und Ziel: Von der festen zur freien Achse

### 1.1 Was bisher galt

Die Vorlesung begann mit einem Rückblick auf die Woche davor <span class="zeit">[Aufn. 0:00]</span>. Die Tafel zeigt, was schon bekannt war (Abbildung [1.1](#abb-rueckblick)).

<figure id="abb-rueckblick">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_rueckblick.jpg" alt="Tafel mit dem Rückblick auf die bisherigen Inhalte. Eigene Aufnahme in der Vorlesung, 13:08 Uhr." style="width:95%" loading="lazy" />

<figcaption>

Abbildung 1.1: Tafel mit dem Rückblick auf die bisherigen Inhalte. *Eigene Aufnahme in der Vorlesung, 13:08 Uhr.*

</figcaption>

</figure>

#### Kraft, Kräftepaar und Drehmoment

Wirkt auf einen starren Körper eine Kraft, so hat das zwei Folgen: Der Schwerpunkt wird beschleunigt, und der Körper beginnt, um eine Achse durch den Schwerpunkt zu rotieren <span class="zeit">[Aufn. 0:00]</span>. Das ist der Satz von Chasles, der auch auf der Tafel steht. Ein Kräftepaar besteht aus zwei entgegengesetzt gleich großen Kräften. Es beschleunigt den Schwerpunkt nicht, es dreht nur.

Für die Drehwirkung genügt die Kraft allein nicht. Es kommt auch auf den Angriffspunkt der Kraft relativ zur Drehachse an <span class="zeit">[Aufn. 0:01]</span>. Die Größe, die beides erfasst, ist das *Drehmoment*.

#### Trägheitsmoment und Rotationsenergie

Bei der Translation ist die träge Masse der Widerstand gegen eine Änderung der Bewegung. Bei der Drehung eines starren Körpers übernimmt diese Rolle das *Trägheitsmoment* <span class="zeit">[Aufn. 0:02]</span>. Es hängt nicht nur von der Masse ab, sondern auch davon, wie die Masse um die Drehachse verteilt ist. Zerlegt man den Körper in kleine Massenelemente $\Delta m_i$ mit senkrechtem Abstand $r_{\perp i}$ zur Drehachse, so gilt

$$
I=\sum_{i=1}^{N}\Delta m_i\,r_{\perp i}^{2},
  \qquad
  W_\mathrm{rot}=\tfrac12\,I\,\omega^{2}.
$$

Die Rotationsenergie sieht aus wie die kinetische Energie $\tfrac12 mv^2$ der Translation, ist aber anders zu deuten: $I$ steht für $m$ und $\omega$ für $v$ <span class="zeit">[Aufn. 0:03]</span>.

#### Feste Drehachse

Bei einer *festen* Drehachse ist alles einfach <span class="zeit">[Aufn. 0:03]</span>. Der Drehimpuls ist parallel zur Drehachse, und der Proportionalitätsfaktor ist das Trägheitsmoment. Die Bewegungsgleichung der Rotation ist das Gegenstück zur Newtonschen Gleichung:

$$
L=I\,\omega,
  \qquad
  M=I\,\ddot\varphi=\dot L.
$$

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Genauer gesagt.** Die Vorlesung vereinfacht hier: „Bislang: Drehimpuls- und Drehachse stimmen überein“ (Folie 45). Dreht der Körper um die feste $z$-Achse, also $\boldsymbol{\omega}=\omega\,\boldsymbol{e}_z$, dann gilt immer $L_z=I_{zz}\,\omega$. Die beiden anderen Komponenten sind aber $L_x=I_{xz}\,\omega$ und $L_y=I_{yz}\,\omega$ (Kapitel [2](#chap-tensor)). Sie verschwinden nur, wenn $I_{xz}=I_{yz}=0$ ist, die Achse also eine Hauptachse ist (Kapitel [4](#chap-hauptachsen)). Sonst ist $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$, und das Lager muss ein Drehmoment aufnehmen. Das ist genau das Problem des dynamischen Wuchtens (Kapitel [5](#chap-wuchten)).

Der *Satz von Steiner* verknüpft das Trägheitsmoment $I_S$ um eine Achse durch den Schwerpunkt mit dem Trägheitsmoment $I_B$ um eine dazu parallele Achse im Abstand $a$ <span class="zeit">[Aufn. 0:04]</span>:

$$
I_B=I_S+m\,a^{2}.
$$

Die meisten Tabellen geben nur $I_S$ an, deshalb kommt der Satz ständig vor. Prof. Kröger betonte, dass man ihn kennen muss.

#### Beispiele und Statik

Als Anwendungen der Bewegungsgleichung der Rotation wurden das Torsionspendel, die Maxwell-Scheibe und das physikalische Pendel genannt <span class="zeit">[Aufn. 0:05]</span>. Beim physikalischen Pendel muss man die Massenverteilung des ausgedehnten Körpers und damit sein Trägheitsmoment berücksichtigen. Das Reversionspendel dient zur Bestimmung der Erdbeschleunigung $g$ und soll in einem Praktikumsversuch vorkommen <span class="zeit">[Aufn. 0:06]</span>.

Ein starrer Körper ist im Gleichgewicht, wenn die Summe aller Kräfte und die Summe aller Drehmomente verschwinden <span class="zeit">[Aufn. 0:06]</span>:

$$
\sum_i \boldsymbol{F}_i=\boldsymbol{0}
  \quad\wedge\quad
  \sum_i \boldsymbol{M}_i=\boldsymbol{0}.
$$

Das Hebelgesetz ist ein Beispiel dafür.

> [!UNSICHER] Noch nicht sicher
> Der Dozent nannte auch verschiedene Gleichgewichtsarten und sagte, dazu fehle noch eine Aufgabe <span class="zeit">[Aufn. 0:06]</span>. Welche Arten er meinte, ist in der Aufnahme nicht eindeutig zu verstehen. In der Literatur unterscheidet man stabiles, labiles und indifferentes Gleichgewicht.

### 1.2 Das neue Problem

Bisher hatte die Rotation feste Achsen <span class="zeit">[Aufn. 0:07]</span>. Jetzt beginnt Kapitel 5.4 der Vorlesung: Die Rotation um *freie* Achsen. Eine Achse heißt frei, wenn sie ihre Richtung im Körper oder im Raum ändern darf. Die Folie zeigt das Ziel (Abbildung [1.2](#abb-folie-freie-achsen)).

<figure id="abb-folie-freie-achsen">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_freie_achsen.jpg" alt="Folie 45: Rotation um freie Achsen. Drehimpuls , momentane Drehachse und Figurenachse bilden verschiedene Richtungen. Es entstehen drei Kegel. Eigene " style="width:80%" loading="lazy" />

<figcaption>

Abbildung 1.2: Folie 45: Rotation um freie Achsen. Drehimpuls $\boldsymbol{L}$, momentane Drehachse $\boldsymbol{\omega}$ und Figurenachse bilden verschiedene Richtungen. Es entstehen drei Kegel. *Eigene Aufnahme in der Vorlesung, 12:57 Uhr.*

</figcaption>

</figure>

Die Komplikation ist <span class="zeit">[Aufn. 0:07]</span>:

> [!MERKE] Merke
> Bisher wurde angenommen, dass Drehimpuls und Drehachse parallel sind. Bei einer freien Achse sind sie im Allgemeinen *nicht* mehr parallel:
>
> $$
> \boldsymbol{L}\ \not\parallel\ \boldsymbol{\omega}.
> $$
>
> Drehimpuls, Drehachse und Figurenachse zeigen dann in drei verschiedene Richtungen.

Prof. Kröger kündigte an, dass es dadurch „ein bisschen strapaziös“ wird <span class="zeit">[Aufn. 0:07]</span>. Das Ziel der Vorlesung ist, diese Komplikation mathematisch in den Griff zu bekommen:

1.  Das skalare Trägheitsmoment wird zum *Trägheitstensor* (Kapitel [2](#chap-tensor)).

2.  Die Rotationsenergie und das *Trägheitsellipsoid* lassen sich damit anschaulich beschreiben (Kapitel [3](#chap-energie)).

3.  In einem passend gewählten Koordinatensystem, dem *Hauptachsensystem*, wird der Tensor einfach (Kapitel [4](#chap-hauptachsen)).

4.  Daraus folgen *freie Achsen* und das *Wuchten* (Kapitel [5](#chap-wuchten)).

5.  Die Bewegungsgleichungen heißen *Eulersche Gleichungen* (Kapitel [6](#chap-euler)).

6.  Sie lassen sich für den drehmomentfreien symmetrischen Kreisel lösen (Kapitel [7](#chap-kreisel)).

<a id="chap-tensor"></a>

## 2 Der Trägheitstensor

### 2.1 Drehimpuls bei beliebiger Drehachse

Die Vorlesung betrachtet die Bewegung eines Körpers um eine beliebige Achse durch seinen Schwerpunkt $S$ (Folie 46). Die Achse ist frei, darf also ihre Richtung wechseln. Der Körper wird in Massenelemente $\Delta m_i$ zerlegt. Das Element $i$ liegt am Ortsvektor $\boldsymbol{r}_i$ von $S$ aus und hat wegen der Drehung die Bahngeschwindigkeit $\boldsymbol{v}_i=\boldsymbol{\omega}\times\boldsymbol{r}_i$.

Der gesamte Drehimpuls ist (Folie 47)

$$
\boldsymbol{L}=\int \bigl(r^{2}\,\boldsymbol{\omega}-(\boldsymbol{r}\cdot\boldsymbol{\omega})\,\boldsymbol{r}\bigr)\,\mathrm{d}m .
$$

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Woher der Ausdruck kommt.** Der Drehimpuls eines Massenelements ist $\Delta m_i\,\boldsymbol{r}_i\times\boldsymbol{v}_i$. Mit $\boldsymbol{v}_i=\boldsymbol{\omega}\times\boldsymbol{r}_i$ und der Entwicklungsformel für das doppelte Kreuzprodukt
>
> $$
> \boldsymbol{a}\times(\boldsymbol{b}\times\boldsymbol{c})=\boldsymbol{b}\,(\boldsymbol{a}\cdot\boldsymbol{c})-\boldsymbol{c}\,(\boldsymbol{a}\cdot\boldsymbol{b})
> $$
>
> folgt
>
> $$
> \boldsymbol{r}_i\times(\boldsymbol{\omega}\times\boldsymbol{r}_i)=\boldsymbol{\omega}\,r_i^{2}-\boldsymbol{r}_i\,(\boldsymbol{r}_i\cdot\boldsymbol{\omega}).
> $$
>
> Summiert man über alle Massenelemente, ergibt sich die Formel der Folie.

Schreibt man die beiden Terme in Komponenten aus, so ist

$$
r^{2}\boldsymbol{\omega}=\begin{pmatrix}(x^2+y^2+z^2)\,\omega_x\\(x^2+y^2+z^2)\,\omega_y\\(x^2+y^2+z^2)\,\omega_z\end{pmatrix},
  \qquad
  (\boldsymbol{r}\cdot\boldsymbol{\omega})\,\boldsymbol{r}=\begin{pmatrix}(x\omega_x+y\omega_y+z\omega_z)\,x\\(x\omega_x+y\omega_y+z\omega_z)\,y\\(x\omega_x+y\omega_y+z\omega_z)\,z\end{pmatrix}.
$$

Die $x$-Komponente des Drehimpulses ist die Differenz der ersten Zeilen:

$$
L_x=\int (r^{2}-x^{2})\,\mathrm{d}m\;\omega_x-\int xy\,\mathrm{d}m\;\omega_y-\int xz\,\mathrm{d}m\;\omega_z .
$$

Die drei Integrale haben Namen: Das erste ist $I_{xx}$, das zweite $I_{xy}$, das dritte $I_{xz}$ (Folie 47). Für $L_y$ und $L_z$ gilt „analog“ <span class="zeit">[Aufn. 0:08]</span>.

### 2.2 Die Matrix $\mathbf{I}$

Zusammengefasst ergibt sich (Folie 48, Tafel in Abbildung [2.1](#abb-tafel-tensor)):

$$
\begin{align*}
  L_x&=I_{xx}\,\omega_x+I_{xy}\,\omega_y+I_{xz}\,\omega_z,\\
  L_y&=I_{yx}\,\omega_x+I_{yy}\,\omega_y+I_{yz}\,\omega_z,\\
  L_z&=I_{zx}\,\omega_x+I_{zy}\,\omega_y+I_{zz}\,\omega_z .
\end{align*}
$$

Das ist eine Matrix-Vektor-Multiplikation <span class="zeit">[Aufn. 0:09]</span>:

$$
\boxed{\;\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}\;}
  \qquad\text{mit}\qquad
  \mathbf{I}=\begin{pmatrix}I_{xx}&I_{xy}&I_{xz}\\I_{yx}&I_{yy}&I_{yz}\\I_{zx}&I_{zy}&I_{zz}\end{pmatrix}.
$$

Die Einträge sind

$$
\begin{align*}
  I_{xx}&=\int (r^{2}-x^{2})\,\mathrm{d}m=\int (y^{2}+z^{2})\,\mathrm{d}m, & I_{xy}&=I_{yx}=-\int xy\,\mathrm{d}m,\\
  I_{yy}&=\int (r^{2}-y^{2})\,\mathrm{d}m=\int (x^{2}+z^{2})\,\mathrm{d}m, & I_{yz}&=I_{zy}=-\int yz\,\mathrm{d}m,\\
  I_{zz}&=\int (r^{2}-z^{2})\,\mathrm{d}m=\int (x^{2}+y^{2})\,\mathrm{d}m, & I_{xz}&=I_{zx}=-\int xz\,\mathrm{d}m .
\end{align*}
$$

<figure id="abb-tafel-tensor">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_tensor.jpg" alt="Tafel: , . Rot hervorgehoben sind die Diagonalelemente (Trägheitsmomente), darunter stehen die Nebendiagonalelemente (Deviationsmomente, Trägheitsprod" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 2.1: Tafel: $L_x=I_{xx}\omega_x+I_{xy}\omega_y+I_{xz}\omega_z$, $\boldsymbol{L}=\mathbf{I}\boldsymbol{\omega}$. Rot hervorgehoben sind die Diagonalelemente (Trägheitsmomente), darunter stehen die Nebendiagonalelemente (Deviationsmomente, Trägheitsprodukte). *Eigene Aufnahme in der Vorlesung, 13:12 Uhr.*

</figcaption>

</figure>

> [!ACHTUNG] Vorsicht
> **Abweichung von Folie 48.** Die Folie schreibt $I_{xy}=-I_{yx}=-\int xy\,\mathrm{d}m$. Das ist ein Schreibfehler. Das Integral $\int xy\,\mathrm{d}m$ hängt nicht davon ab, ob man $x$ und $y$ vertauscht, also gilt $I_{xy}=I_{yx}$. Der Trägheitstensor ist *symmetrisch*. Das passt zum Beispiel der Vorlesung (Abschnitt [2.3](#sec-hantel)), bei dem beide gemischten Einträge gleich herauskommen <span class="zeit">[Aufn. 0:17]</span>.

#### Namen der Elemente

Prof. Kröger unterschied <span class="zeit">[Aufn. 0:10]</span>:

- Die *Diagonalelemente* $I_{xx}$, $I_{yy}$, $I_{zz}$ heißen *Trägheitsmomente*. Sie gehören zur Drehung um die Koordinatenachsen. Der Koordinatenursprung ist der Schwerpunkt.

- Die *Nebendiagonalelemente* heißen *Deviationsmomente* oder *Trägheitsprodukte* <span class="zeit">[Aufn. 0:11]</span>.

> [!MERKE] Merke
> $\mathbf{I}$ heißt *Trägheitstensor*. Ein Tensor 0. Stufe ist ein Skalar, ein Tensor 1. Stufe ein Vektor und ein Tensor 2. Stufe eine Matrix. Im Allgemeinen gilt $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$, weil die Matrix den Vektor $\boldsymbol{\omega}$ nicht nur streckt, sondern auch dreht. Alles hängt damit zusammen, dass die Drehachse nicht mehr fest ist <span class="zeit">[Aufn. 0:11]</span>.

Die Nebendiagonalelemente koppeln die Komponenten. Eine Drehung um die $x$-Achse allein ($\omega_y=\omega_z=0$) erzeugt dann auch Drehimpuls in $y$- und $z$-Richtung, sobald $I_{yx}$ oder $I_{zx}$ nicht null sind.

<a id="sec-hantel"></a>

### 2.3 Beispiel: Zwei Punktmassen

Zum Üben rechnete Prof. Kröger ein einfaches Beispiel vor <span class="zeit">[Aufn. 0:11]</span>. Zwei gleiche Punktmassen $m_1=m_2=m/2$ sind starr miteinander verbunden. Ihr Abstand beträgt $2l$, und der Schwerpunkt $S$ liegt in der Mitte <span class="zeit">[Aufn. 0:12]</span>. Die Drehachse geht durch $S$ und schließt mit der Verbindungslinie der Massen einen Winkel ein. Betrachtet wird nur die Rotation in zwei Dimensionen, beide Massen liegen in der $xy$-Ebene, die $z$-Koordinaten sind null <span class="zeit">[Aufn. 0:13]</span>. Die Abbildung [2.2](#abb-hantel) zeigt die Anordnung.

<figure id="abb-hantel">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/skript-01.svg" alt="Zwei gleiche Punktmassen im Abstand . Der Winkel legt die Lage in der -Ebene fest. (Eigene Zeichnung nach der Tafel der Vorlesung.)" loading="lazy" />

<figcaption>

Abbildung 2.2: Zwei gleiche Punktmassen im Abstand $2l$. Der Winkel $\varphi$ legt die Lage in der $xy$-Ebene fest. (Eigene Zeichnung nach der Tafel der Vorlesung.)

</figcaption>

</figure>

Die Koordinaten sind (Tafel, <span class="zeit">[Aufn. 0:13]</span>)

$$
m_1:\ (-l\cos\varphi,\,-l\sin\varphi,\,0),
  \qquad
  m_2:\ (\ l\cos\varphi,\ \ l\sin\varphi,\,0).
$$

Für das Element $I_{xx}$ gilt $I_{xx}=\sum_i m_i\,(y_i^{2}+z_i^{2})$. Hier tragen nur die $y$-Koordinaten bei:

$$
I_{xx}=\frac m2\,l^{2}\sin^{2}\varphi+\frac m2\,l^{2}\sin^{2}\varphi=m\,l^{2}\sin^{2}\varphi .
$$

Die übrigen Einträge rechnet man genauso. Prof. Kröger gab sie als Ergebnis an und forderte auf, sie selbst nachzurechnen <span class="zeit">[Aufn. 0:16]</span>:

$$
\mathbf{I}=m\,l^{2}\begin{pmatrix}\sin^{2}\varphi&-\sin\varphi\cos\varphi&0\\-\sin\varphi\cos\varphi&\cos^{2}\varphi&0\\0&0&1\end{pmatrix}.
$$

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Nachgerechnet.** Mit $I_{yy}=\sum m_i(x_i^2+z_i^2)=m\,l^{2}\cos^{2}\varphi$, $I_{zz}=\sum m_i(x_i^2+y_i^2)=m\,l^{2}$ und $I_{xy}=-\sum m_i x_i y_i=-m\,l^{2}\sin\varphi\cos\varphi$ ergibt sich genau diese Matrix. Die Zeilen und Spalten mit $z$ enthalten sonst nur Nullen, weil alle $z_i=0$ sind. Die Spur ist $I_{xx}+I_{yy}+I_{zz}=2\,m\,l^{2}$, unabhängig von $\varphi$.
>
> **Zwei Fälle zur Anschauung** (für $\varphi=30^{\circ}$):
>
> - Dreht der Körper um die $z$-Achse, also $\boldsymbol{\omega}=\omega\,\boldsymbol{e}_z$, so ist $\boldsymbol{L}=m\,l^{2}\,\omega\,\boldsymbol{e}_z$. Drehimpuls und Drehachse sind parallel.
>
> - Dreht er um die $x$-Achse, so ist $\boldsymbol{L}=m\,l^{2}\,\omega\,(\tfrac14,\,-\tfrac{\sqrt3}{4},\,0)$. Das zeigt nicht in $x$-Richtung. Hier ist $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$.

Prof. Kröger wies auf die Symmetrie hin: Die beiden gemischten Einträge sind gleich <span class="zeit">[Aufn. 0:17]</span>. Er versprach, solche Beispiele in der Vorlesung immer wieder zu rechnen <span class="zeit">[Aufn. 0:17]</span>.

<a id="chap-energie"></a>

## 3 Rotationsenergie und Trägheitsellipsoid

### 3.1 Rotationsenergie bei freier Achse

Bei fester Achse gilt $W_\mathrm{rot}=\tfrac12 I\omega^{2}$. Die Frage ist, was sich ändert, wenn die Achse frei ist <span class="zeit">[Aufn. 0:17]</span>. Man startet wieder bei der kinetischen Energie der Massenelemente <span class="zeit">[Aufn. 0:17]</span>:

$$
W_\mathrm{rot}=\sum_i \tfrac12\,\Delta m_i\,v_i^{2}
  \qquad\text{mit}\qquad \boldsymbol{v}_i=\boldsymbol{\omega}\times\boldsymbol{r}_i .
$$

Damit steht im Quadrat ein Skalarprodukt aus zwei Kreuzprodukten, $v_i^{2}=(\boldsymbol{\omega}\times\boldsymbol{r}_i)\cdot(\boldsymbol{\omega}\times\boldsymbol{r}_i)$. Dafür gibt es eine Identität, die Prof. Kröger *Lagrange-Identität* nannte und nicht bewies <span class="zeit">[Aufn. 0:19]</span>:

$$
(\boldsymbol{a}\times\boldsymbol{b})\cdot(\boldsymbol{c}\times\boldsymbol{d})=(\boldsymbol{a}\cdot\boldsymbol{c})(\boldsymbol{b}\cdot\boldsymbol{d})-(\boldsymbol{a}\cdot\boldsymbol{d})(\boldsymbol{b}\cdot\boldsymbol{c}).
$$

Wer will, kann sie an einem Beispiel überprüfen oder allgemein nachrechnen <span class="zeit">[Aufn. 0:19]</span>. Mit $\boldsymbol{a}=\boldsymbol{c}=\boldsymbol{\omega}$ und $\boldsymbol{b}=\boldsymbol{d}=\boldsymbol{r}_i$ folgt

$$
W_\mathrm{rot}=\sum_i \tfrac12\,\Delta m_i\Bigl(\omega^{2}r_i^{2}-(\boldsymbol{\omega}\cdot\boldsymbol{r}_i)^{2}\Bigr)
  =\int\Bigl(\tfrac12\,\omega^{2}r^{2}-\tfrac12\,(\boldsymbol{\omega}\cdot\boldsymbol{r})^{2}\Bigr)\,\mathrm{d}m .
$$

Der erste Summand ist die bekannte Form $\tfrac12\omega^2\cdot r^2$. Der zweite Summand ist neu <span class="zeit">[Aufn. 0:21]</span>. Bei einer festen Drehachse steht der Ortsvektor immer senkrecht auf $\boldsymbol{\omega}$, also ist $\boldsymbol{\omega}\cdot\boldsymbol{r}=0$ und der Term verschwindet. Bei einer freien Achse ist er nicht null und „macht die ganze Komplexität aus“ <span class="zeit">[Aufn. 0:21]</span>.

> [!ACHTUNG] Vorsicht
> **Präzisierung zur Aussage der Vorlesung.** Die Aussage „$\boldsymbol{\omega}\cdot\boldsymbol{r}=0$ bei fester Achse“ gilt nur für Massenelemente in der Ebene senkrecht zur Drehachse durch den Schwerpunkt (zum Beispiel bei einer ebenen Scheibe senkrecht zur Achse). Allgemein ist $\boldsymbol{\omega}\cdot\boldsymbol{r}=\omega\,z$ mit der Koordinate $z$ längs der Achse, und der zweite Summand verschwindet nicht. Er bleibt aber nicht „neu“: Zusammen mit dem ersten ergibt sich $\omega^2r^2-(\boldsymbol{\omega}\cdot\boldsymbol{r})^2=\omega^2r_\perp^2$, also die gewohnte Form $\tfrac12I\omega^2$ mit $I=\int r_\perp^2\,\mathrm{d}m$. Bei fester Achse ist die Richtung von $\boldsymbol{\omega}$ im Körper fest und $I$ ein konstanter Skalar. Bei freier Achse ändert sich die Richtung von $\boldsymbol{\omega}$ im Körper, und man braucht den Tensor in der Form $\tfrac12\boldsymbol{\omega}^{\mathsf T}\mathbf{I}\boldsymbol{\omega}$.

Multipliziert man alles aus, so entsteht (Folie 50)

$$
W_\mathrm{rot}=\tfrac12\bigl(\omega_x^{2}I_{xx}+\omega_y^{2}I_{yy}+\omega_z^{2}I_{zz}\bigr)+\omega_x\omega_y I_{xy}+\omega_x\omega_z I_{xz}+\omega_y\omega_z I_{yz}.
$$

Das lässt sich kurz mit dem Trägheitstensor schreiben <span class="zeit">[Aufn. 0:22]</span>:

$$
\boxed{\;W_\mathrm{rot}=\tfrac12\,\boldsymbol{\omega}^{\mathsf T}\,\mathbf{I}\,\boldsymbol{\omega}\;}
  =\tfrac12\,(\omega_x,\omega_y,\omega_z)\begin{pmatrix}I_{xx}&I_{xy}&I_{xz}\\I_{yx}&I_{yy}&I_{yz}\\I_{zx}&I_{zy}&I_{zz}\end{pmatrix}\begin{pmatrix}\omega_x\\\omega_y\\\omega_z\end{pmatrix}.
$$

Das hochgestellte $\mathsf T$ bedeutet *transponiert*: Aus dem Spaltenvektor wird ein Zeilenvektor <span class="zeit">[Aufn. 0:22]</span>. Prof. Kröger sagte, dass man dieses Ausmultiplizieren selbst einmal gezeigt haben sollte.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Kontrolle am Beispiel.** Für die Hantel aus Abschnitt [2.3](#sec-hantel) sei $\boldsymbol{\omega}=\omega\,\boldsymbol{e}_x$. Dann ist $W_\mathrm{rot}=\tfrac12 I_{xx}\omega^2=\tfrac12\,m\,l^2\sin^2\varphi\;\omega^2$. Das ist plausibel: Der Abstand der Massen von der $x$-Achse ist $l\sin\varphi$, also ist das Trägheitsmoment um diese Achse $m\,l^2\sin^2\varphi$.

### 3.2 Vereinfachte Schreibweise mit Richtungswinkeln

Prof. Kröger zeigte eine vereinfachte Schreibweise <span class="zeit">[Aufn. 0:23]</span>. Man legt den Vektor $\boldsymbol{\omega}$ in das körperfeste System mit $S$ als Ursprung. Er schließt mit den Achsen die Winkel $\alpha$, $\beta$, $\gamma$ ein <span class="zeit">[Aufn. 0:24]</span>. Seine Komponenten sind dann

$$
\omega_x=\omega\cos\alpha,\qquad
  \omega_y=\omega\cos\beta,\qquad
  \omega_z=\omega\cos\gamma .
$$

In der Vorlesung bemerkte der Dozent, dass die Winkel zuerst falsch beschriftet waren, und korrigierte sie <span class="zeit">[Aufn. 0:25]</span>. Die Tafel (Abbildung [3.1](#abb-tafel-vereinfachung)) zeigt die korrigierte Fassung.

<figure id="abb-tafel-vereinfachung">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_vereinfachung.jpg" alt="Tafel: Rotationsenergie mit Tensor und die „Vereinfachung der Schreibweise“. schließt mit den Achsen des körperfesten Systems die Winkel ein. Eigene A" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 3.1: Tafel: Rotationsenergie mit Tensor und die „Vereinfachung der Schreibweise“. $\boldsymbol{\omega}$ schließt mit den Achsen des körperfesten Systems die Winkel $\alpha,\beta,\gamma$ ein. *Eigene Aufnahme in der Vorlesung, 13:27 Uhr.*

</figcaption>

</figure>

Setzt man das in die Rotationsenergie ein, sieht sie genauso aus wie bei der festen Achse <span class="zeit">[Aufn. 0:27]</span>:

$$
W_\mathrm{rot}=\tfrac12\,I\,\omega^{2},
$$

mit einem Trägheitsmoment $I$ um die momentane Drehachse:

$$
I=\cos^{2}\!\alpha\,I_{xx}+\cos^{2}\!\beta\,I_{yy}+\cos^{2}\!\gamma\,I_{zz}
  +2\cos\alpha\cos\beta\,I_{xy}+2\cos\alpha\cos\gamma\,I_{xz}+2\cos\beta\cos\gamma\,I_{yz}.
$$

Die Schreibweise ist einfach, „nur hinter dem $I$ steckt eben was ganz schön Fettes“ <span class="zeit">[Aufn. 0:28]</span>.

> [!ACHTUNG] Vorsicht
> In diesem Kapitel sind $\alpha,\beta,\gamma$ die Winkel zwischen der Drehachse und den *Koordinatenachsen*. In Kapitel [7](#chap-kreisel) bedeuten $\alpha$ und $\beta$ etwas anderes, nämlich Winkel zwischen Figurenachse und Drehimpuls beziehungsweise Drehachse. Die Vorlesung verwendet die gleichen Buchstaben für beides.

### 3.3 Das Trägheitsellipsoid

Nun kommt ein wichtiger Schritt, der das *Trägheitsellipsoid* motiviert <span class="zeit">[Aufn. 0:28]</span>. Prof. Kröger nannte es für die praktische Ausbildung „richtig wichtig“.

Es gibt zwei Ausdrücke für dieselbe Energie: $\tfrac12 I\omega^{2}$ im körperfesten System und $\tfrac12\boldsymbol{\omega}^{\mathsf T}\mathbf{I}\boldsymbol{\omega}$ im Allgemeinen <span class="zeit">[Aufn. 0:29]</span>. Setzt man sie gleich und schreibt $\boldsymbol{\omega}=\omega\,\hat{\boldsymbol{\omega}}$ mit dem Einheitsvektor $\hat{\boldsymbol{\omega}}=\boldsymbol{\omega}/\omega$, so kürzt sich $\omega^2$ weg. Es bleibt

$$
I=\hat{\boldsymbol{\omega}}^{\mathsf T}\,\mathbf{I}\,\hat{\boldsymbol{\omega}} .
$$

Das ist das Trägheitsmoment um die Achse in Richtung $\hat{\boldsymbol{\omega}}$. Prof. Kröger teilte nun durch dieses $I$ und verteilte den Faktor $1/I$ symmetrisch auf die beiden $\hat{\boldsymbol{\omega}}$ <span class="zeit">[Aufn. 0:30]</span>. Das führt auf

$$
\boxed{\;1=\boldsymbol{\varrho}^{\mathsf T}\,\mathbf{I}\,\boldsymbol{\varrho}\;}
  \qquad\text{mit}\qquad
  \boldsymbol{\varrho}=\frac{\hat{\boldsymbol{\omega}}}{\sqrt I}=\frac{\boldsymbol{\omega}}{\omega\sqrt{I}} .
$$

> [!ACHTUNG] Vorsicht
> Der Dozent bemerkte, dass an der Tafel zuerst eine Wurzel vergessen war <span class="zeit">[Aufn. 0:31]</span>. Richtig ist $\boldsymbol{\varrho}=\hat{\boldsymbol{\omega}}/\sqrt{I}$ und nicht $\hat{\boldsymbol{\omega}}/I$. Die Folie 51 schreibt es richtig: $\varrho=\hat\omega/I^{1/2}$.

Die Gleichung beschreibt eine Fläche im Raum, und zwar ein Ellipsoid <span class="zeit">[Aufn. 0:32]</span>, das *Trägheitsellipsoid* (Folie 51, Abbildung [3.2](#abb-folie-ellipsoid)).

<figure id="abb-folie-ellipsoid">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_ellipsoid.jpg" alt="Folie 51: Das Trägheitsellipsoid, definiert durch . sind die Hauptträgheitsachsen, der Massenmittelpunkt. Eigene Aufnahme in der Vorlesung, 13:32 Uhr." style="width:75%" loading="lazy" />

<figcaption>

Abbildung 3.2: Folie 51: Das Trägheitsellipsoid, definiert durch $1=\boldsymbol{\varrho}^{\mathsf T}\mathbf{I}\boldsymbol{\varrho}$. $1,2,3$ sind die Hauptträgheitsachsen, $P$ der Massenmittelpunkt. *Eigene Aufnahme in der Vorlesung, 13:32 Uhr.*

</figcaption>

</figure>

Was man daran ablesen kann:

- Der Vektor $\boldsymbol{\varrho}$ zeigt in Richtung der momentanen Drehachse $\boldsymbol{\omega}$ und hat die Länge $1/\sqrt I$.

- Seine Spitze liegt auf einer Fläche zweiter Ordnung, dem Trägheitsellipsoid.

- Kennt man das Ellipsoid, so kann man *für jede Drehachsenrichtung* das zugehörige Trägheitsmoment am Achsenabschnitt $1/\sqrt I$ ablesen <span class="zeit">[Aufn. 0:32]</span>.

> [!MERKE] Merke
> Das Trägheitsellipsoid fasst das ganze Trägheitsverhalten eines starren Körpers in einer Fläche zusammen. Eine lange Halbachse bedeutet ein *kleines* Trägheitsmoment um diese Richtung, eine kurze Halbachse ein *großes*, denn die Länge ist $1/\sqrt I$.

<figure id="abb-ellipsoid-skizze">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/skript-02.svg" alt="Schnitt durch ein Trägheitsellipsoid. Der Vektor zeigt in Richtung der Drehachse und endet auf der Fläche. Seine Länge gibt das Trägheitsmoment um die" loading="lazy" />

<figcaption>

Abbildung 3.3: Schnitt durch ein Trägheitsellipsoid. Der Vektor $\boldsymbol{\varrho}$ zeigt in Richtung der Drehachse $\boldsymbol{\omega}$ und endet auf der Fläche. Seine Länge $|\boldsymbol{\varrho}|=1/\sqrt I$ gibt das Trägheitsmoment um diese Achse an. (Eigene Zeichnung.)

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Warum es wirklich ein Ellipsoid ist.** Eine Fläche $\boldsymbol{\varrho}^{\mathsf T}\mathbf{I}\boldsymbol{\varrho}=1$ ist nur dann ein Ellipsoid, wenn die Zahl $\hat{\boldsymbol{\omega}}^{\mathsf T}\mathbf{I}\hat{\boldsymbol{\omega}}$ für jede Richtung positiv ist. Das ist hier der Fall, denn sie ist ein Trägheitsmoment, also eine Summe $\sum\Delta m_i\,r_{\perp i}^{2}$ von Quadraten. Ausgenommen ist der Sonderfall, dass alle Massen auf der Drehachse selbst liegen (Aufgabe 4).

<a id="chap-hauptachsen"></a>

## 4 Hauptachsen und Kreiselarten

### 4.1 Das Hauptachsensystem

Der Trägheitstensor hat im Allgemeinen neun Einträge, sechs davon verschieden. Man fragt sich <span class="zeit">[Aufn. 0:34]</span>: Gibt es ein Koordinatensystem im Körper, in dem die Matrix eine sehr einfache Gestalt hat? Einfach wäre eine Matrix, bei der alle Nebendiagonalelemente null sind und nur noch auf der Hauptdiagonalen etwas steht <span class="zeit">[Aufn. 0:34]</span>.

Die Antwort ist ja. Man geht von den Koordinaten $(x,y,z)$ zu neuen Koordinaten $(\xi,\eta,\zeta)$ über, deren Achsen mit den Achsen des Trägheitsellipsoids zusammenfallen (Folie 55, Abbildung [4.1](#abb-tafel-hauptachsen)). Die Vorlesung nennt sie auch $a$, $b$, $c$ <span class="zeit">[Aufn. 0:35]</span>. Dieses Koordinatensystem heißt *Hauptachsensystem*, und der Übergang dazu heißt *Hauptachsentransformation* <span class="zeit">[Aufn. 0:36]</span>.

<figure id="abb-tafel-hauptachsen">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_hauptachsen.jpg" alt="Tafel zu 5.4.2 Hauptträgheitsmomente. Im Hauptachsensystem steht der Trägheitstensor in Diagonalgestalt, daneben und mit den Hauptträgheitsmomenten. E" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 4.1: Tafel zu 5.4.2 Hauptträgheitsmomente. Im Hauptachsensystem steht der Trägheitstensor in Diagonalgestalt, daneben $W_\mathrm{rot}$ und $\boldsymbol{L}=\mathbf{I}\boldsymbol{\omega}$ mit den Hauptträgheitsmomenten. *Eigene Aufnahme in der Vorlesung, 13:41 Uhr.*

</figcaption>

</figure>

Im Hauptachsensystem hat der Trägheitstensor die Form (Folie 55, Tafel)

$$
\mathbf{I}=\begin{pmatrix}I_a&0&0\\0&I_b&0\\0&0&I_c\end{pmatrix}.
$$

Die Diagonaleinträge heißen jetzt nicht mehr einfach Trägheitsmomente, sondern *Hauptträgheitsmomente* <span class="zeit">[Aufn. 0:35]</span>. Als Konvention gilt (Folie 56)

$$
I_a\le I_b\le I_c .
$$

Prof. Kröger sagte <span class="zeit">[Aufn. 0:36]</span>:

- Man kennt das Verfahren aus der Mathematik: Die Hauptachsentransformation ist eine Diagonalisierung, und die Hauptträgheitsmomente sind die Eigenwerte des Tensors. Ein Mathematikbuch erklärt es schön.

- In der Experimentalphysik rechnet man die Transformation meist *nicht* explizit durch, weder in den Übungen noch in Prüfungen <span class="zeit">[Aufn. 0:36]</span>.

- Man geht meist so vor, dass man sagt: Wir haben ein Hauptachsensystem, und darin ist der Tensor diagonal <span class="zeit">[Aufn. 0:37]</span>. Man muss aber wissen, was die Begriffe bedeuten.

#### Drehimpuls und Energie im Hauptachsensystem

Weil die Komponenten der Winkelgeschwindigkeit im neuen System $\omega_a$, $\omega_b$, $\omega_c$ heißen, wird alles einfacher <span class="zeit">[Aufn. 0:38]</span>:

$$
\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}=\begin{pmatrix}I_a\,\omega_a\\I_b\,\omega_b\\I_c\,\omega_c\end{pmatrix},
  \qquad
  W_\mathrm{rot}=\tfrac12\bigl(I_a\,\omega_a^{2}+I_b\,\omega_b^{2}+I_c\,\omega_c^{2}\bigr)=\frac{L_a^{2}}{2I_a}+\frac{L_b^{2}}{2I_b}+\frac{L_c^{2}}{2I_c}.
$$

Ein Beispiel für die Umrechnung: $L_a=I_a\omega_a$ eingesetzt ergibt $\tfrac12 I_a\omega_a^{2}=L_a^{2}/(2I_a)$ <span class="zeit">[Aufn. 0:39]</span>. Die letzte Schreibweise wird später bei den Erhaltungsgrößen des Kreisels gebraucht.

Außerdem gilt (Folie 57) für das Trägheitsmoment um eine beliebige Achse, die mit den Hauptachsen die Winkel $\alpha,\beta,\gamma$ bildet:

$$
I=I_a\cos^{2}\alpha+I_b\cos^{2}\beta+I_c\cos^{2}\gamma .
$$

Das ist die Formel aus Kapitel [3](#chap-energie) ohne die gemischten Terme, denn im Hauptachsensystem sind die Trägheitsprodukte null.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Warum es immer ein Hauptachsensystem gibt.** Der Trägheitstensor ist symmetrisch ($I_{xy}=I_{yx}$ usw.). Nach dem Spektralsatz der linearen Algebra hat jede reelle symmetrische Matrix drei reelle Eigenwerte und dazu drei zueinander senkrechte Eigenvektoren. Die Eigenwerte sind die Hauptträgheitsmomente, die Eigenvektoren die Hauptachsen. Bei Körpern mit Symmetrieachsen oder Symmetrieebenen liegen die Hauptachsen auf diesen Achsen und senkrecht zu diesen Ebenen.

### 4.2 Kreiselarten

Je nachdem, wie die drei Hauptträgheitsmomente zueinander stehen, spricht man von verschiedenen Kreiseln <span class="zeit">[Aufn. 0:40]</span>. Das gilt für beliebige starre Körper, auch für Moleküle.

#### Asymmetrischer Kreisel

Alle Hauptträgheitsmomente sind verschieden: $I_a\neq I_b\neq I_c\neq I_a$ <span class="zeit">[Aufn. 0:40]</span>. Auf der Hauptdiagonalen stehen wirklich drei verschiedene Zahlen. Beispiele (Folie 58, Abbildung [4.2](#abb-folie-asymmetrisch)) sind das $\mathrm{NO_2}$-Molekül, das drei Hauptachsen $a$, $b$, $c$ mit unterschiedlichen Massenverteilungen hat <span class="zeit">[Aufn. 0:40]</span>, und ein Quader mit drei verschiedenen Kantenlängen.

<figure id="abb-folie-asymmetrisch">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_asymmetrisch.jpg" alt="Folie 58: Asymmetrischer Kreisel mit -Molekül und Quader. Eigene Aufnahme in der Vorlesung, 13:41 Uhr." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 4.2: Folie 58: Asymmetrischer Kreisel mit $\mathrm{NO_2}$-Molekül und Quader. *Eigene Aufnahme in der Vorlesung, 13:41 Uhr.*

</figcaption>

</figure>

#### Symmetrischer Kreisel

Zwei Hauptträgheitsmomente sind gleich <span class="zeit">[Aufn. 0:41]</span>. Prof. Kröger fragte, wie man an der Figur erkennt, welche gleich sind. Bei dem Körper auf Folie 59 sind die Achsen $b$ und $c$ gleichwertig. Dreht man den Körper um $b$ oder um $c$, so dreht sich derselbe Körper mit der gleichen Massenverteilung <span class="zeit">[Aufn. 0:42]</span>. Man unterscheidet zwei Arten und den Sonderfall (Folie 60, Abbildung [4.3](#abb-folie-symmetrisch)):

Prolater symmetrischer Kreisel:  
$I_a<I_b=I_c$. Das Trägheitsellipsoid ist gestreckt, wie eine Zigarre.

Oblater symmetrischer Kreisel:  
$I_a=I_b<I_c$. Das Trägheitsellipsoid ist zusammengedrückt, wie eine Scheibe.

Sphärischer Kreisel:  
$I_a=I_b=I_c$. Das Trägheitsellipsoid ist eine Kugel. Beispiele sind Kugel und Würfel.

<figure id="abb-folie-symmetrisch">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_symmetrisch.jpg" alt="Folie 60: Prolater, oblater und sphärischer Kreisel mit den Halbachsen , , ihrer Trägheitsellipsoide. Eigene Aufnahme in der Vorlesung, 13:43 Uhr." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 4.3: Folie 60: Prolater, oblater und sphärischer Kreisel mit den Halbachsen $1/\sqrt{I_a}$, $1/\sqrt{I_b}$, $1/\sqrt{I_c}$ ihrer Trägheitsellipsoide. *Eigene Aufnahme in der Vorlesung, 13:43 Uhr.*

</figcaption>

</figure>

<figure id="abb-kreiselarten">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/skript-03.svg" alt="Trägheitsellipsoide der drei symmetrischen Kreisel. Das prolate Ellipsoid ist in Richtung der Symmetrieachse lang, das oblate flach. (Eigene Zeichnung" loading="lazy" />

<figcaption>

Abbildung 4.4: Trägheitsellipsoide der drei symmetrischen Kreisel. Das prolate Ellipsoid ist in Richtung der Symmetrieachse lang, das oblate flach. (Eigene Zeichnung nach Folie 60.)

</figcaption>

</figure>

#### Trägheitssymmetrie ist nicht Körpersymmetrie

Prof. Kröger machte eine wichtige Unterscheidung <span class="zeit">[Aufn. 0:42]</span>: Ein Körper mit kugelförmigem *Trägheitsellipsoid* muss selbst keine Kugel sein. Ein Würfel hat ein kugelförmiges Trägheitsellipsoid, ist aber keine Kugel <span class="zeit">[Aufn. 0:42]</span>. Nicht jedes symmetrische Trägheitsellipsoid überträgt also die gleiche Symmetrie auf den Körper. Folie 61 sagt dazu:

> [!MERKE] Merke
> Jeder rotationssymmetrische Körper ist ein symmetrischer Kreisel. Das gilt nicht umgekehrt: Eine quadratische Säule ist ebenfalls ein symmetrischer Kreisel, aber nicht rotationssymmetrisch. Bei einem asymmetrischen Kreisel sind $\boldsymbol{L}$ und $\boldsymbol{\omega}$ im Allgemeinen nicht parallel.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Prolat und oblat auf Folie 52 und Folie 60.** Folie 52 schreibt für den „verlängerten (prolaten)“ Kreisel $I_a=I_b>I_c$ und für den „abgeplatteten (oblaten)“ $I_a=I_b<I_c$. Folie 60 schreibt für den prolaten Kreisel $I_a<I_b=I_c$. Das ist kein Widerspruch in der Physik, sondern eine andere Achsenbenennung: Auf Folie 52 heißt die Symmetrieachse immer $c$, auf Folie 60 die Achse des kleinsten Trägheitsmoments $a$. Folie 60 folgt der Konvention $I_a\le I_b\le I_c$ von Folie 56. In diesem Skript gilt deshalb für den prolaten Kreisel $I_a<I_b=I_c$. In Kapitel [7](#chap-kreisel) ist die Figurenachse wieder $c$, und es gilt $I_a=I_b\neq I_c$ ohne Festlegung, ob $I_c$ größer oder kleiner ist.
>
> **Beispiele.** Für einen homogenen Quader mit Masse $M$ und Kantenlängen $\ell_1,\ell_2,\ell_3$ ist das Trägheitsmoment um die Achse parallel zur Kante $\ell_1$ gleich $M(\ell_2^{2}+\ell_3^{2})/12$ und entsprechend für die anderen. Für einen Würfel mit Kante $\ell$ folgt $I=M\ell^{2}/6$ für jede Achse durch den Mittelpunkt. Er ist ein sphärischer Kreisel, obwohl er keine Kugel ist.

<a id="chap-wuchten"></a>

## 5 Freie Achsen und Wuchten

### 5.1 Freie Achsen

Der Abschnitt 5.4.3 der Vorlesung ist kurz. Die Tafel nennt ihn „Freie Achsen“, und Prof. Kröger kündigte dazu für die nächste Woche ein Experiment an <span class="zeit">[Aufn. 0:43]</span>. Die Definition steht in einem roten Rahmen auf Folie 62:

> [!MERKE] Merke
> Man nennt die Hauptträgheitsachsen $a$, $b$, $c$ eines Körpers *freie Achsen*, weil sie auch ohne Lagerung im Fall der Abwesenheit eines äußeren Drehmoments raumfest sind <span class="zeit">[Aufn. 0:44]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Genauer gesagt.** Die Folie nennt nur die eine Bedingung, das fehlende äußere Drehmoment. Sie genügt nicht allein. Ohne äußeres Drehmoment ist zwar der Drehimpuls $\boldsymbol{L}$ konstant, aber eine Hauptträgheitsachse bleibt nur dann raumfest, wenn der Körper tatsächlich um genau diese Achse rotiert, wenn also $\boldsymbol{\omega}$ parallel zu ihr liegt. Rotiert der Körper um eine andere Richtung, dann sind $\boldsymbol{L}$ und $\boldsymbol{\omega}$ nicht parallel, und die Hauptachsen wandern im Raum (Nutation, siehe [Kapitel 7](#chap-kreisel)).

Dreht man den Körper um eine solche Achse, so ist das eine „stabile Drehung“, und es „fällt kaum etwas ab“ <span class="zeit">[Aufn. 0:44]</span>. Das zeichnet die Hauptträgheitsachsen aus. Der Grund ist einfach: Dreht der Körper um eine Hauptachse, dann stehen im Hauptachsensystem zwei der drei Komponenten von $\boldsymbol{\omega}$ auf null, und $\boldsymbol{L}=\mathbf{I}\boldsymbol{\omega}$ ist parallel zu $\boldsymbol{\omega}$. Es gibt keine Nebendiagonalkopplung, die den Drehimpuls aus der Achse herauszieht.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Stabil ist nicht gleichbedeutend mit „bleibt von selbst so“.** Ob eine kleine Störung anwächst, hängt davon ab, um welche Hauptachse gedreht wird. Dreht der Körper um die Achse des *größten* oder des *kleinsten* Hauptträgheitsmoments, bleibt die Bewegung bei kleinen Störungen in der Nähe. Dreht er um die Achse des *mittleren* Hauptträgheitsmoments, wächst die Störung an, und der Körper kippt um. Man kann das an einem Buch oder einem Tennisschläger ausprobieren, den man um die drei Achsen wirft. Die Herleitung folgt in Kapitel [6](#chap-euler).
>
> **Drei Bedeutungen von „stabil“.** (1) Die „stabile Drehung“ der Vorlesung heißt: Um eine Hauptachse sind $\boldsymbol{L}\parallel\boldsymbol{\omega}$, und es gibt kein Kippmoment auf die Lager. (2) Stabilität gegen kleine Störungen ohne Energieverlust (starrer Körper, kein Drehmoment): Um die Achse des größten und des kleinsten Hauptträgheitsmoments bleibt die Störung klein und schwingt, um die des mittleren wächst sie exponentiell (Dschanibekow-Effekt). (3) Mit Energieverlust, etwa durch innere Reibung eines realen Körpers, ist bei konstantem Drehimpuls nur die Drehung um die Achse des *größten* Hauptträgheitsmoments asymptotisch stabil, die um die Achse des kleinsten geht in sie über (bekannt vom ersten amerikanischen Satelliten Explorer 1). Sind zwei Hauptträgheitsmomente gleich, gilt die Unterscheidung nicht mehr in dieser Form.

### 5.2 Statisches Wuchten

Nun kann es sein, dass eine feste Drehachse nicht durch den Schwerpunkt, den Massenmittelpunkt, geht <span class="zeit">[Aufn. 0:44]</span>. Stellt man sich so einen Körper vor und lässt die Achse montieren, dann „wackelt“ die Achse, und das Lager muss sie festhalten <span class="zeit">[Aufn. 0:44]</span>. Das Lager muss Kräfte aufnehmen <span class="zeit">[Aufn. 0:45]</span>. Gemeint sind die *unwuchtbedingten* (zentrifugalen) Kräfte. Das Gewicht des Körpers und äußere Kräfte muss das Lager auch bei statisch gewuchtetem Körper tragen.

Man spricht von *statischem Wuchten*, wenn man die Achse so legt, dass keine Kräfte auf das Drehlager wirken <span class="zeit">[Aufn. 0:45]</span>. Auf Folie 63 steht:

> [!MERKE] Merke
> Will man einen Körper bei fester Drehachse so rotieren lassen, dass keine Kräfte auf das Drehlager wirken, dann muss die Drehachse notwendigerweise durch den Schwerpunkt verlaufen. Man sagt, der Körper muss *statisch gewuchtet* sein.

Genauer: Liegt der Schwerpunkt auf der Achse, verschwindet die unwuchtbedingte Lagerkraft, weil der Schwerpunkt nicht beschleunigt wird. Statische Gewichts- und äußere Kräfte auf das Lager bleiben bestehen.

### 5.3 Dynamisches Wuchten

Die Bedingung genügt nicht. Das zeigt die Situation auf Folie 64 (Abbildung [5.1](#abb-folie-wuchten)). Da sind zwei gleiche Massen $m$, die links oben und rechts unten an der Drehachse sitzen, genau wie im Beispiel der zwei Punktmassen <span class="zeit">[Aufn. 0:45]</span>. Die Drehachse geht durch den Massenmittelpunkt $CM$. Trotzdem gibt es beim Drehen ein endliches Drehmoment <span class="zeit">[Aufn. 0:46]</span>.

<figure id="abb-folie-wuchten">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_wuchten.jpg" alt="Folie 64: Dynamisches Wuchten. Zwei Massen im Abstand über beziehungsweise unter dem Massenmittelpunkt rotieren um die Achse . Die Zentrifugalkräfte e" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 5.1: Folie 64: Dynamisches Wuchten. Zwei Massen $m$ im Abstand $d$ über beziehungsweise unter dem Massenmittelpunkt rotieren um die Achse $\boldsymbol{\omega}$. Die Zentrifugalkräfte $\boldsymbol{F}_\mathrm{TZ}$ ergeben das Drehmoment $M=2\,d\,F_\mathrm{TZ}$. *Eigene Aufnahme in der Vorlesung, 13:46 Uhr.*

</figcaption>

</figure>

Man berechnet es leicht mit den Zentrifugalkräften $\boldsymbol{F}_\mathrm{TZ}$ <span class="zeit">[Aufn. 0:46]</span>. Sie liegen gegenüber, wirken in entgegengesetzte Richtungen und sind um $2d$ gegeneinander versetzt. Das Drehmoment beträgt

$$
M=2\,d\,F_\mathrm{TZ} .
$$

Es „sucht die Drehachse zu kippen“. Das Lager, das auf der Folie gelb gezeichnet ist, muss dieses Drehmoment aufnehmen <span class="zeit">[Aufn. 0:46]</span>.

<figure id="abb-wuchten-skizze">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/skript-04.svg" alt="Zwei gleiche Massen sitzen auf einer Linie durch den Massenmittelpunkt, aber schräg zur Drehachse. Der Körper ist statisch gewuchtet. Die beiden Zentr" loading="lazy" />

<figcaption>

Abbildung 5.2: Zwei gleiche Massen sitzen auf einer Linie durch den Massenmittelpunkt, aber schräg zur Drehachse. Der Körper ist statisch gewuchtet. Die beiden Zentrifugalkräfte bilden ein Kräftepaar und wollen die Achse kippen. (Eigene Zeichnung nach Folie 64.)

</figcaption>

</figure>

Der Ausweg ist das *dynamische Wuchten* <span class="zeit">[Aufn. 0:46]</span>. Auf Folie 64 steht:

> [!MERKE] Merke
> Rotiert der Körper um eine der drei Hauptträgheitsachsen, dann verschwindet das Drehmoment. Beim dynamischen Wuchten verändert man so lange die Massenverteilung, bis die Drehachse mit einer Hauptträgheitsachse übereinstimmt.

Man muss dazu zusätzliche Massen anbringen, damit die Drehachse zur freien Achse, also zur Hauptachse, wird <span class="zeit">[Aufn. 0:46]</span>. Das kennt man von Autoreifen <span class="zeit">[Aufn. 0:46]</span>. Dort sieht man kleine Gewichtsstücke an der Felge. In der Werkstatt wird genau dieses dynamische Wuchten ausgeführt. Dann bildet die Drehachse des Rades eine Hauptdrehachse, und das Auto „rüttelt“ nicht <span class="zeit">[Aufn. 0:47]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Rechenbeispiel.** Zwei Massen von je $m=50\,\mathrm{g}$ sitzen im Abstand $\rho=10\,\mathrm{cm}$ von der Drehachse und $d=5\,\mathrm{cm}$ über beziehungsweise unter dem Massenmittelpunkt, wie in Abbildung [5.2](#abb-wuchten-skizze). Die Achse dreht mit $1200$ Umdrehungen pro Minute, also $\omega=2\pi\cdot 20\,\mathrm{s^{-1}}\approx125{,}7\,\mathrm{s^{-1}}$. Jede Masse erfährt die Zentrifugalkraft $F_\mathrm{TZ}=m\,\omega^{2}\rho\approx 79\,\mathrm{N}$. Das Kräftepaar erzeugt das Drehmoment $M=2\,d\,F_\mathrm{TZ}\approx 7{,}9\,\mathrm{N\,m}$, das die Lager halten müssen. Es wächst mit dem Quadrat der Drehzahl. Verdoppelt man die Drehzahl, vervierfacht sich das Lagerdrehmoment.

Prof. Kröger sagte, dass er zu freien Achsen und Wuchten zunächst nicht mehr sagt. Er kommt darauf zurück, sobald die Eulerschen Gleichungen behandelt sind <span class="zeit">[Aufn. 0:47]</span>.

<a id="chap-euler"></a>

## 6 Die Eulerschen Gleichungen

### 6.1 Die Aufgabe

Es geht darum, die Bewegungsgleichung eines starren Körpers mit freier Drehachse zu lösen <span class="zeit">[Aufn. 0:47]</span>. Im Laborsystem gilt die einfache Gleichung

$$
\boldsymbol{M}=\left(\frac{\mathrm{d}\boldsymbol{L}}{\mathrm{d}t}\right)_{\!\mathrm{Labor}} .
$$

Der Haken liegt im Trägheitstensor <span class="zeit">[Aufn. 0:48]</span>. Der Körper dreht sich, also ändern sich im Laborsystem alle seine Einträge mit der Zeit. Man müsste $\boldsymbol{L}=\mathbf{I}(t)\,\boldsymbol{\omega}$ ableiten, und das ergibt eine „richtig komplizierte Gleichung“ <span class="zeit">[Aufn. 0:48]</span>. Die erste Idee ist deshalb, in ein *körperfestes* System zu wechseln <span class="zeit">[Aufn. 0:50]</span>. Dort ist der Trägheitstensor zeitlich konstant. Wählt man außerdem das Hauptachsensystem, hat er die Diagonalform <span class="zeit">[Aufn. 0:51]</span>. Das körperfeste System nennt Prof. Kröger $K$, das Laborsystem $L$.

### 6.2 Zeitableitung im rotierenden Bezugssystem

Dazu braucht man die Beziehung zwischen den Zeitableitungen in beiden Systemen <span class="zeit">[Aufn. 0:51]</span>. Für den Ortsvektor einer Bewegung gilt, wenn man vom Laborsystem in ein mit $\boldsymbol{\omega}$ rotierendes System geht <span class="zeit">[Aufn. 0:52]</span>:

$$
\frac{\mathrm{d}\boldsymbol{r}'}{\mathrm{d}t}\bigg|_{K}=\frac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}\bigg|_{L}-\boldsymbol{\omega}\times\boldsymbol{r} .
$$

Die Gleichung gilt für jeden Vektor $\boldsymbol{A}$, dessen Zeitableitung existiert <span class="zeit">[Aufn. 0:52]</span>, insbesondere für den Drehimpuls <span class="zeit">[Aufn. 0:53]</span>:

$$
\left(\frac{\mathrm{d}\boldsymbol{A}}{\mathrm{d}t}\right)_{\!L}=\left(\frac{\mathrm{d}\boldsymbol{A}}{\mathrm{d}t}\right)_{\!K}+\boldsymbol{\omega}\times\boldsymbol{A} .
$$

Prof. Kröger zeigte die Herleitung nicht. Er gab sie als Übungsaufgabe für eine Kreisbewegung auf <span class="zeit">[Aufn. 0:52]</span>. Auf der Tafel steht die Gleichung (Abbildung [6.1](#abb-tafel-koerperfest)), das iPad Prof. Krögers zeigt sie ebenfalls (Abbildung [6.2](#abb-ipad-koerperfest)).

<figure id="abb-tafel-koerperfest">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_koerperfest.jpg" alt="Tafel: Allgemeine Beschreibung der Rotation eines starren Körpers im körperfesten System. und daraus . Eigene Aufnahme in der Vorlesung, 13:56 Uhr." style="width:90%" loading="lazy" />

<figcaption>

Abbildung 6.1: Tafel: Allgemeine Beschreibung der Rotation eines starren Körpers im körperfesten System. $\left(\mathrm{d}\boldsymbol{L}/\mathrm{d}t\right)_K=\left(\mathrm{d}\boldsymbol{L}/\mathrm{d}t\right)_L-\boldsymbol{\omega}\times\boldsymbol{L}$ und daraus $\boldsymbol{M}=\left(\mathrm{d}\boldsymbol{L}/\mathrm{d}t\right)_K+\boldsymbol{\omega}\times\boldsymbol{L}$. *Eigene Aufnahme in der Vorlesung, 13:56 Uhr.*

</figcaption>

</figure>

<figure id="abb-ipad-koerperfest">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/ipad_koerperfest.jpg" alt="Das iPad des Dozenten mit derselben Herleitung. Unterklammert: „in “ und „Koordinaten in “. Eigene Aufnahme in der Vorlesung, 13:58 Uhr." style="width:85%" loading="lazy" />

<figcaption>

Abbildung 6.2: Das iPad des Dozenten mit derselben Herleitung. Unterklammert: $\mathrm{d}\boldsymbol{L}/\mathrm{d}t$ „in $K$“ und $\boldsymbol{\omega}\times\boldsymbol{L}$ „Koordinaten in $L$“. *Eigene Aufnahme in der Vorlesung, 13:58 Uhr.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Nachvollziehen am Kreis.** Ein Punkt bewegt sich auf einem Kreis mit Radius $R$ in der $xy$-Ebene, $\boldsymbol{r}(t)=R(\cos\omega t,\ \sin\omega t,\ 0)$, die Winkelgeschwindigkeit sei $\boldsymbol{\omega}=\omega\,\boldsymbol{e}_z$. Im Laborsystem ist
>
> $$
> \left(\frac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}\right)_{\!L}=R\omega(-\sin\omega t,\ \cos\omega t,\ 0).
> $$
>
> Das System, das mit dem Punkt mitdreht, sieht den Punkt ruhen, $\left(\mathrm{d}\boldsymbol{r}/\mathrm{d}t\right)_K=\boldsymbol{0}$. Das Kreuzprodukt ist $\boldsymbol{\omega}\times\boldsymbol{r}=\omega R(-\sin\omega t,\ \cos\omega t,\ 0)$. Beide Seiten der Beziehung stimmen also überein: $\left(\mathrm{d}\boldsymbol{r}/\mathrm{d}t\right)_L=\left(\mathrm{d}\boldsymbol{r}/\mathrm{d}t\right)_K+\boldsymbol{\omega}\times\boldsymbol{r}$.

### 6.3 Die Eulerschen Gleichungen in vektorieller Form

Setzt man $\boldsymbol{A}=\boldsymbol{L}$ ein und benutzt $\boldsymbol{M}=(\mathrm{d}\boldsymbol{L}/\mathrm{d}t)_L$, so ergibt sich (Folie 65)

$$
\boxed{\;\boldsymbol{M}=\left(\frac{\mathrm{d}\boldsymbol{L}}{\mathrm{d}t}\right)_{\!K}+\boldsymbol{\omega}\times\boldsymbol{L}\;}
$$

Das sind die *Eulerschen Gleichungen* in vektorieller Form (Abbildung [6.1](#abb-tafel-koerperfest), benannt nach Leonhard Euler). Drehmoment $\boldsymbol{M}$, Winkelgeschwindigkeit $\boldsymbol{\omega}$ und Drehimpuls $\boldsymbol{L}$ sind im Laborsystem angegeben, und $\mathrm{d}\boldsymbol{L}/\mathrm{d}t$ im körperfesten System <span class="zeit">[Aufn. 0:53]</span>.

Prof. Kröger nannte einen Nachteil <span class="zeit">[Aufn. 0:54]</span>: In der Gleichung treten Größen aus beiden Systemen auf, solche im Laborsystem ($\boldsymbol{\omega}$, $\boldsymbol{L}$) und eine im körperfesten System $(\mathrm{d}\boldsymbol{L}/\mathrm{d}t)_K$. Das gefällt ihm „noch nicht so richtig“ <span class="zeit">[Aufn. 0:54]</span>.

Auf Folie 66 steht der Ausweg: Es ist zeigbar, dass die Eulerschen Gleichungen im körperfesten System *allein* lauten

$$
\boxed{\;\boldsymbol{M}=\mathbf{I}\,\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}\;}
$$

Auf den Beweis ging Prof. Kröger nicht ein <span class="zeit">[Aufn. 0:55]</span>. Die Folie verweist auf ein Lehrbuch der Mechanik (F. Scheck, *Mechanics*, Springer 1999). Alle Größen sind dabei Komponenten im körperfesten System. Mit dieser Form wird gerechnet <span class="zeit">[Aufn. 0:55]</span>. Nach der Mitschrift ist das Drehmoment $\boldsymbol{M}$ meist im Laborsystem gegeben. Für die Komponentengleichungen in [Abschnitt 6.4](#ref-euler-komponenten) braucht man $M_a$, $M_b$, $M_c$ aber im Körpersystem, man muss es also dorthin umrechnen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Warum das im Körpersystem stimmt.** Im Hauptachsensystem ist $\boldsymbol{L}=\mathbf{I}\boldsymbol{\omega}$ mit konstanter Matrix $\mathbf{I}$. Dann ist $(\mathrm{d}\boldsymbol{L}/\mathrm{d}t)_K=\mathbf{I}\,\dot{\boldsymbol{\omega}}$. Zudem ist $\dot{\boldsymbol{\omega}}$ in beiden Systemen gleich, denn $\boldsymbol{\omega}\times\boldsymbol{\omega}=\boldsymbol{0}$. Setzt man das in die vektorielle Form ein, entsteht die Gleichung der Folie 66. Das ist der Grund, warum man im Körpersystem rechnet: Der Tensor ist dort konstant.

<a id="ref-euler-komponenten"></a>

### 6.4 Die Gleichungen in Komponenten

Man schreibt die Gleichung komponentenweise auf, und zwar in den Komponenten $a,b,c$ des Hauptachsensystems <span class="zeit">[Aufn. 1:00]</span>. Im Hauptachsensystem ist $\boldsymbol{L}=(I_a\omega_a,\ I_b\omega_b,\ I_c\omega_c)$, und das Kreuzprodukt hat die Komponenten

$$
(\boldsymbol{\omega}\times\boldsymbol{L})_a=\omega_b L_c-\omega_c L_b=(I_c-I_b)\,\omega_b\,\omega_c,
$$

und entsprechend für $b$ und $c$. Weil im Körpersystem der Trägheitstensor zeitlich konstant ist, braucht man keine Zeitableitungen der $I$ zu bilden <span class="zeit">[Aufn. 1:01]</span>. Es ergibt sich (Tafel um 14:03 Uhr):

$$
\begin{align*}
  I_a\,\dot\omega_a+(I_c-I_b)\,\omega_b\,\omega_c&=M_a,\\
  I_b\,\dot\omega_b+(I_a-I_c)\,\omega_c\,\omega_a&=M_b,\\
  I_c\,\dot\omega_c+(I_b-I_a)\,\omega_a\,\omega_b&=M_c .
\end{align*}
$$

Das ist dieselbe Gleichung, nur in Komponenten im körperfesten System <span class="zeit">[Aufn. 1:02]</span>.

> [!MERKE] Merke
> Die drei Eulerschen Gleichungen sind im Allgemeinen *gekoppelt*: Jede enthält die Winkelgeschwindigkeiten der beiden anderen Achsen. Das macht die Rechnung schwierig. Mit dieser Komponentenform wird in den folgenden Kapiteln gerechnet. Sind zwei Hauptträgheitsmomente gleich, vereinfacht sich das System stark (Kapitel [7](#chap-kreisel)).

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wann ist eine Drehung um eine Hauptachse stabil?** Ohne äußeres Drehmoment ($M_a=M_b=M_c=0$) dreht der Körper gleichmäßig um die Achse $a$, also $\omega_a=\Omega_0$, $\omega_b=\omega_c=0$. In diesem Absatz ist $a$ eine beliebige der drei Hauptachsen. Die Ordnung $I_a\le I_b\le I_c$ gilt hier nicht. Gibt man kleine Störungen $\omega_b,\omega_c$ dazu, so folgt aus den Eulerschen Gleichungen in erster Ordnung
>
> $$
> I_b\,\dot\omega_b=(I_c-I_a)\,\Omega_0\,\omega_c,
>   \qquad
>   I_c\,\dot\omega_c=(I_a-I_b)\,\Omega_0\,\omega_b .
> $$
>
> Daraus ergibt sich
>
> $$
> \ddot\omega_b=\frac{(I_c-I_a)(I_a-I_b)}{I_b\,I_c}\,\Omega_0^{2}\;\omega_b .
> $$
>
> Das ist eine Schwingungsgleichung (stabil), wenn der Vorfaktor negativ ist, also wenn $(I_c-I_a)(I_a-I_b)<0$. Das gilt genau dann, wenn $I_a$ das größte oder das kleinste der drei Hauptträgheitsmomente ist. Ist $I_a$ das mittlere, ist der Vorfaktor positiv, und die Störung wächst exponentiell an. Das erklärt das Umkippen des Tennisschlägers um die mittlere Achse. Das gilt für kleine Störungen, ideal starren Körper und ohne Energieverlust. Mit Energieverlust ist bei konstantem Drehimpuls nur die Achse des größten Hauptträgheitsmoments asymptotisch stabil (siehe Kapitel [5](#chap-wuchten)). Sind zwei Hauptträgheitsmomente gleich, ist der Vorfaktor null oder die Betrachtung ändert sich. Die Rechnung wurde mit einem Computeralgebrasystem kontrolliert.

<a id="chap-kreisel"></a>

## 7 Der drehmomentfreie symmetrische Kreisel

Beispiele sind wichtig, sagte Prof. Kröger <span class="zeit">[Aufn. 1:02]</span>, und begann mit Abschnitt 5.4.4.1, dem drehmomentfreien symmetrischen Kreisel. Er kündigte an, dass in der nächsten Woche „richtig viele Experimente“ dazu kommen.

### 7.1 Was „drehmomentfrei“ bedeutet

Ein symmetrischer Kreisel ist ein Kreisel, bei dem zwei Hauptträgheitsmomente gleich sind <span class="zeit">[Aufn. 1:03]</span>. Die Vorlesung nimmt $I_a=I_b\neq I_c$ an. Die $c$-Achse ist die *Figurenachse*, also die Symmetrieachse des Körpers (Folie 67, Abbildung [7.1](#abb-folie-kreisel)) <span class="zeit">[Aufn. 1:05]</span>. Bei einem rotationssymmetrischen Körper ist sie die Rotationssymmetrieachse des Trägheitsellipsoids.

<figure id="abb-folie-kreisel">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_kreisel.jpg" alt="Folie 67: Der drehmomentfreie symmetrische Kreisel mit der Figurenachse und . Eigene Aufnahme in der Vorlesung, 14:04 Uhr." style="width:65%" loading="lazy" />

<figcaption>

Abbildung 7.1: Folie 67: Der drehmomentfreie symmetrische Kreisel mit der Figurenachse $c$ und $I_a=I_b\neq I_c$. *Eigene Aufnahme in der Vorlesung, 14:04 Uhr.*

</figcaption>

</figure>

Der Dozent machte auf einen häufigen Sprachfehler aufmerksam <span class="zeit">[Aufn. 1:03]</span>:

> [!ACHTUNG] Vorsicht
> In Lehrbüchern liest man oft vom „kräftefreien“ Kreisel, und der Dozent sagt es selbst manchmal so. Das ist nicht korrekt. Der Kreisel ist *drehmomentfrei*, nicht kräftefrei <span class="zeit">[Aufn. 1:03]</span>. Es dürfen durchaus Kräfte wirken, nur ihr Drehmoment um den Schwerpunkt muss null sein.

Wie man das experimentell erreicht: Man unterstützt den Massenmittelpunkt, hängt ihn also auf <span class="zeit">[Aufn. 1:04]</span>. Dann übt die Gewichtskraft kein Drehmoment aus, in jeder Lage. Man nennt ihn dann (ungenau) kräftefrei, korrekt ist drehmomentfrei <span class="zeit">[Aufn. 1:04]</span>.

### 7.2 Erhaltungsgrößen und Schnittkurve

Im Laborsystem ist das äußere Drehmoment null <span class="zeit">[Aufn. 1:06]</span>. Aus $\boldsymbol{M}=\dot{\boldsymbol{L}}=\boldsymbol{0}$ folgt <span class="zeit">[Aufn. 1:06]</span>:

- Der Drehimpuls $\boldsymbol{L}$ ist nach Betrag *und Richtung* konstant.

- Die Rotationsenergie ist konstant, denn ohne äußere Drehmomente ändert sie sich nicht <span class="zeit">[Aufn. 1:07]</span>.

Für die Komponenten im Hauptachsensystem gilt (Tafel)

$$
|\boldsymbol{L}|=\text{konst.}\ \Longleftrightarrow\ L_a^{2}+L_b^{2}+L_c^{2}=C_1=\text{konst.},
$$

$$
W_\mathrm{rot}=\text{konst.}\ \Longleftrightarrow\ \frac{L_a^{2}}{I_a}+\frac{L_b^{2}}{I_b}+\frac{L_c^{2}}{I_c}=C_2=\text{konst.}
$$

Der Faktor $\tfrac12$ steckt dabei in der Konstanten $C_2$ <span class="zeit">[Aufn. 1:07]</span>. Das sind zwei Flächen im dreidimensionalen Raum der Komponenten $(L_a,L_b,L_c)$ <span class="zeit">[Aufn. 1:08]</span>. Die erste ist eine Kugel mit Radius $\sqrt{C_1}$, die zweite ein Ellipsoid, auf der Folie „zigarrenförmig“. Beide Bedingungen müssen gleichzeitig erfüllt sein. Die Spitze von $\boldsymbol{L}$ liegt deshalb auf der *Schnittkurve* der beiden Flächen <span class="zeit">[Aufn. 1:09]</span>.

<figure id="abb-folie-schnittkurve">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_schnittkurve.jpg" alt="Folie 69: Die Spitze von liegt auf der Schnittkurve aus Kugel () und Ellipsoid (). Eigene Aufnahme in der Vorlesung, 14:09 Uhr." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 7.2: Folie 69: Die Spitze von $\boldsymbol{L}$ liegt auf der Schnittkurve aus Kugel ($|\boldsymbol{L}|=\text{konst.}$) und Ellipsoid ($W_\mathrm{rot}=\text{konst.}$). *Eigene Aufnahme in der Vorlesung, 14:09 Uhr.*

</figcaption>

</figure>

Dafür gibt es nur bestimmte Lösungen. Prof. Kröger schaute sie sich anschließend an <span class="zeit">[Aufn. 1:09]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Beim symmetrischen Kreisel besteht die Schnittkurve aus zwei Kreisen um die $c$-Achse, einem für positives und einem für negatives $L_c$. Das passt zur Lösung in [Abschnitt 7.3](#ref-euler-loesung): $L_c=I_c\omega_c$ ist konstant, und $L_a^{2}+L_b^{2}=I_a^{2}A^{2}$ ist ebenfalls konstant.

<a id="ref-euler-loesung"></a>

### 7.3 Lösung der Eulerschen Gleichungen

Nun werden die Eulerschen Gleichungen angewendet <span class="zeit">[Aufn. 1:09]</span>. Man setzt $M_a=M_b=M_c=0$ und $I_a=I_b$ ein <span class="zeit">[Aufn. 1:10]</span>. Aus den Gleichungen von Kapitel [6](#chap-euler) wird:

$$
\begin{align*}
  I_a\,\dot\omega_a+(I_c-I_a)\,\omega_b\,\omega_c&=0,\\
  I_a\,\dot\omega_b-(I_c-I_a)\,\omega_a\,\omega_c&=0,\\
  I_c\,\dot\omega_c&=0 .
\end{align*}
$$

Die dritte Gleichung sagt: $\omega_c$ ist konstant, $\omega_c=C$. Mit der Abkürzung

$$
\Omega:=\frac{I_c-I_a}{I_a}\,\omega_c
$$

lauten die beiden ersten Gleichungen <span class="zeit">[Aufn. 1:10]</span>

$$
\dot\omega_a+\Omega\,\omega_b=0,
  \qquad
  \dot\omega_b-\Omega\,\omega_a=0,
  \qquad
  \omega_c=C=\text{konst.}
$$

Die Gleichungen sind gekoppelt, „aber sehr einfach gekoppelt“ <span class="zeit">[Aufn. 1:11]</span>. Man leitet die erste Gleichung nach der Zeit ab und setzt $\dot\omega_b$ aus der zweiten ein, und umgekehrt <span class="zeit">[Aufn. 1:11]</span>:

$$
\ddot\omega_a+\Omega\dot\omega_b=\ddot\omega_a+\Omega^{2}\omega_a=0,
  \qquad
  \ddot\omega_b-\Omega\dot\omega_a=\ddot\omega_b+\Omega^{2}\omega_b=0 .
$$

Das sind zwei Schwingungsgleichungen <span class="zeit">[Aufn. 1:13]</span>, wie beim harmonischen Oszillator, die Lösungen sind Sinus und Kosinus <span class="zeit">[Aufn. 1:13]</span>:

$$
\boxed{\ \omega_a=A\cos(\Omega t),\qquad \omega_b=A\sin(\Omega t)\ }
$$

mit einer Konstanten $A$ <span class="zeit">[Aufn. 1:13]</span>. Die Tafel (Abbildung [7.3](#abb-tafel-nutation)) zeigt die Rechnung.

<figure id="abb-tafel-nutation">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_nutation.jpg" alt="Tafel: Anwendung der Eulerschen Gleichungen auf und . Es folgt , , und „Nutationsbewegung mit “. Eigene Aufnahme in der Vorlesung, 14:17 Uhr." style="width:95%" loading="lazy" />

<figcaption>

Abbildung 7.3: Tafel: Anwendung der Eulerschen Gleichungen auf $M=0$ und $I_a=I_b$. Es folgt $\omega_a=A\cos\Omega t$, $\omega_b=A\sin\Omega t$, $\omega_c=C$ und „Nutationsbewegung mit $\Omega$“. *Eigene Aufnahme in der Vorlesung, 14:17 Uhr.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Probe.** Setzt man die Lösung ein, so ist $\dot\omega_a=-A\Omega\sin\Omega t=-\Omega\,\omega_b$ und $\dot\omega_b=A\Omega\cos\Omega t=\Omega\,\omega_a$. Beide Gleichungen sind erfüllt. Die allgemeine Lösung enthält noch eine Anfangsphase, $\omega_a=A\cos(\Omega t+\varphi_0)$ und $\omega_b=A\sin(\Omega t+\varphi_0)$. Die Vorlesung wählt den Zeitnullpunkt so, dass $\varphi_0=0$ ist. Die Konstante $A$ ist der Betrag des Anteils der Winkelgeschwindigkeit senkrecht zur Figurenachse. Sie ergibt sich aus den Anfangswerten.

#### Was die Lösung bedeutet

Der Betrag der Winkelgeschwindigkeit ist

$$
|\boldsymbol{\omega}|=\omega=\sqrt{\omega_a^{2}+\omega_b^{2}+\omega_c^{2}}=\sqrt{A^{2}+C^{2}}=\text{konst.}
$$

Setzt man $\omega_a$ und $\omega_b$ ein, kommt eine Konstante heraus <span class="zeit">[Aufn. 1:14]</span>. Bringt man einen symmetrischen drehmomentfreien Kreisel einmal zum Drehen, so bleibt die Drehgeschwindigkeit abgesehen von Reibung gleich: *Der Betrag von $\boldsymbol{\omega}$ ist konstant* <span class="zeit">[Aufn. 1:14]</span>.

Aber der Vektor selbst ändert sich mit der Zeit <span class="zeit">[Aufn. 1:15]</span>, denn $\omega_a=\omega_a(t)$ und $\omega_b=\omega_b(t)$. Die Spitze von $\boldsymbol{\omega}$ läuft im Körpersystem auf einem Kreis um die $c$-Achse. Diese Bewegung nennt man *Nutationsbewegung* <span class="zeit">[Aufn. 1:15]</span>, eine Art Nickbewegung <span class="zeit">[Aufn. 1:15]</span>, „mit der Kreisfrequenz $\Omega$“ <span class="zeit">[Aufn. 1:16]</span>. In $\Omega$ stecken die Trägheitsmomente $I_c$ und $I_a$.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Nutation und Präzession.** In der Literatur nennt man die Bewegung der Figurenachse um den festen Drehimpuls beim drehmomentfreien Kreisel oft auch „freie Präzession“. Die Vorlesung und die Folien sagen Nutation. Die automatische Zusammenfassung der Aufnahme sagt Präzession. Gemeint ist dieselbe Bewegung.
>
> **Zwei verschiedene Frequenzen.** Die Frequenz $\Omega=\frac{I_c-I_a}{I_a}\,\omega_c$ beschreibt, wie schnell sich $\boldsymbol{\omega}$ im Körpersystem um die Figurenachse dreht. Im Laborsystem läuft die Figurenachse um den festen Drehimpuls $\boldsymbol{L}$ mit der Kreisfrequenz $\omega_N=|\boldsymbol{L}|/I_a$. Beide Frequenzen hängen zusammen: Mit den Eulerwinkeln gilt $\omega_c=\dot\psi+\omega_N\cos\alpha$, und wegen $L\cos\alpha=L_c=I_c\omega_c$ folgt $\dot\psi=\omega_c-I_c\omega_c/I_a=-\Omega$. Die Drehung des Körpers um seine Figurenachse gegenüber dem mitlaufenden System hat also die Rate $-\Omega$.

### 7.4 Nutationskegel, Raumkegel und Körperkegel

Die Bewegung lässt sich mit drei Kegeln beschreiben (Folie 70, Abbildung [7.4](#abb-folie-nutation)) <span class="zeit">[Aufn. 1:16]</span>.

<figure id="abb-folie-nutation">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_nutation.jpg" alt="Folie 70: Nutationsbewegung eines symmetrischen drehmomentfreien Kreisels mit Nutationskegel, Raumkegel und Körperkegel. Eigene Aufnahme in der Vorles" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 7.4: Folie 70: Nutationsbewegung eines symmetrischen drehmomentfreien Kreisels mit Nutationskegel, Raumkegel und Körperkegel. *Eigene Aufnahme in der Vorlesung, 14:17 Uhr.*

</figcaption>

</figure>

Nutationskegel:  
Die Figurenachse $FA$ läuft auf ihm ab. Seine Symmetrieachse ist der feste Drehimpuls $\boldsymbol{L}$. Man kann sich das am Rad auf Folie 67 vorstellen: Die Achse des Rades saust auf einem Nutationskegel herum, mit der Nutationskreisfrequenz <span class="zeit">[Aufn. 1:16]</span>.

Raumkegel  
(auch *Rastpolkegel* oder *Herpolhodiekegel*): Die momentane Drehachse $\boldsymbol{\omega}$ läuft auf ihm ab. Wie der Nutationskegel hat er $\boldsymbol{L}=\text{konst.}$ als Symmetrieachse <span class="zeit">[Aufn. 1:17]</span>.

Körperkegel  
(auch *Gangpolkegel* oder *Polhodiekegel*): Seine Symmetrieachse ist die Figurenachse $FA$. Er rollt auf dem Raumkegel ab und berührt ihn längs der momentanen Drehachse $\boldsymbol{\omega}$ <span class="zeit">[Aufn. 1:17]</span>.

Die Nutationsbewegung entsteht, indem der Körperkegel auf dem Raumkegel abrollt <span class="zeit">[Aufn. 1:17]</span>. Der Dozent räumte ein, dass die Zeichnung abstrakt ist, und sagte, man müsse sie sich mehrmals überlegen und ansehen <span class="zeit">[Aufn. 1:18]</span>.

<figure id="abb-nutationskegel-skizze">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/skript-05.svg" alt="Schema der Nutationsbewegung in der Ebene, die , Figurenachse und enthält. Der Körperkegel mit der Figurenachse als Achse rollt auf dem Raumkegel ab. " loading="lazy" />

<figcaption>

Abbildung 7.5: Schema der Nutationsbewegung in der Ebene, die $\boldsymbol{L}$, Figurenachse $FA$ und $\boldsymbol{\omega}$ enthält. Der Körperkegel mit der Figurenachse als Achse rollt auf dem Raumkegel ab. Die Winkel sind nur zur Anschauung gewählt ($\alpha=20^\circ$, $\beta=34^\circ$). (Eigene Zeichnung nach Folie 70.)

</figcaption>

</figure>

### 7.5 Die Öffnungswinkel der Kegel

Zur genaueren Beschreibung führt Prof. Kröger Winkel ein <span class="zeit">[Aufn. 1:18]</span>. Die Figurenachse beschreibt einen Kegel um das feste $\boldsymbol{L}$ mit dem Öffnungswinkel $2\alpha$ <span class="zeit">[Aufn. 1:19]</span>. Er zeichnete dazu ein Diagramm <span class="zeit">[Aufn. 1:20]</span>:

- Die Achse $c$ ist die Figurenachse. Die Achsen $a$ und $b$ liegen senkrecht dazu, dort sind die Trägheitsmomente gleich <span class="zeit">[Aufn. 1:20]</span>.

- Der Drehimpuls $\boldsymbol{L}$ und die Winkelgeschwindigkeit $\boldsymbol{\omega}$ sind eingezeichnet. $\boldsymbol{\omega}$ muss nicht mehr parallel zu $\boldsymbol{L}$ sein, denn es ist eine freie Achse <span class="zeit">[Aufn. 1:21]</span>.

- $\boldsymbol{\omega}$ wird in eine Komponente *parallel* zur $c$-Achse und eine *senkrechte* Komponente zerlegt <span class="zeit">[Aufn. 1:22]</span>.

<figure id="abb-tafel-skizze">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_skizze.jpg" alt="Tafel: mit und . Links die Skizze mit , und den Winkeln. Eigene Aufnahme in der Vorlesung, 14:25 Uhr." style="width:90%" loading="lazy" />

<figcaption>

Abbildung 7.6: Tafel: $\boldsymbol{\omega}=\boldsymbol{\omega}_c+\boldsymbol{\omega}_\perp$ mit $\boldsymbol{\omega}_c\parallel c$ und $\boldsymbol{\omega}_\perp\perp c$. Links die Skizze mit $\boldsymbol{L}$, $\boldsymbol{\omega}$ und den Winkeln. *Eigene Aufnahme in der Vorlesung, 14:25 Uhr.*

</figcaption>

</figure>

Mit den Bezeichnungen der Tafel (Abbildung [7.6](#abb-tafel-skizze)) gilt <span class="zeit">[Aufn. 1:23]</span>

$$
\boldsymbol{\omega}=\boldsymbol{\omega}_c+\boldsymbol{\omega}_\perp,
  \qquad
  \omega_c=\omega_\parallel,
  \qquad
  |\boldsymbol{\omega}_\perp|=\omega_\perp=\sqrt{\omega_a^{2}+\omega_b^{2}}=A .
$$

Der Betrag $\omega_\perp$ ist also gerade die Konstante $A$ aus der Lösung. Der senkrechte Anteil $\boldsymbol{\omega}_\perp=(\omega_a,\omega_b,0)$ liegt in der $ab$-Ebene <span class="zeit">[Aufn. 1:24]</span>.

Der Drehimpuls ergibt sich als Matrix mal Winkelgeschwindigkeit <span class="zeit">[Aufn. 1:24]</span>. Wegen $I_a=I_b$ ist

$$
\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}=\begin{pmatrix}I_a&0&0\\0&I_a&0\\0&0&I_c\end{pmatrix}\begin{pmatrix}\omega_a\\\omega_b\\\omega_c\end{pmatrix}=I_a\,\boldsymbol{\omega}_\perp+I_c\,\boldsymbol{\omega}_c .
$$

Das heißt, $\boldsymbol{L}$ hat den Anteil $I_a\,\omega_\perp$ senkrecht und $I_c\,\omega_c$ parallel zur Figurenachse (Abbildung [7.7](#abb-vektordiagramm)).

<figure id="abb-vektordiagramm">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/skript-06.svg" alt="Zerlegung von und in Anteile parallel zur Figurenachse und senkrecht dazu. Hier ist gezeichnet. (Eigene Zeichnung nach Folie 68.)" loading="lazy" />

<figcaption>

Abbildung 7.7: Zerlegung von $\boldsymbol{\omega}$ und $\boldsymbol{L}$ in Anteile parallel zur Figurenachse $c$ und senkrecht dazu. Hier ist $I_c>I_a$ gezeichnet. (Eigene Zeichnung nach Folie 68.)

</figcaption>

</figure>

#### Der Winkel $\alpha$

Der Winkel $\alpha$ ist der kleinere Winkel zwischen der Figurenachse $c$ und dem Drehimpuls $\boldsymbol{L}$ <span class="zeit">[Aufn. 1:25]</span>. Er ist der halbe Öffnungswinkel des Nutationskegels. Aus dem Diagramm folgt

$$
\boxed{\ \tan\alpha=\frac{I_a\,\omega_\perp}{I_c\,\omega_c}=\frac{I_a}{I_c}\,\frac{\sqrt{\omega_a^{2}+\omega_b^{2}}}{\omega_c}=\frac{I_a}{I_c}\,\frac{A}{\omega_c}=\text{konst.}\ }
$$

Das stand an der Tafel (Abbildung [7.8](#abb-tafel-winkel)) <span class="zeit">[Aufn. 1:26]</span>. Wenn man die Größen kennt, kann man auch den Öffnungswinkel des Nutationskegels bestimmen <span class="zeit">[Aufn. 1:26]</span>.

<figure id="abb-tafel-winkel">

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_winkel.jpg" alt="Tafel: , mit , und mit Eigene Aufnahme in der Vorlesung, 14:28 Uhr." style="width:95%" loading="lazy" />

<figcaption>

Abbildung 7.8: Tafel: $\boldsymbol{L}=\mathbf{I}\boldsymbol{\omega}=I_a\boldsymbol{\omega}_\perp+I_c\boldsymbol{\omega}_c$, $\alpha:=\angle(c,\boldsymbol{L})=\text{konst.}$ mit $\tan\alpha=\frac{I_a}{I_c}\frac{A}{\omega_c}$, und $\beta:=\angle(\boldsymbol{\omega},\text{Figurenachse})$ mit $\sin\beta=\omega_\perp/\omega=A/\omega=\text{konst.}$ *Eigene Aufnahme in der Vorlesung, 14:28 Uhr.*

</figcaption>

</figure>

#### Der Winkel $\beta$

Der Winkel $\beta$ ist der Winkel zwischen $\boldsymbol{\omega}$ und der Figurenachse <span class="zeit">[Aufn. 1:27]</span>. Aus dem Diagramm folgt

$$
\boxed{\ \sin\beta=\frac{\omega_\perp}{\omega}=\frac{A}{\omega}=\text{konst.}\ }
$$

Auch dieser Winkel bleibt während der Nutationsbewegung konstant <span class="zeit">[Aufn. 1:27]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Gültigkeit der Winkelbeziehungen.** Sie gelten für den drehmomentfreien symmetrischen Kreisel ($M=0$, $I_a=I_b\neq I_c$) mit $A=\omega_\perp>0$. Eindeutig sind $\tan\beta=A/\omega_c$ und $\tan\alpha=(I_a/I_c)\,A/\omega_c$ mit $\alpha,\beta\in(0^\circ,180^\circ)$. Für $\omega_c>0$ liegen beide Winkel unter $90^\circ$. Bei $\omega_c<0$ sind die Winkel größer als $90^\circ$, man rechnet dann bequemer mit den Beträgen und der Drehrichtung. Die Form $\sin\beta=A/\omega$ legt $\beta$ nur bis auf $\beta\leftrightarrow180^\circ-\beta$ fest. Für $\omega_c=0$ ist $\alpha=\beta=90^\circ$, für $A=0$ gibt es keine Nutation. Die Beziehung $2(\beta-\alpha)$ für den Raumkegel gilt für $I_c>I_a$, für $I_c<I_a$ ist es $2(\alpha-\beta)$. Das Vorzeichen von $\Omega=\frac{I_c-I_a}{I_a}\omega_c$ bestimmt den Drehsinn von $\boldsymbol{\omega}$ im Körpersystem.

Folie 71 fasst zusammen:

> [!MERKE] Merke
> Die Figurenachse wandert auf dem Nutationskegel mit dem Öffnungswinkel $2\alpha$ um die raumfeste Drehimpulsachse. Die momentane Drehachse läuft auf dem Rastpolkegel (Herpolhodiekegel) mit dem Öffnungswinkel $2(\beta-\alpha)$ um die raumfeste Drehimpulsachse.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zusammenhang der beiden Winkel.** Aus $\tan\beta=\omega_\perp/\omega_c$ und $\tan\alpha=(I_a/I_c)\,\omega_\perp/\omega_c$ folgt
>
> $$
> \tan\alpha=\frac{I_a}{I_c}\,\tan\beta .
> $$
>
> Ist $I_c>I_a$ (oblater Kreisel, zum Beispiel eine Scheibe), so ist $\alpha<\beta$, und der Winkel zwischen $\boldsymbol{L}$ und $\boldsymbol{\omega}$ ist $\beta-\alpha$. Das entspricht Folie 71. Ist dagegen $I_c<I_a$ (prolater Kreisel, zum Beispiel eine Zigarre), so ist $\alpha>\beta$, und der Winkel zwischen $\boldsymbol{L}$ und $\boldsymbol{\omega}$ ist $\alpha-\beta$. Dann liegt $\boldsymbol{\omega}$ auf derselben Seite von $\boldsymbol{L}$ wie die Figurenachse. Für den sphärischen Kreisel ($I_a=I_c$) ist $\alpha=\beta$ und $\Omega=0$: $\boldsymbol{L}$ und $\boldsymbol{\omega}$ sind parallel, und es gibt keine Nutation.

> [!UNSICHER] Noch nicht sicher
> Die Aufnahme ist an den Stellen, an denen der Dozent die Winkel $\alpha$ und $\beta$ definiert, schlecht zu verstehen. Die automatische Zusammenfassung nennt die Formel für den Kegelöffnungswinkel deshalb „nicht zuverlässig lesbar“. Die Formeln in diesem Kapitel stammen vom Tafelfoto (Abbildung [7.8](#abb-tafel-winkel)), nicht aus dem Transkript. Sie stimmen mit der eigenen Herleitung aus dem Vektordiagramm überein.

<a id="chap-anhang"></a>

> [!TIP] Mehr dazu in der großen Simulation
> Die Eulerschen Gleichungen für drei verschiedene Hauptträgheitsmomente, mit stabiler und labiler Drehachse und den Polhodien auf der Drehimpulskugel: [Freier Kreisel und die labile mittlere Achse](https://applets.erikskopp.de/physik/freier-kreisel/).

## 8 Anhang

### 8.1 Zusammenfassung der wichtigsten Formeln

| **Größe** | **Formel** |
|:---|:---|
| Drehimpuls bei freier Achse | $\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}$, im Allgemeinen $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$ |
| Trägheitstensor | $I_{xx}=\int(y^2+z^2)\,\mathrm{d}m$, $I_{xy}=-\int xy\,\mathrm{d}m$ usw., symmetrisch |
| Rotationsenergie | $W_\mathrm{rot}=\tfrac12\,\boldsymbol{\omega}^{\mathsf T}\mathbf{I}\,\boldsymbol{\omega}$ |
| Trägheitsellipsoid | $1=\boldsymbol{\varrho}^{\mathsf T}\mathbf{I}\,\boldsymbol{\varrho}$, $\boldsymbol{\varrho}=\hat{\boldsymbol{\omega}}/\sqrt I$ |
| Hauptachsensystem | $\mathbf{I}=\mathrm{diag}(I_a,I_b,I_c)$, $I_a\le I_b\le I_c$ |
| Energie, Hauptachsen | $W_\mathrm{rot}=\tfrac12(I_a\omega_a^2+I_b\omega_b^2+I_c\omega_c^2)=\sum L_i^2/(2I_i)$ |
| Trägheitsmoment um beliebige Achse | $I=I_a\cos^2\alpha+I_b\cos^2\beta+I_c\cos^2\gamma$ |
| Wuchten | $M=2\,d\,F_\mathrm{TZ}$ bei zwei Massen |
| Eulersche Gleichungen (vektoriell) | $\boldsymbol{M}=\mathbf{I}\,\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}$ |
| Eulersche Gleichungen (Komponenten) | $I_a\dot\omega_a+(I_c-I_b)\omega_b\omega_c=M_a$ und zyklisch |
| Symmetrischer Kreisel, $M=0$ | $\omega_c=C$, $\omega_a=A\cos\Omega t$, $\omega_b=A\sin\Omega t$, $\Omega=\frac{I_c-I_a}{I_a}\omega_c$ |
| Winkel | $\tan\alpha=\frac{I_a}{I_c}\frac{A}{\omega_c}$, $\ \sin\beta=\frac{A}{\omega}$ |
| Kegelöffnungen | Nutationskegel $2\alpha$, Raumkegel $2(\beta-\alpha)$ |

### 8.2 Organisatorisches

Prof. Kröger kündigte eine Probeklausur für Montag an, die in der üblichen Übung stattfinden soll <span class="zeit">[Aufn. 1:28]</span>. Das Themengebiet sei etwas größer als bisher <span class="zeit">[Aufn. 1:28]</span>. Die schriftliche Ankündigung aus den Vorlesungsunterlagen nennt als Termin den 14. Dezember 2026 von 15:00 bis 16:30 Uhr. Erlaubt sind Kugelschreiber, Lineal, Geodreieck, ein Taschenrechner ohne Internetzugang und eine selbst erstellte Formelsammlung (DIN A4, Vorder- und Rückseite). Klausurbögen (DIN A4, kariert) muss man mitbringen. Für die folgende Woche kündigte Prof. Kröger viele Experimente an <span class="zeit">[Aufn. 1:02]</span>.

> [!UNSICHER] Noch nicht sicher
> Der Dozent nannte die Probeklausur „eine Klausur mit einem Test“. Was das genau heißt, ist in der Aufnahme nicht eindeutig zu verstehen. Ob die Hauptachsentransformation selbst geprüft wird, sagte er nicht. Er erwähnte nur, dass er sie in Übungen und Prüfungen eher selten erwartet <span class="zeit">[Aufn. 0:36]</span>.

### 8.3 Aufgaben des Dozenten zur Nachbereitung

Prof. Kröger stellte mehrere Nachbereitungsaufgaben. Sie sind hier mit den Stellen im Skript verknüpft:

- $I_{xx}$ für zwei Punktmassen nachrechnen <span class="zeit">[Aufn. 0:15]</span>: Abschnitt [2.3](#sec-hantel).

- Die übrigen Einträge des Trägheitstensors dieses Beispiels berechnen <span class="zeit">[Aufn. 0:16]</span>: Abschnitt [2.3](#sec-hantel) und Aufgabe 2.

- Die Lagrange-Identität an einem Beispiel prüfen <span class="zeit">[Aufn. 0:19]</span>: Kapitel [3](#chap-energie).

- Die Beziehung zwischen den Zeitableitungen im Labor- und im rotierenden System an einer Kreisbewegung zeigen <span class="zeit">[Aufn. 0:52]</span>: Kapitel [6](#chap-euler), Ergänzung „Nachvollziehen am Kreis“.

- Die Eulerschen Gleichungen für $I_a=I_b$ und $M=0$ einsetzen und die Bewegung herleiten: Kapitel [7](#chap-kreisel) und Aufgabe 8.

- Zur Statik fehlt noch eine Aufgabe <span class="zeit">[Aufn. 0:06]</span>.

<a id="sec-serie10"></a>

### 8.4 Hinweise zur Übungsserie 10

Die Übungsserie 10 gehört Prof. Kröger und ist hier nicht abgedruckt. Die Aufgaben 1 und 2 tragen einen Stern, der vermutlich bewertete Aufgaben kennzeichnet (nicht sicher). Deshalb gibt es hier nur Hinweise, welche Teile des Skripts helfen, und keine Lösungen:

- **Schwingende Stange.** Das Stück Energieerhaltung aus der Mechanik und der Satz von Steiner (Kapitel [1](#chap-rueckblick)) genügen. Die Rotationsenergie bei fester Achse ist $\tfrac12 I\omega^{2}$.

- **Rotierende Hantel.** Das ist das Beispiel aus Abschnitt [2.3](#sec-hantel), nur mit der Drehachse als $z$-Achse und der Hantel unter einem festen Winkel zu ihr. Man berechnet $\boldsymbol{L}=\sum m_i\,\boldsymbol{r}_i\times\boldsymbol{v}_i$ und das Drehmoment aus $\dot{\boldsymbol{L}}$ im Laborsystem. Teil (d) fragt nach dem Drehmoment auf die Lager (Kapitel [5](#chap-wuchten)).

- **Kollergang.** Die Abrollbedingung des Mahlsteins verknüpft seine Drehung mit der Drehung der Mühle. Die Drehimpulsänderung bei sich drehender Drehimpulsrichtung führt auf $\mathrm{d}\boldsymbol{L}/\mathrm{d}t=\boldsymbol{\omega}\times\boldsymbol{L}$ (Kapitel [6](#chap-euler)).

### 8.5 Quellenverzeichnis

#### 8.5.1 Material aus der Vorlesung

1.  Folien der Vorlesung „Starrer Körper“ vom 9. Dezember 2026 (Folien 45 bis 71). Sie gehören Prof. Kröger und sind nicht im Repository.

2.  Fotos der Vorlesung vom 9. Dezember 2026 (eigene Aufnahmen). Gezeigt sind Ausschnitte von Folien und Tafel.

3.  Handschriftliche Mitschrift der Vorlesung (sieben Seiten).

4.  Tonaufnahme der Vorlesung (etwa 88 Minuten) mit automatischem Transkript. Das Transkript enthält viele Erkennungsfehler und ist nur mit Vorsicht zu benutzen. Es ist die Quelle für die Zeitstempel.

5.  Automatisch erzeugte Zusammenfassung der Aufnahme. Sie wurde nur zum Abgleich benutzt, nicht als Quelle für Aussagen.

6.  Übungsserie 10 und die Ankündigung der Probeklausur aus den Vorlesungsunterlagen.

#### 8.5.2 Literatur, auf die die Folien verweisen

- W. Demtröder: *Experimentalphysik 1*. Springer, 2013.

- R. Gross, A. Marx: *Physik 1*. Vorlesungsskript, TU München, WS 1999/2000.

- F. Scheck: *Mechanics*. Springer, 1999.

> [!UNSICHER] Noch nicht sicher
> **Grenzen der Überprüfung.** Die grünen Kästen stammen aus Standardwissen der klassischen Mechanik (Spektralsatz, Trägheitsmomente des Quaders, Stabilität der Drehung um Hauptachsen, Nutationsfrequenz im Laborsystem). Die Rechnungen habe ich mit einem Computeralgebrasystem und mit Zahlenbeispielen nachgerechnet. Die Lehrbücher habe ich dafür nicht aufgeschlagen. Vor dem Zitieren in einer Arbeit sollten die Formeln in einem Lehrbuch gegengeprüft werden.

### 8.6 Offene Fragen

- Welche Gleichgewichtsarten nannte Prof. Kröger bei der Statik, und welche Aufgabe fehlt dazu?

- Was bedeutet „eine Klausur mit einem Test“?

- Wie viel vom Stoff dieses Kapitels (Hauptachsentransformation, Eulersche Gleichungen) wird in der Probeklausur verlangt?

- Welches Experiment zeigt Prof. Kröger in der nächsten Woche zu den freien Achsen?

<a id="chap-uebungen"></a>

## 9 Übungsaufgaben

Versuche zuerst alle Aufgaben selbst. Die Lösungen stehen am Ende des Kapitels. Die Aufgaben sind eigene Aufgaben zum Stoff der Vorlesung. Sie stammen nicht aus der Übungsserie Prof. Krögers. Zu den Aufgaben der Serie 10 stehen Hinweise in Abschnitt [8.4](#sec-serie10).

### Trägheitstensor und Rotationsenergie

1.  Warum reicht bei einer festen Drehachse ein einzelnes Trägheitsmoment, bei einer freien Achse aber nicht? In welchen Fällen sind $\boldsymbol{L}$ und $\boldsymbol{\omega}$ trotzdem parallel?

2.  Zwei Punktmassen mit $m_1=m_2=1\,\mathrm{kg}$ sind starr verbunden wie in Abschnitt [2.3](#sec-hantel). Die Gesamtmasse ist $m=2\,\mathrm{kg}$, die halbe Länge $l=0{,}3\,\mathrm{m}$ und der Winkel $\varphi=60^{\circ}$. Berechne den Trägheitstensor $\mathbf{I}$ in $\mathrm{kg\,m^2}$ und prüfe die Symmetrie und die Spur.

3.  Für dieselbe Anordnung dreht der Körper mit $\omega=5\,\mathrm{s^{-1}}$ einmal um die $z$-Achse und einmal um die $x$-Achse. Berechne jeweils $\boldsymbol{L}$, den Winkel zwischen $\boldsymbol{L}$ und $\boldsymbol{\omega}$ und die Rotationsenergie.

4.  Bestimme die Hauptträgheitsmomente der Anordnung aus Aufgabe 2 und die Richtung der Hauptachse mit dem kleinsten Moment. Um welche Kreiselart handelt es sich? Wie sieht das Trägheitsellipsoid aus?

### Hauptachsen und Kreiselarten

1.  Ein homogener Quader hat die Masse $M=6\,\mathrm{kg}$ und die Kantenlängen $0{,}3\,\mathrm{m}$, $0{,}2\,\mathrm{m}$ und $0{,}1\,\mathrm{m}$. Für die Achse durch den Mittelpunkt parallel zu einer Kante gilt: $I=M(\ell_2^{2}+\ell_3^{2})/12$ mit den beiden anderen Kantenlängen $\ell_2,\ell_3$.

    1.  Berechne die drei Hauptträgheitsmomente und ordne sie. Welche Kreiselart ist es?

    2.  Berechne die Halbachsen $1/\sqrt{I}$ des Trägheitsellipsoids. Welche Richtung ist die längste?

    3.  Welche der drei Achsen sind für eine freie Drehung stabil? (Hinweis: Kapitel [6](#chap-euler), Ergänzung zur Stabilität.)

    4.  Ein Würfel mit gleicher Masse und der Kantenlänge $0{,}3\,\mathrm{m}$: Berechne sein Hauptträgheitsmoment. Welche Kreiselart ist das? Ist er rotationssymmetrisch?

2.  Erkläre, warum die Folien 52 und 60 für den prolaten Kreisel verschiedene Ungleichungen angeben, obwohl beide richtig sind.

### Wuchten

1.  Zwei Massen von je $80\,\mathrm{g}$ sitzen wie in Abbildung [5.2](#abb-wuchten-skizze) im Abstand $\rho=15\,\mathrm{cm}$ von der Drehachse, $d=4\,\mathrm{cm}$ über beziehungsweise unter dem Massenmittelpunkt. Die Drehzahl beträgt $900$ Umdrehungen pro Minute.

    1.  Berechne die Zentrifugalkraft einer Masse und das Drehmoment auf die Lager.

    2.  Auf welchen Wert steigt das Drehmoment, wenn man die Drehzahl verdoppelt?

    3.  Erkläre in zwei Sätzen den Unterschied zwischen statischem und dynamischem Wuchten.

### Eulersche Gleichungen und Kreisel

1.  (Aufgabe Prof. Krögers zur Nachbereitung.) Setze $M_a=M_b=M_c=0$ und $I_a=I_b$ in die Eulerschen Gleichungen ein. Zeige, dass $\omega_c$ konstant ist und dass $\omega_a$ und $\omega_b$ Schwingungsgleichungen erfüllen. Gib die Lösung an und zeige, dass $|\boldsymbol{\omega}|$ konstant ist.

2.  Eine dünne homogene Kreisscheibe mit Masse $M$ und Radius $R$ hat $I_c=\tfrac12MR^{2}$ um ihre Figurenachse und $I_a=I_b=\tfrac14MR^{2}$ um einen Durchmesser. Sie dreht sich drehmomentfrei.

    1.  Welche Kreiselart ist die Scheibe? Berechne $\Omega/\omega_c$.

    2.  Die Scheibe dreht mit $\omega_c=10\,\mathrm{s^{-1}}$ um ihre Figurenachse, und ihre Winkelgeschwindigkeit hat zusätzlich einen senkrechten Anteil $\omega_\perp=1\,\mathrm{s^{-1}}$. Berechne $|\boldsymbol{\omega}|$, die Winkel $\alpha$ und $\beta$ und die Öffnungswinkel von Nutationskegel, Raumkegel und Körperkegel.

    3.  Wie lange dauert ein Umlauf von $\boldsymbol{\omega}$ um die Figurenachse im Körpersystem?

    4.  Im Laborsystem läuft die Figurenachse um $\boldsymbol{L}$ mit $\omega_N=|\boldsymbol{L}|/I_a$. Wie viele Umläufe macht sie ungefähr pro Eigendrehung der Scheibe?

3.  Zeige mit den Eulerschen Gleichungen: Bei einem sphärischen Kreisel ($I_a=I_b=I_c$) ohne Drehmoment ist $\boldsymbol{\omega}$ konstant, und $\boldsymbol{L}$ ist parallel zu $\boldsymbol{\omega}$.

### Lösungen

#### Zu Aufgabe 1

Bei fester Achse hat $\boldsymbol{\omega}$ immer die gleiche Richtung, und es gibt nur eine Zahl $I$ mit $L_\parallel=I\omega$ für die Komponente entlang der Achse. Bei einer freien Achse kann $\boldsymbol{\omega}$ in jede Richtung zeigen. Jede Richtung hat ein anderes Verhältnis von Drehimpuls zu Winkelgeschwindigkeit, und die Nebendiagonalelemente koppeln die Komponenten. Man braucht dann eine Matrix, den Trägheitstensor. $\boldsymbol{L}$ und $\boldsymbol{\omega}$ sind parallel, wenn die Drehachse eine *Hauptachse* ist, und beim sphärischen Kreisel für jede Achse. Auch bei einer festen Achse ist $\boldsymbol{L}$ nur dann parallel zu ihr, wenn sie eine Hauptachse ist. Sonst hat $\boldsymbol{L}$ senkrechte Anteile $I_{xz}\omega$ und $I_{yz}\omega$, und das Lager muss ein Drehmoment aufnehmen.

#### Zu Aufgabe 2

Es ist $m\,l^{2}=2\cdot0{,}09\,\mathrm{kg\,m^2}=0{,}18\,\mathrm{kg\,m^2}$, $\sin^{2}60^\circ=0{,}75$, $\cos^{2}60^\circ=0{,}25$ und $\sin60^\circ\cos60^\circ=0{,}433$. Damit

$$
\mathbf{I}=\begin{pmatrix}0{,}135&-0{,}0779&0\\-0{,}0779&0{,}045&0\\0&0&0{,}18\end{pmatrix}\,\mathrm{kg\,m^2}.
$$

Die gemischten Einträge sind gleich, der Tensor ist symmetrisch. Die Spur ist $0{,}135+0{,}045+0{,}18=0{,}36\,\mathrm{kg\,m^2}=2\,m\,l^{2}$.

#### Zu Aufgabe 3

*Um die $z$-Achse:* $\boldsymbol{L}=\mathbf{I}\,\omega\,\boldsymbol{e}_z=0{,}18\cdot5\,\boldsymbol{e}_z=0{,}9\,\boldsymbol{e}_z\ \mathrm{kg\,m^2\,s^{-1}}$. $\boldsymbol{L}\parallel\boldsymbol{\omega}$, Winkel $0^\circ$. Energie $W=\tfrac12 I_{zz}\omega^{2}=\tfrac12\cdot0{,}18\cdot25=2{,}25\,\mathrm{J}$.

*Um die $x$-Achse:* $\boldsymbol{L}=5\cdot(0{,}135,\,-0{,}0779,\,0)=(0{,}675,\,-0{,}390,\,0)\ \mathrm{kg\,m^2\,s^{-1}}$. Der Betrag ist $|\boldsymbol{L}|=0{,}779$. Der Winkel folgt aus $\cos\theta=\boldsymbol{L}\cdot\boldsymbol{\omega}/(|\boldsymbol{L}|\,|\boldsymbol{\omega}|)=0{,}675/0{,}779=0{,}866$, also $\theta=30^\circ$. $\boldsymbol{L}$ und $\boldsymbol{\omega}$ sind nicht parallel, der Winkel ist $90^\circ-\varphi$. Die Energie ist $W=\tfrac12\boldsymbol{\omega}\cdot\boldsymbol{L}=\tfrac12\cdot5\cdot0{,}675=1{,}69\,\mathrm{J}$ (gleich $\tfrac12I_{xx}\omega^{2}$ mit $I_{xx}=0{,}135$).

#### Zu Aufgabe 4

Die $z$-Achse ist schon eine Hauptachse mit $I=0{,}18\,\mathrm{kg\,m^2}$, denn die dritte Zeile und Spalte enthalten außer $I_{zz}$ nur Nullen. Der $2\times2$-Block hat die Spur $0{,}18$ und die Determinante $0{,}135\cdot0{,}045-0{,}0779^{2}=0$. Seine Eigenwerte sind also $0$ und $0{,}18$. Die Hauptträgheitsmomente sind

$$
I_a=0,\qquad I_b=I_c=0{,}18\,\mathrm{kg\,m^2}.
$$

Die Hauptachse mit $I_a=0$ ist die Verbindungslinie der beiden Massen, Richtung $(\cos\varphi,\sin\varphi,0)$. Punktmassen auf der Achse haben keinen Abstand zu ihr. Wegen $I_a<I_b=I_c$ ist es ein *prolater symmetrischer Kreisel*. Das Trägheitsellipsoid hat in Richtung $a$ die Halbachse $1/\sqrt{0}=\infty$ und ist dort ein unendlich langer Zylinder mit Radius $1/\sqrt{0{,}18}\approx2{,}36\,\mathrm{kg^{-1/2}\,m^{-1}}$.

#### Zu Aufgabe 5

**(a)** Achse parallel zur Kante $0{,}3\,\mathrm{m}$: $I=6\cdot(0{,}2^{2}+0{,}1^{2})/12=0{,}025\,\mathrm{kg\,m^2}$. Achse parallel zu $0{,}2\,\mathrm{m}$: $6\cdot(0{,}3^{2}+0{,}1^{2})/12=0{,}050\,\mathrm{kg\,m^2}$. Achse parallel zu $0{,}1\,\mathrm{m}$: $6\cdot(0{,}3^{2}+0{,}2^{2})/12=0{,}065\,\mathrm{kg\,m^2}$. Mit der Konvention $I_a\le I_b\le I_c$ ist

$$
I_a=0{,}025,\qquad I_b=0{,}050,\qquad I_c=0{,}065\ \ \text{(in }\mathrm{kg\,m^2}\text{)} .
$$

Alle drei sind verschieden, also ist es ein *asymmetrischer Kreisel*.

**(b)** Halbachsen $1/\sqrt{I}$: $6{,}32$, $4{,}47$ und $3{,}92$ in $\mathrm{kg^{-1/2}\,m^{-1}}$. Die längste Halbachse gehört zum kleinsten Trägheitsmoment, also zur Achse parallel zur längsten Kante $0{,}3\,\mathrm{m}$.

**(c)** Stabil sind die Achsen mit dem kleinsten und dem größten Moment, also $I_a$ (Achse parallel zur längsten Kante) und $I_c$ (Achse parallel zur kürzesten Kante). Die Achse mit dem mittleren Moment $I_b$ ist instabil.

**(d)** Für jede Achse durch den Mittelpunkt gilt $I=M\ell^{2}/6=6\cdot0{,}09/6=0{,}09\,\mathrm{kg\,m^2}$. Alle drei Hauptträgheitsmomente sind gleich, es ist ein *sphärischer Kreisel*. Der Würfel ist *nicht* rotationssymmetrisch. Das Trägheitsellipsoid ist eine Kugel, der Körper nicht.

#### Zu Aufgabe 6

Die Folien benennen die Achsen verschieden. Folie 52 nennt immer die Symmetrieachse $c$. Für den Zylinder (langgestreckt) ist das Moment um diese Achse das kleinere, also $I_a=I_b>I_c$. Folie 60 folgt der Konvention $I_a\le I_b\le I_c$ und nennt die Symmetrieachse $a$, dann ist $I_a<I_b=I_c$. Es ist derselbe Körper, nur die Buchstaben sind vertauscht.

#### Zu Aufgabe 7

**(a)** $\omega=2\pi\cdot15\,\mathrm{s^{-1}}=94{,}2\,\mathrm{s^{-1}}$. $F_\mathrm{TZ}=m\omega^{2}\rho=0{,}08\cdot94{,}2^{2}\cdot0{,}15=107\,\mathrm{N}$. Das Drehmoment ist $M=2\,d\,F_\mathrm{TZ}=2\cdot0{,}04\cdot107\approx8{,}5\,\mathrm{N\,m}$.

**(b)** Die Kraft wächst mit $\omega^{2}$, das Drehmoment ebenso. Bei doppelter Drehzahl ist $M\approx34\,\mathrm{N\,m}$, also viermal so groß.

**(c)** Statisches Wuchten legt die Drehachse durch den Schwerpunkt, damit keine Kraft auf das Lager wirkt. Dynamisches Wuchten sorgt zusätzlich dafür, dass die Achse eine Hauptträgheitsachse ist, damit auch kein Kippmoment auf das Lager wirkt.

#### Zu Aufgabe 8

Mit $M_a=M_b=M_c=0$ und $I_a=I_b$ lauten die Gleichungen

$$
I_a\dot\omega_a+(I_c-I_a)\omega_b\omega_c=0,\quad
  I_a\dot\omega_b-(I_c-I_a)\omega_a\omega_c=0,\quad
  I_c\dot\omega_c=0 .
$$

Die dritte Gleichung gibt $\omega_c=C$. Mit $\Omega=(I_c-I_a)\,C/I_a$ folgt $\dot\omega_a=-\Omega\omega_b$ und $\dot\omega_b=\Omega\omega_a$. Ableiten und Einsetzen ergibt $\ddot\omega_a=-\Omega\dot\omega_b=-\Omega^{2}\omega_a$ und $\ddot\omega_b=\Omega\dot\omega_a=-\Omega^{2}\omega_b$. Das sind Schwingungsgleichungen mit der allgemeinen Lösung $\omega_a=A\cos(\Omega t+\varphi_0)$, $\omega_b=A\sin(\Omega t+\varphi_0)$ mit einer Anfangsphase $\varphi_0$. Die Vorlesung setzt $\varphi_0=0$. Der Betrag ist $|\boldsymbol{\omega}|=\sqrt{A^{2}\cos^{2}\Omega t+A^{2}\sin^{2}\Omega t+C^{2}}=\sqrt{A^{2}+C^{2}}$, also konstant.

#### Zu Aufgabe 9

**(a)** Es ist $I_a=I_b<I_c$, also ein *oblater symmetrischer Kreisel*. $\Omega/\omega_c=(I_c-I_a)/I_a=(\tfrac12-\tfrac14)/\tfrac14=1$. Die Nutationsfrequenz im Körpersystem ist also gleich der Eigendrehfrequenz.

**(b)** $|\boldsymbol{\omega}|=\sqrt{101}\,\mathrm{s^{-1}}\approx10{,}05\,\mathrm{s^{-1}}$. $\tan\beta=\omega_\perp/\omega_c=0{,}1$, also $\beta=5{,}71^\circ$. $\tan\alpha=(I_a/I_c)\tan\beta=0{,}5\cdot0{,}1=0{,}05$, also $\alpha=2{,}86^\circ$. Der Winkel zwischen $\boldsymbol{L}$ und $\boldsymbol{\omega}$ ist $\beta-\alpha=2{,}85^\circ$. Die Öffnungswinkel sind $2\alpha=5{,}72^\circ$ (Nutationskegel), $2(\beta-\alpha)=5{,}70^\circ$ (Raumkegel) und $2\beta=11{,}42^\circ$ (Körperkegel).

**(c)** Mit $\Omega=\omega_c=10\,\mathrm{s^{-1}}$ ist die Umlaufzeit $T=2\pi/\Omega=0{,}628\,\mathrm{s}$.

**(d)** $|\boldsymbol{L}|=\sqrt{(I_a\omega_\perp)^{2}+(I_c\omega_c)^{2}}=\sqrt{(0{,}25\cdot1)^{2}+(0{,}5\cdot10)^{2}}\,MR^{2}=5{,}006\,MR^{2}\,\mathrm{s^{-1}}$. Damit $\omega_N=|\boldsymbol{L}|/I_a=20{,}02\,\mathrm{s^{-1}}$, also das $2{,}002$-fache der Eigendrehfrequenz. Die Figurenachse läuft pro Eigendrehung der Scheibe etwa *zweimal* um $\boldsymbol{L}$. Das kennt man vom Wackeln einer schräg geworfenen Scheibe: Sie wackelt etwa doppelt so schnell, wie sie sich dreht.

#### Zu Aufgabe 10

Mit $I_a=I_b=I_c=I$ werden die Faktoren $(I_c-I_b)$, $(I_a-I_c)$ und $(I_b-I_a)$ alle null. Die Gleichungen lauten $I\dot\omega_a=I\dot\omega_b=I\dot\omega_c=0$. Also ist $\boldsymbol{\omega}$ konstant (nach Betrag und Richtung). Der Tensor ist $\mathbf{I}=I\cdot\mathbf{1}$, damit ist $\boldsymbol{L}=I\,\boldsymbol{\omega}$ und $\boldsymbol{L}\parallel\boldsymbol{\omega}$. Das entspricht $\Omega=0$ aus Kapitel [7](#chap-kreisel): Es gibt keine Nutation.

<a id="chap-weitere-uebungen"></a>

## 10 Weitere Übungen, Selbsttests, Wissensfragen und Rechenbeispiele

Dieses Kapitel sammelt eigene Aufgaben, Selbsttests, Wissensfragen und Rechenbeispiele zum Stoff der Stunde. Sie stammen nicht vom Dozenten und sind keine Aufgaben aus bewerteten Übungsblättern. Alle Zahlenwerte sind nachgerechnet. Die Kästen haben dieselben Farben wie im übrigen Text, die cyanfarbenen sind Selbsttests, die grünen Rechenbeispiele und Musterantworten.

### 10.1 Übungsaufgaben

Eigene Übungen, sie sagen nichts darüber, was geprüft wird. Beachte den Hinweis zum Dozent: Beispiele sind wichtig <span class="zeit">[Aufn. 1:02]</span>.

1.  Hantel mit $m=1{,}0\,\mathrm{kg}$ (Gesamtmasse), $l=0{,}2\,\mathrm m$, $\varphi=60^\circ$ dreht mit $\omega=10\,\mathrm s^{-1}$ um die $y$-Achse. Berechne $\boldsymbol{L}$ und den Winkel zwischen $\boldsymbol{L}$ und $\boldsymbol{\omega}$.

2.  Ein symmetrischer drehmomentfreier Kreisel hat $I_a=I_b=2\,\mathrm{kg\,m^2}$, $I_c=3\,\mathrm{kg\,m^2}$ und $\omega_c=10\,\mathrm s^{-1}$. Berechne $\Omega$ und die Periode der Nutation.

3.  Mit $A=3\,\mathrm s^{-1}$ (Kreisel von A2): Berechne $\alpha$, $\beta$ und den Öffnungswinkel des Raumkegels.

4.  Klassifiziere: Würfel, Zigarre, Scheibe, Quader mit drei verschiedenen Kanten. Welche Achse ist bei einem Quader mit $I_1<I_2<I_3$ instabil?

5.  Zwei Massen von je $0{,}1\,\mathrm{kg}$, $\rho=8\,\mathrm{cm}$, $d=4\,\mathrm{cm}$, $900$ Umdrehungen pro Minute. Berechne das Lagerdrehmoment.

6.  Beschreibe an einem Autoreifen den Unterschied zwischen statischem und dynamischem Wuchten.

### 10.2 Lösungen

1.  $m\,l^2=0{,}04\,\mathrm{kg\,m^2}$ und $\omega=10\,\mathrm s^{-1}$, also

    $$
    \boldsymbol{L}=\mathbf{I}\,\omega\boldsymbol{e}_y=0{,}4\,(-\sin60^\circ\cos60^\circ,\ \cos^2 60^\circ,\ 0)\,\mathrm{kg\,m^2/s}=(-0{,}173;\,0{,}100;\,0)\,\mathrm{kg\,m^2/s}.
    $$

    $\left|\boldsymbol{L}\right|=0{,}2\,\mathrm{kg\,m^2/s}$, also $\cos\theta=L_y/\left|\boldsymbol{L}\right|=0{,}5$ und $\theta=60^\circ$.

2.  $\Omega=\dfrac{3-2}{2}\cdot10\,\mathrm s^{-1}=5\,\mathrm s^{-1}$, Periode $T=2\pi/\Omega=1{,}26\,\mathrm s$.

3.  $\tan\alpha=\frac23\cdot\frac{3}{10}=0{,}2$, $\alpha=11{,}3^\circ$. $\tan\beta=A/\omega_c=0{,}3$, $\beta=16{,}7^\circ$ (Kontrolle $\sin\beta=3/\sqrt{109}=0{,}287$). Raumkegel $2(\beta-\alpha)=10{,}8^\circ$ (oblat, $I_c>I_a$).

4.  Würfel sphärisch, Zigarre prolat, Scheibe oblat, Quader asymmetrisch. Bei kleinen Störungen und ohne Energieverlust ist die Drehung um die Achse des mittleren Hauptträgheitsmoments $I_2$ instabil. Mit Energieverlust ist nur die Achse des größten $I_3$ stabil.

5.  $\omega=2\pi\cdot15\,\mathrm s^{-1}=94{,}2\,\mathrm s^{-1}$, $F_\mathrm{TZ}=0{,}1\cdot94{,}2^2\cdot0{,}08\,\mathrm N=71{,}1\,\mathrm N$, $M=2dF_\mathrm{TZ}=5{,}7\,\mathrm{N\,m}$.

6.  Statisch: Die Achse geht durch den Schwerpunkt, keine unwuchtbedingte Lagerkraft (das Gewicht trägt das Lager weiter). Dynamisch: Zusätzlich muss die Achse eine Hauptachse sein, sonst wirkt ein Kippmoment, das man mit Gewichten an der Felge beseitigt.

### 10.3 Selbsttests mit Musterantworten

**Das Trägheitsellipsoid**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum ist $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$ möglich, und wann gilt doch $\boldsymbol{L}\parallel\boldsymbol{\omega}$?
>
> 2.  Was zeigt das Trägheitsellipsoid, und wie hängen Halbachse und $I$ zusammen?
>
> **Muster:** (1) Die Nebendiagonalelemente von $\mathbf{I}$ koppeln die Komponenten, $\mathbf{I}$ dreht $\boldsymbol{\omega}$. $\boldsymbol{L}\parallel\boldsymbol{\omega}$ gilt bei Drehung um eine Hauptachse (alle Nebenelemente null). (2) Es fasst das Trägheitsverhalten zusammen, die Länge in Richtung $\hat{\boldsymbol{\omega}}$ ist $1/\sqrt I$.

**Freie Achsen und Wuchten**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist ein Hauptachsensystem, und was verlangt der Dozent dazu?
>
> 2.  Ordne Kreiselarten nach den Hauptträgheitsmomenten und nenne je ein Beispiel.
>
> 3.  Unterschied statisches und dynamisches Wuchten?
>
> **Muster:** (1) Körperfestes System, in dem $\mathbf{I}$ diagonal ist; man muss die Begriffe kennen, die Transformation nicht rechnen. (2) Asymmetrisch alle verschieden (Quader), prolat $I_a<I_b=I_c$ (Zigarre), oblat $I_a=I_b<I_c$ (Scheibe), sphärisch alle gleich (Würfel). (3) Statisch: Achse durch den Schwerpunkt, keine Lagerkraft. Dynamisch: zusätzlich Achse $=$ Hauptachse, kein Kippmoment.

**Der drehmomentfreie symmetrische Kreisel**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Schreibe die Eulerschen Gleichungen in Hauptachsenkomponenten auf. Was vereinfacht sich beim symmetrischen, drehmomentfreien Kreisel?
>
> 2.  Beschreibe die Nutation mit den drei Kegeln. Wann gibt es keine?
>
> **Muster:** (1) Siehe [Abschnitt 6.4](#ref-euler-komponenten). Mit $M=0$, $I_a=I_b$ bleibt $\omega_c$ konstant und $\omega_a$, $\omega_b$ schwingen mit $\Omega=\frac{I_c-I_a}{I_a}\omega_c$. (2) Figurenachse auf dem Nutationskegel um $\boldsymbol{L}$, $\boldsymbol{\omega}$ auf dem Raumkegel, der Körperkegel rollt auf dem Raumkegel ab. Keine Nutation beim sphärischen Kreisel ($\Omega=0$).

### 10.4 Rechenbeispiele und weitere Ergänzungen

**Rechenbeispiele**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Lagerdrehmoment beim Wuchten
> Zwei Massen von je $m=50\,\mathrm g$, Abstand $\rho=10\,\mathrm{cm}$ von der Achse, $d=5\,\mathrm{cm}$ über und unter dem Massenmittelpunkt, $1200$ Umdrehungen pro Minute. $\omega=2\pi\cdot20\,\mathrm s^{-1}=125{,}7\,\mathrm s^{-1}$, $F_\mathrm{TZ}=m\omega^2\rho\approx79\,\mathrm N$, $M=2dF_\mathrm{TZ}\approx7{,}9\,\mathrm{N\,m}$. Es wächst mit $\omega^2$.

### 10.5 Typische Fehler und Wissensfragen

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
| Was ist eine freie Achse? | Eine Hauptträgheitsachse. Sie bleibt ohne äußeres Drehmoment raumfest, wenn der Körper um sie rotiert. Drehmomentfreiheit allein genügt nicht. |
| Kreiselarten? | asymmetrisch, prolat ($I_a<I_b=I_c$), oblat ($I_a=I_b<I_c$), sphärisch. |
| Was vereinfacht sich beim symmetrischen, drehmomentfreien Kreisel? | $\omega_c$ konstant, $\omega_a,\omega_b$ schwingen mit $\Omega=\frac{I_c-I_a}{I_a}\omega_c$ (Nutation). |
| Unterschied statisches und dynamisches Wuchten? | Statisch: Achse durch den Schwerpunkt. Dynamisch: zusätzlich Achse $=$ Hauptachse, kein Kippmoment. |
