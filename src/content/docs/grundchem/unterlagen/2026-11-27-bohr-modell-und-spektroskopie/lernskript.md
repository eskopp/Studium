---
title: "Lernskript zur Vorlesung 27.11.2026"
description: "Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen."
weight: 2
---

- **Thema:** Bohrsches Atommodell, Strahlung, Spektroskopie und Welle-Teilchen-Dualismus
- **Fach:** Grundlagen der Chemie
- **Dokument:** Lernskript (kompakte Lernfassung)
- **Vorlesung vom:** 27. November 2026
- **Gehalten von:** Prof. Scharff
- **Semester:** Wintersemester 2026/27

*Zum Lernen und für die Klausurvorbereitung, für Studierende der Technischen Physik*

## 1 So benutzt du dieses Lernskript

Dies ist die Lernfassung des Skripts zur Vorlesung vom 27. November 2026 (die *Langfassung*). Sie dient dem aktiven Lernen: Jeder Abschnitt endet mit einem Selbsttest samt Muster. Danach kommen Aufgaben, Lösungen und eine Zusammenfassung als Tabelle. Tafelbilder, Zeitstempel, ausführliche Rechnungen und die Exkurse (Relativitätstheorie, GPS, Kosmologie, Satelliten, Science-Fiction, $\mathrm{C_{60}}$) stehen nur in der Langfassung.

**Farben.** Normaler Text: Inhalt der Vorlesung. **Violett** „Besonders wichtig“: vom Dozent oder von meiner Mitschrift hervorgehoben. Die Herkunftszeile nennt **D** (Dozent: Rahmen, rotes Kreuz, Ausrufezeichen an der Tafel, Aussage mit Zeitstempel <span class="zeit">[Aufn. h:mm]</span>) und **M** (meine Mitschrift, eigene Gewichtung). **Grün:** Ergänzungen, Herleitungen, Rechenbeispiele. **Blau:** eigene Empfehlungen. **Orange:** Unsicheres. **Rot:** typische Fehler. **Türkis:** Selbsttests. „Wissen“ steht nur dort, wo der Dozent es so gesagt hat. Der Dozent hat in dieser Vorlesung nichts ausdrücklich als prüfungsrelevant bezeichnet.

**Alle Hervorhebungen im Überblick.**

| Thema | D: Dozent | M: Mitschrift |
|:---|:---|:---|
| Geschwindigkeit $v_n$ | Rahmen; <span class="zeit">[Aufn. 0:05]</span> „die wichtige Gleichung für die Geschwindigkeit“ | gelb |
| Energie $E_n$ | Rahmen; <span class="zeit">[Aufn. 0:15]</span> „entscheidend ist 1 durch $n^2$“ | gelb |
| $c=\lambda\nu$ | Rahmen, rotes Kreuz; <span class="zeit">[Aufn. 0:48]</span> „merken Sie sich bitte“ | gelb |
| Planck, $E=h\nu$ | Zitat rotes Kreuz, Gleichung Rahmen und Kreuz; <span class="zeit">[Aufn. 0:51]</span> „sollte man natürlich wissen“ | gelb, Kreuz, „Wichtig“ |
| $E=mc^2$ | Rahmen, rotes Kreuz | gelb |
| Dualismus, $\lambda=h/p$ | Ausrufezeichen; <span class="zeit">[Aufn. 1:19]</span> „so fundamental, dass man das einfach wissen muss“ | Kreuz, unterstrichen |
| Unschärferelation | <span class="zeit">[Aufn. 1:09]</span> Bedeutung gehöre „zur Allgemeinbildung“; noch nicht eingeführt | keine |
| Sonnenschutz bei UV | <span class="zeit">[Aufn. 1:05]</span> „Das ist schon wichtig“ | keine |
| Rydberg-Formel | keine (eigene Empfehlung, blau) | keine |

Das Transkript ist an mehreren Stellen lückenhaft, zum Beispiel bei <span class="zeit">[Aufn. 1:10]</span> (Serien, das Wort „wichtig“ ist nicht zuzuordnen).

## 2 Lernziele

Nach dem Durcharbeiten kannst du

1.  das Bohrsche Modell mit seinem Postulat erklären und $r_n$, $v_n$, $E_n$ angeben und berechnen,

2.  $c=\lambda\nu$, $E=h\nu$ und $E=mc^2$ anwenden,

