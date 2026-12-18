---
title: "Lernskript zur Vorlesung 09.12.2026"
description: "Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen."
weight: 2
---

- **Thema:** Rotation starrer Körper um freie Achsen: Trägheitstensor, Hauptachsen und Kreisel
- **Fach:** Experimentalphysik 1
- **Dokument:** Lernskript (kompakte Lernfassung)
- **Vorlesung vom:** 9. Dezember 2026
- **Gehalten von:** Prof. Kröger
- **Semester:** Wintersemester 2026/27

*Zum Lernen und für die Klausurvorbereitung, für Studierende der Technischen Physik*

## 1 So benutzt du dieses Lernskript

Dies ist die Lernfassung des Skripts zur Vorlesung vom 9. Dezember 2026 (die *Langfassung*). Sie dient dem aktiven Lernen: Jeder Abschnitt endet mit einem Selbsttest samt Muster, danach folgen Beispiele, Aufgaben, Lösungen und eine Zusammenfassung als Tabelle. Folienverweise, ausführliche Rechnungen, Proben und die Nutationsfrequenz im Laborsystem stehen nur in der Langfassung.

**Farben.** Normaler Text: Inhalt der Vorlesung. **Violett** „Besonders wichtig“: vom Dozent hervorgehoben, die Herkunftszeile nennt **D** (Aussage mit Zeitstempel <span class="zeit">[Aufn. h:mm]</span> der Aufnahme, roter Rahmen oder rote Markierung an Tafel oder Folie). **Grün:** Ergänzungen, Herleitungen, Rechenbeispiele. **Blau:** eigene Empfehlungen. **Orange:** Unsicheres. **Rot:** typische Fehler und Abweichungen der Vorlage. **Türkis:** Selbsttests. „Wissen“ steht nur dort, wo der Dozent es so gesagt hat.

**Alle Hervorhebungen und Aussagen zum Lernen im Überblick.**

| Thema | D: Dozent |
|:---|:---|
| Satz von Steiner | <span class="zeit">[Aufn. 0:04]</span> „muss man kennen“ |
| Trägheitsellipsoid | <span class="zeit">[Aufn. 0:28]</span> für die praktische Ausbildung „richtig wichtig“ |
| Haupt­achsen­trans­for­mation | <span class="zeit">[Aufn. 0:36]</span> wird in Übungen und Prüfungen meist *nicht* explizit durchgerechnet; man muss aber wissen, was die Begriffe bedeuten <span class="zeit">[Aufn. 0:37]</span> |
| Freie Achsen | Definition in rotem Rahmen auf der Folie <span class="zeit">[Aufn. 0:44]</span> |
| Drehmomentfrei, nicht kräftefrei | <span class="zeit">[Aufn. 1:03]</span> ausdrücklicher Hinweis |
| Beispiele | <span class="zeit">[Aufn. 1:02]</span> „Beispiele sind wichtig“ |
| Probeklausur | Montag 14. Dezember 2026, 15:00 bis 16:30 Uhr; Gebiet „etwas größer als bisher“ <span class="zeit">[Aufn. 1:28]</span> |

Der Dozent hat zum Prüfungsstoff nur diese Aussagen gemacht. Markierungen der Mitschrift sind für diese Vorlesung in der Langfassung nicht erfasst und hier nicht enthalten. Die Aufnahme ist bei den Winkeln $\alpha$ und $\beta$ schlecht zu verstehen, die Formeln stammen vom Tafelfoto.

## 2 Lernziele und Rückblick

Nach dem Durcharbeiten kannst du

1.  den Trägheitstensor aufstellen und erklären, warum $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$ sein kann,

2.  Rotationsenergie und Trägheitsmoment um eine beliebige Achse berechnen und das Trägheitsellipsoid deuten,

3.  Hauptachsen, Hauptträgheitsmomente und die vier Kreiselarten nennen,

4.  freie Achsen sowie statisches und dynamisches Wuchten erklären,

5.  die Eulerschen Gleichungen aufstellen und die Nutation des drehmomentfreien symmetrischen Kreisels beschreiben.

**Rückblick (feste Achse).** Das Trägheitsmoment ist $I=\sum\Delta m_i\,r_{\perp i}^2$ mit dem senkrechten Abstand $r_{\perp i}$ zur Achse ($\,\mathrm{kg\,m^2}$). Die Rotationsenergie ist $W_\mathrm{rot}=\tfrac12I\omega^2$, der Drehimpuls $L=I\omega$, die Bewegungsgleichung $M=I\ddot\varphi=\dot L$. Der *Satz von Steiner* verknüpft das Trägheitsmoment um eine Achse durch den Schwerpunkt mit dem um eine parallele Achse im Abstand $a$:

