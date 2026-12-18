---
title: "Lernzettel zur Vorlesung 27.11.2026"
description: "Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler."
weight: 3
---

- **Thema:** Bohrsches Atommodell, Strahlung, Spektroskopie und Welle-Teilchen-Dualismus
- **Fach:** Grundlagen der Chemie
- **Dokument:** Lernzettel (Kurzfassung zum Wiederholen)
- **Vorlesung vom:** 27. November 2026
- **Gehalten von:** Prof. Scharff
- **Semester:** Wintersemester 2026/27

**Legende.** Violett: vom Dozenten (**D**) oder in meiner Mitschrift (**M**) hervorgehoben. Blau: Merksätze. Rot: Fehler. Orange: nicht gesichert. Der Dozent hat in dieser Vorlesung nichts ausdrücklich als prüfungsrelevant bezeichnet. Herleitungen, Rechnungen und Aufgaben stehen im Lernskript und in der Langfassung zur Vorlesung vom 27. November 2026.

## 1. Das Bohrsche Modell (Wasserstoff, $Z=1$)

**Bohrscher Radius:** $r_n=\dfrac{\varepsilon_0h^2}{\pi m e^2}\,n^2=n^2a_0$ mit $a_0=0{,}0529\,\mathrm{nm}$.

**Postulat:** Auf den erlaubten Bahnen ($n=1,2,3,\dots$) strahlt das Elektron *nicht* (klassisch müsste es als beschleunigte Ladung in den Kern stürzen). Das Modell ist ein Rechenmodell, die vollständige Erklärung liefert die Quantenmechanik. Es gilt nur für Atome mit einem Elektron, für wasserstoffartige Ionen mit $Z$: $r_n\propto n^2/Z$, $v_n\propto Z/n$, $E_n=-Z^2\cdot13{,}6\,\mathrm{eV}/n^2$.

> [!WICHTIG] Besonders wichtig
> $\displaystyle v_n=\frac1n\cdot\frac{e^2}{2h\varepsilon_0}\approx\frac1n\cdot2{,}18\cdot10^{6}\,\mathrm{m\,s^{-1}}$ ($n$ Quantenzahl, $e$ Elementarladung, $h$ Plancksches Wirkungsquantum, $\varepsilon_0$ elektrische Feldkonstante).
>
> **Herkunft der Hervorhebung:** D: Rahmen an der Tafel, kein rotes Kreuz; <span class="zeit">[Aufn. 0:05]</span> „die wichtige Gleichung für die Geschwindigkeit“. M: gelb markiert.

> [!WICHTIG] Besonders wichtig
> $\displaystyle E_n=-\frac{m e^4}{8\varepsilon_0^2h^2}\cdot\frac1{n^2}$ ($m$ Elektronenmasse). Je höher $n$, desto schwächer ist das Elektron gebunden. $E\to0$ für $n\to\infty$ (Seriengrenze, danach Kontinuum).
>
> **Herkunft der Hervorhebung:** D: Rahmen an der Tafel, kein rotes Kreuz; <span class="zeit">[Aufn. 0:15]</span> „was entscheidend ist, ist 1 durch $n^2$“. M: gelb markiert.

| $n$ | $r_n$ in $\mathrm{nm}$ | $v_n$ in $\mathrm{km/s}$ | $E_n$ in $\mathrm{eV}$ |
|:--:|:--:|:--:|:--:|
| 1 | 0,053 | 2188 | $-13{,}61$ |
| 2 | 0,212 | 1094 | $-3{,}40$ |
| 3 | 0,476 | 729 | $-1{,}51$ |
| 4 | 0,847 | 547 | $-0{,}85$ |