3.  Linienspektren und die Serien des Wasserstoffs mit den Energieniveaus erklären und Wellenlängen berechnen,

4.  die vier Anregungsarten von Molekülen nach Energie und Strahlungsbereich ordnen,

5.  den Welle-Teilchen-Dualismus mit $\lambda=h/p$ erklären und die Bohrsche Bedingung als stehende Welle deuten.

## 3 Das Bohrsche Atommodell

Im Wasserstoffatom läuft ein Elektron auf einer *Bohrschen Bahn* um das Proton <span class="zeit">[Aufn. 0:00]</span>. Zwischen beiden wirkt die elektrische Anziehung, ihr steht die Zentrifugalkraft entgegen. Setzt man beide Kräfte gleich und fordert, dass nur Bahnen mit einer ganzen Zahl $n=1,2,3,\dots$ (der *Quantenzahl*) erlaubt sind, folgen Radius, Geschwindigkeit und Energie <span class="zeit">[Aufn. 0:01]</span>.

**Postulat der strahlungslosen Bahn.** Ein bewegtes Elektron ist eine beschleunigte Ladung und müsste nach der klassischen Elektrodynamik Energie abstrahlen und in den Kern stürzen <span class="zeit">[Aufn. 0:02]</span>. Bohr setzte deshalb fest: Auf den erlaubten Bahnen strahlt das Elektron *nicht*. Der Dozent nannte das unbefriedigend, denn das Modell verstößt gegen ein Grundprinzip. Es liefert trotzdem gute Zahlen und stößt irgendwann an seine Grenze <span class="zeit">[Aufn. 0:03]</span>. Das Bohrsche Modell ist ein Rechenmodell, die vollständige Erklärung liefert die Quantenmechanik.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Herleitung.** Kraftgleichgewicht und Bohrs Quantenbedingung:
>
> $$
> \frac{e^2}{4\pi\varepsilon_0 r^2}=\frac{m v^2}{r},\qquad m\,v\,r=n\,\frac{h}{2\pi}.
> $$
>
> Aus der zweiten folgt $v=nh/(2\pi m r)$. Eingesetzt in die erste und nach $r$ aufgelöst:
>
> $$
> r_n=\frac{\varepsilon_0 h^2}{\pi m e^2}\,n^2,\qquad v_n=\frac1n\,\frac{e^2}{2\varepsilon_0 h}.
> $$
>
> $m$ ist die Elektronenmasse, $e$ die Elementarladung, $\varepsilon_0$ die elektrische Feldkonstante. Genau genommen ist die Kraft in der ersten Gleichung die *Zentripetalkraft*, die Zentrifugalkraft ist die Scheinkraft im mitbewegten System.
>
> **Gültigkeit.** Die Formeln gelten für das Wasserstoffatom ($Z=1$). Für wasserstoffartige Ionen mit einem Elektron und der Kernladungszahl $Z$ gilt $r_n\propto n^2/Z$, $v_n\propto Z/n$, $E_n=-Z^2\cdot13{,}6\,\mathrm{eV}/n^2$. Für Atome mit mehreren Elektronen gilt das Modell nicht. Die Bedingung $m\,v\,r=n\hbar$ ist eine Aussage des Modells mit festen Kreisbahnen. In der Quantenmechanik des Atoms ist der Betrag des Bahndrehimpulses $\sqrt{l(l+1)}\,\hbar$ mit $l\le n-1$, im Grundzustand also null und nicht $\hbar$.

### 3.1 Radius, Geschwindigkeit, Energie

Der Radius der ersten Bahn ist $r_1=0{,}0529\,\mathrm{nm}$, für höhere Bahnen wächst er mit $n^2$ <span class="zeit">[Aufn. 0:04]</span>.

> [!WICHTIG] Besonders wichtig
> **Geschwindigkeit im Bohrschen Modell:**
>
> $$
> v_n=\frac1n\cdot\frac{e^2}{2h\varepsilon_0}\approx\frac1n\cdot2{,}18\cdot10^{6}\,\mathrm{m\,s^{-1}}
> $$
>
> $n$ ist die Quantenzahl der Bahn, die Geschwindigkeit nimmt mit $1/n$ ab.
>
> **Herkunft der Hervorhebung:** **D:** Rahmen an der Tafel, kein rotes Kreuz; <span class="zeit">[Aufn. 0:05]</span> „das ist erstmal die wichtige Gleichung für die Geschwindigkeit“. **M:** gelb markiert.