$$
I_B=I_S+m\,a^2 .
$$

> [!WICHTIG] Besonders wichtig
> **Satz von Steiner:** $I_B=I_S+m\,a^2$.
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 0:04]</span> „muss man kennen“, weil Tabellen meist nur $I_S$ angeben.

Neu ist jetzt die *freie* Achse, die ihre Richtung ändern darf. Dann sind $\boldsymbol{L}$ und $\boldsymbol{\omega}$ im Allgemeinen nicht mehr parallel <span class="zeit">[Aufn. 0:07]</span>.

## 3 Trägheitstensor, Energie und Ellipsoid

### 3.1 Der Trägheitstensor

Bei beliebiger Drehachse durch den Schwerpunkt $S$ hat das Massenelement am Ort $\boldsymbol{r}_i$ die Geschwindigkeit $\boldsymbol{v}_i=\boldsymbol{\omega}\times\boldsymbol{r}_i$. Der Gesamtdrehimpuls ist $\boldsymbol{L}=\int\bigl(r^2\boldsymbol{\omega}-(\boldsymbol{r}\cdot\boldsymbol{\omega})\boldsymbol{r}\bigr)\,\mathrm{d}m$. In Komponenten (zum Beispiel $L_x=I_{xx}\omega_x+I_{xy}\omega_y+I_{xz}\omega_z$) ergibt das

$$
\boxed{\;\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}\;}\qquad
  \mathbf{I}=\begin{pmatrix}I_{xx}&I_{xy}&I_{xz}\\I_{yx}&I_{yy}&I_{yz}\\I_{zx}&I_{zy}&I_{zz}\end{pmatrix}.
$$

Die Einträge sind $I_{xx}=\int(y^2+z^2)\,\mathrm{d}m$ (entsprechend $I_{yy}$, $I_{zz}$) und $I_{xy}=I_{yx}=-\int xy\,\mathrm{d}m$ (entsprechend $I_{xz}$, $I_{yz}$), jeweils in $\,\mathrm{kg\,m^2}$. Die Diagonalelemente heißen *Trägheitsmomente*, die Nebendiagonalelemente *Deviationsmomente* oder *Trägheitsprodukte* <span class="zeit">[Aufn. 0:10]</span>. $\mathbf{I}$ ist ein Tensor 2. Stufe (Matrix).

> [!ACHTUNG] Vorsicht
> Die Folie schreibt $I_{xy}=-I_{yx}=-\int xy\,\mathrm{d}m$. Das ist ein Schreibfehler. Das Integral ändert sich beim Vertauschen von $x$ und $y$ nicht, also gilt $I_{xy}=I_{yx}$: Der Trägheitstensor ist symmetrisch.

Die Nebendiagonalelemente koppeln die Komponenten. Eine Drehung um die $x$-Achse allein erzeugt dann auch Drehimpuls in $y$ und $z$ <span class="zeit">[Aufn. 0:11]</span>. Deshalb gilt im Allgemeinen $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$. Bei fester Achse $\boldsymbol{\omega}=\omega\boldsymbol{e}_z$ ist nur $L_z=I_{zz}\omega$ sicher. $L_x=I_{xz}\omega$ und $L_y=I_{yz}\omega$ verschwinden nur, wenn $I_{xz}=I_{yz}=0$ ist, die Achse also eine Hauptachse ist.

<figure>

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/tafel_tensor.jpg" alt="Tafel: und . Rot hervorgehoben sind die Diagonalelemente (Trägheitsmomente), darunter die Nebendiagonalelemente. Eigene Aufnahme in der Vorlesung." style="width:80%" loading="lazy" />

<figcaption>

Abbildung 1: Tafel: $L_x=I_{xx}\omega_x+\dots$ und $\boldsymbol{L}=\mathbf{I}\boldsymbol{\omega}$. Rot hervorgehoben sind die Diagonalelemente (Trägheitsmomente), darunter die Nebendiagonalelemente. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

### 3.2 Rotationsenergie und Trägheitsmoment um eine beliebige Achse

Aus $W_\mathrm{rot}=\sum\tfrac12\Delta m_i\,v_i^2$ mit $v_i^2=(\boldsymbol{\omega}\times\boldsymbol{r}_i)^2=\omega^2r_i^2-(\boldsymbol{\omega}\cdot\boldsymbol{r}_i)^2$ (Lagrange-Identität) folgt