> [!MERKE] Merke
> $r_n\propto n^2$, $v_n\propto1/n$, $E_n\propto-1/n^2$. Die Bahnen rücken räumlich auseinander, die Energieniveaus energetisch zusammen. $E_1=-13{,}6\,\mathrm{eV}=-1313\,\mathrm{kJ\,mol^{-1}}$, die Ionisierungsenergie ist $+13{,}6\,\mathrm{eV}$. Im Modell gilt $m\,v\,r=n\hbar$, in der Quantenmechanik ist der Bahndrehimpuls $\sqrt{l(l+1)}\,\hbar$ mit $l\le n-1$ (Grundzustand: null).

## 2. Strahlung und Lichtquanten

> [!WICHTIG] Besonders wichtig
> $c=\lambda\cdot\nu$ ($c$ Lichtgeschwindigkeit im Vakuum in $\mathrm{m\,s^{-1}}$, $\lambda$ Wellenlänge in $\mathrm m$, $\nu$ Frequenz in $\mathrm{Hz}=\mathrm{s^{-1}}$).
>
> **Herkunft der Hervorhebung:** D: Rahmen und rotes Kreuz an der Tafel; <span class="zeit">[Aufn. 0:48]</span> „Diese Gleichung merken Sie sich bitte“. M: gelb markiert.

> [!WICHTIG] Besonders wichtig
> $E=h\cdot\nu$, $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$. Ein System sendet Strahlung in kleinsten Paketen (Lichtquanten, Photonen) aus. Mit $\nu=c/\lambda$: $E=hc/\lambda$.
>
> **Herkunft der Hervorhebung:** D: Zitat mit rotem Kreuz, Gleichung mit Rahmen und rotem Kreuz; <span class="zeit">[Aufn. 0:51]</span> „auch das sollte man natürlich wissen“. M: „Max Planck (1900)“ gelb mit Kreuz und Randvermerk „Wichtig“, Gleichung gelb.

> [!WICHTIG] Besonders wichtig
> $E=m\cdot c^2$: Energie und Masse sind gleichwertig. Genau: $E_0=m_0c^2$ ist die Ruheenergie, allgemein $E=\gamma m_0c^2$.
>
> **Herkunft der Hervorhebung:** D: Rahmen und rotes Kreuz an der Tafel, in der Aufnahme ohne eigene Betonung <span class="zeit">[Aufn. 0:42]</span>. M: gelb markiert.

## 3. Spektren und Anregung

Ein Elektron fällt von einer höheren auf eine tiefere Bahn und gibt die Energiedifferenz als Licht ab (feste Farbe, Linienspektrum). Übergänge auf dieselbe untere Bahn bilden eine Serie.

| Serie | untere Bahn $n_\mathrm u$ | erste Linie | Seriengrenze |
|:---|:---|---:|---:|
| Lyman | 1 | $121{,}6\,\mathrm{nm}$ (UV) | $91{,}2\,\mathrm{nm}$ |
| Balmer | 2 | $656{,}5\,\mathrm{nm}$ (rot) | $364{,}7\,\mathrm{nm}$ |
| Paschen | 3 | $1876\,\mathrm{nm}$ (IR) | $821\,\mathrm{nm}$ |

> [!MERKE] Merke
> **Eigene Empfehlung** (nicht vom Dozenten hervorgehoben): Rydberg-Formel $\tilde\nu=R_\mathrm H\left(\dfrac1{n_\mathrm u^2}-\dfrac1{n_\mathrm o^2}\right)$, $R_\mathrm H=109\,678\,\mathrm{cm^{-1}}$, $n_\mathrm o>n_\mathrm u$. Gilt für Wasserstoff, für Ionen mit $Z^2$ multiplizieren. Wellenzahl $\tilde\nu=1/\lambda$ in $\,\mathrm{cm^{-1}}$, $E=hc\tilde\nu$.

| Anregung (typisch, kein universelles Gesetz) | Energie laut Vorlesung | Strahlung |
|:---|:---|:---|
| Translation | $0$ bis $12\,\mathrm{kJ\,mol^{-1}}$ | keine genannt |
| Rotation | bis etwa $4\,\mathrm{kJ\,mol^{-1}}$ | Mikrowellen |
| Schwingung | bis etwas über $100\,\mathrm{kJ\,mol^{-1}}$ | Infrarot |
| Elektronisch | bis über $1200\,\mathrm{kJ\,mol^{-1}}$ | UV, sichtbar |