> [!WICHTIG] Besonders wichtig
> **Energie des Elektrons im Bohrschen Modell:**
>
> $$
> E_n=-\frac{m e^4}{8\varepsilon_0^2h^2}\cdot\frac1{n^2}
> $$
>
> Je höher $n$, desto kleiner der Betrag der Energie, desto schwächer ist das Elektron gebunden. Die Energie nähert sich von unten dem Wert null.
>
> **Herkunft der Hervorhebung:** **D:** Rahmen an der Tafel, kein rotes Kreuz; <span class="zeit">[Aufn. 0:15]</span> „was entscheidend ist, ist 1 durch $n^2$“. **M:** gelb markiert.

<figure>

<img src="/abbildungen/grundchem/2026-11-27-bohr-modell-und-spektroskopie/tafel_bohr_planck.jpg" alt="Tafel zum Bohrschen Modell (oben) und Beginn der Strahlung (unten). Die Rahmen und roten Kreuze der violetten Kästen sind hier zu sehen. Eigene Aufnah" style="width:60%" loading="lazy" />

<figcaption>

Abbildung 1: Tafel zum Bohrschen Modell (oben) und Beginn der Strahlung (unten). Die Rahmen und roten Kreuze der violetten Kästen sind hier zu sehen. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Für $n=1$ ist $E_1=-2{,}18\cdot10^{-18}\,\mathrm J=-13{,}6\,\mathrm{eV}=-1313\,\mathrm{kJ\,mol^{-1}}$. Die Ionisierungsenergie von Wasserstoff ist positiv: $I=-E_1=13{,}6\,\mathrm{eV}$. Die Tafel rundet $v_1$ auf $2\cdot10^{6}\,\mathrm{m/s}$ ab (das sind $7{,}2\cdot10^6\,\mathrm{km/h}$). Genauer ist $v_1=2{,}188\cdot10^6\,\mathrm{m/s}$, also $0{,}73\,\%$ von $c$.

| $n$ | $r_n$ in $\mathrm{nm}$ | $v_n$ in $\mathrm{km/s}$ | $E_n$ in $\mathrm{eV}$ |
|:--:|:--:|:--:|:--:|
| 1 | 0,053 | 2188 | $-13{,}61$ |
| 2 | 0,212 | 1094 | $-3{,}40$ |
| 3 | 0,476 | 729 | $-1{,}51$ |
| 4 | 0,847 | 547 | $-0{,}85$ |
| $\infty$ | $\infty$ | 0 | 0 |

Die Bahnen rücken nach außen *räumlich* auseinander, die Energieniveaus rücken *energetisch* zusammen <span class="zeit">[Aufn. 0:16]</span>. Für $n\to\infty$ erreicht man die *Seriengrenze* $E=0$: Das Elektron ist aus dem Atom gelöst, darüber sind beliebige Energien möglich (Kontinuum) <span class="zeit">[Aufn. 0:17]</span>. Im Bohrschen Modell sind also die Energien der gebundenen Zustände ($E<0$) gequantelt, das Kontinuum nicht.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Welches Postulat braucht das Bohrsche Modell, und warum? Wie hängen $r_n$, $v_n$, $E_n$ von $n$ ab?
>
> 2.  Warum rücken die Energieniveaus zusammen, obwohl die Bahnen auseinanderrücken? Was bedeutet $E=0$?
>
> **Muster:** (1) Auf erlaubten Bahnen strahlt das Elektron nicht, sonst stürzte es nach der klassischen Elektrodynamik in den Kern. $r_n\propto n^2$, $v_n\propto1/n$, $E_n\propto-1/n^2$. (2) $E_n\propto-1/n^2$, der Abstand benachbarter Niveaus fällt wie $1/n^2-1/(n+1)^2$, während $r$ mit $n^2$ wächst. $E=0$ ist die Seriengrenze, das Elektron ist vom Atom getrennt.

## 4 Strahlung und Lichtquanten

Ein Elektron kann durch Energiezufuhr auf eine höhere Bahn gebracht werden und gibt beim Zurückfallen eine bestimmte Energie als Strahlung ab <span class="zeit">[Aufn. 0:32]</span>. Strahlung beschreiben drei Größen: die Wellenlänge $\lambda$ in $\mathrm m$, die Frequenz $\nu$ in $\mathrm{s^{-1}}=\mathrm{Hz}$ und die Lichtgeschwindigkeit $c$ im Vakuum in $\mathrm{m\,s^{-1}}$ <span class="zeit">[Aufn. 0:34]</span>.