$$
\boxed{\;W_\mathrm{rot}=\tfrac12\,\boldsymbol{\omega}^{\mathsf T}\mathbf{I}\,\boldsymbol{\omega}\;}
$$

Der zweite Term „macht die ganze Komplexität aus“ <span class="zeit">[Aufn. 0:21]</span>. Genauer: Bei fester Achse ist $\boldsymbol{\omega}\cdot\boldsymbol{r}=\omega z$ ($z$ längs der Achse) nur für Punkte in der Ebene senkrecht zur Achse null. Er bleibt, ergibt zusammen mit $\omega^2r^2$ aber $\omega^2r_\perp^2$, also das gewohnte $\tfrac12I\omega^2$ mit konstantem $I$. Bei freier Achse wechselt die Richtung von $\boldsymbol{\omega}$ im Körper, und man braucht den Tensor. Bildet $\boldsymbol{\omega}$ mit den Achsen die Winkel $\alpha,\beta,\gamma$ ($\omega_x=\omega\cos\alpha$ usw.), ist $W_\mathrm{rot}=\tfrac12I\omega^2$ mit dem Trägheitsmoment um die momentane Achse

$$
I=\cos^2\!\alpha\,I_{xx}+\cos^2\!\beta\,I_{yy}+\cos^2\!\gamma\,I_{zz}+2\cos\alpha\cos\beta\,I_{xy}+2\cos\alpha\cos\gamma\,I_{xz}+2\cos\beta\cos\gamma\,I_{yz}.
$$

> [!ACHTUNG] Vorsicht
> Hier sind $\alpha,\beta,\gamma$ Winkel zwischen $\boldsymbol{\omega}$ und den Koordinatenachsen. Beim Kreisel (unten) bedeuten $\alpha$ und $\beta$ etwas anderes, die Vorlesung nutzt dieselben Buchstaben.

### 3.3 Das Trägheitsellipsoid

> [!WICHTIG] Besonders wichtig
> **Trägheitsellipsoid:** Mit $\boldsymbol{\varrho}=\hat{\boldsymbol{\omega}}/\sqrt I$ (Einheitsvektor $\hat{\boldsymbol{\omega}}=\boldsymbol{\omega}/\omega$) gilt
>
> $$
> 1=\boldsymbol{\varrho}^{\mathsf T}\,\mathbf{I}\,\boldsymbol{\varrho }.
> $$
>
> Das ist ein Ellipsoid. $\boldsymbol{\varrho}$ zeigt in Richtung der Drehachse und hat die Länge $1/\sqrt I$, man liest das Trägheitsmoment um jede Achse ab.
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 0:28]</span> für die praktische Ausbildung „richtig wichtig“.

Herleitung: Aus $\tfrac12I\omega^2=\tfrac12\boldsymbol{\omega}^{\mathsf T}\mathbf{I}\boldsymbol{\omega}$ folgt $I=\hat{\boldsymbol{\omega}}^{\mathsf T}\mathbf{I}\hat{\boldsymbol{\omega}}$, durch $I$ geteilt $1=\boldsymbol{\varrho}^{\mathsf T}\mathbf{I}\boldsymbol{\varrho}$. An der Tafel fehlte zunächst eine Wurzel, richtig ist $\hat{\boldsymbol{\omega}}/\sqrt I$ <span class="zeit">[Aufn. 0:31]</span>.

> [!MERKE] Merke
> **Eigene Empfehlung.** Eine lange Halbachse bedeutet ein *kleines* Trägheitsmoment um diese Richtung, eine kurze ein *großes*, denn die Länge ist $1/\sqrt I$.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum ist $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$ möglich, und wann gilt doch $\boldsymbol{L}\parallel\boldsymbol{\omega}$?
>
> 2.  Was zeigt das Trägheitsellipsoid, und wie hängen Halbachse und $I$ zusammen?
>
> **Muster:** (1) Die Nebendiagonalelemente von $\mathbf{I}$ koppeln die Komponenten, $\mathbf{I}$ dreht $\boldsymbol{\omega}$. $\boldsymbol{L}\parallel\boldsymbol{\omega}$ gilt bei Drehung um eine Hauptachse (alle Nebenelemente null). (2) Es fasst das Trägheitsverhalten zusammen, die Länge in Richtung $\hat{\boldsymbol{\omega}}$ ist $1/\sqrt I$.

## 4 Hauptachsen, Kreiselarten, freie Achsen, Wuchten

### 4.1 Das Hauptachsensystem