IR misst die Absorption, Raman gestreutes Licht (Polarisierbarkeit, Laser). Ionisation: das Elektron wird ganz entfernt.

> [!WICHTIG] Besonders wichtig
> **Sonnenschutz:** UV-Strahlung kann Bindungen zerstören, ein Sonnenbrand ist ein Strahlenschaden. Der Mittagssonne nur mit passendem Schutz aussetzen.
>
> **Herkunft der Hervorhebung:** D: ausdrückliche Aussage <span class="zeit">[Aufn. 1:05]</span>, „Das ist schon wichtig“. Nicht an der Tafel, nicht in meiner Mitschrift.

## 4. Welle-Teilchen-Dualismus

> [!WICHTIG] Besonders wichtig
> Jedes bewegte Objekt kann als Welle beschrieben werden: $\displaystyle\lambda=\frac hp$, für $v\ll c$ gilt $p=m\cdot v$. Je größer der Impuls, desto kleiner die Wellenlänge.
>
> **Herkunft der Hervorhebung:** D: Schlusssatz mit Ausrufezeichen an der Tafel; <span class="zeit">[Aufn. 1:19]</span> „so fundamental, dass man das einfach wissen muss“. M: „Welle Teilchen Dualismus“ mit Kreuz, unterstrichen.

> [!WICHTIG] Besonders wichtig
> **Heisenbergsche Unschärferelation:** Ihre Bedeutung für das Weltbild soll man kennen. Die Behandlung folgt in der nächsten Stunde.
>
> **Herkunft der Hervorhebung:** D: <span class="zeit">[Aufn. 1:09]</span>, sinngemäß „gehört zur Allgemeinbildung“. Nicht an der Tafel, nicht in meiner Mitschrift. Noch nicht eingeführt.

> [!MERKE] Merke
> Bohrsche Bedingung als stehende Welle: $n\lambda=2\pi r_n$ führt mit $\lambda=h/(mv)$ auf $m\,v\,r_n=nh/2\pi$. Für Licht gilt $E=pc$ (die Tafelherleitung mit $E=mc^2$ für ein Photon ist eine Abkürzung), $\lambda=h/p$ für Teilchen mit Masse ist de Broglies Hypothese (1924).

## 5. Typische Fehler und Wissensfragen

> [!ACHTUNG] Typische Fehler
> - Das Bohrsche Modell gilt *nicht* für Mehrelektronenatome und ist kein Beweis der Quantenmechanik.
>
> - Bahnen rücken mit $n^2$ auseinander, Energien rücken mit $1/n^2$ zusammen. Die Ionisierungsenergie ist positiv, $E_1$ negativ.
>
> - $p=mv$ nur für $v\ll c$. $E=hc/\lambda$ braucht $\lambda$ in Metern.
>
> - Zentrifugalkraft ist die Scheinkraft, im Modell wirkt die Zentripetalkraft.

| Frage | Antwort |
|:---|:---|
| Welches Postulat braucht Bohr? | Auf erlaubten Bahnen strahlt das Elektron nicht. |
| Wie hängen $r_n$, $v_n$, $E_n$ von $n$ ab? | $n^2$, $1/n$, $-1/n^2$. |
| Was ist eine Serie? | Übergänge auf dieselbe untere Bahn (Lyman 1, Balmer 2, Paschen 3). |
| Energie von Licht der Wellenlänge $\lambda$? | $\nu=c/\lambda$, $E=h\nu=hc/\lambda$. |
| Welche Anregung gehört zu Infrarot? | Schwingung (Rotation: Mikrowellen, elektronisch: UV und sichtbar). |
| Was besagt der Dualismus? | Bewegtes Objekt ist als Welle beschreibbar, $\lambda=h/p$. |