> [!WICHTIG] Besonders wichtig
> **Wellenlänge und Frequenz:**
>
> $$
> c=\lambda\cdot\nu
> $$
>
> $c$ ist die Lichtgeschwindigkeit im Vakuum, $\lambda$ die Wellenlänge, $\nu$ die Frequenz. Man rechnet damit zwischen Frequenz und Wellenlänge um und kann die Gleichung beliebig umstellen.
>
> **Herkunft der Hervorhebung:** **D:** Rahmen und rotes Kreuz an der Tafel; <span class="zeit">[Aufn. 0:48]</span> „Diese Gleichung merken Sie sich bitte“. **M:** gelb markiert.

> [!WICHTIG] Besonders wichtig
> **Planck (1900):** Ein System, das Strahlung aussendet, gibt die Energie in kleinsten Paketen ab, den Lichtquanten oder Photonen. Die Energie eines Quants ist
>
> $$
> E=h\cdot\nu,\qquad h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}.
> $$
>
> $h$ ist das Plancksche Wirkungsquantum, $\nu$ die Frequenz.
>
> **Herkunft der Hervorhebung:** **D:** Zitat mit rotem Kreuz, Gleichung mit Rahmen und rotem Kreuz an der Tafel; <span class="zeit">[Aufn. 0:51]</span> „auch das sollte man natürlich wissen“ und „das müssen wir hier auch mit einem roten Kreuzchen versehen“. **M:** „Max Planck (1900)“ gelb mit Kreuz und Randvermerk „Wichtig“, die Gleichung gelb.

> [!WICHTIG] Besonders wichtig
> **Masse-Energie-Äquivalenz:**
>
> $$
> E=m\cdot c^2
> $$
>
> Energie und Masse sind gleichwertig. Das erklärt die großen Energien bei Kernspaltung und Kernfusion. Genau genommen ist $E_0=m_0c^2$ die Ruheenergie eines Teilchens mit Ruhemasse $m_0$, allgemein gilt $E=\gamma m_0c^2$.
>
> **Herkunft der Hervorhebung:** **D:** Rahmen und rotes Kreuz an der Tafel; in der Aufnahme ohne eigene Betonung genannt <span class="zeit">[Aufn. 0:42]</span>. **M:** gelb markiert.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Planck führte die Quanten 1900 für den Energieaustausch der Hohlraumwand ein. Dass das Licht selbst aus Quanten besteht, schlug Einstein 1905 vor. $E=h\nu$ heißt deshalb Planck-Einstein-Beziehung. In der Spektroskopie nutzt man die *Wellenzahl* $\tilde\nu=1/\lambda$ in $\mathrm{cm^{-1}}$, es gilt $E=hc\tilde\nu$. Für ein Mol Photonen gilt $\lambda=N_\mathrm A hc/E=119\,627\,\mathrm{kJ\,mol^{-1}}\cdot\,\mathrm{nm}/E$.

**Lichtgeschwindigkeit.** Mit „Lichtgeschwindigkeit“ ohne Zusatz ist die im Vakuum gemeint, in Materie ist Licht langsamer <span class="zeit">[Aufn. 0:34]</span>. Sie ist die höchste Geschwindigkeit, mit der *Information* übertragen werden kann. Der Dozent ging dazu auf Relativitätstheorie, GPS und Kosmologie ein. Das steht in der Langfassung (Kapitel „Relativitätstheorie, Strahlung und Lichtquanten“) und ist keine Hervorhebung.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Schreibe $c=\lambda\nu$, $E=h\nu$ und $E=mc^2$ mit Größen und Einheiten auf.
>
> 2.  Wie rechnet man die Energie von Licht der Wellenlänge $\lambda$ aus?
>
> **Muster:** (1) $c$ in m/s, $\lambda$ in m, $\nu$ in Hz; $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$, $E$ in J; $m$ in kg. (2) $\nu=c/\lambda$, dann $E=h\nu=hc/\lambda$.

## 5 Linienspektren und Anregung

### 5.1 Das Wasserstoffspektrum

Ein Elektron wird durch Energiezufuhr auf eine höhere Bahn gebracht, fällt auf eine tiefere zurück und gibt die Energiedifferenz als Licht ab <span class="zeit">[Aufn. 1:09]</span>. Zu jedem Bahnpaar gehört eine feste Energie, also eine feste Farbe: ein *Linienspektrum*. Übergänge auf dieselbe untere Bahn bilden eine *Serie* <span class="zeit">[Aufn. 1:10]</span>:

- **Lyman** ($n_\mathrm u=1$): ultraviolett. **Balmer** ($n_\mathrm u=2$): sichtbar bis nahes UV (Linien ab $n_\mathrm o=7$ unter $400\,\mathrm{nm}$). **Paschen** ($n_\mathrm u=3$): infrarot. Brackett ($n_\mathrm u=4$) und Pfund ($n_\mathrm u=5$) standen auf der Folie, der Dozent nannte sie nicht.

Die Länge des Pfeils entspricht der Energie, also der Farbe <span class="zeit">[Aufn. 1:11]</span>. An den Linien erkennt man Wasserstoff. Die Zeichnung der Folie ist schematisch, die Energien liegen nach außen dichter zusammen.

> [!MERKE] Merke
> **Eigene Empfehlung** (nicht vom Dozent oder von meiner Mitschrift hervorgehoben): Eine Formel erklärt alle Serien. Aus $E_n\propto-1/n^2$ und $\Delta E=hc\tilde\nu$ folgt die Rydberg-Formel
>
> $$
> \tilde\nu=R_\mathrm H\left(\frac1{n_\mathrm u^2}-\frac1{n_\mathrm o^2}\right),\qquad R_\mathrm H=109\,678\,\mathrm{cm^{-1}},
> $$
>
> mit unterer Bahn $n_\mathrm u$ und oberer Bahn $n_\mathrm o>n_\mathrm u$. Sie gilt für Wasserstoff. Für wasserstoffartige Ionen mit Kernladungszahl $Z$ ist $\tilde\nu$ mit $Z^2$ zu multiplizieren.

| Serie | $n_\mathrm u$ | erste Linie | Seriengrenze |
|:---|:---|---:|---:|
| Lyman | 1 | $121{,}6\,\mathrm{nm}$ (UV) | $91{,}2\,\mathrm{nm}$ |
| Balmer | 2 | $656{,}5\,\mathrm{nm}$ (rot) | $364{,}7\,\mathrm{nm}$ (UV) |
| Paschen | 3 | $1876\,\mathrm{nm}$ (IR) | $821\,\mathrm{nm}$ |

**Alkalimetalle und Flammenfärbung.** Auch andere Elemente haben typische Linienspektren <span class="zeit">[Aufn. 1:11]</span>. Bei den Alkalimetallen sind sie komplizierter, weil sie mehr als ein Elektron haben <span class="zeit">[Aufn. 1:12]</span>. Lithium zeigt eine rote Linie, Natrium eine intensive gelbe, Kalium und Rubidium Rot und Blau. Gelb sieht man in jeder Flamme, weil Natrium überall vorkommt (Staub, Kochsalz) <span class="zeit">[Aufn. 1:12]</span>. Mit einem Spektroskop trennt man die Linien und bestimmt die Elemente sicher <span class="zeit">[Aufn. 1:14]</span>. Auf diese Weise bestimmt man auch die Zusammensetzung von Sternen und fernen Atmosphären <span class="zeit">[Aufn. 1:14]</span>.

### 5.2 Anregungsarten von Molekülen

Die Folie unterschied vier Arten der Anregung <span class="zeit">[Aufn. 0:52]</span>. Die Reihenfolge ist eine typische Größenordnung bei Molekülen, kein universelles Gesetz (zum Beispiel haben manche Moleküle tief liegende elektronische Zustände):

| Anregung     | Energie laut Vorlesung                        | Strahlung       |
|:-------------|:----------------------------------------------|:----------------|
| Translation  | $0$ bis $12\,\mathrm{kJ\,mol^{-1}}$       | keine genannt   |
| Rotation     | bis etwa $4\,\mathrm{kJ\,mol^{-1}}$         | Mikrowellen     |
| Schwingung   | bis etwas über $100\,\mathrm{kJ\,mol^{-1}}$ | Infrarot        |
| Elektronisch | bis über $1200\,\mathrm{kJ\,mol^{-1}}$      | UV und sichtbar |