Es gibt ein Koordinatensystem im Körper, in dem $\mathbf{I}$ diagonal ist <span class="zeit">[Aufn. 0:34]</span>. Es fällt mit den Achsen des Trägheitsellipsoids zusammen und heißt *Hauptachsensystem* (Achsen $a,b,c$), der Übergang *Hauptachsentransformation* <span class="zeit">[Aufn. 0:36]</span>:

$$
\mathbf{I}=\begin{pmatrix}I_a&0&0\\0&I_b&0\\0&0&I_c\end{pmatrix},\qquad I_a\le I_b\le I_c .
$$

Die Diagonaleinträge sind die *Hauptträgheitsmomente*. Es ist eine Diagonalisierung, die Hauptträgheitsmomente sind die Eigenwerte.

> [!WICHTIG] Besonders wichtig
> **Wissen: was Hauptachsen, Hauptträgheitsmomente und Diagonalform bedeuten. Nicht verlangt: die Transformation ausrechnen.**
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 0:36]</span> in der Experimentalphysik wird die Transformation meist nicht explizit durchgerechnet, weder in Übungen noch in Prüfungen; <span class="zeit">[Aufn. 0:37]</span> man geht von einem Hauptachsensystem aus, in dem der Tensor diagonal ist, „man muss aber wissen, was die Begriffe bedeuten“.

Im Hauptachsensystem wird alles einfach:

$$
\boldsymbol{L}=(I_a\omega_a,\,I_b\omega_b,\,I_c\omega_c),\quad
  W_\mathrm{rot}=\tfrac12\bigl(I_a\omega_a^2+I_b\omega_b^2+I_c\omega_c^2\bigr)=\sum\frac{L_i^2}{2I_i},\quad
  I=I_a\cos^2\!\alpha+I_b\cos^2\!\beta+I_c\cos^2\!\gamma .
$$

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Es gibt immer ein Hauptachsensystem, weil $\mathbf{I}$ reell und symmetrisch ist: Nach dem Spektralsatz hat eine solche Matrix drei reelle Eigenwerte und drei zueinander senkrechte Eigenvektoren. Symmetrieachsen und Symmetrieebenen des Körpers liefern Hauptachsen.

### 4.2 Kreiselarten

| Kreisel | Bedingung | Beispiel, Ellipsoid |
|:---|:---|:---|
| asymmetrisch | $I_a\ne I_b\ne I_c\ne I_a$ <span class="zeit">[Aufn. 0:40]</span> | $\mathrm{NO_2}$, Quader mit drei verschiedenen Kanten |
| prolat symmetrisch | $I_a<I_b=I_c$ <span class="zeit">[Aufn. 0:41]</span> | gestreckt (Zigarre) |
| oblat symmetrisch | $I_a=I_b<I_c$ | zusammengedrückt (Scheibe) |
| sphärisch | $I_a=I_b=I_c$ | Kugel, Würfel; Ellipsoid eine Kugel |

Das gilt für beliebige starre Körper, auch für Moleküle <span class="zeit">[Aufn. 0:40]</span>. Trägheitssymmetrie ist nicht Körpersymmetrie <span class="zeit">[Aufn. 0:42]</span>: Ein Würfel hat ein kugelförmiges Ellipsoid, ist aber keine Kugel. Jeder rotationssymmetrische Körper ist ein symmetrischer Kreisel, aber nicht umgekehrt (quadratische Säule). Die Achsenbenennung der Folien ist uneinheitlich: Hier gilt für den prolaten Kreisel $I_a<I_b=I_c$ nach der Ordnung $I_a\le I_b\le I_c$.

### 4.3 Freie Achsen und Wuchten

> [!WICHTIG] Besonders wichtig
> **Freie Achsen:** Die Hauptträgheitsachsen $a,b,c$ eines Körpers heißen freie Achsen, weil sie auch ohne Lagerung bei fehlendem äußeren Drehmoment raumfest sind. Die Drehung ist stabil, es „fällt kaum etwas ab“.
>
> **Herkunft der Hervorhebung:** **D:** Definition in rotem Rahmen auf der Folie; <span class="zeit">[Aufn. 0:44]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> „Stabil“ hat drei Bedeutungen. In der Vorlesung: $\boldsymbol{L}\parallel\boldsymbol{\omega}$, kein Kippmoment. Gegen kleine Störungen (starrer Körper, ohne Energieverlust): Um die Achse des größten und des kleinsten Hauptträgheitsmoments bleibt die Störung klein, um die des *mittleren* wächst sie (Buch oder Tennisschläger, Herleitung unten). Mit Energieverlust (Reibung) ist nur die Achse des *größten* Hauptträgheitsmoments asymptotisch stabil (Explorer 1). Bei gleichen Hauptträgheitsmomenten gilt das so nicht.

**Statisches Wuchten.** Bei fester Achse wirken keine *unwuchtbedingten* (zentrifugalen) Kräfte auf das Lager, wenn die Achse durch den Schwerpunkt geht <span class="zeit">[Aufn. 0:45]</span>. Das Gewicht und äußere Kräfte muss das Lager trotzdem tragen. Der Körper ist dann *statisch gewuchtet*.

**Dynamisches Wuchten.** Das reicht nicht <span class="zeit">[Aufn. 0:45]</span>: Zwei gleiche Massen schräg zur Achse, die Achse durch den Massenmittelpunkt. Die Zentrifugalkräfte $F_\mathrm{TZ}$ bilden ein Kräftepaar mit dem Drehmoment $M=2\,d\,F_\mathrm{TZ}$, das die Achse zu kippen sucht und das Lager aufnehmen muss <span class="zeit">[Aufn. 0:46]</span>. Rotiert der Körper um eine Hauptträgheitsachse, verschwindet das Drehmoment. Beim dynamischen Wuchten verändert man die Massenverteilung (Gewichte an der Felge), bis die Achse eine Hauptachse ist <span class="zeit">[Aufn. 0:46]</span>.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist ein Hauptachsensystem, und was verlangt der Dozent dazu?
>
> 2.  Ordne Kreiselarten nach den Hauptträgheitsmomenten und nenne je ein Beispiel.
>
> 3.  Unterschied statisches und dynamisches Wuchten?
>
> **Muster:** (1) Körperfestes System, in dem $\mathbf{I}$ diagonal ist; man muss die Begriffe kennen, die Transformation nicht rechnen. (2) Asymmetrisch alle verschieden (Quader), prolat $I_a<I_b=I_c$ (Zigarre), oblat $I_a=I_b<I_c$ (Scheibe), sphärisch alle gleich (Würfel). (3) Statisch: Achse durch den Schwerpunkt, keine Lagerkraft. Dynamisch: zusätzlich Achse $=$ Hauptachse, kein Kippmoment.

## 5 Eulersche Gleichungen und der symmetrische Kreisel

### 5.1 Eulersche Gleichungen

Im Laborsystem gilt $\boldsymbol{M}=(\,\mathrm{d}\boldsymbol{L}/\,\mathrm{d}t)_L$, aber $\mathbf{I}$ ändert sich dort mit der Zeit <span class="zeit">[Aufn. 0:48]</span>. Deshalb wechselt man in das *körperfeste* System $K$, in dem $\mathbf{I}$ konstant (im Hauptachsensystem diagonal) ist <span class="zeit">[Aufn. 0:50]</span>. Für jeden Vektor $\boldsymbol{A}$ gilt zwischen den Zeitableitungen <span class="zeit">[Aufn. 0:52]</span>

$$
\Bigl(\frac{\,\mathrm{d}\boldsymbol{A}}{\,\mathrm{d}t}\Bigr)_L=\Bigl(\frac{\,\mathrm{d}\boldsymbol{A}}{\,\mathrm{d}t}\Bigr)_K+\boldsymbol{\omega}\times\boldsymbol{A} .
$$

Mit $\boldsymbol{A}=\boldsymbol{L}$ folgen die Eulerschen Gleichungen:

$$
\boxed{\;\boldsymbol{M}=\Bigl(\frac{\,\mathrm{d}\boldsymbol{L}}{\,\mathrm{d}t}\Bigr)_K+\boldsymbol{\omega}\times\boldsymbol{L}\;}\qquad
  \boxed{\;\boldsymbol{M}=\mathbf{I}\,\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}\;}
$$

Die zweite Form (Folie 66, Beweis nicht gezeigt) enthält nur Größen im Körpersystem, mit ihr wird gerechnet <span class="zeit">[Aufn. 0:55]</span>. In Hauptachsenkomponenten:

$$
\begin{align*}
  I_a\dot\omega_a+(I_c-I_b)\,\omega_b\omega_c&=M_a,\\
  I_b\dot\omega_b+(I_a-I_c)\,\omega_c\omega_a&=M_b,\\
  I_c\dot\omega_c+(I_b-I_a)\,\omega_a\omega_b&=M_c .
\end{align*}
$$