Bei der *Schwingung* ändert sich der Abstand der Atome in einer Bindung, wie bei zwei Kugeln mit einer Feder, deren Federkonstante die Bindungsstärke ist <span class="zeit">[Aufn. 0:56]</span>. Daran erkennt man Moleküle (Schwingungsbanden). Bei der *elektronischen Anregung* wird ein Elektron in einen höheren Zustand gebracht und bleibt im Molekül, bei der *Ionisation* wird es ganz entfernt <span class="zeit">[Aufn. 1:03]</span>.

> [!WICHTIG] Besonders wichtig
> **Sonnenschutz.** UV-Strahlung kann Bindungen zerstören, ein Sonnenbrand ist ein Strahlenschaden. Man sollte sich der Mittagssonne nur mit passendem Schutz aussetzen <span class="zeit">[Aufn. 1:04]</span>.
>
> **Herkunft der Hervorhebung:** **D:** ausdrückliche Aussage <span class="zeit">[Aufn. 1:05]</span>: „Das ist schon wichtig“. Nicht an der Tafel, nicht in meiner Mitschrift.

**IR und Raman.** Beide Verfahren untersuchen Schwingungen und ergänzen sich <span class="zeit">[Aufn. 0:59]</span>. Bei der *Infrarotspektroskopie* misst man, was die Probe vom durchstrahlten Licht absorbiert. Bei der *Raman-Spektroskopie* misst man gestreutes Licht, laut Dozent senkrecht zur Einstrahlung. Sie hängt mit der *Polarisierbarkeit* zusammen und braucht starke Lichtquellen (Laser) <span class="zeit">[Aufn. 1:00]</span>. Nach der Langfassung (Ergänzung, nicht aus der Vorlesung): IR-aktiv ist eine Schwingung, wenn sich das Dipolmoment ändert, Raman-aktiv, wenn sich die Polarisierbarkeit ändert.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Woher kommen die Linien des Wasserstoffspektrums, und was haben die Linien einer Serie gemeinsam?
>
> 2.  Ordne die vier Anregungsarten nach der Energie und nenne den Strahlungsbereich.
>
> **Muster:** (1) Elektron fällt von höherer auf tiefere Bahn, die Energiedifferenz wird als Licht abgegeben. Eine Serie hat dieselbe untere Bahn. (2) Typischerweise Translation $<$ Rotation (Mikrowellen) $<$ Schwingung (Infrarot) $<$ elektronische Anregung (UV, sichtbar).

## 6 Welle-Teilchen-Dualismus

Licht kann man als elektromagnetische Welle und als Strom von Photonen beschreiben. Sucht man Teilchen, findet man Teilchen, sucht man eine Welle, findet man eine Welle <span class="zeit">[Aufn. 1:08]</span>. Das Bohrsche Modell behandelt das Elektron als Teilchen auf einer Bahn. Im wellenmechanischen Modell ist es eine *Materiewelle*, die Schrödinger-Gleichung ist eine Wellengleichung <span class="zeit">[Aufn. 1:08]</span>.

**Herleitung an der Tafel** <span class="zeit">[Aufn. 1:15]</span>: Aus $c=\lambda\nu$ folgt $\nu=c/\lambda$. Mit $E=h\nu$ wird $E=hc/\lambda$. Mit $E=mc^2$ folgt $\lambda=h/(mc)$. Der Dozent verallgemeinerte das auf beliebige Geschwindigkeiten <span class="zeit">[Aufn. 1:17]</span>.

> [!WICHTIG] Besonders wichtig
> **Jedes bewegte Objekt kann als Welle beschrieben werden.** Zum Impuls $p$ gehört die Wellenlänge
>
> $$
> \lambda=\frac hp,\qquad\lambda\approx\frac h{m\cdot v}\quad(v\ll c).
> $$
>
> $h$ ist das Plancksche Wirkungsquantum, $m\cdot v$ der Impuls. Je größer der Impuls, desto kleiner die Wellenlänge.
>
> **Herkunft der Hervorhebung:** **D:** Schlusssatz an der Tafel mit Ausrufezeichen (die roten Kreuze der Tafel stehen bei $c=\lambda\nu$, $E=h\nu$, $E=mc^2$); <span class="zeit">[Aufn. 1:19]</span> „es gibt jetzt viele rote Kreuzchen, das liegt einfach daran, dass es alles so fundamental ist, dass man das einfach wissen muss“; wer nicht wisse, was der Dualismus ist, habe es „schwieriger“. **M:** „Welle Teilchen Dualismus“ mit Kreuz, unterstrichen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Gültigkeit.** Nahe $c$ ist $p=\gamma m_0 v$ mit $\gamma=1/\sqrt{1-v^2/c^2}$. Die Tafelherleitung benutzt $E=mc^2$ für ein Photon, obwohl es keine Ruhemasse hat. Sauber gilt für Licht $E=pc$ und mit $E=hc/\lambda$ folgt $p=h/\lambda$. De Broglie schlug 1924 vor, dass dieselbe Beziehung für Teilchen mit Masse gilt (Hypothese, später durch Elektronenbeugung bestätigt).
>
> **Bohrsche Bedingung als stehende Welle.** Der Bahnumfang $2\pi r_n$ ist ein ganzes Vielfaches der Wellenlänge, $n\lambda=2\pi r_n$. Mit $\lambda=h/(mv)$ folgt $m\,v\,r_n=nh/2\pi$. Auf der ersten Bahn ist $\lambda=0{,}332\,\mathrm{nm}=2\pi r_1$. Das erklärt das Prinzip der Quantelung (nur Wellen, die in sich zurücklaufen), nicht die genauen Werte der Quantenmechanik.