Die drei Gleichungen sind gekoppelt <span class="zeit">[Aufn. 1:01]</span>. $M_a,M_b,M_c$ sind die Komponenten im Körpersystem, ein im Laborsystem gegebenes $\boldsymbol{M}$ muss dorthin umgerechnet werden.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Stabilität.** Ohne Drehmoment dreht der Körper gleichmäßig um die Achse $a$ ($\omega_a=\Omega_0$, $\omega_b=\omega_c=0$, hier ist $a$ eine beliebige Hauptachse). Kleine Störungen erfüllen $\ddot\omega_b=\frac{(I_c-I_a)(I_a-I_b)}{I_bI_c}\Omega_0^2\,\omega_b$. Ist der Vorfaktor negativ, schwingt die Störung (stabil), das ist der Fall, wenn $I_a$ das größte oder kleinste Hauptträgheitsmoment ist. Beim mittleren ist er positiv und die Störung wächst exponentiell.

### 5.2 Der drehmomentfreie symmetrische Kreisel

> [!WICHTIG] Besonders wichtig
> **Der Kreisel ist drehmomentfrei, nicht kräftefrei.** Es dürfen Kräfte wirken, nur ihr Drehmoment um den Schwerpunkt muss null sein, etwa wenn man den Massenmittelpunkt unterstützt <span class="zeit">[Aufn. 1:04]</span>.
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 1:03]</span> ausdrücklicher Hinweis auf einen häufigen Sprachfehler; <span class="zeit">[Aufn. 1:02]</span> „Beispiele sind wichtig“.

Symmetrisch heißt $I_a=I_b\ne I_c$, die $c$-Achse ist die *Figurenachse* <span class="zeit">[Aufn. 1:05]</span>. Aus $\boldsymbol{M}=\dot{\boldsymbol{L}}=\boldsymbol{0}$ folgen konstante $\boldsymbol{L}$ (nach Betrag und Richtung) und konstante Rotationsenergie <span class="zeit">[Aufn. 1:06]</span>:

$$
L_a^2+L_b^2+L_c^2=C_1,\qquad \frac{L_a^2}{I_a}+\frac{L_b^2}{I_b}+\frac{L_c^2}{I_c}=C_2 .
$$

Die Spitze von $\boldsymbol{L}$ liegt auf der Schnittkurve von Kugel und Ellipsoid <span class="zeit">[Aufn. 1:09]</span>. Mit $M=0$ und $I_a=I_b$ vereinfachen sich die Euler-Gleichungen zu $I_c\dot\omega_c=0$ und $\dot\omega_a+\Omega\,\omega_b=0$, $\dot\omega_b-\Omega\,\omega_a=0$ mit

$$
\Omega:=\frac{I_c-I_a}{I_a}\,\omega_c .
$$

Daraus folgen Schwingungsgleichungen $\ddot\omega_a+\Omega^2\omega_a=0$ <span class="zeit">[Aufn. 1:13]</span>, also die Lösung (Tafel)

$$
\boxed{\ \omega_a=A\cos(\Omega t),\qquad\omega_b=A\sin(\Omega t),\qquad\omega_c=C=\text{konst.}\ }
$$

Der Betrag $\omega=\sqrt{A^2+C^2}$ ist konstant <span class="zeit">[Aufn. 1:14]</span>, der Vektor $\boldsymbol{\omega}$ läuft im Körpersystem auf einem Kreis um die Figurenachse: die *Nutationsbewegung* mit der Kreisfrequenz $\Omega$ <span class="zeit">[Aufn. 1:15]</span>. Dasselbe heißt in der Literatur oft freie Präzession.

<figure>

<img src="/abbildungen/exphy1/2026-12-09-rotation-um-freie-achsen/folie_nutation.jpg" alt="Folie: Nutationsbewegung des symmetrischen drehmomentfreien Kreisels mit Nutationskegel, Raumkegel und Körperkegel. Eigene Aufnahme in der Vorlesung." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 2: Folie: Nutationsbewegung des symmetrischen drehmomentfreien Kreisels mit Nutationskegel, Raumkegel und Körperkegel. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

**Die drei Kegel** <span class="zeit">[Aufn. 1:16]</span>: Auf dem *Nutationskegel* läuft die Figurenachse, seine Achse ist der feste Drehimpuls $\boldsymbol{L}$. Auf dem *Raumkegel* (Rastpolkegel, Herpolhodiekegel) läuft die momentane Drehachse $\boldsymbol{\omega}$, auch um $\boldsymbol{L}$. Der *Körperkegel* (Gangpolkegel, Polhodiekegel) hat die Figurenachse als Achse und rollt auf dem Raumkegel ab <span class="zeit">[Aufn. 1:17]</span>. Der Dozent räumte ein, die Zeichnung sei abstrakt, man müsse sie sich mehrmals überlegen <span class="zeit">[Aufn. 1:18]</span>.

**Winkel.** $\boldsymbol{\omega}=\boldsymbol{\omega}_c+\boldsymbol{\omega}_\perp$ mit $\omega_\perp=\sqrt{\omega_a^2+\omega_b^2}=A$, und $\boldsymbol{L}=I_a\boldsymbol{\omega}_\perp+I_c\boldsymbol{\omega}_c$. $\alpha$ ist der Winkel zwischen Figurenachse und $\boldsymbol{L}$, $\beta$ der zwischen $\boldsymbol{\omega}$ und der Figurenachse:

$$
\tan\alpha=\frac{I_a}{I_c}\,\frac{A}{\omega_c}=\text{konst.},\qquad
  \sin\beta=\frac{A}{\omega}=\text{konst.}
$$

Der Nutationskegel hat den Öffnungswinkel $2\alpha$. **Gültigkeit:** $M=0$, $I_a=I_b\ne I_c$, $A>0$. Eindeutig sind $\tan\beta=A/\omega_c$ und $\tan\alpha=(I_a/I_c)\tan\beta$ (bei $\omega_c>0$ beide unter $90^\circ$, sonst mit Beträgen rechnen), $\sin\beta=A/\omega$ legt $\beta$ nur bis auf $180^\circ-\beta$ fest. Für den oblaten Kreisel ($I_c>I_a$) ist $\alpha<\beta$, der Raumkegel hat den Öffnungswinkel $2(\beta-\alpha)$ (Folie). Für den prolaten ($I_c<I_a$) ist $\alpha>\beta$ und der Winkel zwischen $\boldsymbol{L}$ und $\boldsymbol{\omega}$ ist $\alpha-\beta$. Für den sphärischen Kreisel ist $\Omega=0$, es gibt keine Nutation. Es gilt $\tan\alpha=(I_a/I_c)\tan\beta$.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Schreibe die Eulerschen Gleichungen in Hauptachsenkomponenten auf. Was vereinfacht sich beim symmetrischen, drehmomentfreien Kreisel?
>
> 2.  Beschreibe die Nutation mit den drei Kegeln. Wann gibt es keine?
>
> **Muster:** (1) Siehe oben. Mit $M=0$, $I_a=I_b$ bleibt $\omega_c$ konstant und $\omega_a$, $\omega_b$ schwingen mit $\Omega=\frac{I_c-I_a}{I_a}\omega_c$. (2) Figurenachse auf dem Nutationskegel um $\boldsymbol{L}$, $\boldsymbol{\omega}$ auf dem Raumkegel, der Körperkegel rollt auf dem Raumkegel ab. Keine Nutation beim sphärischen Kreisel ($\Omega=0$).

## 6 Rechenbeispiele

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Drehimpuls der Hantel
> Zwei gleiche Massen $m/2$ im Abstand $2l$ in der $xy$-Ebene, Winkel $\varphi$ zur $x$-Achse. Dann ist
>
> $$
> \mathbf{I}=m\,l^2\begin{pmatrix}\sin^2\varphi&-\sin\varphi\cos\varphi&0\\-\sin\varphi\cos\varphi&\cos^2\varphi&0\\0&0&1\end{pmatrix}.
> $$
>
> Für $\varphi=30^\circ$ und Drehung um die $x$-Achse gilt $\boldsymbol{L}=m\,l^2\omega\,(\tfrac14,\,-\tfrac{\sqrt3}{4},\,0)$. Das zeigt nicht in $x$-Richtung, also $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$. Um die $z$-Achse gilt dagegen $\boldsymbol{L}=m\,l^2\omega\,\boldsymbol{e}_z\parallel\boldsymbol{\omega}$.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Lagerdrehmoment beim Wuchten
> Zwei Massen von je $m=50\,\mathrm g$, Abstand $\rho=10\,\mathrm{cm}$ von der Achse, $d=5\,\mathrm{cm}$ über und unter dem Massenmittelpunkt, $1200$ Umdrehungen pro Minute. $\omega=2\pi\cdot20\,\mathrm s^{-1}=125{,}7\,\mathrm s^{-1}$, $F_\mathrm{TZ}=m\omega^2\rho\approx79\,\mathrm N$, $M=2dF_\mathrm{TZ}\approx7{,}9\,\mathrm{N\,m}$. Es wächst mit $\omega^2$.

## 7 Übungsaufgaben

Eigene Übungen, sie sagen nichts darüber, was geprüft wird. Beachte den Hinweis zum Dozent: Beispiele sind wichtig <span class="zeit">[Aufn. 1:02]</span>.