> [!WICHTIG] Besonders wichtig
> **Heisenbergsche Unschärferelation.** Ihre Bedeutung für das Weltbild soll man kennen. Die Behandlung folgt in der nächsten Stunde. Ob daraus Handlungsfreiheit folgt, ist eine philosophische Frage und blieb offen.
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 1:09]</span> sinngemäß: Es gehöre „zur Allgemeinbildung“, die Bedeutung der Heisenbergschen Unschärferelation zu kennen. Nicht an der Tafel, nicht in meiner Mitschrift. Der Dozent hat sie noch nicht eingeführt.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was besagt der Dualismus, und welche Gleichung gehört dazu? Wann darf man $p=mv$ setzen?
>
> 2.  Wie deutet der Dualismus die Bohrsche Bedingung?
>
> **Muster:** (1) Jedes bewegte Objekt ist als Welle beschreibbar, $\lambda=h/p$; $p=mv$ nur für $v\ll c$. (2) Auf die Bahn $n$ passen genau $n$ Wellenlängen ($n\lambda=2\pi r_n$), die Welle läuft in sich selbst zurück.

## 7 Rechenbeispiele

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Natriumlicht
> $\lambda=589\,\mathrm{nm}$. Frequenz $\nu=c/\lambda=2{,}998\cdot10^8/(589\cdot10^{-9})\,\mathrm{Hz}=5{,}09\cdot10^{14}\,\mathrm{Hz}$. Energie eines Photons $E=h\nu=3{,}37\cdot10^{-19}\,\mathrm J=2{,}10\,\mathrm{eV}$. Je Mol Photonen $119\,627\,\mathrm{kJ\,mol^{-1}}\cdot\,\mathrm{nm}/589\,\mathrm{nm}=203\,\mathrm{kJ\,mol^{-1}}$.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Erste Linie der Balmer-Serie
> $\tilde\nu=R_\mathrm H(\tfrac14-\tfrac19)=15\,233\,\mathrm{cm^{-1}}$, also $\lambda=1/\tilde\nu=656{,}5\,\mathrm{nm}$ (rot) und $E=119\,627/656{,}5\,\mathrm{kJ\,mol^{-1}}=182\,\mathrm{kJ\,mol^{-1}}$.

## 8 Übungsaufgaben

Eigene Übungen, sie sagen nichts darüber, was geprüft wird.

1.  Berechne $r$, $v$ und $E$ des Elektrons auf der Bahn $n=5$ aus den Werten für $n=1$.

2.  Berechne die erste Linie der Lyman-Serie (Wellenlänge in nm, Energie in $\mathrm{kJ\,mol^{-1}}$) und gib den Bereich an.

3.  Welche Ionisierungsenergie hat ein Wasserstoffatom im Zustand $n=2$ (in eV und in $\mathrm{kJ\,mol^{-1}}$)? Welche Wellenlänge darf das Licht dafür höchstens haben?

4.  Eine Anregung braucht $40\,\mathrm{kJ\,mol^{-1}}$. Welche Wellenlänge, welcher Bereich, welche Anregungsart?

5.  Berechne die de-Broglie-Wellenlänge eines Elektrons und eines Protons mit je $1\cdot10^{6}\,\mathrm{m/s}$.

6.  Zeige, dass auf die Bohrsche Bahn $n$ genau $n$ Wellenlängen des Elektrons passen.

## 9 Lösungen

1.  $r_5=25\cdot0{,}0529\,\mathrm{nm}=1{,}32\,\mathrm{nm}$, $v_5=2188/5\,\mathrm{km/s}=438\,\mathrm{km/s}$, $E_5=-13{,}61\,\mathrm{eV}/25=-0{,}544\,\mathrm{eV}$.

2.  $\tilde\nu=R_\mathrm H(1-\frac14)=82\,258\,\mathrm{cm^{-1}}$, $\lambda=121{,}6\,\mathrm{nm}$, $E=119\,627/121{,}6\,\mathrm{kJ\,mol^{-1}}=984\,\mathrm{kJ\,mol^{-1}}$, ultraviolett.

3.  $I=-E_2=13{,}61\,\mathrm{eV}/4=3{,}40\,\mathrm{eV}=328\,\mathrm{kJ\,mol^{-1}}$. Das Photon braucht mindestens $328\,\mathrm{kJ\,mol^{-1}}$, also darf die Wellenlänge höchstens $119\,627/328\,\mathrm{nm}=365\,\mathrm{nm}$ betragen (Seriengrenze der Balmer-Serie, nahes UV).

4.  $\lambda=119\,627/40\,\mathrm{nm}=2991\,\mathrm{nm}\approx3\,\mu\mathrm m$: Infrarot, vermutlich eine Molekülschwingung.

5.  Elektron: $\lambda=h/(mv)=6{,}626\cdot10^{-34}/(9{,}109\cdot10^{-31}\cdot10^6)\,\mathrm m=0{,}727\,\mathrm{nm}$. Proton: $6{,}626\cdot10^{-34}/(1{,}673\cdot10^{-27}\cdot10^6)\,\mathrm m=3{,}96\cdot10^{-13}\,\mathrm m$, etwa $1836$-mal kleiner.

6.  Aus $m\,v\,r_n=nh/2\pi$ folgt $\lambda=h/(mv)=2\pi r_n/n$, also $n\lambda=2\pi r_n$.

## 10 Zusammenfassung

| Begriff | Definition oder Formel | Größen und Gültigkeit |
|:---|:---|:---|
| Bohrsches Modell | Elektron auf Kreisbahn, Bahnen mit ganzem $n$, strahlungslos; $r_n=n^2\cdot0{,}0529\,\mathrm{nm}$ | Rechenmodell für Ein-Elektron-Atome; $m\,v\,r=n\hbar$ ist Modellaussage, kein Quantenmechanik-Ergebnis |
| Geschwindigkeit | $v_n=\dfrac1n\dfrac{e^2}{2h\varepsilon_0}\approx\dfrac{2{,}18\cdot10^6}{n}\,\mathrm{m/s}$ | $n=1,2,\dots$ |
| Energie | $E_n=-\dfrac{me^4}{8\varepsilon_0^2h^2}\dfrac1{n^2}=-\dfrac{13{,}6\,\mathrm{eV}}{n^2}$ | gebundene Zustände $E<0$; $Z=1$, sonst $-Z^2\cdot13{,}6\,\mathrm{eV}/n^2$; $E=0$ Seriengrenze, darüber Kontinuum |
| Strahlung | $c=\lambda\nu$; $E=h\nu$; $E=mc^2$ | $c$ im Vakuum; $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$; $E=mc^2$ Ruheenergie $E_0=m_0c^2$ |
| Wasserstoffserien | $\tilde\nu=R_\mathrm H(\frac1{n_\mathrm u^2}-\frac1{n_\mathrm o^2})$ | $R_\mathrm H=109\,678\,\mathrm{cm^{-1}}$; Lyman 1, Balmer 2 (sichtbar bis UV), Paschen 3; $Z^2$ bei Ionen |
| Anregungen | typisch Translation $<$ Rotation $<$ Schwingung $<$ elektronisch | Mikrowellen, Infrarot, UV und sichtbar; kein universelles Gesetz; $\lambda=119\,627\,\mathrm{kJ\,mol^{-1}}\cdot\,\mathrm{nm}/E$ |
| Dualismus | $\lambda=h/p\approx h/(mv)$ | $v\ll c$; sonst $p=\gamma m_0v$ |

**Quellen.** Fotos, Mitschrift und Aufnahme der Vorlesung vom 27. November 2026 und die Langfassung mit ihrem Quellenverzeichnis. Die Rechnungen habe ich nachgerechnet.