1.  Hantel mit $m=1{,}0\,\mathrm{kg}$ (Gesamtmasse), $l=0{,}2\,\mathrm m$, $\varphi=60^\circ$ dreht mit $\omega=10\,\mathrm s^{-1}$ um die $y$-Achse. Berechne $\boldsymbol{L}$ und den Winkel zwischen $\boldsymbol{L}$ und $\boldsymbol{\omega}$.

2.  Ein symmetrischer drehmomentfreier Kreisel hat $I_a=I_b=2\,\mathrm{kg\,m^2}$, $I_c=3\,\mathrm{kg\,m^2}$ und $\omega_c=10\,\mathrm s^{-1}$. Berechne $\Omega$ und die Periode der Nutation.

3.  Mit $A=3\,\mathrm s^{-1}$ (Kreisel von A2): Berechne $\alpha$, $\beta$ und den Öffnungswinkel des Raumkegels.

4.  Klassifiziere: Würfel, Zigarre, Scheibe, Quader mit drei verschiedenen Kanten. Welche Achse ist bei einem Quader mit $I_1<I_2<I_3$ instabil?

5.  Zwei Massen von je $0{,}1\,\mathrm{kg}$, $\rho=8\,\mathrm{cm}$, $d=4\,\mathrm{cm}$, $900$ Umdrehungen pro Minute. Berechne das Lagerdrehmoment.

6.  Beschreibe an einem Autoreifen den Unterschied zwischen statischem und dynamischem Wuchten.

## 8 Lösungen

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

## 9 Zusammenfassung

| Begriff | Definition oder Formel | Größen und Gültigkeit |
|:---|:---|:---|
| Steiner | $I_B=I_S+m\,a^2$ | parallele Achse im Abstand $a$ zur Schwerpunktachse |
| Trägheitstensor | $\boldsymbol{L}=\mathbf{I}\boldsymbol{\omega}$, $I_{xx}=\int(y^2+z^2)\,\mathrm{d}m$, $I_{xy}=-\int xy\,\mathrm{d}m$ | symmetrisch, $\,\mathrm{kg\,m^2}$; $\boldsymbol{L}\not\parallel\boldsymbol{\omega}$ möglich |
| Energie, Ellipsoid | $W_\mathrm{rot}=\frac12\boldsymbol{\omega}^{\mathsf T}\mathbf{I}\boldsymbol{\omega}$; $1=\boldsymbol{\varrho}^{\mathsf T}\mathbf{I}\boldsymbol{\varrho}$, $\varrho=1/\sqrt I$ | freie Achse durch den Schwerpunkt |
| Hauptachsen | $\mathbf{I}=\mathrm{diag}(I_a,I_b,I_c)$, $I_a\le I_b\le I_c$; $I=\sum I_i\cos^2$ | immer vorhanden (symmetrisch); Transformation nicht rechnen |
| Kreiselarten | asym.: alle verschieden; prolat $I_a<I_b=I_c$; oblat $I_a=I_b<I_c$; sphärisch alle gleich | Trägheitssymmetrie $\ne$ Körpersymmetrie |
| Freie Achsen, Wuchten | freie Achsen $=$ Hauptachsen; $M=2dF_\mathrm{TZ}$, $F_\mathrm{TZ}=m\omega^2\rho$ | kleine Störungen ohne Energieverlust: stabil bei größtem und kleinstem $I$, instabil beim mittleren; mit Reibung nur größtes $I$ stabil |
| Euler | $\boldsymbol{M}=\mathbf{I}\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}$; $I_a\dot\omega_a+(I_c-I_b)\omega_b\omega_c=M_a$ u. a. | Komponenten im Körpersystem |
| Symm. Kreisel, $M=0$ | $\omega_c=C$, $\omega_{a,b}=A\cos,\sin\Omega t$, $\Omega=\frac{I_c-I_a}{I_a}\omega_c$ | $I_a=I_b$; sphärisch: $\Omega=0$ |
| Winkel, Kegel | $\tan\alpha=\frac{I_a}{I_c}\frac{A}{\omega_c}$, $\sin\beta=\frac A\omega$; Nutationskegel $2\alpha$, Raumkegel $2(\beta-\alpha)$ | Raumkegel so nur für $I_c>I_a$ (oblat); prolat $\alpha-\beta$; $\tan$-Formeln für $M=0$, $\omega_c>0$ |

**Quellen.** Fotos, Folien und Aufnahme der Vorlesung vom 9. Dezember 2026 und die Langfassung mit ihrem Quellenverzeichnis. Die Rechnungen habe ich nachgerechnet.
