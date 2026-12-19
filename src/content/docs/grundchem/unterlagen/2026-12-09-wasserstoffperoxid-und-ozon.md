---
title: "Vorlesung 09.12.2026: Sauerstoff, Wasserstoffperoxid, Ozon und chemische Oszillationen"
description: "Sauerstoff, Wasserstoffperoxid und Ozon mit den physikalischen Grundlagen dahinter: Thermodynamik und Kinetik, Molekülorbitaltheorie, Magnetismus und chemische Oszillationen."
weight: 2
datum: 2026-12-09
---

- **Thema:** Sauerstoff, Wasserstoffperoxid, Ozon und chemische Oszillationen
- **Fach:** Grundlagen der Chemie
- **Vorlesung vom:** 9. Dezember 2026
- **Gehalten von:** Prof. Scharff
- **Semester:** Wintersemester 2026/27

*Zum Nacharbeiten, für Studierende der Technischen Physik*

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.


## Zusammenfassung

Das Skript arbeitet die Vorlesung vom 9. Dezember 2026 nach. Es folgt dem Inhalt der Vorlesung, erklärt aber auch die physikalischen Grundlagen dahinter: Thermodynamik und Kinetik, Molekülorbitaltheorie, Magnetismus und nichtlineare Dynamik chemischer Oszillationen. Grundlage sind Tafelbilder, Folien, Versuche, eigene Mitschrift und die Tonaufnahme der Vorlesung. Zahlenwerte wurden mit Fachliteratur verglichen. Wo die Vorlesung und die Literatur abweichen, steht beides.

## Hinweise zur Benutzung

Die Vorlesung „Grundlagen der Chemie“ hält Prof. Scharff. Wo im Skript „der Dozent“ steht, ist er gemeint.

**Woher stammen die Aussagen?** Jede Aussage gehört zu einer von drei Sorten, die man am Aussehen erkennt:

- **Normaler Text** gibt den Inhalt der Vorlesung wieder. Wo möglich, steht dahinter ein Zeitstempel <span class="zeit">[Aufn. 0:19]</span> auf der Tonaufnahme.

- **Grüne Kästen** sind fachliche Ergänzungen aus der Literatur. Sie standen nicht in der Vorlesung und sind zum Verstehen und zum Prüfen der Zahlen gedacht.

- **Orange Kästen** sind unsichere Rekonstruktionen. Hier fehlen Quellen, oder die Aufnahme war nicht zu verstehen.

Blaue Kästen enthalten Merksätze, rote Kästen Sicherheitshinweise.

**Zeitangaben.** Die Aufnahme begann um 9:09 Uhr. Ein Stempel <span class="zeit">[Aufn. 1:12]</span> bedeutet 1 Stunde 12 Minuten nach Beginn, also 10:21 Uhr. Die Fotos tragen die Uhrzeit ihrer Aufnahme.

**Abweichungen von der Vorlesung.** In wenigen Fällen weicht das Skript bewusst ab, weil eine Aussage der Vorlesung vereinfacht war oder mit der Literatur nicht übereinstimmt. Das ist jeweils ausdrücklich vermerkt.

**Quellen.** Das Quellenverzeichnis am Ende nennt Fotos, Mitschrift, Aufnahme und die benutzte Literatur. Zwei Quellen sind fehleranfällig: das automatische Transkript der Aufnahme und die automatisch erzeugte Zusammenfassung. Zahlen daraus habe ich nur übernommen, wenn sie mit den Fotos oder der Literatur übereinstimmen.

<a id="chap-einstieg"></a>

## 1 Einstieg: Sauerstoff und die Geschwindigkeit von Reaktionen

### 1.1 Konzentration und Oberfläche

Unsere Luft besteht zu etwa einem Fünftel aus Sauerstoff <span class="zeit">[Aufn. 0:00]</span>. Die Vorlesung begann mit einem Rückblick auf frühere Versuche: Ändert man die *Konzentration* oder die *Oberfläche* eines Reaktionspartners, ändern sich viele Größen, vor allem die Reaktionsgeschwindigkeiten.

Das hatte man schon gesehen:

- Konzentration: Eisen in einer reinen Sauerstoffatmosphäre reagiert viel heftiger als in Luft.

- Oberfläche: Sehr fein verteiltes Eisen, hergestellt aus Eisenoxalat, reagiert viel stärker als ein Eisenstück <span class="zeit">[Aufn. 0:01]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Warum das so ist.** Für einen *Elementarschritt* $\mathrm{A}+\mathrm{B}\to$ Produkte (Zweierstoß) gilt das Geschwindigkeitsgesetz
>
> $$
> v = k\,[\mathrm{A}]\,[\mathrm{B}].
> $$
>
> Die Geschwindigkeit wächst mit den Konzentrationen. **Gültigkeit:** Dieses Gesetz mit der Ordnung eins je Partner gilt nur für Elementarschritte. Bei zusammengesetzten Reaktionen (mehrere Schritte, Katalyse, Reaktionen an Oberflächen oder in Gemischen) folgt das Geschwindigkeitsgesetz nicht aus der Reaktionsgleichung, die Ordnungen müssen experimentell bestimmt werden, und es treten oft andere Ordnungen oder Sättigung auf. Bei einer Reaktion an einer Oberfläche, etwa Eisen mit Sauerstoff, kommt es zusätzlich auf die zugängliche Fläche an. Zerteilt man ein Stück in feine Teilchen, wächst die Fläche je Masse stark, und die Reaktion läuft schneller. Die Geschwindigkeitskonstante $k$ hängt von der Temperatur ab, siehe Abschnitt [2.1](#sec-kinetik).

### 1.2 Wie klein darf Eisen sein?

Ein Exkurs mit Bezug zum Eisen <span class="zeit">[Aufn. 0:01]</span>: Ab wann ist Eisen eigentlich Eisen? Ein einzelnes Eisenatom hat die Eigenschaften von Eisen noch nicht. Auch zwei Atome genügen nicht. Je nach Eigenschaft braucht man etwa 50 bis 500 Atome, bevor sich der Stoff wie das makroskopische Metall verhält. Die Vorlesung nannte als Faustregel: Bei etwa 100 Atomen liegt die Grenze, bei 500 Atomen verhält es sich wie Eisen <span class="zeit">[Aufn. 0:02]</span>.

> [!UNSICHER] Unsichere Rekonstruktion
> Die Atomzahlen sind Größenordnungen aus der Vorlesung, keine Messwerte. Welche Eigenschaft gemeint war (Bandstruktur, Magnetismus, Schmelzpunkt), wurde nicht gesagt. Sie hängen zudem von der Eigenschaft ab.

#### 1.2.1 Magnetbänder und Weiss-Bezirke

Die Frage hat eine technische Anwendung: Magnetbänder <span class="zeit">[Aufn. 0:02]</span>. Daten werden dort als magnetische Spuren gespeichert. Besonders hohe Speicherdichten erreichen Bänder mit ultradünnen Eisenschichten.

- Man verhindert, dass die Schicht kristallisiert. Dazu spritzt man flüssiges Eisen auf eine stark gekühlte Trommel, die es sehr schnell abkühlt. Die Schicht ist dann *amorph*, nicht kristallin <span class="zeit">[Aufn. 0:04]</span>.

- Amorphe Schichten lassen sich anders magnetisch ausrichten als kristalline.

Dahinter stehen die *Weiss-Bezirke* <span class="zeit">[Aufn. 0:05]</span>. In einem ferromagnetischen Material sind die magnetischen Momente der Atome in kleinen Bereichen gleich ausgerichtet. Das sind die Weiss-Bezirke. Beim Magnetisieren werden die Grenzen zwischen den Bezirken verschoben oder aufgehoben, bis eine Richtung überwiegt. Das Thema soll später beim Magnetismus kommen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Ferromagnetismus ist eine kollektive Eigenschaft vieler Atome. Er entsteht durch die Austauschwechselwirkung der Elektronenspins im Festkörper. Einzelne Atome oder kleine Cluster sind eher paramagnetisch oder haben stark größenabhängige Momente. Das passt zur Aussage, dass ein einzelnes Eisenatom nicht schon Eisen ist.

### 1.3 Flüssiger Sauerstoff

Zur Vorführung wurde flüssiger Sauerstoff hergestellt <span class="zeit">[Aufn. 0:06]</span>. Er entsteht, indem man das Gas verflüssigt (kondensiert). Dadurch steigt die Konzentration des Sauerstoffs noch einmal stark über die von reinem Gas. Prof. Scharff betonte, dass der Unterschied zwischen einem Gas und einer Flüssigkeit sehr groß ist <span class="zeit">[Aufn. 0:08]</span>. Gemeint ist vor allem der Unterschied in der Teilchendichte.

- Flüssiger Sauerstoff ist hellblau <span class="zeit">[Aufn. 0:09]</span>.

- **Versuch:** Eine Filterzigarette wurde in flüssigen Sauerstoff getaucht und angezündet. Sie verbrannte dramatisch schnell <span class="zeit">[Aufn. 0:12]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wie viel mehr Sauerstoff ist das?** Flüssiger Sauerstoff hat eine Dichte von etwa $1{,}14\,\mathrm{g\,cm^{-3}}$ (Siedepunkt $90\,\mathrm{K}$). Mit der Molmasse $32\,\mathrm{g\,mol^{-1}}$ sind das
>
> $$
> c_{\mathrm{fl}} \approx \frac{1140\,\mathrm{g\,L^{-1}}}{32\,\mathrm{g\,mol^{-1}}} \approx 36\,\mathrm{mol\,L^{-1}}.
> $$
>
> In Luft ($20\,^\circ\mathrm{C}$, $1013\,\mathrm{hPa}$) enthält ein Liter etwa $0{,}0416\,\mathrm{mol}$ Gas, davon $21\,\%$ Sauerstoff, also $c_{\mathrm{Luft}}\approx 0{,}0087\,\mathrm{mol\,L^{-1}}$. Das Verhältnis beträgt rund $4000$. Weil die Geschwindigkeit mit der Konzentration wächst, brennt die Zigarette im flüssigen Sauerstoff entsprechend schneller.
>
> **Warum ist die Flüssigkeit blau?** Sauerstoffmoleküle absorbieren bei hoher Dichte schwach im roten Spektralbereich. Dabei wirken zwei Moleküle gemeinsam (Stoßpaar). Das durchgelassene Licht ist blau. Das hängt mit den Spins der Molekülorbitale zusammen, siehe Kapitel [3](#chap-orbitale).

### 1.4 Sicherheit bei Gasflaschen

Prof. Scharff erklärte einiges zu Druckgasflaschen <span class="zeit">[Aufn. 0:06]</span>:

- Man soll sich nicht erschrecken, wenn der Druckanzeiger fast auf null steht. Das sei normal.

- Eine Flasche explodiert nicht von selbst. Gefährlich sind eher Ventile, die brechen oder sich nicht mehr öffnen lassen. Mit Gasen wie Fluor oder Chlor muss man dabei besonders aufpassen <span class="zeit">[Aufn. 0:07]</span>.

- Berichtet wurde auch von Flaschen, deren Ventile festgebacken waren und die man nicht mehr öffnen konnte.

> [!ACHTUNG] Vorsicht
> Konzentrierte Oxidationsmittel wie flüssiger Sauerstoff dürfen nur in einer fachgerechten Laborumgebung benutzt werden. Reiner Sauerstoff fördert jeden Brand und macht aus Fett und Öl zündfähige Stoffe.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Farben von Gasflaschen.** Die Vorlesung vermutete, dass Sauerstoffflaschen blau sind, weil flüssiger Sauerstoff blau ist, und fragte sich, ob Wasserstoff dann rot sein müsse <span class="zeit">[Aufn. 0:09]</span>. Das war eine Vermutung des Dozenten. Die Farben sind eine Vereinbarung. In Deutschland war Sauerstoff nach der alten Norm blau und Wasserstoff rot. Nach der europäischen Norm EN 1089-3 ist Sauerstoff weiß. Mit der Farbe der Flüssigkeit hat das nichts zu tun.

### 1.5 Ausblick auf die Vorlesung

Danach ging es um zwei Verbindungen des Sauerstoffs, die zeigen, wie vielseitig das Element ist:

- *Wasserstoffperoxid* $\mathrm{H_2O_2}$ (Kapitel [4](#chap-h2o2)),

- *Ozon* $\mathrm{O_3}$ (Kapitel [5](#chap-ozon)).

Dazwischen standen mehrere Versuche, die in Kapitel [8](#chap-versuche) beschrieben sind. Die Grundlagen zu Oxidationszahlen, Thermodynamik und Kinetik stehen zuerst in Kapitel [2](#chap-grundlagen).

<a id="chap-grundlagen"></a>

## 2 Grundlagen: Thermodynamik, Kinetik und Oxidationszahlen

Dieses Kapitel stellt die Begriffe bereit, die in der Vorlesung immer wieder vorkamen und oft vermischt werden. Es ist ergänzt und steht so nicht in der Vorlesung, ist aber nötig, um *Aktivierungsenergie*, *exotherm*, *metastabil* und *katalysiert* sauber zu trennen.

<a id="sec-kinetik"></a>

### 2.1 Thermodynamik und Kinetik

Zwei Fragen müssen getrennt werden:

1.  **Thermodynamik:** Läuft eine Reaktion *von sich aus* in eine Richtung, und wie weit?

2.  **Kinetik:** Wie *schnell* läuft sie?

Eine Reaktion kann thermodynamisch stark begünstigt und trotzdem so langsam sein, dass man nichts sieht.

#### 2.1.1 Thermodynamik: Energie und Gleichgewicht

Die Reaktionsenthalpie $\Delta H$ gibt die bei konstantem Druck ausgetauschte Wärme an. Ist $\Delta H<0$, ist die Reaktion *exotherm*, ist $\Delta H>0$, ist sie *endotherm*. Ob eine Reaktion freiwillig abläuft, entscheidet die freie Enthalpie

$$
\Delta G = \Delta H - T\,\Delta S.
$$

Bei $\Delta G<0$ läuft sie freiwillig in Richtung der Produkte, sofern Temperatur und Druck konstant sind. Das Kriterium gilt nur unter diesen Bedingungen. Im Gleichgewicht ist $\Delta G=0$. Die Gleichgewichtskonstante $K$ hängt mit der Standardgröße zusammen:

$$
\Delta G^\circ = -RT\ln K.
$$

> [!MERKE] Merke
> Die Thermodynamik sagt nur etwas über *Anfangs- und Endzustand*. Sie sagt nichts über die Geschwindigkeit und nichts über den Weg.

#### 2.1.2 Kinetik: Aktivierungsenergie und Katalyse

Damit eine Reaktion startet, müssen die Teilchen einen Zustand höherer Energie durchlaufen, den *Übergangszustand*. Die dafür nötige Energie heißt *Aktivierungsenergie* $E_\mathrm{A}$. Die Geschwindigkeitskonstante folgt der Arrhenius-Gleichung

$$
k = A\,\exp\!\left(-\frac{E_\mathrm{A}}{RT}\right).
$$

Eine kleine Aktivierungsenergie bedeutet eine große Geschwindigkeitskonstante.

Ein *Katalysator* bietet einen anderen Reaktionsweg mit kleinerem $E_\mathrm{A}$ an. Er wird dabei nicht verbraucht. Er ändert aber weder $\Delta H$ noch $\Delta G$ und auch nicht die Lage des Gleichgewichts. Er beschleunigt Hin- und Rückreaktion gleich.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-01.svg" alt="Eine exotherme Reaktion. Der Katalysator senkt die Barriere, die Energie von Edukten und Produkten bleibt gleich." loading="lazy" />

<figcaption>

Abbildung 2.1: Eine exotherme Reaktion. Der Katalysator senkt die Barriere, die Energie von Edukten und Produkten bleibt gleich.

</figcaption>

</figure>

**Zum Ausprobieren.** Verändere $\Delta H$, die Aktivierungsenergie und den Katalysator. Die Höhe der Barriere bestimmt die Geschwindigkeit, der Unterschied zwischen Edukten und Produkten (zusammen mit $\Delta S$ und $T$) das Gleichgewicht.

<div data-applet="reaktionsenergie"><noscript>Für die Simulation wird JavaScript benötigt.</noscript></div>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Beispiel: Zerfall von Wasserstoffperoxid.** Die Zerfallsreaktion
>
> $$
> 2\,\mathrm{H_2O_2(l)} \longrightarrow 2\,\mathrm{H_2O(l)} + \mathrm{O_2(g)}
> $$
>
> ist stark exotherm. Aus den Standardbildungsenthalpien $\Delta_\mathrm{f}H^\circ(\mathrm{H_2O_2},\mathrm{l})\approx -187{,}8\,\mathrm{kJ\,mol^{-1}}$ und $\Delta_\mathrm{f}H^\circ(\mathrm{H_2O},\mathrm{l})\approx -285{,}8\,\mathrm{kJ\,mol^{-1}}$ folgt
>
> $$
> \Delta H = 2\,(-285{,}8) - 2\,(-187{,}8) = -196\,\mathrm{kJ\,mol^{-1}}\quad(\text{je Formelumsatz}),
> $$
>
> also etwa $-98\,\mathrm{kJ\,mol^{-1}}$ je Mol $\mathrm{H_2O_2}$. Thermodynamisch ist $\mathrm{H_2O_2}$ deshalb instabil. In reiner Form oder verdünnt hält es sich trotzdem lange, weil die Aktivierungsbarriere hoch ist. Man nennt das *metastabil*. Ein Katalysator wie $\mathrm{MnO_2}$ senkt die Barriere, und die Reaktion läuft schnell und heftig ab.
>
> **Beispiel: Knallgas.** Wasserstoff und Sauerstoff reagieren zu Wasser mit etwa $-286\,\mathrm{kJ\,mol^{-1}}$ je Mol flüssigem Wasser. Trotzdem passiert bei Raumtemperatur nichts, bis ein Funke oder ein Katalysator wie Platin die Reaktion in Gang bringt (Abschnitt [8.3](#sec-doebereiner)).

### 2.2 Oxidationszahlen

Die Oxidationszahl (Oxidationsstufe) ist ein Buchführungsmittel. Sie sagt nicht, dass ein Atom wirklich so geladen ist. Man ordnet die Bindungselektronen nach festen Regeln zu <span class="zeit">[Aufn. 0:21]</span>:

1.  Bindungselektronen einer polaren Bindung gehören *ganz* dem elektronegativeren Partner. Der Grenzfall sind die Ionen, bei denen die Elektronen praktisch vollständig übertragen sind.

2.  Bei einer Bindung zwischen zwei gleichen Atomen teilt man das Bindungselektronenpaar genau in der Mitte <span class="zeit">[Aufn. 0:22]</span>.

3.  Freie Elektronenpaare gehören dem Atom, an dem sie sitzen.

Die Oxidationszahl ist die Differenz zwischen den Valenzelektronen des freien Atoms und der Zahl der zugeordneten Elektronen.

| Atom in | zugeordnete Elektronen | Valenzelektronen frei | Oxidationszahl |
|:---|:---|:---|:---|
| O in $\mathrm{H_2O}$ | 8 | 6 | $-2$ |
| O in $\mathrm{H_2O_2}$ | $4+2+1=7$ | 6 | $-1$ |
| O in $\mathrm{O_2}$ | 6 | 6 | $0$ |
| H in $\mathrm{H_2O_2}$ | 0 | 1 | $+1$ |
| Cl in $\mathrm{HClO_4}$ | 0 | 7 | $+7$ |

#### 2.2.1 Beispiel $\mathrm{H_2O_2}$

Sauerstoff ist elektronegativer als Wasserstoff. Das Elektronenpaar der $\mathrm{O-H}$-Bindung gehört also dem Sauerstoff. Das Elektronenpaar der $\mathrm{O-O}$-Bindung wird geteilt, jedes Atom bekommt ein Elektron <span class="zeit">[Aufn. 0:22]</span>. Ein Sauerstoffatom zählt:

$$
\underbrace{4}_{\text{zwei freie Paare}} + \underbrace{2}_{\text{O--H-Bindung}} + \underbrace{1}_{\text{halbe O--O-Bindung}} = 7.
$$

Ein Atom der 6. Hauptgruppe hat sechs Valenzelektronen. Mit sieben ist es einfach negativ gezählt: Oxidationszahl $-1$ <span class="zeit">[Aufn. 0:23]</span>. Der Wasserstoff hat $+1$.

#### 2.2.2 Beispiel $\mathrm{HClO_4}$

Alle Bindungselektronen gehören den Sauerstoffatomen. Die Sauerstoffatome haben $-2$, Wasserstoff hat $+1$. Damit die Verbindung neutral ist, muss Chlor $+7$ haben. Dem Chlor, einem Element der 7. Hauptgruppe, bleibt kein Valenzelektron: Es hat die maximale Oxidationszahl $+7$ <span class="zeit">[Aufn. 0:49]</span>.

#### 2.2.3 Beispiel $\mathrm{CrO_5}$

Eine einfache Rechnung würde fünf Sauerstoffatome zu je $-2$ ansetzen und käme auf Chrom $+10$. Das ist unmöglich, denn Chrom hat nur sechs Valenzelektronen. Die Struktur von $\mathrm{CrO_5}$ enthält zwei Peroxogruppen ($\mathrm{O_2^{2-}}$, Sauerstoff mit $-1$) und ein Oxo-Sauerstoffatom ($-2$). Dann ergibt sich

$$
\text{Cr: } +6, \qquad 2\cdot(2\cdot(-1)) + (-2) = -6.
$$

Man braucht also die Struktur, um die Oxidationszahl richtig zu bestimmen <span class="zeit">[Aufn. 1:17]</span>.

#### 2.2.4 Formalladung und Oxidationszahl

Oft wird beides verwechselt. Beide sind Zählregeln, aber verschieden:

|  | Oxidationszahl | Formalladung |
|:---|:---|:---|
| Bindungselektronen gehen | ganz an das elektronegativere Atom | zur Hälfte an jedes Atom |
| Zweck | Redoxreaktionen buchhalten | günstigste Lewis-Formel wählen |
| Beispiel $\mathrm{O_3}$, jedes O | $0$ | $+1$, $0$, $-1$ (je nach Atom) |
| Beispiel $\mathrm{H_2O_2}$, jedes O | $-1$ | $0$ |

> [!MERKE] Merke
> Beim Ozon hat *jedes* Sauerstoffatom die Oxidationszahl $0$, denn Bindungen zwischen gleichen Atomen werden geteilt. Die Formalladungen $+1$ und $-1$ in den Lewis-Formeln sind etwas anderes. Sie gehören zur Beschreibung der Elektronenverteilung (Kapitel [5](#chap-ozon)).

### 2.3 Redoxreaktionen und Disproportionierung

Bei einer Redoxreaktion gibt ein Stoff Elektronen ab (er wird *oxidiert*, die Oxidationszahl steigt) und ein anderer nimmt sie auf (er wird *reduziert*, die Oxidationszahl sinkt). Ein Stoff, der einen anderen oxidiert, heißt *Oxidationsmittel*. Dabei wird er selbst reduziert.

Sauerstoff kommt in drei wichtigen Stufen vor:

$$
\underbrace{\mathrm{H_2O}}_{-2} \quad\leftarrow\quad \underbrace{\mathrm{H_2O_2}}_{-1} \quad\rightarrow\quad \underbrace{\mathrm{O_2}}_{0}.
$$

Wasserstoffperoxid steht in der Mitte. Es kann zu $-2$ reduziert werden (dann ist es Oxidationsmittel) oder zu $0$ oxidiert werden (dann ist es Reduktionsmittel). Man nennt das *redox-amphoter*. Beim Zerfall

$$
2\,\mathrm{H_2O_2} \longrightarrow 2\,\mathrm{H_2O} + \mathrm{O_2}
$$

geschieht beides gleichzeitig am selben Stoff: Ein Teil wird zu Wasser reduziert, der andere zu $\mathrm{O_2}$ oxidiert. Das heißt *Disproportionierung*.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Standardpotentiale (sauer) sind etwa $E^\circ(\mathrm{H_2O_2}/\mathrm{H_2O})\approx +1{,}78\,\mathrm{V}$ und $E^\circ(\mathrm{O_2}/\mathrm{H_2O_2})\approx +0{,}70\,\mathrm{V}$. Weil das erste Potential größer ist als das zweite, ist die Disproportionierung thermodynamisch begünstigt. Ob sie schnell abläuft, ist wieder eine Frage der Kinetik.

<a id="chap-orbitale"></a>

## 3 Molekülorbitale und Magnetismus

Die Vorlesung zeigte beim Ozon ein Molekülorbital-Diagramm <span class="zeit">[Aufn. 1:05]</span>. Um es zu verstehen, braucht man die Grundidee der Molekülorbitaltheorie (MO-Theorie). Dieses Kapitel erklärt sie am einfacheren Fall, dem Sauerstoffmolekül $\mathrm{O_2}$. Es ist ergänzt und steht so nicht in der Vorlesung.

### 3.1 Linearkombination von Atomorbitalen

In der MO-Theorie beschreibt man die Elektronen eines Moleküls durch Wellenfunktionen $\psi_i$, die über das ganze Molekül reichen. Man setzt sie als Summe von Atomorbitalen $\varphi_\mu$ an (*LCAO*, linear combination of atomic orbitals):

$$
\psi_i = \sum_\mu c_{i\mu}\,\varphi_\mu.
$$

Aus $N$ Atomorbitalen entstehen $N$ Molekülorbitale. Zwei Atomorbitale ergeben zum Beispiel

$$
\psi_\pm = \frac{1}{\sqrt{2(1\pm S)}}\,(\varphi_1 \pm \varphi_2).
$$

Dabei ist $S$ das Überlappungsintegral.

- Das **bindende** Orbital $\psi_+$ hat zwischen den Kernen einen gleichen Vorzeichenverlauf. Die Elektronendichte zwischen den Kernen ist erhöht, die Energie sinkt.

- Das **antibindende** Orbital $\psi_-$ hat zwischen den Kernen einen Vorzeichenwechsel und eine Knotenfläche. Die Energie steigt.

- Ein **nichtbindendes** Orbital hat keine Dichte, wo die Bindung läge. Seine Energie ändert sich kaum.

Die Elektronen füllen die Orbitale von unten nach oben, jedes mit höchstens zwei Elektronen mit entgegengesetztem Spin (Pauli-Prinzip). Bei gleich energiereichen Orbitalen besetzt man zuerst jedes einzeln mit parallelem Spin (Hundsche Regel). Die *Bindungsordnung* ist

$$
\text{BO} = \frac{n_\text{bindend} - n_\text{antibindend}}{2}.
$$

### 3.2 Das Sauerstoffmolekül $\mathrm{O_2}$

Jedes Sauerstoffatom steuert die 2s- und 2p-Orbitale bei. Zusammen entstehen acht Molekülorbitale. Für $\mathrm{O_2}$ liegt das $\sigma_{2p}$-Orbital unter den beiden $\pi_{2p}$-Orbitalen. Die zwölf Valenzelektronen besetzen sie so:

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-02.svg" alt="Molekülorbital-Schema von (Valenzelektronen). Die beiden einzelnen Elektronen im -Niveau haben parallele Spins." loading="lazy" />

<figcaption>

Abbildung 3.1: Molekülorbital-Schema von $\mathrm{O_2}$ (Valenzelektronen). Die beiden einzelnen Elektronen im $\pi^*$-Niveau haben parallele Spins.

</figcaption>

</figure>

Die Bindungsordnung ist

$$
\text{BO} = \frac{(2+2+4) - (2+2)}{2} = 2.
$$

Das entspricht einer Doppelbindung und passt zur Bindungslänge von $1{,}21\,\text{\AA}$ (die Vorlesung nannte denselben Wert). Das Wichtigste ist aber die Besetzung der beiden $\pi^*$-Orbitale. Sie sind gleich energiereich und enthalten zusammen nur zwei Elektronen. Nach der Hundschen Regel besetzt jedes Orbital ein Elektron, die Spins sind parallel.

> [!TIP] Mehr dazu in der großen Simulation
> Das Molekülorbitalschema von O₂ und allen zweiatomigen Molekülen von H₂ bis Ne₂ mit Besetzung, Bindungsordnung und Magnetismus: [Molekülorbitaldiagramme](https://applets.erikskopp.de/chemie/molekuelorbitale/).

### 3.3 Paramagnetismus und Diamagnetismus

- **Paramagnetisch** ist ein Stoff, der ungepaarte Elektronen hat. Seine Spins und Bahnmomente richten sich im Feld aus. Das Material wird in ein Magnetfeld hineingezogen. Die magnetische Suszeptibilität ist positiv.

- **Diamagnetisch** ist ein Stoff, in dem alle Elektronen gepaart sind. Ein äußeres Feld induziert ein schwaches Gegenfeld. Das Material wird leicht aus dem Feld herausgedrängt. Die Suszeptibilität ist negativ und klein.

Beim Sauerstoff sind zwei Elektronen ungepaart. Der Grundzustand ist ein *Triplett*-Zustand mit Gesamtspin $S=1$. Man schreibt ihn $^3\Sigma_\mathrm{g}^-$. Deshalb ist $\mathrm{O_2}$ *paramagnetisch*. Das magnetische Moment folgt aus der Spin-Formel mit $n=2$ ungepaarten Elektronen:

$$
\mu_\mathrm{eff} = g\sqrt{S(S+1)}\,\mu_\mathrm{B} \approx \sqrt{n(n+2)}\,\mu_\mathrm{B} = \sqrt{8}\,\mu_\mathrm{B} \approx 2{,}83\,\mu_\mathrm{B}.
$$

Das passt zu den gemessenen Werten von etwa $2{,}8\,\mu_\mathrm{B}$. Ein bekannter Versuch zeigt es: Flüssiger Sauerstoff bleibt zwischen den Polen eines starken Magneten hängen.

Das Ozonmolekül hat dagegen eine *geschlossene Schale*. Alle Elektronen sind gepaart (Kapitel [5](#chap-ozon)). Deshalb ist Ozon *diamagnetisch*. Die Vorlesung sagte es so: *Ozon ist diamagnetisch, anders als Sauerstoff* <span class="zeit">[Aufn. 0:57]</span>.

> [!MERKE] Merke
> Das Magnetverhalten verrät die Elektronenstruktur: Ungepaarte Spins führen zu Paramagnetismus ($\mathrm{O_2}$), vollständig gepaarte Spins zu Diamagnetismus ($\mathrm{O_3}$). Eine Lewis-Formel mit $\mathrm{O=O}$ und allen Elektronen gepaart würde bei $\mathrm{O_2}$ das falsche Ergebnis liefern. Die MO-Theorie liefert es richtig.

### 3.4 Warum $\mathrm{O_2}$ blau absorbiert

Das Magnetverhalten und die blaue Farbe des flüssigen Sauerstoffs hängen beide mit dem Triplett-Grundzustand zusammen, also mit den Spins der beiden ungepaarten Elektronen. Im Gas absorbiert $\mathrm{O_2}$ nur Strahlung im Ultravioletten stark. In der Flüssigkeit tritt eine schwache, durch Stöße ermöglichte Absorption bei etwa $630\,\mathrm{nm}$ auf, bei der zwei Moleküle gemeinsam angeregt werden. Das Licht im roten Bereich wird so geschwächt, und die Flüssigkeit erscheint hellblau.

<a id="chap-h2o2"></a>

## 4 Wasserstoffperoxid

Die Vorlesung nannte Wasserstoffperoxid eine *sehr wichtige Verbindung* <span class="zeit">[Aufn. 0:16]</span>. Auch seine Salze und die Säuren mit einer *Peroxogruppe* $\mathrm{-O-O-}$ spielen eine große Rolle, zum Beispiel die Peroxoschwefelsäuren, die stark oxidierend wirken. Früher hieß $\mathrm{H_2O_2}$ *Wasserstoffsuperoxid*. Später ließ man das *Super* weg, und es heißt heute Peroxid <span class="zeit">[Aufn. 0:17]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/folie_h2o2.jpg" alt="Folie zu Wasserstoffperoxid: Formel, Säurestärke, Oxidationszahl, Zerfall mit Katalysatoren, Salze und die frühere Darstellung aus Bariumperoxid. Eige" style="width:55%" loading="lazy" />

<figcaption>

Abbildung 4.1: Folie zu Wasserstoffperoxid: Formel, Säurestärke, Oxidationszahl, Zerfall mit Katalysatoren, Salze und die frühere Darstellung aus Bariumperoxid. *Eigene Aufnahme in der Vorlesung, 09:25 Uhr.*

</figcaption>

</figure>

### 4.1 Aufbau

Die Formel ist $\mathrm{H_2O_2}$. Zwei Sauerstoffatome sind direkt verbunden, an jedem hängt ein Wasserstoffatom: $\mathrm{H-O-O-H}$. Prof. Scharff zeichnete die Strukturformel und wollte sie räumlich begreifbar machen <span class="zeit">[Aufn. 0:17]</span>.

Das Molekül ist *nicht flach*. Man zeichnete es als zwei Ebenen, die gegeneinander verdreht sind, wie ein aufgeschlagenes Buch. Daher der Name *open-book-Struktur* <span class="zeit">[Aufn. 0:18]</span>. Die Bindung zwischen den beiden Sauerstoffatomen liegt im „Buchrücken“, die beiden $\mathrm{O-H}$-Gruppen liegen in den beiden „Buchseiten“.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/tafel_h2o2.jpg" alt="Tafelbild: Strukturformel von als open-book-Struktur mit den Zahlen (berechnet ) und , Zerfallsgleichung, technische Herstellung, Laborsynthese, Perox" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 4.2: Tafelbild: Strukturformel von $\mathrm{H_2O_2}$ als open-book-Struktur mit den Zahlen $1{,}49\,\text{\AA}$ (berechnet $1{,}48\,\text{\AA}$) und $93{,}51^\circ$, Zerfallsgleichung, technische Herstellung, Laborsynthese, Peroxodischwefelsäure. *Eigene Aufnahme in der Vorlesung, 10:07 Uhr.*

</figcaption>

</figure>

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-03.svg" alt="Open-book-Struktur von : Die beiden Ebenen schneiden sich in der -Achse." loading="lazy" />

<figcaption>

Abbildung 4.3: Open-book-Struktur von $\mathrm{H_2O_2}$: Die beiden Ebenen schneiden sich in der $\mathrm{O-O}$-Achse.

</figcaption>

</figure>

#### 4.1.1 Zahlen: Bindungswinkel, Diederwinkel und Bindungslänge

An der Tafel standen drei Zahlen <span class="zeit">[Aufn. 0:19]</span>: die Bindungslänge $1{,}49\,\text{\AA}$ als Messung, $1{,}48\,\text{\AA}$ als Berechnung und ein Winkel von $93{,}51^\circ$. Zum Winkel sagte Prof. Scharff, das Buch sei nicht genau im rechten Winkel geöffnet, sondern etwas weiter <span class="zeit">[Aufn. 0:20]</span>.

Bei einem gewinkelten, verdrehten Molekül muss man zwei Winkel unterscheiden:

- Der **Bindungswinkel** $\angle(\mathrm{H{-}O{-}O})$ liegt zwischen zwei Bindungen am selben Atom.

- Der **Diederwinkel** (Torsionswinkel) $\tau(\mathrm{H{-}O{-}O{-}H})$ ist der Winkel zwischen den beiden Ebenen. Er beschreibt, wie weit das „Buch“ aufgeschlagen ist.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Literaturwerte.** Für das Gas ergeben mikrowellenspektroskopische Messungen eine $\mathrm{O-O}$-Bindungslänge von etwa $1{,}475\,\text{\AA}$ und einen Bindungswinkel $\mathrm{H-O-O}$ von etwa $95^\circ$. Der Diederwinkel hängt stark vom Aggregatzustand ab: Im Gas liegt er je nach Quelle zwischen etwa $110^\circ$ und $120^\circ$, im Kristall nahe $90^\circ$. Die Molekülform ist wegen einer flachen Energiebarriere für die Drehung um die $\mathrm{O-O}$-Achse empfindlich.
>
>
> | Größe | Vorlesung | Literatur (Gas) |
> |:---|:---|:---|
> | $\mathrm{O-O}$-Länge | $1{,}49\,\text{\AA}$ gemessen, $1{,}48\,\text{\AA}$ berechnet | $\approx 1{,}475\,\text{\AA}$ |
> | Winkel $\mathrm{H-O-O}$ | nicht genannt | $\approx 95^\circ$ |
> | Diederwinkel $\mathrm{H-O-O-H}$ | $93{,}51^\circ$ (?) | $\approx 110$ bis $120^\circ$ |

> [!UNSICHER] Unsichere Rekonstruktion
> Es ist nicht klar, was der Wert $93{,}51^\circ$ an der Tafel genau bezeichnet. Wegen der Erklärung „das Buch ist etwas weiter als rechtwinklig geöffnet“ liegt der Diederwinkel nahe. Der Zahlenwert liegt aber auch nahe am Bindungswinkel $\mathrm{H-O-O}$ von etwa $95^\circ$. Außerdem ist unbekannt, aus welcher Quelle er stammt. Das Skript übernimmt die Zahl als „Wert aus der Vorlesung“ und behauptet keine Zuordnung. Wer sie prüfen will, sollte den Wert in einer Strukturdatenbank (Gasphase und Kristall getrennt) nachschlagen.

#### 4.1.2 Oxidationszahl $-1$

Sauerstoff hat in $\mathrm{H_2O_2}$ die Oxidationszahl $-1$ <span class="zeit">[Aufn. 0:20]</span>, wie in Kapitel [2](#chap-grundlagen) berechnet. Prof. Scharff betonte: Das sei ein Essential, man müsse wissen, was $\mathrm{H_2O_2}$ ist und wie es aussieht <span class="zeit">[Aufn. 0:23]</span>.

### 4.2 Eigenschaften

#### 4.2.1 Säurestärke

$\mathrm{H_2O_2}$ ist *stärker sauer* als $\mathrm{H_2O}$ <span class="zeit">[Aufn. 0:24]</span>. Die Protonen lassen sich leichter abspalten.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Der *p*$K_\mathrm{s}$-Wert liegt bei etwa $11{,}6$, der von Wasser bei etwa $15{,}7$. Beide Stoffe sind schwache Säuren. Das ist wichtig für die Laborsynthese (siehe [Abschnitt 4.4.1](#ref-laborsynthese)).

#### 4.2.2 Metastabilität und Zerfall

Wasserstoffperoxid ist *metastabil* <span class="zeit">[Aufn. 0:24]</span>: Es zerfällt erst durch Zugabe bestimmter Katalysatoren zu $\mathrm{H_2O}$ und $\mathrm{O_2}$:

$$
2\,\mathrm{H_2O_2} \xrightarrow{\ \mathrm{Kat.}\ } 2\,\mathrm{H_2O} + \mathrm{O_2}.
$$

Als Katalysatoren nannte die Vorlesung fein verteilte Metalle und Braunstein $\mathrm{MnO_2}$ <span class="zeit">[Aufn. 0:25]</span>. Die Thermodynamik und die Kinetik dazu stehen in Abschnitt [2.1](#sec-kinetik): Die Reaktion ist stark exotherm ($\approx-98\,\mathrm{kJ\,mol^{-1}}$), aber kinetisch gehemmt.

<a id="ref-flaschengeist"></a>

#### 4.2.3 Das Flaschengeist-Experiment

Prof. Scharff erinnerte an das Flaschengeist-Experiment, das in einem früheren Termin gezeigt wurde <span class="zeit">[Aufn. 0:25]</span>. Dort wird Kaliumpermanganat mit $\mathrm{H_2O_2}$ umgesetzt. Der erste Schritt ist, dass Permanganat zu $\mathrm{MnO_2}$ reduziert wird. Dieses $\mathrm{MnO_2}$ katalysiert dann den weiteren Zerfall von $\mathrm{H_2O_2}$ in sehr stark exothermer Reaktion. Es entstehen Wasser und Sauerstoff.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die erste Stufe in neutraler oder alkalischer Lösung lautet
>
> $$
> 2\,\mathrm{KMnO_4} + 3\,\mathrm{H_2O_2} \longrightarrow 2\,\mathrm{MnO_2} + 2\,\mathrm{KOH} + 3\,\mathrm{O_2} + 2\,\mathrm{H_2O}.
> $$
>
> Hier ist $\mathrm{H_2O_2}$ das Reduktionsmittel (Sauerstoff geht von $-1$ nach $0$), Mangan wird von $+7$ nach $+4$ reduziert.

> [!UNSICHER] Unsichere Rekonstruktion
> Was beim „Flaschengeist-Experiment“ genau abläuft, wurde in der Vorlesung nur angedeutet. Der Text von [Abschnitt 4.2.3](#ref-flaschengeist) vor diesem Kasten gibt wieder, was der Dozent sagte. Die Aufnahme ist an dieser Stelle schwer zu verstehen.

### 4.3 Salze: Peroxide

Wenn $\mathrm{H_2O_2}$ eine (schwache) Säure ist, muss es Salze geben <span class="zeit">[Aufn. 0:25]</span>. Beispiele sind Natriumperoxid $\mathrm{Na_2O_2}$ und Bariumperoxid $\mathrm{BaO_2}$. Natriumperoxid entsteht laut Vorlesung durch Umsetzung von Natronlauge mit $\mathrm{H_2O_2}$, und Bariumperoxid fällt aus Lösungen von Bariumsalzen aus. Sauerstoff hat darin die Oxidationszahl $-1$ im Peroxid-Ion $\mathrm{O_2^{2-}}$. (Die Aufnahme ist an dieser Stelle schwer zu verstehen, die Herstellungswege sind daher nur sinngemäß wiedergegeben.)

### 4.4 Herstellung

<a id="ref-laborsynthese"></a>

#### 4.4.1 Laborsynthese und frühere Darstellung

*Früher*, und heute noch im Labor für kleine Mengen, stellt man $\mathrm{H_2O_2}$ aus Bariumperoxid her. Säuert man es an, fällt Bariumsulfat aus, und $\mathrm{H_2O_2}$ bleibt <span class="zeit">[Aufn. 0:26]</span>:

$$
\mathrm{BaO_2} + \mathrm{H_2SO_4} \longrightarrow \mathrm{BaSO_4}\downarrow + \mathrm{H_2O_2}.
$$

Dahinter steht ein Prinzip, das Prof. Scharff ausdrücklich nannte: Gibt man eine *starke Säure* zum Salz einer *schwachen Säure*, vertreibt sie die schwache Säure aus dem Salz <span class="zeit">[Aufn. 0:26]</span>. Die schwache Säure ist hier $\mathrm{H_2O_2}$, die starke ist $\mathrm{H_2SO_4}$. Es ist eine allgemeine Synthesemethode für schwache Säuren. Heute ist das nicht mehr die Methode der Wahl.

#### 4.4.2 Technische Herstellung: Anthrachinonverfahren

Technisch nutzt man das *Anthrachinonverfahren* <span class="zeit">[Aufn. 0:27]</span>. Prof. Scharff wollte die Formeln nicht selbst zeichnen und zeigte eine Folie.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/folie_anthrachinon.jpg" alt="Folie zum Anthrachinonverfahren: Anthrahydrochinon () wird mit zu Anthrachinon und oxidiert, die Rückreaktion läuft mit und Palladium. Eigene Aufnahme" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 4.4: Folie zum Anthrachinonverfahren: Anthrahydrochinon ($\mathrm{R}=\mathrm{C_2H_5}$) wird mit $\mathrm{O_2}$ zu Anthrachinon und $\mathrm{H_2O_2}$ oxidiert, die Rückreaktion läuft mit $\mathrm{H_2}$ und Palladium. *Eigene Aufnahme in der Vorlesung, 09:37 Uhr.*

</figcaption>

</figure>

Das Prinzip ist die *indirekte Anlagerung von Wasserstoff an Sauerstoff* <span class="zeit">[Aufn. 0:28]</span>. Man bringt $\mathrm{H_2}$ und $\mathrm{O_2}$ nicht direkt zusammen, denn dann entstünde Wasser, nicht $\mathrm{H_2O_2}$. Der Wasserstoff nimmt einen Umweg über ein organisches Molekül, das 2-Ethylanthrachinon (Rest $\mathrm{R}=\mathrm{C_2H_5}$):

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-04.svg" alt="Kreisprozess des Anthrachinonverfahrens." loading="lazy" />

<figcaption>

Abbildung 4.5: Kreisprozess des Anthrachinonverfahrens.

</figcaption>

</figure>

1.  Das Anthrachinon wird mit $\mathrm{H_2}$ und einem Palladium-Katalysator zum Anthrahydrochinon umgesetzt <span class="zeit">[Aufn. 0:29]</span>.

2.  Dieses wird mit $\mathrm{O_2}$ wieder zum Anthrachinon *oxidiert*. Dabei wird $\mathrm{H_2O_2}$ frei.

Das organische Molekül wird nicht verbraucht. Man kann es immer wieder verwenden (*recyceln*). Verbraucht werden nur $\mathrm{H_2}$ und $\mathrm{O_2}$. In der Summe gilt

$$
\mathrm{H_2} + \mathrm{O_2} \longrightarrow \mathrm{H_2O_2}.
$$

<a id="sec-peroxo"></a>

### 4.5 $\mathrm{H_2O_2}$ als Oxidationsmittel

$\mathrm{H_2O_2}$ ist ein *Oxidationsmittel* <span class="zeit">[Aufn. 0:31]</span>. Dabei wird es selbst zu Wasser reduziert (Sauerstoff von $-1$ nach $-2$).

#### 4.5.1 Peroxosäuren

Es bildet auch Säuren mit Peroxogruppe, die *Peroxosäuren*. Ein Beispiel ist die Peroxodischwefelsäure $\mathrm{H_2S_2O_8}$ <span class="zeit">[Aufn. 0:32]</span>. Sie hat zwei Schwefelgruppen, die durch eine $\mathrm{O-O}$-Brücke verbunden sind:

$$
\mathrm{HO-SO_2-O-O-SO_2-OH}.
$$

Die Peroxogruppe liegt in der Mitte, die beiden anderen Sauerstoffatome an jedem Schwefel sind Oxogruppen. Schwefel hat dabei $+6$, die beiden Peroxo-Sauerstoffatome haben $-1$, die übrigen sechs $-2$.

#### 4.5.2 Perborat und „Persil“

Salze der Perborsäure sind Bestandteil vieler Waschmittel, zum Beispiel von Persil <span class="zeit">[Aufn. 0:33]</span>. Der Name kommt von der Perborsäure.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Name Persil.** Der Name setzt sich aus *Per*borat und *Sil*ikat zusammen, den beiden Bestandteilen des ersten Waschmittels dieser Marke. Perborat setzt beim Waschen $\mathrm{H_2O_2}$ frei und bleicht.

#### 4.5.3 Chromperoxid

Zu den Peroxoverbindungen gehört auch Chromperoxid. Es hat die Formel $\mathrm{CrO_5}$, ist tiefblau und hat eine *Schmetterlingsstruktur* <span class="zeit">[Aufn. 1:16]</span>. Es dient dem Nachweis von Chrom. Der zugehörige Versuch steht in Abschnitt [8.4](#sec-chromperoxid).

### 4.6 $\mathrm{H_2O_2}$ als Reduktionsmittel

Weil Sauerstoff in $\mathrm{H_2O_2}$ die Oxidationszahl $-1$ hat, kann er auch zu $0$ oxidiert werden. Dann wirkt $\mathrm{H_2O_2}$ als *Reduktionsmittel* <span class="zeit">[Aufn. 0:35]</span>. Das passiert vor allem in *alkalischer* Lösung:

$$
\mathrm{H_2O_2} \longrightarrow \mathrm{O_2} + 2\,\mathrm{H^+} + 2\,e^-.
$$

Ob es als Oxidations- oder als Reduktionsmittel wirkt, hängt vom Reaktionspartner ab <span class="zeit">[Aufn. 0:36]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Diese Halbreaktion ist so geschrieben, wie sie an der Tafel stand. Mit $\mathrm{H^+}$ ist sie die Schreibweise für saure oder neutrale Lösung. In alkalischer Lösung liegen praktisch keine $\mathrm{H^+}$-Ionen vor, dort bilanziert man sie richtig mit Hydroxid-Ionen:
>
> $$
> \mathrm{H_2O_2} + 2\,\mathrm{OH^-} \longrightarrow \mathrm{O_2} + 2\,\mathrm{H_2O} + 2\,e^-.
> $$

### 4.7 $\mathrm{H_2O_2}$ im Körper

$\mathrm{H_2O_2}$ ist *für das Leben wichtig* <span class="zeit">[Aufn. 0:36]</span>. Es ist ein Stoffwechselprodukt in lebenden Zellen und zugleich ein *Zellgift*, das von speziellen Enzymen abgebaut wird <span class="zeit">[Aufn. 0:37]</span>. Prof. Scharff nannte die Enzymgruppen, die auf *-asen* enden <span class="zeit">[Aufn. 0:38]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wer macht was?** Diese Zuordnung ist genauer als die Aufzählung in der Vorlesung. Drei Enzymklassen sind beteiligt:
>
> - **Superoxiddismutase (SOD)** *erzeugt* $\mathrm{H_2O_2}$. Sie wandelt das Radikal-Anion Superoxid in $\mathrm{H_2O_2}$ um:
>
>   $$
>   2\,\mathrm{O_2^{\bullet-}} + 2\,\mathrm{H^+} \longrightarrow \mathrm{H_2O_2} + \mathrm{O_2}.
>   $$
>
>
> - **Katalase** *baut* $\mathrm{H_2O_2}$ *ab*. Sie katalysiert die Disproportionierung
>
>   $$
>   2\,\mathrm{H_2O_2} \longrightarrow 2\,\mathrm{H_2O} + \mathrm{O_2},
>   $$
>
>   mit einem Eisen-Häm-Zentrum. Sie gehört zu den schnellsten bekannten Enzymen.
>
> - **Peroxidasen**, zum Beispiel Glutathionperoxidase, reduzieren $\mathrm{H_2O_2}$ mit einem Reduktionsmittel:
>
>   $$
>   \mathrm{H_2O_2} + 2\,\mathrm{GSH} \longrightarrow 2\,\mathrm{H_2O} + \mathrm{GSSG}.
>   $$
>
>
> **Wichtig:** Die Dismutase ist also nicht an erster Stelle der Abbau von $\mathrm{H_2O_2}$, sondern deren Bildung aus Superoxid. Erst Katalase und Peroxidasen beseitigen das Produkt.

### 4.8 Zusammenfassung des Kapitels

> [!MERKE] Merke
> - $\mathrm{H_2O_2}$ ist ein nicht planares Molekül (open-book-Struktur), Sauerstoff hat $-1$.
>
> - Es ist metastabil: Thermodynamisch stark instabil, kinetisch gehemmt, durch Katalysatoren zersetzt.
>
> - Es kann Oxidations- und Reduktionsmittel sein (redox-amphoter).
>
> - Technisch gewinnt man es mit dem Anthrachinon-Kreisprozess, im Labor aus $\mathrm{BaO_2}$ und $\mathrm{H_2SO_4}$.
>
> - Im Körper entsteht es als Stoffwechselprodukt und wird von Katalase und Peroxidasen abgebaut.

<a id="chap-ozon"></a>

## 5 Ozon

Die Vorlesung nannte Ozon das letzte Kapitel zum Sauerstoff <span class="zeit">[Aufn. 0:38]</span>. Ozon $\mathrm{O_3}$ ist eine zweite Form (Modifikation) des elementaren Sauerstoffs neben $\mathrm{O_2}$.

### 5.1 Struktur

#### 5.1.1 Lewis-Formeln und Formalladungen

Man kann sich fragen, wie drei Sauerstoffatome angeordnet sind <span class="zeit">[Aufn. 0:39]</span>. Eine Anordnung als geschlossener Dreiring ist falsch. Der Dozent sagte klar: *Das ist falsch, das ist ganz falsch* <span class="zeit">[Aufn. 0:40]</span>. Ozon ist gewinkelt. Man kann zwei Valenzstrichformeln zeichnen:

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-05.svg" alt="Die beiden gleichwertigen Grenzformeln von Ozon. Der Doppelpfeil ist der Resonanzpfeil, kein Gleichgewichtspfeil." loading="lazy" />

<figcaption>

Abbildung 5.1: Die beiden gleichwertigen Grenzformeln von Ozon. Der Doppelpfeil ist der Resonanzpfeil, kein Gleichgewichtspfeil.

</figcaption>

</figure>

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/tafel_ozon.jpg" alt="Tafelbild zum Ozon: durchgestrichene Ringformel, die beiden Grenzformeln mit Doppelpfeil, Bindungswinkel, Bindungslänge, Vergleichswerte und , Siede- " style="width:98%" loading="lazy" />

<figcaption>

Abbildung 5.2: Tafelbild zum Ozon: durchgestrichene Ringformel, die beiden Grenzformeln mit Doppelpfeil, Bindungswinkel, Bindungslänge, Vergleichswerte $1{,}21\,\text{\AA}$ und $1{,}49\,\text{\AA}$, Siede- und Schmelzpunkt, „Ozon ist diamagnetisch“, Benzol, $\mathrm{H_2O_2}$ als Reduktionsmittel. *Eigene Aufnahme in der Vorlesung, 10:07 Uhr.*

</figcaption>

</figure>

**Formalladungen.** In jeder Grenzformel trägt das mittlere Sauerstoffatom die Formalladung $+1$. Es hat drei Bindungen und ein freies Paar. Das endständige Atom mit nur einer Einfachbindung hat drei freie Paare und die Formalladung $-1$. Das Atom mit der Doppelbindung hat zwei freie Paare und die Formalladung $0$. Die Summe ist null, das Molekül ist neutral. Zur Unterscheidung von der Oxidationszahl siehe Kapitel [2](#chap-grundlagen).

#### 5.1.2 Was Mesomerie bedeutet

Beide Formeln sind für sich unvollständig. Misst man die Struktur, findet man zwei *gleich lange* Bindungen <span class="zeit">[Aufn. 0:41]</span>. Das liegt an der Existenz der beiden *mesomeren Grenzformen*. Beim Umgang mit ihnen gelten drei Regeln, die Prof. Scharff nannte <span class="zeit">[Aufn. 0:41]</span>:

- Man darf nur *Elektronen* verschieben, niemals Atome.

- Eine Grenzform ist umso unwahrscheinlicher, je mehr Ladung dabei getrennt wird. Solche Formen spielen praktisch keine Rolle.

- Die beiden Formen des Ozons haben jeweils gleich viele Ladungen. Deshalb sind sie gleichwertig <span class="zeit">[Aufn. 0:42]</span>.

Die Elektronen der $\pi$-Bindung sind dann gleichmäßig auf beide Bindungen verteilt <span class="zeit">[Aufn. 0:42]</span>. Prof. Scharff betonte, dass man sich das nicht so vorstellen darf, als oszilliere das Molekül schnell zwischen den beiden Formen <span class="zeit">[Aufn. 0:43]</span>.

> [!MERKE] Merke
> **Was ist Mesomerie (Resonanz)?** Das reale Molekül hat *eine einzige* Elektronenverteilung. Sie lässt sich mit einer Valenzstrichformel allein nicht zeichnen, weil diese nur lokalisierte Bindungen kennt. Deshalb schreibt man zwei oder mehr *Grenzformeln* und verbindet sie mit dem Resonanzpfeil $\longleftrightarrow$. Die Grenzformeln sind ein Hilfsmittel der Darstellung, keine real existierenden Zustände. Das Molekül springt nicht zwischen ihnen hin und her, und es liegt auch keine Mischung (Gemisch) aus zwei Molekülsorten vor.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zur Wortwahl „Mischform“.** In der Vorlesung fiel der Begriff *Mischform* <span class="zeit">[Aufn. 0:43]</span>. Das war gemeint als Gegensatz zum „Hin-und-her-Oszillieren“. Der Begriff kann aber falsch verstanden werden, als gäbe es ein Gemisch von Molekülen oder einen Mittelwert aus zwei Zuständen. Fachlich genauer ist *Resonanzhybrid*: ein einziger Zustand, dessen Wellenfunktion sich in der Valenzbindungstheorie als Überlagerung der Grenzstrukturen schreiben lässt,
>
> $$
> \Psi \approx c_1\,\Psi_1 + c_2\,\Psi_2,
> $$
>
> mit $c_1=c_2$ beim Ozon. Das Skript verwendet deshalb im Folgenden den Begriff Resonanzhybrid. Er steht hier als Präzisierung einer Wendung aus der Vorlesung. Prof. Scharff hatte den Sinn richtig getroffen.

#### 5.1.3 Messwerte: Vorlesung und Literatur

| Größe | Vorlesung <span class="zeit">[Aufn. 0:54]</span> | Literatur |
|:---|:---|:---|
| Bindungswinkel $\mathrm{O-O-O}$ | $116{,}49^\circ$ | $\approx 116{,}8^\circ$ |
| Bindungslänge $\mathrm{O-O}$ | $1{,}278\,\text{\AA}$ | $\approx 1{,}272\,\text{\AA}$ |
| Vergleich $\mathrm{O=O}$ in $\mathrm{O_2}$ | $1{,}21\,\text{\AA}$ | $1{,}208\,\text{\AA}$ |
| Vergleich $\mathrm{O-O}$ in $\mathrm{H_2O_2}$ | $1{,}49\,\text{\AA}$ | $\approx 1{,}475\,\text{\AA}$ |
| Siedepunkt | $-110{,}5\,^\circ\mathrm{C}$ | $\approx -112\,^\circ\mathrm{C}$ |
| Schmelzpunkt | $-192{,}5\,^\circ\mathrm{C}$ | $\approx -192{,}5\,^\circ\mathrm{C}$ |

Die Zahlen der Vorlesung und der Literatur stimmen bis auf kleine Unterschiede überein. Der Winkel sei kein Wert, den man sich merken muss <span class="zeit">[Aufn. 0:54]</span>. Entscheidend ist: Die Länge von $1{,}27\,\text{\AA}$ liegt zwischen einer Einfachbindung ($1{,}49\,\text{\AA}$ in $\mathrm{H_2O_2}$) und einer Doppelbindung ($1{,}21\,\text{\AA}$ in $\mathrm{O_2}$) <span class="zeit">[Aufn. 0:55]</span>. Man schreibt sie als *1,5-fach-Bindung*. Das ist die einfache Darstellung dafür, dass eine Doppel- und eine Einfachbindung auf zwei Bindungen verteilt sind.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Das Ozonmolekül ist polar. Sein Dipolmoment beträgt etwa $0{,}53\,\mathrm{D}$. Das ist wegen der Formalladungen und des Winkels verständlich: Die beiden Endatome sind gleich, aber das mittlere Atom trägt ein Defizit an Elektronendichte.

### 5.2 Das $\pi$-System im Molekülorbitalbild

Die Folie der Vorlesung zeigt die Linearkombination der $p_\pi$-Orbitale <span class="zeit">[Aufn. 1:06]</span> und das zugehörige Energieschema <span class="zeit">[Aufn. 1:05]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/folie_pi_orbitale.jpg" alt="Folie: Linearkombination der -Orbitale im Ozon (antibindend, nichtbindend, bindend) und das zugehörige Energieschema mit den Elektronen. Eigene Aufnah" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 5.3: Folie: Linearkombination der $p_\pi$-Orbitale im Ozon (antibindend, nichtbindend, bindend) und das zugehörige Energieschema mit den Elektronen. *Eigene Aufnahme in der Vorlesung, 10:15 Uhr.*

</figcaption>

</figure>

Prof. Scharff erklärte das Vorzeichen der Wellenfunktion <span class="zeit">[Aufn. 1:06]</span>. Beim *antibindenden* Orbital wechselt das Vorzeichen zwischen jedem Paar benachbarter Atome („Plus Minus Plus“). Beim *nichtbindenden* Orbital liegt das mittlere Atom auf einer Knotenfläche. Beim *bindenden* Orbital haben alle drei Atome dasselbe Vorzeichen. Es sind die Linearkombinationen der $p_\pi$-Orbitale, die zu diesem besonderen Bindungszustand führen. Im bindenden und im nichtbindenden Orbital sitzen je zwei Elektronen <span class="zeit">[Aufn. 1:06]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Die Rechnung dazu (Hückel-Näherung).** Die drei $p_\pi$-Orbitale der Atome sind $\varphi_1$ (Ende), $\varphi_2$ (Mitte), $\varphi_3$ (Ende). Man setzt die Molekülorbitale an als
>
> $$
> \psi = c_1\varphi_1 + c_2\varphi_2 + c_3\varphi_3 .
> $$
>
> Im einfachsten Modell (Hückel) sind alle Atomorbitale gleich energiereich ($\alpha$), die Überlappung wird vernachlässigt, und nur benachbarte Atome koppeln mit der Resonanzenergie $\beta<0$. Dann lautet die Säkulargleichung
>
> $$
> \begin{pmatrix} \alpha-E & \beta & 0 \\ \beta & \alpha-E & \beta \\ 0 & \beta & \alpha-E \end{pmatrix}
>   \begin{pmatrix} c_1\\ c_2\\ c_3 \end{pmatrix} = 0 .
> $$
>
> Die Determinantenbedingung liefert drei Energien und die zugehörigen Koeffizienten:
>
> $$
> \begin{align*}
>   E_1 &= \alpha + \sqrt{2}\,\beta, & \psi_1 &= \tfrac12\,\varphi_1 + \tfrac{1}{\sqrt2}\,\varphi_2 + \tfrac12\,\varphi_3 &&\text{(bindend)}\\
>   E_2 &= \alpha, & \psi_2 &= \tfrac{1}{\sqrt2}\,\varphi_1 - \tfrac{1}{\sqrt2}\,\varphi_3 &&\text{(nichtbindend)}\\
>   E_3 &= \alpha - \sqrt{2}\,\beta, & \psi_3 &= \tfrac12\,\varphi_1 - \tfrac{1}{\sqrt2}\,\varphi_2 + \tfrac12\,\varphi_3 &&\text{(antibindend)}
> \end{align*}
> $$
>
> Weil $\beta<0$ ist, liegt $E_1$ am tiefsten.
>
>
> <figure>
>
> <img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-06.svg" alt="Die drei -Orbitale von Ozon in der Hückel-Näherung. Die Kreisgröße ist proportional zum Betrag des Koeffizienten, rot und blau bezeichnen die Vorzeich" loading="lazy" />
>
> <figcaption>
>
> Abbildung 5.4: Die drei $\pi$-Orbitale von Ozon in der Hückel-Näherung. Die Kreisgröße ist proportional zum Betrag des Koeffizienten, rot und blau bezeichnen die Vorzeichen. Zwei Orbitale sind mit je zwei Elektronen besetzt.
>
> </figcaption>
>
> </figure>
>
>
> **Besetzung und Energie.** Die vier $\pi$-Elektronen füllen $\psi_1$ und $\psi_2$. Die $\pi$-Gesamtenergie ist $E_\pi = 2(\alpha+\sqrt2\beta) + 2\alpha = 4\alpha + 2\sqrt2\,\beta$. Eine lokalisierte Formel mit einer $\pi$-Bindung und einem freien Paar hätte $4\alpha + 2\beta$. Der Gewinn durch die Delokalisierung ist
>
> $$
> E_\mathrm{Deloc} = 2(\sqrt2-1)\,|\beta| \approx 0{,}83\,|\beta| .
> $$
>
> Alle Elektronen sind gepaart, das Molekül hat eine geschlossene Schale und ist deshalb diamagnetisch.
>
> **Elektronenverteilung.** Die $\pi$-Elektronenpopulation $q_i=\sum_j n_j c_{ji}^2$ der Atome beträgt für die Endatome $2\cdot\tfrac14 + 2\cdot\tfrac12 = 1{,}5$ und für das Mittelatom $2\cdot\tfrac12=1{,}0$. Die Endatome tragen also im Mittel je ein halbes Elektron zu viel (Ladung $-\tfrac12$), das Mittelatom hat ein Elektron zu wenig (Ladung $+1$), denn es liefert zwei $\pi$-Elektronen. Das passt zu den Formalladungen der Grenzformeln, gemittelt über beide Formeln.
>
> **Bindungsordnung.** Die $\pi$-Bindungsordnung zwischen zwei Nachbaratomen ist $p_{12}=\sum_j n_j c_{j1}c_{j2} = 2\cdot\tfrac12\cdot\tfrac{1}{\sqrt2} = 0{,}71$. Die Resonanz-Formel liefert dagegen $0{,}5$, denn eine $\pi$-Bindung ist auf zwei Bindungen verteilt. Das Hückel-Modell überschätzt die Bindungsordnung etwas. Beide Modelle erklären, dass die Bindung zwischen Einfach- und Doppelbindung liegt. Die in der Vorlesung genannte „1,5-fach-Bindung“ gehört zur Resonanz-Beschreibung.

> [!UNSICHER] Unsichere Rekonstruktion
> Welche Orbitale in der Vorlesung gezeigt wurden, ist gut belegt (Folie). Die Hückel-Rechnung stammt nicht aus der Vorlesung und ist ein einfaches Modell. Genauere Rechnungen zeigen zusätzlich einen gewissen Diradikalcharakter des Ozons. Dabei bleibt der Grundzustand ein Singulett, und Ozon ist diamagnetisch.

### 5.3 Magnetismus: Ozon und Sauerstoff

Ozon ist *diamagnetisch*, anders als $\mathrm{O_2}$ <span class="zeit">[Aufn. 0:57]</span>. Der Grund steht in Kapitel [3](#chap-orbitale): $\mathrm{O_2}$ hat zwei ungepaarte Elektronen und ist paramagnetisch, in $\mathrm{O_3}$ sind alle Elektronen gepaart.

### 5.4 Weitere Eigenschaften

- **Feststoff:** Festes Ozon neigt zur spontanen Detonation. Das Ausfrieren von Ozon ist potenziell gefährlich und sollte vermieden werden <span class="zeit">[Aufn. 0:57]</span>.

- **Oxidationsmittel:** Ozon ist ein sehr starkes Oxidationsmittel, eines der stärksten überhaupt <span class="zeit">[Aufn. 0:58]</span>. Nur wenige Stoffe übertreffen es: Fluor $\mathrm{F_2}$, die Xenonsäure $\mathrm{H_4XeO_6}$ und Kryptondifluorid $\mathrm{KrF_2}$ <span class="zeit">[Aufn. 0:58]</span>.

- **Folgen:** Ozon zerstört Gummi, bleicht, tötet Bakterien ab <span class="zeit">[Aufn. 1:05]</span> und ist ein starkes Atemgift <span class="zeit">[Aufn. 1:10]</span>. Es greift die Lunge an, weil es so stark oxidiert <span class="zeit">[Aufn. 1:08]</span>.

#### 5.4.1 Ozon zur Wasseraufbereitung

Ozon dient zur Entkeimung von Trinkwasser und Schwimmbadwasser <span class="zeit">[Aufn. 0:10]</span>. Früher nahm man dafür Chlor. Es hat Vor- und Nachteile <span class="zeit">[Aufn. 0:12]</span>:

- Ozon zerfällt nach getaner Arbeit zu Sauerstoff. Es bleibt kein Geschmacksstoff zurück.

- Chlor bleibt im Wasser viel länger. Ozon ist nicht stabil. Deshalb muss man das Wasser ständig umwälzen und immer wieder neu ozonisieren.

Prof. Scharff erwähnte ein neues Hallenbad in der Nähe, das mit Ozon arbeitet <span class="zeit">[Aufn. 0:11]</span>.

<a id="sec-ozonbildung"></a>

### 5.5 Bildung von Ozon: Thermodynamik

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/tafel_rechts.jpg" alt="Rechte Tafel: Perchlorsäure und Perchlorat (Kapitel 6), „Stärkere Ox.-Mittel als“ , , , die Bildungsgleichungen für Ozon und darunt" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 5.5: Rechte Tafel: Perchlorsäure und Perchlorat (Kapitel [6](#chap-mesomerie)), „Stärkere Ox.-Mittel als“ $\mathrm{F_2}$, $\mathrm{H_4XeO_6}$, $\mathrm{KrF_2}$, die Bildungsgleichungen für Ozon und darunter die Skizze des Ozonisators. *Eigene Aufnahme in der Vorlesung, 10:18 Uhr.*

</figcaption>

</figure>

Die Bildung von Ozon aus Sauerstoff erfolgt in zwei Schritten <span class="zeit">[Aufn. 0:59]</span>. Zuerst wird ein $\mathrm{O_2}$-Molekül gespalten. Das kostet Energie. Dann lagern sich Sauerstoffatome an weiteres $\mathrm{O_2}$ an. Das setzt Energie frei.

$$
\begin{align*}
  \mathrm{O_2} &\longrightarrow 2\,\mathrm{O} & \Delta H &= +494\,\mathrm{kJ\,mol^{-1}}& &\text{(endotherm)}\\
  2\,\mathrm{O} + 2\,\mathrm{O_2} &\longrightarrow 2\,\mathrm{O_3} & \Delta H &= -210\,\mathrm{kJ\,mol^{-1}}& &\text{(exotherm)}\\
  \cline{1-5}
  3\,\mathrm{O_2} &\rightleftharpoons 2\,\mathrm{O_3} & \Delta H &= +284\,\mathrm{kJ\,mol^{-1}}& &\text{(endotherm)}
\end{align*}
$$

Die Summe ist positiv. Ein Gleichgewicht ist es auch <span class="zeit">[Aufn. 1:00]</span>. Man muss ständig Energie einspeisen, damit der Prozess läuft und am Ende tatsächlich Ozon herauskommt <span class="zeit">[Aufn. 1:01]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-07.svg" alt="Enthalpiebilanz der Ozonbildung (Zahlen der Vorlesung, in ). Die Zwischenstufe liegt energetisch am höchsten." loading="lazy" />

<figcaption>

Abbildung 5.6: Enthalpiebilanz der Ozonbildung (Zahlen der Vorlesung, in $\mathrm{kJ\,mol^{-1}}$). Die Zwischenstufe liegt energetisch am höchsten.

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Vergleich mit Literaturwerten.** Die Standardbildungsenthalpie von Ozon beträgt $\Delta_\mathrm{f}H^\circ(\mathrm{O_3},\mathrm{g})\approx +142{,}7\,\mathrm{kJ\,mol^{-1}}$. Für die Gleichung der Vorlesung mit *zwei* Mol Ozon ergibt das
>
> $$
> 2\cdot 142{,}7 = 285{,}4\,\mathrm{kJ\,mol^{-1}},
> $$
>
> in guter Übereinstimmung mit $284\,\mathrm{kJ\,mol^{-1}}$. Die Spaltungsenthalpie von $\mathrm{O_2}$ wird in Tabellen mit etwa $498\,\mathrm{kJ\,mol^{-1}}$ angegeben, die Vorlesung nannte $494\,\mathrm{kJ\,mol^{-1}}$. Der Unterschied ist klein.
>
> Die *freie* Bildungsenthalpie ist ebenfalls positiv ($\Delta_\mathrm{f}G^\circ\approx +163\,\mathrm{kJ\,mol^{-1}}$). Daraus folgt thermodynamisch: Ozon ist gegenüber dem Zerfall in $\mathrm{O_2}$ instabil. Dass man es trotzdem handhaben kann, liegt an der Kinetik. Bei kleinen Konzentrationen zerfällt es nur langsam. Festes oder flüssiges, konzentriertes Ozon kann dagegen explosionsartig zerfallen, was zur Warnung der Vorlesung passt.

### 5.6 Bildung von Ozon: Kinetik

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Gleichung $2\,\mathrm{O}+2\,\mathrm{O_2}\to 2\,\mathrm{O_3}$ ist die *Summe* dessen, was passiert. Der Elementarschritt ist
>
> $$
> \mathrm{O} + \mathrm{O_2} + \mathrm{M} \longrightarrow \mathrm{O_3} + \mathrm{M},
> $$
>
> mit einem dritten Stoßpartner M (zum Beispiel $\mathrm{N_2}$ oder $\mathrm{O_2}$). M nimmt die frei werdende Energie von etwa $106\,\mathrm{kJ\,mol^{-1}}$ auf. Ohne ihn zerfiele das gerade gebildete $\mathrm{O_3}$ sofort wieder, weil Energie und Impuls bei einem Zweierstoß nicht gleichzeitig abgegeben werden können. Die Reaktion hängt deshalb vom Druck ab.

### 5.7 Der Ozonisator

Die Energie zur Spaltung des $\mathrm{O_2}$-Moleküls kann auf zwei Wegen zugeführt werden <span class="zeit">[Aufn. 1:07]</span>:

1.  **Elektrisch** im *Ozonisator* durch eine *stille elektrische Entladung* in einem $\mathrm{O_2}$-Strom.

2.  **Photochemisch** durch UV-Strahlung, zum Beispiel Sonnenlicht, UV-Lampen oder Laserlicht.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/folie_spaltung.jpg" alt="Folie: Die zur Spaltung der -Moleküle erforderliche Energie kann elektrisch oder photochemisch zugeführt werden. Eigene Aufnahme in der Vorlesung, 10:" style="width:50%" loading="lazy" />

<figcaption>

Abbildung 5.7: Folie: Die zur Spaltung der $\mathrm{O_2}$-Moleküle erforderliche Energie kann elektrisch oder photochemisch zugeführt werden. *Eigene Aufnahme in der Vorlesung, 10:16 Uhr.*

</figcaption>

</figure>

Prof. Scharff zeigte vorab das Gerät im Versuchsaufbau <span class="zeit">[Aufn. 0:10]</span>. Der Ozonisator steckt in einem Gehäuse. Er besteht aus zwei *konzentrischen Röhren* <span class="zeit">[Aufn. 1:01]</span>. Die eine ist positiv geladen, die andere negativ, mit einer Hochspannung. Unten wird Sauerstoff eingeleitet, oben kommt Ozon heraus <span class="zeit">[Aufn. 1:02]</span>. Zwischen den Röhren brennt eine *stille Entladung* <span class="zeit">[Aufn. 1:03]</span>. Sie liefert die Energie, die man braucht, um den Sauerstoff zu zerlegen.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/tafel_ozonisator.jpg" alt="Tafelskizze des Ozonisators: zwei konzentrische Röhren mit Elektroden und , unten hinein, oben heraus, „= stille elektrische Entladung“. Eigene Aufnah" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 5.8: Tafelskizze des Ozonisators: zwei konzentrische Röhren mit Elektroden $\ominus$ und $\oplus$, unten $\mathrm{O_2}$ hinein, oben $\mathrm{O_3}$ heraus, „= stille elektrische Entladung“. *Eigene Aufnahme in der Vorlesung, 10:16 Uhr.*

</figcaption>

</figure>

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-08.svg" alt="Schema eines Ozonisators." loading="lazy" />

<figcaption>

Abbildung 5.9: Schema eines Ozonisators.

</figcaption>

</figure>

Man kann $\mathrm{O_3}$ auch mit *UV-Strahlung* herstellen. Deshalb steigt im Sommer bei bestimmten Wetterlagen die Ozonkonzentration am Boden an <span class="zeit">[Aufn. 1:07]</span>. Das gilt auch für andere Quellen, die Strahlung und Spannung liefern.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Was in der Entladung passiert.** Die „stille“ Entladung ist eine dielektrisch behinderte Entladung. Zwischen den Elektroden liegt eine Wechselspannung, und mindestens eine Elektrode ist durch ein Dielektrikum (Glas) bedeckt. Dadurch brennen nur sehr kurze, kleine Mikroentladungen, es entsteht kein Lichtbogen. Elektronen mit genügend Energie spalten $\mathrm{O_2}$:
>
> $$
> \mathrm{O_2} + e^- \longrightarrow 2\,\mathrm{O} + e^- ,\qquad \mathrm{O} + \mathrm{O_2} + \mathrm{M}\longrightarrow \mathrm{O_3} + \mathrm{M}.
> $$
>
> Weil Ozon in der Wärme leicht wieder zerfällt, kühlt man technische Ozonisatoren. Das Prinzip geht auf Werner von Siemens (1857) zurück. Man nennt es auch Siemens’sche Ozonröhre.

### 5.8 Ozon in der Stratosphäre

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/folie_uv.jpg" alt="Folie: In der Stratosphäre halten zwei photochemische Prozesse die Ozonkonzentration konstant. Unten die Eigenschaften von Ozon. Eigene Aufnahme in de" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 5.10: Folie: In der Stratosphäre halten zwei photochemische Prozesse die Ozonkonzentration konstant. Unten die Eigenschaften von Ozon. *Eigene Aufnahme in der Vorlesung, 10:18 Uhr.*

</figcaption>

</figure>

In der oberen Atmosphäre halten zwei photochemische Prozesse die Ozonkonzentration konstant <span class="zeit">[Aufn. 1:09]</span>. Beide benötigen UV-Licht:

$$
\begin{align*}
  \text{a)}\quad & \lambda < 242\ \mathrm{nm}: & \mathrm{O_2} &\longrightarrow 2\,\mathrm{O}\\
  \text{b)}\quad & \lambda < 310\ \mathrm{nm}: & \mathrm{O_3} &\longrightarrow \mathrm{O_2} + \mathrm{O}
\end{align*}
$$

Das $\mathrm{O}$-Atom aus a) reagiert mit $\mathrm{O_2}$ zu $\mathrm{O_3}$. Bei der anderen Wellenlänge zerfällt $\mathrm{O_3}$ wieder <span class="zeit">[Aufn. 1:10]</span>. Wenn nichts stört, ist das ein Gleichgewicht, bei dem sich Bildung und Abbau die Waage halten. Langwelligere UV-Strahlung wird nur absorbiert, wenn die Ozonschicht dick genug ist. Alle Radikale, zum Beispiel Chloratome oder $\mathrm{NO}$, bewirken den Zerfall des Ozons <span class="zeit">[Aufn. 1:10]</span>.

Laut Vorlesung erholt sich die Ozonschicht heute wieder, weil keine Fluorchlorkohlenwasserstoffe (FCKW) mehr in großem Maßstab freigesetzt werden <span class="zeit">[Aufn. 1:08]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Der Chapman-Zyklus.** Die Reaktionen in der Stratosphäre fasst man im Chapman-Zyklus zusammen:
>
> $$
> \begin{align*}
>   \mathrm{O_2} + h\nu\ (\lambda<242\,\mathrm{nm}) &\longrightarrow 2\,\mathrm{O} \\
>   \mathrm{O} + \mathrm{O_2} + \mathrm{M} &\longrightarrow \mathrm{O_3} + \mathrm{M} \\
>   \mathrm{O_3} + h\nu\ (\lambda<310\,\mathrm{nm}) &\longrightarrow \mathrm{O_2} + \mathrm{O} \\
>   \mathrm{O} + \mathrm{O_3} &\longrightarrow 2\,\mathrm{O_2}
> \end{align*}
> $$
>
> **Woher kommen die Wellenlängen?** Ein Photon spaltet das Molekül, wenn seine Energie mindestens die Spaltungsenergie beträgt. Für ein Mol Photonen gilt $E = N_\mathrm{A}\,h c/\lambda$. Daraus folgt
>
> $$
> \lambda \le \frac{N_\mathrm{A}\,h c}{\Delta H} = \frac{119\,627\ \mathrm{kJ\,nm\,mol^{-1}}}{498\ \mathrm{kJ\,mol^{-1}}} \approx 240\ \mathrm{nm}.
> $$
>
> Das passt zu den $242\,\mathrm{nm}$ der Folie. Der Wert $310\,\mathrm{nm}$ bei $\mathrm{O_3}$ gehört zur Bildung energiereicher Produkte (angeregter Sauerstoffatome und -moleküle). Die reine Abspaltung eines Atoms im Grundzustand braucht nur etwa $106\,\mathrm{kJ\,mol^{-1}}$, also Licht bis über $1000\,\mathrm{nm}$.
>
> **Katalytischer Abbau.** Radikale wirken als Katalysatoren des Abbaus. Für Chlor:
>
> $$
> \begin{align*}
>   \mathrm{Cl} + \mathrm{O_3} &\longrightarrow \mathrm{ClO} + \mathrm{O_2} \\
>   \mathrm{ClO} + \mathrm{O} &\longrightarrow \mathrm{Cl} + \mathrm{O_2} \\
>   \cline{1-2}
>   \mathrm{O_3} + \mathrm{O} &\longrightarrow 2\,\mathrm{O_2}
> \end{align*}
> $$
>
> Das Chloratom wird zurückgewonnen und kann sehr oft wieder reagieren. Das erklärt, warum kleine Mengen FCKW große Wirkung haben. Das Montreal-Protokoll von 1987 begrenzte deshalb die Herstellung dieser Stoffe.
>
> **Bodennahes Ozon.** Im Sommer entsteht Ozon auch in der Nähe des Bodens. Dort liefert die Photolyse von Stickstoffdioxid (Sonnenlicht mit $\lambda\lesssim400\,\mathrm{nm}$, nicht die kurzwellige UV-Strahlung der Stratosphäre) das nötige Sauerstoffatom: $\mathrm{NO_2} + h\nu \to \mathrm{NO} + \mathrm{O}$, danach $\mathrm{O}+\mathrm{O_2}+\mathrm{M}\to\mathrm{O_3}+\mathrm{M}$. Das Stickstoffmonoxid zerstört das Ozon aber wieder: $\mathrm{NO}+\mathrm{O_3}\to\mathrm{NO_2}+\mathrm{O_2}$. Allein stellt sich so nur ein Gleichgewicht mit wenig Ozon ein (photostationärer Zustand). Erst flüchtige organische Verbindungen und Kohlenwasserstoffe (VOC) erzeugen über Peroxyradikale aus $\mathrm{NO}$ wieder $\mathrm{NO_2}$, ohne Ozon zu verbrauchen, und lassen die Ozonkonzentration im Sommersmog ansteigen. Dort wirkt Ozon als Schadstoff.

### 5.9 Nachweis von Ozon

Wie man Ozon im Versuch nachweist, steht in Abschnitt [8.2](#sec-ozonnachweis).

<a id="chap-mesomerie"></a>

## 6 Mesomerie bei Benzol und Perchlorsäure

Nach dem Ozon zog Prof. Scharff zwei weitere Beispiele heran, um zu zeigen, wie delokalisierte Elektronen eine Verbindung stabilisieren: Benzol <span class="zeit">[Aufn. 0:43]</span> und Perchlorsäure <span class="zeit">[Aufn. 0:47]</span>.

### 6.1 Benzol

Aus der Schule kennt man die Kekulé-Formel mit drei Doppelbindungen im Sechsring <span class="zeit">[Aufn. 0:43]</span>. Wenn sie wörtlich stimmte, müssten die Bindungen abwechselnd kurz (Doppelbindung) und lang (Einfachbindung) sein. Tatsächlich sind alle sechs Bindungen gleich lang <span class="zeit">[Aufn. 0:44]</span>. Auch hier verteilen sich die Elektronen auf den ganzen Ring. Solche mesomeren Grenzstrukturen *stabilisieren* das Molekül <span class="zeit">[Aufn. 0:45]</span>. Man spricht vom *aromatischen Zustand* <span class="zeit">[Aufn. 0:46]</span>. Prof. Scharff sagte, das gelte auch für das Ozon <span class="zeit">[Aufn. 0:45]</span>. Gemeint ist die stabilisierende Wirkung der verteilten Elektronen (siehe die [Richtigstellung: Ozon ist nicht aromatisch](#ref-ozon-nicht-aromatisch)).

Eine Folge davon ist, dass man an Benzol nicht einfach etwas *addieren* kann <span class="zeit">[Aufn. 0:46]</span>. An gewöhnliche Doppelbindungen kann man zum Beispiel Brom addieren. Das passiert bei Benzol nicht, denn dabei würde der stabilisierte Ring zerstört. Die typische Reaktion aromatischer Verbindungen ist die *Substitution* <span class="zeit">[Aufn. 0:47]</span>: Ein Wasserstoffatom wird abgelöst, und an seine Stelle tritt ein anderes Atom oder eine Gruppe. Der Ring bleibt erhalten.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zahlen zum Benzol.** Alle $\mathrm{C-C}$-Bindungen im Benzol sind etwa $1{,}39\,\text{\AA}$ lang. Eine $\mathrm{C-C}$-Einfachbindung hat etwa $1{,}54\,\text{\AA}$, eine $\mathrm{C=C}$-Doppelbindung etwa $1{,}34\,\text{\AA}$. Die Bindungslänge liegt also dazwischen, wie beim Ozon.
>
> Die Stabilisierung lässt sich messen. Die Hydrierung von Cyclohexen setzt etwa $-120\,\mathrm{kJ\,mol^{-1}}$ frei. Für drei isolierte Doppelbindungen erwartet man $3\cdot(-120)=-360\,\mathrm{kJ\,mol^{-1}}$. Die Hydrierung von Benzol setzt aber nur etwa $-208\,\mathrm{kJ\,mol^{-1}}$ frei. Die Differenz von rund $150\,\mathrm{kJ\,mol^{-1}}$ ist die *Resonanzenergie* (Stabilisierungsenergie) des Benzols.
>
> In der Hückel-Näherung (siehe Kapitel [5](#chap-ozon)) ergeben sich für die sechs $\pi$-Elektronen die Energien $\alpha+2\beta$, zweimal $\alpha+\beta$, zweimal $\alpha-\beta$ und $\alpha-2\beta$. Die drei bindenden Orbitale sind besetzt, $E_\pi=6\alpha+8\beta$. Drei lokalisierte Doppelbindungen hätten $6\alpha+6\beta$. Der Gewinn ist $2\,|\beta|$.

<a id="ref-ozon-nicht-aromatisch"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Richtigstellung: Ozon ist nicht aromatisch.** Delokalisierte Elektronen stabilisieren sowohl Benzol als auch Ozon. *Aromatisch* ist aber ein engerer Begriff. Er verlangt ein *ringförmiges*, ebenes, durchgehend konjugiertes System mit $4n+2$ $\pi$-Elektronen (Hückel-Regel), bei Benzol mit $n=1$ also sechs. Ozon ist offenkettig und hat vier $\pi$-Elektronen. Es ist delokalisiert und dadurch stabilisiert, aber nicht aromatisch. Die Aussage „das gilt auch für das Ozon“ trifft deshalb nur auf die Stabilisierung durch Delokalisierung zu. Die typische Reaktivität der Aromaten (Substitution statt Addition) gilt für Ozon nicht.

### 6.2 Perchlorsäure und das Perchlorat-Ion

#### 6.2.1 Die Aussagen der Vorlesung

Anlass war die Frage nach starken Oxidationsmitteln <span class="zeit">[Aufn. 0:47]</span>. Der Dozent erwähnte, dass diese Säure im verdünnten Zustand kaum ein Oxidationsmittel ist, im konzentrierten Zustand aber sehr explosiv, sodass sie bereits mit Staub aus der Luft explosionsartig reagieren kann <span class="zeit">[Aufn. 0:48]</span>. Im Transkript steht hier „Chlorsäure“. Gemeint ist nach dem Zusammenhang die Perchlorsäure. Dann schrieb er die Perchlorsäure $\mathrm{HClO_4}$ an die Tafel <span class="zeit">[Aufn. 0:48]</span>.

- Chlor hat darin die formale Oxidationszahl $+7$ <span class="zeit">[Aufn. 0:49]</span>. Die Bindungselektronen gehören alle dem Sauerstoff, dem Chlor bleibt keines.

- In diesem Zustand wäre das Chloratom ein „furchtbares Oxidationsmittel“. Es will unbedingt Elektronen haben <span class="zeit">[Aufn. 0:49]</span>.

- Gibt die Säure ihr Proton ab, entsteht das *Perchlorat-Ion* $\mathrm{ClO_4^-}$. Das ist bei Zugabe von Wasser praktisch vollständig der Fall. Perchlorsäure ist eine der stärksten bekannten Säuren, stärker als Salpetersäure <span class="zeit">[Aufn. 0:50]</span>.

- In der Säure selbst können „vorne“ keine mesomeren Grenzformen existieren, weil dort das Wasserstoffatom sitzt. Im Anion kann die Ladung „einmal herumlaufen“, und es sind mehrere gleichwertige Grenzformen möglich. Das stabilisiert das Anion „unglaublich“. Deshalb reagiert es nicht <span class="zeit">[Aufn. 0:50]</span>.

- Verhindert man diese Elektronenverschiebung, indem man ein Wasserstoffatom anbringt, ist es vorbei: Dann kann es explosionsartig reagieren <span class="zeit">[Aufn. 0:50]</span>. Man soll deshalb sehr vorsichtig sein <span class="zeit">[Aufn. 0:51]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-09.svg" alt="Perchlorsäure und Perchlorat-Ion (nur das Gerüst). Im Ion sind alle vier Sauerstoffatome gleichwertig, in der Säure trägt eines das Wasserstoffatom." loading="lazy" />

<figcaption>

Abbildung 6.1: Perchlorsäure und Perchlorat-Ion (nur das Gerüst). Im Ion sind alle vier Sauerstoffatome gleichwertig, in der Säure trägt eines das Wasserstoffatom.

</figcaption>

</figure>

#### 6.2.2 Richtigstellungen und Vertiefung

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Auch die Säure hat Grenzformen.** Die Aussage „vorne gibt es keine mesomeren Grenzformen“ ist vereinfacht. Auch in $\mathrm{HClO_4}$ lassen sich für die *drei* Sauerstoffatome ohne Wasserstoff mehrere gleichwertige Grenzformeln zeichnen. Der Unterschied liegt darin, dass das Sauerstoffatom mit dem Wasserstoff nicht an der Verteilung teilnimmt. Im $\mathrm{ClO_4^-}$-Ion sind dagegen *alle vier* Sauerstoffatome gleichwertig, und die negative Ladung verteilt sich auf alle vier. Das Anion ist daher stärker stabilisiert als die Säure. Eben diese Stabilisierung des Anions erklärt die große Säurestärke: Die Abgabe des Protons ist günstig, weil das Anion so stabil ist. Der $\mathrm{p}K_\mathrm{s}$-Wert liegt bei etwa $-10$, bei Salpetersäure bei etwa $-1{,}4$.
>
> **Thermodynamik gegen Kinetik.** In der Vorlesung stand: „Das Anion reagiert nicht.“ Das muss man genauer sagen. Chlor in der Oxidationsstufe $+7$ ist thermodynamisch ein starkes Oxidationsmittel (Standardpotential $E^\circ(\mathrm{ClO_4^-}/\mathrm{ClO_3^-})\approx +1{,}2\,\mathrm{V}$ in saurer Lösung). Das Perchlorat-Ion reagiert trotzdem in kalter, verdünnter Lösung praktisch nicht. Das liegt nicht an der Thermodynamik, sondern an der Kinetik: Die Reaktion hat eine hohe Aktivierungsbarriere. Die Sauerstoffatome schirmen das Chloratom ab, und es gibt keinen einfachen Reaktionsweg. Man sagt, das Ion ist *kinetisch inert*. Deshalb verwendet man Perchlorate als „unauffällige“ Gegenionen.
>
> Wird die Barriere überwunden, zum Beispiel durch hohe Temperatur und hohe Konzentration, oxidiert Perchlorsäure sehr heftig. Mit organischen Stoffen können explosive Gemische und explosive Ester entstehen.
>
> **Zur Beschreibung der Bindung.** Die Lewis-Formel mit drei $\mathrm{Cl=O}$-Doppelbindungen und einer Einfachbindung (zusammen sieben Bindungselektronenpaare am Chlor) ist ein Hilfsmittel. Moderne Rechnungen beschreiben die $\mathrm{Cl-O}$-Bindungen als stark polar, mit Beiträgen aus der sogenannten negativen Hyperkonjugation. Man braucht keine „erweiterte Oktettregel“, um die Struktur zu verstehen. Für das Skript genügt: Die Ladung ist im Ion über vier gleichwertige Sauerstoffatome verteilt.

#### 6.2.3 Die Anekdote vom Abzug

Der Dozent erzählte eine Begebenheit aus der Praxis <span class="zeit">[Aufn. 0:51]</span>: In einer Firma wurde regelmäßig mit Perchlorsäure gearbeitet, um bestimmte Legierungselemente aus Stählen in Lösung zu bringen (genannt wurde unter anderem Nickel), weil man dafür ein starkes Oxidationsmittel braucht. Die Dämpfe wurden im Abzug abgesaugt. Über lange Zeit hatten sich im Abzug Ablagerungen gebildet. Eines Tages zerlegte eine spontane Reaktion den Abzug komplett, und Steine flogen durch den Raum <span class="zeit">[Aufn. 0:53]</span>. Zufällig stand niemand davor.

> [!ACHTUNG] Vorsicht
> Das Beispiel zeigt die Gefahr: Perchlorsäuredämpfe bilden in Abzugsrohren Perchlorate, die mit organischem Material explosive Gemische ergeben können. Perchlorsäure darf deshalb nur mit speziellen Abzügen mit Wasserwäsche und mit Schutzvorrichtungen verwendet werden. Die Anekdote gehört zum Vorlesungsinhalt, die Sicherheitsempfehlung ist ergänzt.

> [!MERKE] Merke
> - Mesomerie verteilt Elektronen oder Ladung über mehrere Atome. Das stabilisiert Moleküle und Ionen (Ozon, Benzol, Perchlorat).
>
> - Stabilisierung erklärt Messwerte (gleiche Bindungslängen), Reaktivität (Substitution statt Addition) und Säurestärke (stabiles Anion).
>
> - „Stabil“ kann thermodynamisch oder kinetisch gemeint sein. Das Perchlorat-Ion ist kinetisch inert, nicht thermodynamisch.

<a id="chap-oszillationen"></a>

## 7 Chemische Oszillationen

Am Ende der Vorlesung stand ein Versuch, bei dem sich die Farbe einer Lösung immer wieder änderte <span class="zeit">[Aufn. 1:21]</span>. Prof. Scharff nannte ihn eine *oszillierende Reaktion* und zeichnete ein Energiediagramm dazu <span class="zeit">[Aufn. 1:24]</span>. Dieses Kapitel erklärt, was dahintersteckt. Der größte Teil ist ergänzt, denn die Vorlesung sparte den Mechanismus aus: *Der Mechanismus ist kompliziert* <span class="zeit">[Aufn. 1:21]</span>.

### 7.1 Was die Vorlesung zeigte

In einem Becherglas auf einem Magnetrührer wurden drei Lösungen, A, B und C, zusammengegeben <span class="zeit">[Aufn. 1:20]</span>. „Einfach alles rein, da kann man nicht viel falsch machen.“ Danach sollte die Lösung immer wieder zwischen *blau* und *wasserhell* wechseln <span class="zeit">[Aufn. 1:21]</span>. Dem Dozenten fiel auf, dass die Zyklen im Lauf der Zeit kürzer werden. Später wurde der Versuch „richtig gut“ <span class="zeit">[Aufn. 1:24]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/becherglas_zyklus.jpg" alt="Einzelbilder aus dem Video des Versuchs (35 Sekunden). Von links: dunkelblau, blau, fast farblos, gelblich, wieder dunkelblau. Die Bilder liegen etwa " style="width:98%" loading="lazy" />

<figcaption>

Abbildung 7.1: Einzelbilder aus dem Video des Versuchs (35 Sekunden). Von links: dunkelblau, blau, fast farblos, gelblich, wieder dunkelblau. Die Bilder liegen etwa 20, 24, 28 und 32 Sekunden nach Beginn der Aufnahme, das erste Bild bei $0\,\mathrm{s}$. *Eigene Aufnahme in der Vorlesung, kurz vor 10:40 Uhr.*

</figcaption>

</figure>

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/becherglas_blau.jpg" alt="Das Becherglas auf dem Magnetrührer, dunkelblau gefärbt. Eigene Aufnahme in der Vorlesung, 10:37 Uhr." style="width:35%" loading="lazy" />

<figcaption>

Abbildung 7.2: Das Becherglas auf dem Magnetrührer, dunkelblau gefärbt. *Eigene Aufnahme in der Vorlesung, 10:37 Uhr.*

</figcaption>

</figure>

Als Merkmal einer oszillierenden Reaktion nannte Prof. Scharff <span class="zeit">[Aufn. 1:24]</span>: Man braucht einen Stoff, der *bei seiner Entstehung die Rückreaktion wieder anstößt* und so den Kreislauf in Gang hält.

### 7.2 Das Gerüst: Rückkopplung

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Zwei Zutaten machen eine chemische Reaktion zu einem Oszillator:
>
> 1.  **Positive Rückkopplung** (Autokatalyse): Ein Zwischenprodukt X beschleunigt seine eigene Bildung, zum Beispiel durch Schritte der Form $\mathrm{A} + \mathrm{X} \to 2\,\mathrm{X}$. Die Konzentration von X wächst dann lawinenartig.
>
> 2.  **Verzögerte negative Rückkopplung:** Ein zweites Zwischenprodukt Y, das mit der Zeit entsteht, bremst X wieder ab oder verbraucht es. Wegen der Verzögerung schießt das System über sein Ziel hinaus, und der Zyklus beginnt von vorn.
>
> Mathematisch sind das gekoppelte, *nichtlineare* Differentialgleichungen für die Konzentrationen. Nichtlinear heißt: Terme wie $x^2y$ treten auf (Produkte von Konzentrationen), die Geschwindigkeit hängt nicht einfach proportional von den Konzentrationen ab.

### 7.3 Ein einfaches Modell: der Brusselator

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Das einfachste Modell, das die Idee zeigt, ist der *Brusselator*. Er besteht aus vier Schritten. Die Ausgangsstoffe A und B und die Endprodukte D und E haben feste Konzentrationen, X und Y sind die veränderlichen Zwischenprodukte:
>
> $$
> \begin{align*}
>   \mathrm{A} &\longrightarrow \mathrm{X} \\
>   \mathrm{B} + \mathrm{X} &\longrightarrow \mathrm{Y} + \mathrm{D} \\
>   2\,\mathrm{X} + \mathrm{Y} &\longrightarrow 3\,\mathrm{X} \quad\text{(autokatalytisch)}\\
>   \mathrm{X} &\longrightarrow \mathrm{E}
> \end{align*}
> $$
>
> Mit dimensionslosen Konzentrationen $x=[\mathrm{X}]$, $y=[\mathrm{Y}]$ und Geschwindigkeitskonstanten gleich eins lauten die Gleichungen
>
> $$
> \begin{align*}
>   \frac{\mathrm{d}x}{\mathrm{d}t} &= A + x^2 y - (B+1)\,x, \\
>   \frac{\mathrm{d}y}{\mathrm{d}t} &= B\,x - x^2 y .
> \end{align*}
> $$
>
> Das ist ein gekoppeltes System nichtlinearer gewöhnlicher Differentialgleichungen. Der einzige stationäre Zustand ist $(x^*,y^*)=(A,\,B/A)$. Ob er stabil ist, zeigt die Jacobi-Matrix an dieser Stelle:
>
> $$
> J = \begin{pmatrix} B-1 & A^2 \\ -B & -A^2 \end{pmatrix},\qquad
>   \operatorname{Sp}J = B-1-A^2,\qquad \det J = A^2 > 0 .
> $$
>
> Solange die Spur negativ ist, ist der stationäre Zustand stabil: Störungen klingen ab. Wird die Spur positiv, also für
>
> $$
> B > B_\mathrm{c} = 1 + A^2,
> $$
>
> wird er instabil. Dabei entsteht eine *Hopf-Bifurkation*: Das System läuft auf einen *Grenzzyklus* zu, eine geschlossene Bahn im Phasenraum, die es dauerhaft durchläuft. Die Konzentrationen schwingen dann periodisch.
>
> Die folgenden Bilder zeigen eine numerische Lösung für $A=1$ und $B=3$. Dort ist $B_\mathrm{c}=2$, also $B>B_\mathrm{c}$. Die Lösung wurde mit einem Runge-Kutta-Verfahren vierter Ordnung gerechnet. Schrittweite $\Delta t=0{,}002$, Anfangswerte $(x,y)=(1{,}2;\,3{,}1)$. Die ersten $20$ Zeiteinheiten (Einschwingen) sind nicht gezeigt, die Bilder beginnen danach bei $t=0$ und geben alle $0{,}25$ Zeiteinheiten einen Punkt an. Die Periode beträgt etwa $7$ Zeiteinheiten.
>
>
> <figure>
>
> <img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-10.svg" alt="Zeitverlauf der Konzentrationen im Brusselator (, ): (rot) und (blau) schwingen gegeneinander versetzt." loading="lazy" />
>
> <figcaption>
>
> Abbildung 7.3: Zeitverlauf der Konzentrationen im Brusselator ($A=1$, $B=3$): $x$ (rot) und $y$ (blau) schwingen gegeneinander versetzt.
>
> </figcaption>
>
> </figure>
>
>
>
> <figure>
>
> <img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-11.svg" alt="Phasenporträt: Die Bahn läuft auf eine geschlossene Kurve zu, den Grenzzyklus. Der stationäre Punkt ist instabil." loading="lazy" />
>
> <figcaption>
>
> Abbildung 7.4: Phasenporträt: Die Bahn läuft auf eine geschlossene Kurve zu, den Grenzzyklus. Der stationäre Punkt ist instabil.
>
> </figcaption>
>
> </figure>

> [!UNSICHER] Unsichere Rekonstruktion
> Der Brusselator ist ein *Modell*. Er beschreibt keine wirkliche Reaktion im Detail, sondern zeigt, welche Eigenschaften genügen, um Schwingungen zu erzeugen. Reale Oszillatoren wie die Belousov-Zhabotinsky-Reaktion werden mit komplizierteren Modellen beschrieben, zum Beispiel dem Oregonator. Für die Briggs-Rauscher-Reaktion gibt es eigene Modelle mit mehr als einem Dutzend Schritten.

<a id="sec-briggs"></a>

> [!TIP] Mehr dazu in der großen Simulation
> Phasenraum, Grenzzyklus und Bifurkationsdiagramm des Brusselators zum Verändern der Parameter: [Chemische Oszillationen](https://applets.erikskopp.de/chemie/chemische-oszillationen/).

### 7.4 Die Briggs-Rauscher-Reaktion

Bis zur Vorlesung wurde der Name der Reaktion nicht genannt. Nach dem Versuchsablauf (Lösungen A, B und C, Farbwechsel zwischen Blau und wasserhell, Hinweis auf Iod <span class="zeit">[Aufn. 1:21]</span>) ist es sehr wahrscheinlich die *Briggs-Rauscher-Reaktion*. Das ist aber eine Rekonstruktion.

> [!UNSICHER] Unsichere Rekonstruktion
> **Was gesichert ist und was nicht.** Gesichert sind: drei Lösungen, ein Farbwechsel zwischen dunkelblau, blau, fast farblos und gelblich (Fotos, Video), und die Bemerkung des Dozenten, es handle sich um eine Iod-Reaktion (die Aufnahme ist an dieser Stelle undeutlich). Nicht gesichert sind der Name und die genauen Stoffe der Lösungen. Die folgenden Angaben stammen aus der Literatur über die Briggs-Rauscher-Reaktion und passen zu den Beobachtungen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zusammensetzung (Literatur).** Die übliche Vorführung nutzt drei Lösungen:
>
> - **A:** Kaliumiodat $\mathrm{KIO_3}$ in verdünnter Schwefelsäure,
>
> - **B:** Malonsäure $\mathrm{CH_2(COOH)_2}$ und Mangan(II)-sulfat $\mathrm{MnSO_4}$, dazu Stärke als Indikator,
>
> - **C:** Wasserstoffperoxid $\mathrm{H_2O_2}$.
>
> Man mischt sie unter Rühren. Die Rezepte unterscheiden sich in den Konzentrationen. Die Mischung wird nacheinander farblos, bernsteinfarben und dunkelblau, und das wiederholt sich viele Male. Am Ende bleibt die Lösung dauerhaft dunkelblau, wenn die Malonsäure aufgebraucht ist. Dazu kommt Sauerstoff, der als Gas entweicht.
>
> **Die Bruttogleichung.** Insgesamt wird Iodat von $\mathrm{H_2O_2}$ reduziert, und Malonsäure wird iodiert:
>
> $$
> \mathrm{IO_3^-} + 2\,\mathrm{H_2O_2} + \mathrm{CH_2(COOH)_2} + \mathrm{H^+} \longrightarrow \mathrm{ICH(COOH)_2} + 2\,\mathrm{O_2} + 3\,\mathrm{H_2O}.
> $$
>
>
> **Die beiden Teilprozesse.** Das Verhalten lässt sich mit zwei Teilprozessen beschreiben, zwischen denen das System umschaltet:
>
> $$
> \begin{align*}
>   \text{Prozess A (langsam):}\quad & \mathrm{IO_3^-} + 2\,\mathrm{I^-} + 3\,\mathrm{H^+} + 3\,\mathrm{CH_2(COOH)_2} \to 3\,\mathrm{ICH(COOH)_2} + 3\,\mathrm{H_2O} \\
>   \text{Prozess B (schnell, autokatalytisch):}\quad & 2\,\mathrm{IO_3^-} + 2\,\mathrm{H^+} + 5\,\mathrm{H_2O_2} \to \mathrm{I_2} + 5\,\mathrm{O_2} + 6\,\mathrm{H_2O}
> \end{align*}
> $$
>
> Prozess B ist die positive Rückkopplung. Er läuft über Radikale (Iodoxid $\mathrm{IO_2^\bullet}$) und wird durch das Mangan katalysiert, das zwischen Mn(II) und Mn(III) wechselt. Schlüsselschritt ist
>
> $$
> \mathrm{IO_3^-} + \mathrm{HIO_2} + \mathrm{H^+} \longrightarrow 2\,\mathrm{IO_2^\bullet} + \mathrm{H_2O},
> $$
>
> bei dem das Zwischenprodukt $\mathrm{HIO_2}$ sich selbst vermehrt. Außerdem setzt Prozess B Iodid frei, über den Schritt $\mathrm{HOI}+\mathrm{H_2O_2}\to\mathrm{I^-}+\mathrm{O_2}+\mathrm{H^+}+\mathrm{H_2O}$.
>
> **Wo steckt in Prozess A das Iodid?** Die Bruttogleichung von A zeigt, dass A netto *Iodid verbraucht*. Das wird beim Blick auf die Einzelschritte klar:
>
> $$
> \begin{align*}
>   \mathrm{IO_3^-} + \mathrm{I^-} + 2\,\mathrm{H^+} &\to \mathrm{HIO_2} + \mathrm{HOI} & &(\text{A1})\\
>   \mathrm{HIO_2} + \mathrm{I^-} + \mathrm{H^+} &\to 2\,\mathrm{HOI} & &(\text{A2})\\
>   \mathrm{HOI} + \mathrm{I^-} + \mathrm{H^+} &\to \mathrm{I_2} + \mathrm{H_2O} & &(\text{A3, dreimal})\\
>   \mathrm{I_2} + \mathrm{CH_2(COOH)_2} &\to \mathrm{ICH(COOH)_2} + \mathrm{I^-} + \mathrm{H^+} & &(\text{A4, dreimal})
> \end{align*}
> $$
>
> Die Schritte A1 bis A3 verbrauchen Iodid und bilden Iod. Der Schritt A4, die Iodierung der Malonsäure, verbraucht dieses Iod und setzt einen Teil des Iodids wieder frei. Zählt man A1 + A2 + 3 A3 + 3 A4 zusammen, heben sich $\mathrm{HOI}$ und $\mathrm{I_2}$ auf, und es bleibt die Bruttogleichung von A, in der zwei Iodid-Ionen netto verbraucht werden. (Die Einzelschritte sind ausgeglichen, Atome und Ladung stimmen.)
>
> **Wie das Umschalten funktioniert (vereinfacht).**
>
> - Ist die Iodidkonzentration *hoch*, läuft Prozess A. Der Schritt A2 verbraucht $\mathrm{HIO_2}$ sofort. Dadurch kann sich $\mathrm{HIO_2}$ nicht lawinenartig vermehren, und Prozess B bleibt unterdrückt.
>
> - Prozess A verbraucht netto Iodid. Die Konzentration sinkt, bis sie eine Schwelle unterschreitet.
>
> - Dann springt die Autokatalyse von Prozess B an. Er bildet Iod und etwas Iodid, verbraucht $\mathrm{H_2O_2}$ und setzt Sauerstoff frei.
>
> - Das Iod iodiert die Malonsäure und liefert dabei wieder Iodid (A4). Steigt es über die Schwelle, ist Prozess B gehemmt, und der Zyklus beginnt von vorn.
>
> Das ist die verzögerte negative Rückkopplung. Das System schaltet bei einer Schwelle der Iodidkonzentration hin und her.
>
> **Die Farben.** Die Farben zeigen, was gerade im Becherglas überwiegt:
>
> - *Farblos:* Es ist nur wenig Iod vorhanden. Die Malonsäure hat es gerade verbraucht.
>
> - *Bernsteinfarben (gelblich):* Prozess B bildet freies Iod $\mathrm{I_2}$, aber noch kaum Iodid. Der Stärke-Komplex bildet sich nicht.
>
> - *Dunkelblau:* Iod und Iodid sind gleichzeitig vorhanden. Beide bilden mit der Stärke einen tiefblauen Komplex.
>
> Die Abfolge Farblos, Bernstein, Dunkelblau, dann wieder Farblos wiederholt sich. Die Fotos und das Video zeigen dieselben Farben.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/becherglas_gelb.jpg" alt="Das Becherglas in einer gelblichen, fast farblosen Phase des Zyklus. Eigene Aufnahme in der Vorlesung, 10:38 Uhr." style="width:40%" loading="lazy" />

<figcaption>

Abbildung 7.5: Das Becherglas in einer gelblichen, fast farblosen Phase des Zyklus. *Eigene Aufnahme in der Vorlesung, 10:38 Uhr.*

</figcaption>

</figure>

### 7.5 Thermodynamik und Oszillationen

#### 7.5.1 Verstößt das gegen den zweiten Hauptsatz?

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Man könnte meinen, schwingende Konzentrationen widersprächen dem zweiten Hauptsatz, denn ein System strebt ins Gleichgewicht. Das ist kein Widerspruch:
>
> - Das System ist *weit vom Gleichgewicht* entfernt. Die Brutto-Reaktion ist stark begünstigt ($\Delta G<0$). In einem *geschlossenen* System bei konstanter Temperatur und konstantem Druck sinkt die freie Enthalpie $G$ des Gesamtsystems *monoton*, die Entropieproduktion ist positiv. (Die innere Energie ist dagegen nicht die richtige Größe: Sie bleibt in einem abgeschlossenen System konstant.) Nur die Konzentrationen der *Zwischenprodukte* schwingen, während die Ausgangsstoffe stetig verbraucht werden.
>
> - In einem *geschlossenen* Becherglas (wie bei der Vorführung) sind die Schwingungen deshalb vorübergehend und klingen ab, wenn die Ausgangsstoffe aufgebraucht sind. Das passt zur Beobachtung, dass die Lösung am Ende dauerhaft blau bleibt.
>
> - Dauerhafte Schwingungen braucht einen *offenen* Reaktor, in den ständig frische Ausgangsstoffe fließen (kontinuierlich durchströmter Rührkessel). Dann hält ein stationärer Zufluss das System fern vom Gleichgewicht.

#### 7.5.2 Die Skizze der Vorlesung

Prof. Scharff erklärte die Reaktion an einem Energiediagramm <span class="zeit">[Aufn. 1:24]</span>. Er zeichnete zuerst eine normale Reaktion: Auf der Achse $E$ gegen die *Reaktionskoordinate* liegen die Ausgangsstoffe oben und die Produkte unten, es ist eine exotherme Reaktion. Die Kurve läuft über einen Berg, dessen Höhe die *Aktivierungsenergie* ist <span class="zeit">[Aufn. 1:25]</span>. Das ist die normale chemische Reaktion. Dann sagte er: „Wenn Sie eine oszillierende Reaktion haben, dann geht das so.“ Die Kurve *oszilliert um den gesamten Reaktionsverlauf herum* <span class="zeit">[Aufn. 1:25]</span>. Irgendwann seien auch hier die Produkte erreicht, aber das könne dauern <span class="zeit">[Aufn. 1:26]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-12.svg" alt="Die Tafelskizze der Vorlesung, nachgezeichnet nach der Mitschrift (nicht maßstäblich und nicht als Modell gemeint)." loading="lazy" />

<figcaption>

Abbildung 7.6: Die Tafelskizze der Vorlesung, nachgezeichnet nach der Mitschrift (nicht maßstäblich und nicht als Modell gemeint).

</figcaption>

</figure>

> [!UNSICHER] Unsichere Rekonstruktion
> Die Skizze ist nach der Mitschrift und der Beschreibung auf der Aufnahme nachgezeichnet. Das Originalbild an der Tafel liegt nicht als Foto vor. Deshalb steht hier die Form, nicht die genaue Zeichnung.

#### 7.5.3 Bewertung und korrekte Darstellung

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Skizze erklärt anschaulich, dass es bei einer oszillierenden Reaktion „schwingt“. Als Energiediagramm ist sie aber irreführend. Das aus drei Gründen:
>
> 1.  **Die Reaktionskoordinate ist keine Zeit.** Ein Energiediagramm zeigt den energetisch günstigsten Weg über die Energiefläche für *einen Elementarschritt*. Ein Reaktionsnetzwerk mit vielen Stoffen hat keine einzelne Koordinate.
>
> 2.  **Die freie Enthalpie schwingt nicht.** In einem geschlossenen System bei konstanter Temperatur und konstantem Druck sinkt die freie Enthalpie $G$ des Gesamtsystems stetig. Es schwingen die *Konzentrationen der Zwischenprodukte* als Funktion der Zeit.
>
> 3.  **Die Produkte werden stetig erreicht.** Der Fortschritt der Gesamtreaktion, die Reaktionslaufzahl $\xi$, wächst monoton. Nur die *Geschwindigkeit* $\mathrm{d}\xi/\mathrm{d}t$ schwankt, zum Beispiel die Rate der Sauerstoffentwicklung.
>
> Eine korrekte Darstellung hat deshalb zwei Teile: Die Gesamtreaktion läuft in der freien Enthalpie bergab wie eine gewöhnliche Reaktion (links), und die Konzentrationen der Zwischenprodukte schwingen als Funktion der Zeit (rechts, vgl. das Bild des Brusselators).
>
>
> <figure>
>
> <img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-13.svg" alt="Korrekte Darstellung: (a) die freie Enthalpie der Gesamtreaktion fällt monoton (geschlossenes System, konstante und ), (b) die Konzentration eines Zwi" loading="lazy" />
>
> <figcaption>
>
> Abbildung 7.7: Korrekte Darstellung: (a) die freie Enthalpie der Gesamtreaktion fällt monoton (geschlossenes System, konstante $T$ und $p$), (b) die Konzentration eines Zwischenprodukts schwingt in der Zeit.
>
> </figcaption>
>
> </figure>

> [!MERKE] Merke
> - Chemische Oszillatoren brauchen eine positive Rückkopplung und eine verzögerte negative Rückkopplung.
>
> - Sie werden durch gekoppelte, nichtlineare Differentialgleichungen beschrieben. Eine Hopf-Bifurkation führt zu einem Grenzzyklus.
>
> - Es schwingen Konzentrationen von Zwischenprodukten in der Zeit. Im geschlossenen Gefäß bei konstanter Temperatur und konstantem Druck sinkt die freie Enthalpie des Gesamtsystems stetig, der zweite Hauptsatz bleibt gewahrt.
>
> - Im geschlossenen Gefäß sind die Schwingungen vorübergehend, im offenen Reaktor dauerhaft möglich.

<a id="chap-versuche"></a>

## 8 Die Versuche der Vorlesung

In der Vorlesung liefen mehrere Versuche. Dieses Kapitel rekonstruiert jeden aus Aufnahme, Fotos und Video. Für jeden stehen Aufbau, Beobachtung, Reaktionsgleichung und Erklärung. Was die Quellen nicht hergeben, ist als solches gekennzeichnet.

| Versuch | Idee | Zeit | Wichtigste Gleichung |
|:---|:---|:---|:---|
| Zigarette in flüssigem $\mathrm{O_2}$ | Konzentration beschleunigt die Reaktion | <span class="zeit">[Aufn. 0:12]</span> | Verbrennung |
| Ozonisator mit Waschflaschen | Ozon herstellen und nachweisen | <span class="zeit">[Aufn. 1:03]</span> | $\mathrm{O_3}+2\,\mathrm{I^-}+\mathrm{H_2O}\to\mathrm{I_2}+\mathrm{O_2}+2\,\mathrm{OH^-}$ |
| Döbereiner-Feuerzeug | Katalysator senkt die Aktivierungsenergie | <span class="zeit">[Aufn. 1:11]</span> | $2\,\mathrm{H_2}+\mathrm{O_2}\to 2\,\mathrm{H_2O}$ |
| Chromperoxid | Nachweis von Chrom mit $\mathrm{H_2O_2}$ | <span class="zeit">[Aufn. 1:16]</span> | $\mathrm{Cr_2O_7^{2-}}+4\,\mathrm{H_2O_2}+2\,\mathrm{H^+}\to 2\,\mathrm{CrO_5}+5\,\mathrm{H_2O}$ |
| Oszillierende Reaktion | Rückkopplung, Farbwechsel | <span class="zeit">[Aufn. 1:20]</span> | Kapitel [7](#chap-oszillationen) |
| $\mathrm{KMnO_4}$ mit Glycerin | Oxidationsmittel gegen Reduktionsmittel | <span class="zeit">[Aufn. 1:22]</span> | siehe [Abschnitt 8.5](#ref-kmno4-glycerin) |

### 8.1 Zigarette in flüssigem Sauerstoff

**Aufbau.** Eine Sauerstoffflasche liefert Gas, das zu flüssigem Sauerstoff verflüssigt wird <span class="zeit">[Aufn. 0:06]</span>. **Durchführung.** Eine normale Filterzigarette wurde angezündet <span class="zeit">[Aufn. 0:12]</span> und in den flüssigen Sauerstoff getaucht. **Beobachtung.** Die Reaktionsgeschwindigkeit steigt dramatisch. Die Zigarette verbrennt sehr schnell <span class="zeit">[Aufn. 0:14]</span>. **Erklärung.** Die Konzentration von Sauerstoff ist in der Flüssigkeit rund 4000-mal so hoch wie in Luft (Rechnung in Kapitel [1](#chap-einstieg)). Die Verbrennung ist eine Reaktion mit Sauerstoff, ihre Geschwindigkeit steigt mit der Konzentration.

> [!ACHTUNG] Vorsicht
> Prof. Scharff erinnerte an einen Unfall <span class="zeit">[Aufn. 0:14]</span>, bei dem Sauerstoff mit organischem Material in Kontakt kam und sich spontan entzündete. Reiner Sauerstoff und Fett oder Öl bilden eine gefährliche Kombination.

<a id="sec-ozonnachweis"></a>

### 8.2 Ozon herstellen und nachweisen

#### 8.2.1 Aufbau

Eine Sauerstoffflasche mit Druckminderer liefert Sauerstoff an den Ozonisator (Kapitel [5](#chap-ozon)). Hinter dem Gerät stehen mehrere Waschflaschen in einer Reihe, durch die das Gas nacheinander strömt <span class="zeit">[Aufn. 1:03]</span>. Prof. Scharff sagte, man könne es theoretisch auch mit Luft machen, nehme aber zunächst Sauerstoff <span class="zeit">[Aufn. 1:03]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/aufbau_gesamt.jpg" alt="Gesamtaufbau des Versuchs: Ozonisator (links oben), vier Waschflaschen in einer Reihe auf einer Stativstange, Schlauchverbindungen und ein Fläschchen " style="width:90%" loading="lazy" />

<figcaption>

Abbildung 8.1: Gesamtaufbau des Versuchs: Ozonisator (links oben), vier Waschflaschen in einer Reihe auf einer Stativstange, Schlauchverbindungen und ein Fläschchen mit Pipette. *Eigene Aufnahme in der Vorlesung, 10:40 Uhr.*

</figcaption>

</figure>

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/skript-14.svg" alt="Schema der Gasführung." loading="lazy" />

<figcaption>

Abbildung 8.2: Schema der Gasführung.

</figcaption>

</figure>

#### 8.2.2 Die Waschflaschen und ihr Inhalt

- **Erste Flasche:** Sie war blau gefärbt. Wird die Farbe oxidiert, soll sie sich entfärben <span class="zeit">[Aufn. 1:03]</span>.

- **Zweite Flasche:** Sie enthält Kaliumiodid. Reagiert es mit Ozon, bildet sich Iod, und die Lösung wird braun <span class="zeit">[Aufn. 1:04]</span>.

- **Weitere Flasche:** Prof. Scharff erklärte, die letzte Waschflasche solle überschüssiges Ozon abfangen, damit es nicht in den Raum geblasen wird <span class="zeit">[Aufn. 1:04]</span>.

#### 8.2.3 Beobachtungen

Nach dem Einschalten des Ozonisators reagierte die zweite Flasche zuerst: Die Iodidlösung färbte sich <span class="zeit">[Aufn. 1:04]</span>. Die Entfärbung der blauen Flasche dauerte länger <span class="zeit">[Aufn. 1:04]</span>. Auf dem Foto am Ende des Versuchs ist die erste Flasche klar, die zweite dunkelbraun, die dritte und vierte klar.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/waschflaschen.jpg" alt="Die vier Waschflaschen am Versuchsende. Die zweite Flasche ist durch das gebildete Iod dunkel gefärbt, die übrigen sind klar. Eigene Aufnahme in der V" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 8.3: Die vier Waschflaschen am Versuchsende. Die zweite Flasche ist durch das gebildete Iod dunkel gefärbt, die übrigen sind klar. *Eigene Aufnahme in der Vorlesung, 10:40 Uhr.*

</figcaption>

</figure>

#### 8.2.4 Gleichungen und Erklärung

Ozon oxidiert Iodid zu Iod, das Iodid wird von $-1$ nach $0$ oxidiert, der Sauerstoff aus dem Ozon wird reduziert:

$$
\mathrm{O_3} + 2\,\mathrm{I^-} + \mathrm{H_2O} \longrightarrow \mathrm{I_2} + \mathrm{O_2} + 2\,\mathrm{OH^-}.
$$

Das gebildete Iod löst sich in überschüssigem Iodid als braunes Triiodid auf: $\mathrm{I_2}+\mathrm{I^-}\rightleftharpoons\mathrm{I_3^-}$. Die Farbe der blauen Flasche verschwindet, weil Ozon den Farbstoff oxidativ zerstört. Das ist die Wirkung, die man beim Bleichen nutzt. Prof. Scharff erwähnte, dass Ozon auch Bakterien abtötet <span class="zeit">[Aufn. 1:05]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Dass die Reaktion mit Iodid so leicht abläuft, sagen die Standardpotentiale: $E^\circ(\mathrm{O_3}/\mathrm{O_2})\approx +2{,}07\,\mathrm{V}$ (sauer) und $E^\circ(\mathrm{I_2}/\mathrm{I^-})\approx +0{,}54\,\mathrm{V}$. Der große Unterschied bedeutet eine große freie Reaktionsenthalpie. In der Praxis nutzt man die Iodid-Methode auch zur Bestimmung von Ozon, wenn man das gebildete Iod mit Thiosulfat titriert.

> [!UNSICHER] Unsichere Rekonstruktion
> Nicht bekannt sind der Stoff in der ersten Flasche und der Stoff in der letzten Flasche. Aus der Aufnahme geht nur hervor, dass die erste Lösung blau ist und sich bei Oxidation entfärbt (das würde zu einem Indigo-Farbstoff passen), und dass die letzte Flasche Ozon abfangen soll. Das Transkript an dieser Stelle („das andere ist ...“) ist unverständlich.

<a id="sec-doebereiner"></a>

### 8.3 Das Döbereiner-Feuerzeug

#### 8.3.1 Idee

Wasserstoff und Sauerstoff reagieren stark exotherm zu Wasser. Man kennt das als Knallgas. Die Reaktion braucht aber eine Aktivierungsenergie und läuft bei Raumtemperatur nicht von selbst <span class="zeit">[Aufn. 1:11]</span>. Ein Katalysator senkt diese Schwelle. Dafür ist *Platin* sehr gut geeignet <span class="zeit">[Aufn. 1:12]</span>.

#### 8.3.2 Aufbau und Durchführung

- Ein Platinschwamm (hier auf Asbest) bietet wegen seiner porösen Struktur eine große Oberfläche. Zuerst muss man ihn ausglühen („ausbrennen“), weil seine Oberfläche sonst mit Fremdstoffen belegt und deaktiviert ist <span class="zeit">[Aufn. 1:12]</span>.

- Wasserstoff strömt aus einem Behälter (Prof. Scharff hatte ihn mitgebracht) auf den Schwamm <span class="zeit">[Aufn. 1:13]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-09-wasserstoffperoxid-und-ozon/stahlzylinder.jpg" alt="Experimentiertisch mit einem liegenden Edelstahlzylinder (vermutlich ein Gasbehälter), Reagenzglasständer, Spritzflasche, Brenner und Spülbecken. Eige" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 8.4: Experimentiertisch mit einem liegenden Edelstahlzylinder (vermutlich ein Gasbehälter), Reagenzglasständer, Spritzflasche, Brenner und Spülbecken. *Eigene Aufnahme in der Vorlesung, 10:25 Uhr.*

</figcaption>

</figure>

> [!UNSICHER] Unsichere Rekonstruktion
> Welcher Behälter der liegende Edelstahlzylinder ist, wurde nicht gesagt. Er lag auf dem Tisch, als der Wasserstoff für das Feuerzeug gebraucht wurde. Das macht es wahrscheinlich, dass er den Wasserstoff enthielt. Der Ablauf der Durchführung ist aus der Aufnahme nur grob zu erkennen: Zuerst strömte Wasserstoff aus, es passierte nichts, und er ließ sich anzünden. Danach wurde der Katalysator in den Gasstrom gebracht, und der Wasserstoff entzündete sich <span class="zeit">[Aufn. 1:13]</span>.

#### 8.3.3 Gleichung und Erklärung

$$
2\,\mathrm{H_2} + \mathrm{O_2} \longrightarrow 2\,\mathrm{H_2O},\qquad \Delta H \approx -572\,\mathrm{kJ\,mol^{-1}}\ (\text{für flüssiges Wasser}).
$$

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wie wirkt Platin?** Die Wasserstoffmoleküle werden auf der Platinoberfläche gebunden und in Atome gespalten (dissoziative Adsorption). Die Atome reagieren mit gebundenem Sauerstoff zu Wasser. Dabei wird Wärme frei, und der Schwamm erwärmt sich. Erreicht er die Zündtemperatur des Gasgemischs, glüht er und entzündet es. Die große Oberfläche macht den Katalysator wirksam. Der Katalysator wird dabei nicht verbraucht.

#### 8.3.4 Geschichte: Döbereiner und sein Feuerzeug

Der Dozent erzählte <span class="zeit">[Aufn. 1:14]</span>: Das Prinzip stammt von einem Chemiker in Jena. Die damaligen Döbereiner-Feuerzeuge waren teure, kunstvolle Geräte und galten als Prestigeobjekte der Wohlhabenden. Der Wasserstoff musste damals selbst hergestellt werden. Dafür taucht man Zink in Salzsäure, und das geschah im *Kipp’schen Apparat*. Laut Dozent habe der Erfinder seine Arbeiten nie verkaufen wollen, sondern der Menschheit zur Verfügung gestellt. Seine Familie sei dadurch arm gewesen, und Goethe habe geholfen <span class="zeit">[Aufn. 1:15]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Johann Wolfgang Döbereiner entdeckte die katalytische Wirkung von Platin auf die Knallgasreaktion 1823 und baute daraus das Feuerzeug. Der Kipp’sche Apparat ist ein Gerät zur Herstellung von Gasen. Sein Prinzip: Das entstehende Gas drückt die Säure vom Zink weg und stoppt die Reaktion von selbst, bei Entnahme sinkt der Druck, und die Säure steigt wieder:
>
> $$
> \mathrm{Zn} + 2\,\mathrm{HCl} \longrightarrow \mathrm{ZnCl_2} + \mathrm{H_2}\uparrow.
> $$

<a id="sec-chromperoxid"></a>

### 8.4 Chromperoxid und der Nachweis von Chrom

#### 8.4.1 Die Verbindung

Chromperoxid hat die Formel $\mathrm{CrO_5}$ <span class="zeit">[Aufn. 1:17]</span>. Es ist *tiefblau* und wird zum Nachweis von Chrom in der Analyse verwendet <span class="zeit">[Aufn. 1:17]</span>. Prof. Scharff nannte die Struktur eine *Schmetterlingsstruktur*: „hier der Kopf und hier die Flügel“ <span class="zeit">[Aufn. 1:17]</span>. Die Oxidationszahl von Chrom ist $+6$, nicht $+10$, wie die einfache Rechnung nahelegt. Man braucht die Struktur, um sich nicht zu irren <span class="zeit">[Aufn. 1:18]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Struktur.** In $\mathrm{CrO_5}$ sitzt Chrom(VI) im Zentrum. An ihm hängen ein doppelt gebundenes Oxo-Sauerstoffatom und zwei seitlich gebundene Peroxo-Gruppen $\eta^2\text{-}\mathrm{O_2}$. Von der Seite sieht man zwei „Flügel“ (die Peroxo-Gruppen) und einen „Kopf“ (das Oxo-Atom). Die Oxidationszahlen:
>
> $$
> \text{Cr: } +6,\quad \text{Oxo-O: } -2,\quad 2\times\text{Peroxo-O}_2:\ 4\times(-1).
> $$
>
> Summe: $6 - 2 - 4 = 0$. In Wasser ist die Verbindung sehr instabil. Als Addukt mit einer Lewis-Base wie Diethylether ist sie länger haltbar, in organischer Lösung hält sie sich einige Zeit.

#### 8.4.2 Versuch

**Durchführung.** Zu einer Lösung von Kaliumdichromat wurde Wasserstoffperoxid gegeben <span class="zeit">[Aufn. 1:18]</span>. Zum Anreichern kann man mit Diethylether ausschütteln, die blaue Verbindung geht dann in die Etherphase <span class="zeit">[Aufn. 1:19]</span>. **Beobachtung.** Prof. Scharff sagte zunächst: „Tut sich was? Ich sehe nichts.“ Wegen der kleinen Mengen war die blaue Farbe im Hörsaal nur schwer zu erkennen <span class="zeit">[Aufn. 1:20]</span>.

**Gleichung.** In saurer Lösung bildet sich aus Dichromat und $\mathrm{H_2O_2}$ das blaue Peroxid:

$$
\mathrm{Cr_2O_7^{2-}} + 4\,\mathrm{H_2O_2} + 2\,\mathrm{H^+} \longrightarrow 2\,\mathrm{CrO_5} + 5\,\mathrm{H_2O}.
$$

Beachte: Chrom bleibt dabei bei $+6$. Es ist keine Redoxreaktion am Chrom. Die Oxidationszahlen der Sauerstoffatome ändern sich ($-1$ in den Peroxogruppen), denn $\mathrm{H_2O_2}$ liefert die Peroxogruppen. In Wasser zerfällt das Peroxid bald unter Bildung von grünem Chrom(III) und Sauerstoff:

$$
4\,\mathrm{CrO_5} + 12\,\mathrm{H^+} \longrightarrow 4\,\mathrm{Cr^{3+}} + 7\,\mathrm{O_2} + 6\,\mathrm{H_2O}.
$$

<a id="ref-kmno4-glycerin"></a>

### 8.5 Kaliumpermanganat und Glycerin

**Idee.** Kaliumpermanganat $\mathrm{KMnO_4}$ enthält Mangan in der Oxidationsstufe $+7$ und „viel Sauerstoff“ <span class="zeit">[Aufn. 1:22]</span>. Es ist ein starkes Oxidationsmittel. Dazu braucht man einen Partner, der oxidiert werden kann: ein Reduktionsmittel. Prof. Scharff nannte *Glycerin*, das „im Wein drin“ ist und süß schmeckt <span class="zeit">[Aufn. 1:22]</span>. Als ein Reduktionsmittel zum Permanganat gegeben wurde, passierte „schon mal etwas“ <span class="zeit">[Aufn. 1:23]</span>.

**Beobachtung (Augenzeuge).** Nach einer Wartezeit begann das Gemisch zu rauchen und brannte dann sehr hell. Das ist die Beobachtung des Autors vor Ort. Sie ist auf der Aufnahme nicht zu hören, passt aber zu dem, was die Literatur für diese Reaktion beschreibt (siehe die [Ergänzung direkt darunter](#ref-kmno4-literatur)).

<a id="ref-kmno4-literatur"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Bei der Reaktion von Kaliumpermanganat mit Glycerin tritt typischerweise nach einer Wartezeit (Induktionsperiode) eine starke Selbsterhitzung ein, die zu Rauch und einer Flamme führt. Die vereinfachte Gleichung lautet
>
> $$
> 14\,\mathrm{KMnO_4} + 4\,\mathrm{C_3H_5(OH)_3} \longrightarrow 7\,\mathrm{K_2CO_3} + 7\,\mathrm{Mn_2O_3} + 5\,\mathrm{CO_2} + 16\,\mathrm{H_2O}.
> $$
>
> Mangan wird von $+7$ nach $+3$ reduziert, Kohlenstoff wird oxidiert.

> [!UNSICHER] Unsichere Rekonstruktion
> Die Beobachtung beruht auf der Erinnerung des Autors. Auf der Aufnahme sagt der Dozent nur, dass „schon etwas passiert“ <span class="zeit">[Aufn. 1:23]</span>. Wie lange die Wartezeit dauerte, ist nicht festgehalten. Die Gleichung stammt aus der Literatur und wurde in der Vorlesung nicht genannt.

> [!ACHTUNG] Vorsicht
> Solche Reaktionen setzen viel Wärme frei und dürfen nur in der Laborumgebung vorgeführt werden. Konzentrierte Oxidationsmittel zusammen mit organischen Reduktionsmitteln sind gefährlich.

### 8.6 Oszillierende Reaktion

Der Versuch mit dem Becherglas und dem Magnetrührer steht ausführlich in Kapitel [7](#chap-oszillationen), Abschnitt [7.4](#sec-briggs).

## 9 Anhang

### 9.1 Ablauf der Vorlesung mit Zeitstempeln

Die Aufnahme dauert 87 Minuten und begann um 9:09 Uhr. Die letzten Fotos sind nach dem Ende der Aufnahme entstanden und stehen deshalb ohne Stempel.

| Aufn. | Uhr | Inhalt |
|:---|:---|:---|
| 0:00 | 9:09 | Rückblick: Konzentration und Oberfläche beeinflussen Reaktionsgeschwindigkeiten (Eisen) |
| 0:02 | 9:11 | Exkurs: Ab wann ist Eisen Eisen? Magnetbänder, amorphe Schichten |
| 0:05 | 9:14 | Weiss-Bezirke (Vorgriff auf den Magnetismus) |
| 0:06 | 9:15 | Sauerstoffflasche, Sicherheit bei Gasflaschen, flüssiger Sauerstoff |
| 0:09 | 9:18 | Farbe von flüssigem Sauerstoff und von Gasflaschen |
| 0:10 | 9:19 | Vorschau auf den Ozonisator; Ozon für Trinkwasser und Schwimmbad |
| 0:12 | 9:21 | Versuch: Zigarette in flüssigem Sauerstoff |
| 0:16 | 9:25 | Wasserstoffperoxid: Einführung, Peroxogruppe, Name |
| 0:17 | 9:26 | Struktur, open-book-Form, Bindungslänge und Winkel |
| 0:20 | 9:29 | Oxidationszahl $-1$, formale Oxidationszahlen |
| 0:24 | 9:33 | Eigenschaften, Metastabilität, Katalysatoren, Flaschengeist |
| 0:25 | 9:34 | Salze (Peroxide), Darstellung aus $\mathrm{BaO_2}$, starke Säure verdrängt schwache |
| 0:27 | 9:36 | Technische Herstellung: Anthrachinonverfahren |
| 0:31 | 9:40 | Oxidationsmittel, Peroxosäuren, Perborat, Persil |
| 0:35 | 9:44 | Reduktionsmittel in alkalischer Lösung |
| 0:36 | 9:45 | Bedeutung für das Leben, Enzyme |
| 0:38 | 9:47 | Ozon: Struktur, Grenzformen |
| 0:43 | 9:52 | Vergleich mit Benzol, aromatischer Zustand |
| 0:47 | 9:56 | Perchlorsäure, Oxidationszahl $+7$, Stabilität des Anions |
| 0:51 | 10:00 | Anekdoten zu Perchlorsäure und zum Abzug |
| 0:54 | 10:03 | Bindungswinkel, Bindungslänge, Vergleich mit $\mathrm{O_2}$ und $\mathrm{H_2O_2}$ |
| 0:56 | 10:05 | Siede- und Schmelzpunkt, Diamagnetismus, Oxidationsvermögen |
| 0:59 | 10:08 | Bildung von Ozon, Enthalpien |
| 1:01 | 10:10 | Aufbau des Ozonisators |
| 1:03 | 10:12 | Versuch: Ozonisator mit Waschflaschen |
| 1:05 | 10:14 | Molekülorbital-Diagramm |
| 1:07 | 10:16 | Herstellung (elektrisch, UV), Ozon im Sommer |
| 1:08 | 10:17 | Stratosphäre, Ozonschicht, FCKW |
| 1:10 | 10:19 | Radikale, Eigenschaften, Atemgift |
| 1:11 | 10:20 | Döbereiner-Feuerzeug |
| 1:14 | 10:23 | Anekdote: Kipp’scher Apparat, Jena, Goethe |
| 1:16 | 10:25 | Chromperoxid |
| 1:20 | 10:29 | Oszillierende Reaktion |
| 1:22 | 10:31 | Kaliumpermanganat und Glycerin |
| 1:24 | 10:33 | Energiediagramm zur oszillierenden Reaktion |

### 9.2 Exkurse, historische Hintergründe und Anekdoten

Prof. Scharff machte mehrere Abstecher, die zum Verständnis beitragen oder die Vorlesung lebendig machen:

- **Eisen und Magnetbänder** <span class="zeit">[Aufn. 0:02]</span>. Er erinnerte an Tonbänder und Kompaktkassetten und erklärte, dass es für große Datenmengen noch Bänder gibt. Hohe Speicherdichten erreicht man mit amorphen Eisenschichten.

- **Gasflaschen** <span class="zeit">[Aufn. 0:06]</span>. Berichte über Flaschen in einer medizinischen Klinik und von einem Beauftragten für die Entsorgung, dem festgebackene Ventile begegneten.

- **Ozon im Hallenbad** <span class="zeit">[Aufn. 0:11]</span>. Ein neues Hallenbad aus Holz und Glas nutzt Ozon.

- **Unfall mit Sauerstoff** <span class="zeit">[Aufn. 0:14]</span>. Ein Bericht über spontane Entzündung bei Kontakt mit organischem Material.

- **Name Wasserstoffsuperoxid** <span class="zeit">[Aufn. 0:17]</span>: das *Super* fiel später weg. Heute spricht man von Peroxid, nicht von Superoxid. Das Superoxid-Ion $\mathrm{O_2^-}$ ist ein anderer Stoff.

- **Persil** <span class="zeit">[Aufn. 0:33]</span>. Der Name der Waschmittelmarke kommt von der Perborsäure. Prof. Scharff betonte, er wolle keine Werbung machen.

- **Perchlorsäure im Abzug** <span class="zeit">[Aufn. 0:51]</span>. Die Geschichte vom zerstörten Abzug.

- **Glycerin** <span class="zeit">[Aufn. 1:22]</span>. Es sei im Wein enthalten und schmecke süß.

- **FCKW** <span class="zeit">[Aufn. 1:08]</span>. Die Ozonschicht erholt sich, weil FCKW heute kaum noch eingesetzt werden.

- **Kipp’scher Apparat und Döbereiner** <span class="zeit">[Aufn. 1:14]</span>. Herstellung von Wasserstoff, Feuerzeuge als Prestigeobjekte, Jena und Goethe.

> [!UNSICHER] Unsichere Rekonstruktion
> An manchen Stellen ist das Transkript sehr lückenhaft, vor allem bei den Anekdoten (<span class="zeit">[Aufn. 0:51]</span> bis <span class="zeit">[Aufn. 0:53]</span>) und bei den Passagen mit Zahlen. Die Anekdoten sind sinngemäß zusammengefasst, Einzelheiten können fehlen oder falsch sein.

### 9.3 Fotos

Insgesamt entstanden 30 Fotos und ein Video. Verwendet sind Ausschnitte von 13 Fotos und einzelne Bilder aus dem Video. Die übrigen zeigen Zwischenaufnahmen, Dubletten, unscharfe Bilder oder Personen im Bild und sind nicht abgedruckt. Von allen Bildern sind die Metadaten (zum Beispiel der Aufnahmeort) entfernt.

| Uhr | Inhalt | Abschnitt |
|:---|:---|:---|
| 9:25 | Folie Wasserstoffperoxid | Kap. [4](#chap-h2o2) |
| 9:37 | Folie Anthrachinonverfahren | Kap. [4](#chap-h2o2) |
| 10:07 | Tafel zu $\mathrm{H_2O_2}$ (oben) und Ozon (unten) | Kap. [4](#chap-h2o2), [5](#chap-ozon) |
| 10:15 | Folie $p_\pi$-Orbitale | Kap. [5](#chap-ozon) |
| 10:16 | Folie O$_2$-Spaltung, Tafelskizze Ozonisator | Kap. [5](#chap-ozon) |
| 10:18 | Folie UV-Absorption, rechte Tafel | Kap. [5](#chap-ozon) |
| 10:25 | Experimentiertisch mit Zylinder | Kap. [8](#chap-versuche) |
| 10:37 bis 10:40 | Becherglas, Waschflaschen, Gesamtaufbau, Video | Kap. [7](#chap-oszillationen), [8](#chap-versuche) |

### 9.4 Quellenverzeichnis

#### 9.4.1 Material aus der Vorlesung

1.  Fotos und ein Video der Vorlesung vom 9. Dezember 2026 (eigene Aufnahmen).

2.  Handschriftliche Mitschrift der Vorlesung (vier Seiten).

3.  Tonaufnahme der Vorlesung (87 Minuten) mit automatischem Transkript. Das Transkript enthält viele Erkennungsfehler und ist nur mit Vorsicht zu benutzen. Es ist die Quelle für die Zeitstempel.

4.  Automatisch erzeugte Zusammenfassung der Aufnahme. Sie wurde nur zum Abgleich benutzt, nicht als Quelle für Aussagen.

#### 9.4.2 Lehrbücher

- E. Riedel, C. Janiak: *Anorganische Chemie*. De Gruyter.

- A. F. Holleman, E. Wiberg, N. Wiberg: *Lehrbuch der Anorganischen Chemie*. De Gruyter.

- N. N. Greenwood, A. Earnshaw: *Chemistry of the Elements*. Butterworth-Heinemann.

- P. W. Atkins, J. de Paula: *Physikalische Chemie*. Wiley-VCH.

- I. R. Epstein, J. A. Pojman: *An Introduction to Nonlinear Chemical Dynamics*. Oxford University Press, 1998.

- S. H. Strogatz: *Nonlinear Dynamics and Chaos*. Westview Press.

#### 9.4.3 Webquellen zur Überprüfung (abgerufen am 9. Dezember 2026)

- Wasserstoffperoxid: Struktur und Geometrie, <https://en.wikipedia.org/wiki/Hydrogen_peroxide>

- Ozon: Geometrie, Dipolmoment, Schmelz- und Siedepunkt, <https://www.chm.bris.ac.uk/~paulmay/misc/motm/ozone/ozone_text.htm>

- Ozon: Molekülorbitale, <https://employees.csbsju.edu/cschaller/Principles%20Chem/mo/moozone.htm>

- Briggs-Rauscher-Reaktion: <https://en.wikipedia.org/wiki/Briggs%E2%80%93Rauscher_reaction> und die Vorführanleitung <https://ocw.mit.edu/courses/res-hs-002-chemistry-behind-the-magic-chemical-demonstrations-for-the-classroom/briggs_rauscher.pdf>

- Chromperoxid: <https://en.wikipedia.org/wiki/Chromium(VI)_oxide_peroxide>

- Katalase: <https://pmc.ncbi.nlm.nih.gov/articles/PMC2959186> und <https://pmc.ncbi.nlm.nih.gov/articles/PMC4610122>

> [!UNSICHER] Unsichere Rekonstruktion
> **Grenzen der Überprüfung.** Die Zahlenwerte in den grünen Kästen stammen aus Lehrbuchwissen und aus den genannten Übersichtsseiten, nicht aus Primärliteratur. Besonders unsicher sind:
>
> - der Diederwinkel von $\mathrm{H_2O_2}$ (die Quellen nennen im Gas Werte zwischen etwa $110^\circ$ und $120^\circ$ und im Kristall etwa $90^\circ$),
>
> - genaue Zahlen für Standardbildungsenthalpien und Standardpotentiale,
>
> - die Konzentrationen der Briggs-Rauscher-Lösungen (das Skript nennt keine).
>
> Vor dem Zitieren in einer Arbeit sind diese Zahlen in einer Primärquelle oder einem Tabellenwerk nachzuschlagen.

### 9.5 Offene Fragen

- Zu welcher Größe gehört der Winkel $93{,}51^\circ$ an der Tafel (Bindungswinkel oder Diederwinkel), und woher stammt er?

- Wie heißt die oszillierende Reaktion, und welche Stoffe enthielten die Lösungen A, B und C?

- Welche Farbstoffe und Lösungen waren in der ersten und in der letzten Waschflasche?

- Dauer der Wartezeit bei Kaliumpermanganat und Glycerin (Beobachtung: Rauch, dann sehr helle Flamme, nur aus der Erinnerung des Autors).

- Wie sieht das Originalbild der Tafelskizze zur oszillierenden Reaktion aus?

## 10 Übungsfragen

Versuche zuerst alle Fragen selbst. Die Lösungen stehen am Ende des Kapitels. Rechenaufgaben haben jeweils einen Hinweis auf den Abschnitt, in dem das Verfahren steht.

### Grundlagen

1.  Worin unterscheiden sich Thermodynamik und Kinetik einer Reaktion? Was ändert ein Katalysator, was nicht?

2.  Berechne die Reaktionsenthalpie für $2\,\mathrm{H_2O_2(l)}\to2\,\mathrm{H_2O(l)}+\mathrm{O_2(g)}$ aus $\Delta_\mathrm{f}H^\circ(\mathrm{H_2O_2},\mathrm l)=-187{,}8\,\mathrm{kJ\,mol^{-1}}$ und $\Delta_\mathrm{f}H^\circ(\mathrm{H_2O},\mathrm l)=-285{,}8\,\mathrm{kJ\,mol^{-1}}$. Warum ist $\mathrm{H_2O_2}$ trotzdem lange haltbar?

3.  Bestimme die Oxidationszahlen: Schwefel und die Sauerstoffatome in $\mathrm{H_2S_2O_8}$, Chrom in $\mathrm{CrO_5}$, Chlor in $\mathrm{HClO_4}$, Mangan in $\mathrm{KMnO_4}$, Sauerstoff in $\mathrm{O_3}$.

4.  Erkläre am Ozon und am $\mathrm{H_2O_2}$ den Unterschied zwischen Oxidationszahl und Formalladung.

5.  Was bedeutet *redox-amphoter*? Wie unterscheidet sich eine Disproportionierung davon?

### Molekülorbitale und Magnetismus

1.  Gib die Bindungsordnung von $\mathrm{O_2}$ aus dem MO-Schema an. Warum ist $\mathrm{O_2}$ paramagnetisch?

2.  Berechne das magnetische Moment von $\mathrm{O_2}$ nach der Spin-Formel $\mu=\sqrt{n(n+2)}\,\mu_\mathrm B$.

3.  Warum ist Ozon diamagnetisch, $\mathrm{O_2}$ aber paramagnetisch?

4.  Berechne für das $\pi$-System des Ozons in der Hückel-Näherung die Energien, die Besetzung, die $\pi$-Populationen der Atome und die Delokalisierungsenergie.

5.  Zeichne die drei $\pi$-Orbitale des Ozons mit ihren Vorzeichen und ordne sie nach der Energie.

### Wasserstoffperoxid

1.  Was ist der Unterschied zwischen Bindungswinkel und Diederwinkel bei $\mathrm{H_2O_2}$? Welcher bestimmt die „Öffnung des Buches“?

2.  Beschreibe das Anthrachinonverfahren. Was wird verbraucht, was nicht?

3.  Warum liefert $\mathrm{BaO_2}+\mathrm{H_2SO_4}$ das $\mathrm{H_2O_2}$? Welche Rolle spielt die Fällung?

4.  Welche Rolle haben Superoxiddismutase, Katalase und Peroxidasen? Schreibe die Gleichungen.

5.  Formuliere die Reaktion von Kaliumpermanganat mit $\mathrm{H_2O_2}$ in neutraler Lösung. Wer ist hier Oxidationsmittel, wer Reduktionsmittel?

### Ozon

1.  Warum ist die Ringformel für Ozon falsch? Was ist Mesomerie und was ist sie nicht?

2.  Bestimme die Formalladungen in einer Grenzformel des Ozons.

3.  Bilde die Summe der beiden Teilreaktionen der Ozonbildung. Vergleiche mit der Bildungsenthalpie $\Delta_\mathrm{f}H^\circ(\mathrm{O_3})=+142{,}7\,\mathrm{kJ\,mol^{-1}}$.

4.  Berechne die Grenzwellenlänge für die Spaltung von $\mathrm{O_2}$ mit $\Delta H=498\,\mathrm{kJ\,mol^{-1}}$. Nutze $N_\mathrm A h c = 119\,627\ \mathrm{kJ\,nm\,mol^{-1}}$.

5.  Schreibe den Chapman-Zyklus und den katalytischen Abbau durch Chlor auf. Welche Nettogleichung ergibt sich?

6.  Wie weist man Ozon nach? Gib die Reaktionsgleichung an und erkläre die Farbe.

7.  Ozon ist thermodynamisch instabil und trotzdem handhabbar. Erkläre.

8.  Beschreibe den Ozonisator und den Elementarschritt der Ozonbildung. Welche Rolle hat der Stoßpartner M?

### Mesomerie

1.  Berechne die Resonanzenergie von Benzol aus den Hydrierungsenthalpien $-120\,\mathrm{kJ\,mol^{-1}}$ (Cyclohexen) und $-208\,\mathrm{kJ\,mol^{-1}}$ (Benzol).

2.  Warum reagiert Benzol durch Substitution und nicht durch Addition?

3.  Warum ist Perchlorsäure eine sehr starke Säure? Warum ist das Perchlorat-Ion trotz Chlor $+7$ kaum oxidierend?

### Oszillationen und Versuche

1.  Welche zwei Rückkopplungen braucht ein chemischer Oszillator? Bestimme für den Brusselator mit $A=2$ den stationären Punkt und den kritischen Wert $B_\mathrm c$. Ist er bei $B=4$ stabil, bei $B=6$?

2.  Verstößt eine oszillierende Reaktion gegen den zweiten Hauptsatz? Was ist der Unterschied zwischen geschlossenem Gefäß und offenem Reaktor?

3.  Was ist an der Energiediagramm-Skizze zur oszillierenden Reaktion irreführend? Wie stellt man das Verhalten korrekt dar?

4.  Gib die Bruttogleichung der Briggs-Rauscher-Reaktion an und erkläre die Farben.

5.  Warum zündet Wasserstoff am Platinschwamm, aber nicht von allein? Gib die Gleichung an.

6.  Wie ändert sich die Oxidationszahl von Chrom beim Chromperoxid-Nachweis? Wie stehen die Peroxogruppen zum $\mathrm{H_2O_2}$?

7.  Berechne, wie viel höher die Sauerstoffkonzentration in flüssigem Sauerstoff (Dichte $1{,}14\,\mathrm{g\,cm^{-3}}$) als in Luft ($c\approx0{,}0087\,\mathrm{mol\,L^{-1}}$ $\mathrm{O_2}$) ist.

### Lösungen

1.  Die Thermodynamik ($\Delta H$, $\Delta G$, $K$) sagt, ob und wie weit eine Reaktion abläuft. Die Kinetik ($E_\mathrm A$, $k$) sagt, wie schnell. Ein Katalysator senkt $E_\mathrm A$ und beschleunigt Hin- und Rückreaktion. $\Delta H$, $\Delta G$ und $K$ ändert er nicht.

2.  $\Delta H=2(-285{,}8)-2(-187{,}8)=-196\,\mathrm{kJ\,mol^{-1}}$, also $-98\,\mathrm{kJ\,mol^{-1}}$ je Mol $\mathrm{H_2O_2}$. Es ist metastabil: Die Aktivierungsbarriere ist hoch, die Reaktion läuft ohne Katalysator nur langsam.

3.  In $\mathrm{H_2S_2O_8}$: S $+6$, die zwei Peroxo-O $-1$, die sechs übrigen O $-2$. Cr in $\mathrm{CrO_5}$: $+6$ (zwei Peroxogruppen und ein Oxo-O). Cl in $\mathrm{HClO_4}$: $+7$. Mn in $\mathrm{KMnO_4}$: $+7$. O in $\mathrm{O_3}$: $0$.

4.  Oxidationszahl: Bindungselektronen gehören ganz dem elektronegativeren Atom, bei gleichen Atomen werden sie geteilt. Formalladung: Elektronen werden zur Hälfte auf beide Atome verteilt. Beim $\mathrm{O_3}$ hat jedes O die Oxidationszahl $0$, die Formalladungen sind $+1$, $0$, $-1$. Beim $\mathrm{H_2O_2}$ hat jedes O $-1$ und die Formalladung $0$.

5.  Redox-amphoter: Der Stoff kann oxidiert oder reduziert werden, zum Beispiel $\mathrm{H_2O_2}$. Bei der Disproportionierung geschieht beides am selben Stoff gleichzeitig: $2\,\mathrm{H_2O_2}\to2\,\mathrm{H_2O}+\mathrm{O_2}$.

6.  Bindende Orbitale tragen 8, antibindende 4 Elektronen. $\mathrm{BO}=(8-4)/2=2$. Die beiden $\pi^*$-Orbitale sind gleich energiereich und enthalten zusammen zwei Elektronen mit parallelem Spin (Hundsche Regel). Das sind zwei ungepaarte Elektronen: paramagnetisch.

7.  $n=2$: $\mu=\sqrt{2\cdot4}\,\mu_\mathrm B=\sqrt8\,\mu_\mathrm B\approx2{,}83\,\mu_\mathrm B$.

8.  Ozon hat eine geschlossene Schale. Alle Elektronen sind gepaart. Das zeigt das MO-Schema: Zwei Elektronen im bindenden und zwei im nichtbindenden Orbital. Damit ist es diamagnetisch. $\mathrm{O_2}$ hat dagegen zwei ungepaarte Elektronen in den $\pi^*$-Orbitalen.

9.  $E_1=\alpha+\sqrt2\beta$ (besetzt), $E_2=\alpha$ (besetzt), $E_3=\alpha-\sqrt2\beta$ (leer). Populationen: Endatome $2\cdot\tfrac14+2\cdot\tfrac12=1{,}5$, Mittelatom $2\cdot\tfrac12=1{,}0$. Delokalisierungsenergie $2(\sqrt2-1)|\beta|\approx0{,}83|\beta|$.

10. $\psi_1$ (tiefste Energie): alle drei gleiches Vorzeichen, Mittelatom größer. $\psi_2$: Endatome entgegengesetzte Vorzeichen, Mittelatom ohne Beitrag (Knoten). $\psi_3$ (höchste): Vorzeichen wechseln, Mittelatom entgegengesetzt zu den Enden.

11. Der Bindungswinkel liegt zwischen den Bindungen $\mathrm{H-O}$ und $\mathrm{O-O}$ an einem Atom (etwa $95^\circ$). Der Diederwinkel liegt zwischen den beiden Ebenen $\mathrm{H-O-O}$ und $\mathrm{O-O-H}$. Er bestimmt die Öffnung des Buches.

12. Anthrahydrochinon wird mit $\mathrm{O_2}$ zu Anthrachinon oxidiert, dabei entsteht $\mathrm{H_2O_2}$. Anthrachinon wird mit $\mathrm{H_2}$ und Palladium zurückverwandelt. Verbraucht werden $\mathrm{H_2}$ und $\mathrm{O_2}$, das organische Molekül nicht.

13. $\mathrm{BaO_2}$ ist das Salz der schwachen Säure $\mathrm{H_2O_2}$. Die starke Säure $\mathrm{H_2SO_4}$ vertreibt sie daraus. Bariumsulfat ist schwerlöslich und fällt aus. Das zieht das Gleichgewicht auf die Produktseite.

14. SOD erzeugt $\mathrm{H_2O_2}$ aus Superoxid: $2\,\mathrm{O_2^{\bullet-}}+2\,\mathrm{H^+}\to\mathrm{H_2O_2}+\mathrm{O_2}$. Katalase baut es ab: $2\,\mathrm{H_2O_2}\to2\,\mathrm{H_2O}+\mathrm{O_2}$. Peroxidasen reduzieren es: $\mathrm{H_2O_2}+2\,\mathrm{GSH}\to2\,\mathrm{H_2O}+\mathrm{GSSG}$.

15. $2\,\mathrm{KMnO_4}+3\,\mathrm{H_2O_2}\to2\,\mathrm{MnO_2}+2\,\mathrm{KOH}+3\,\mathrm{O_2}+2\,\mathrm{H_2O}$. $\mathrm{KMnO_4}$ ist das Oxidationsmittel (Mn $+7\to+4$), $\mathrm{H_2O_2}$ das Reduktionsmittel (O $-1\to0$).

16. Das Molekül ist gewinkelt, nicht ringförmig. Die gleichen Bindungslängen zeigen die Resonanz. Mesomerie ist eine einzige delokalisierte Elektronenverteilung, die man mit Grenzformeln beschreibt. Es gibt kein Hin-und-her-Springen und kein Gemisch zweier Molekülsorten.

17. Mittelatom: drei Bindungen und ein freies Paar: $+1$. Endatom mit der Einfachbindung: eine Bindung und drei freie Paare: $-1$. Endatom mit der Doppelbindung: zwei Bindungen und zwei freie Paare: $0$.

18. $+494+(-210)=+284\,\mathrm{kJ\,mol^{-1}}$ für $3\,\mathrm{O_2}\to2\,\mathrm{O_3}$. Literatur: $2\cdot142{,}7=285{,}4\,\mathrm{kJ\,mol^{-1}}$. Gute Übereinstimmung.

19. $\lambda=\dfrac{119\,627\ \mathrm{kJ\,nm\,mol^{-1}}}{498\ \mathrm{kJ\,mol^{-1}}}\approx240\ \mathrm{nm}$.

20. $\mathrm{O_2}\to2\,\mathrm{O}$ (UV), $\mathrm{O}+\mathrm{O_2}+\mathrm M\to\mathrm{O_3}+\mathrm M$, $\mathrm{O_3}\to\mathrm{O_2}+\mathrm{O}$ (UV), $\mathrm{O}+\mathrm{O_3}\to2\,\mathrm{O_2}$. Chlor: $\mathrm{Cl}+\mathrm{O_3}\to\mathrm{ClO}+\mathrm{O_2}$, $\mathrm{ClO}+\mathrm{O}\to\mathrm{Cl}+\mathrm{O_2}$. Netto: $\mathrm{O_3}+\mathrm{O}\to2\,\mathrm{O_2}$. Chlor wird zurückgewonnen.

21. Man leitet Ozon durch Kaliumiodid-Lösung: $\mathrm{O_3}+2\,\mathrm{I^-}+\mathrm{H_2O}\to\mathrm{I_2}+\mathrm{O_2}+2\,\mathrm{OH^-}$. Das Iod löst sich als braunes Triiodid $\mathrm{I_3^-}$.

22. Die freie Bildungsenthalpie ist positiv ($\approx+163\,\mathrm{kJ\,mol^{-1}}$), also ist Ozon gegen Zerfall in $\mathrm{O_2}$ instabil. Bei kleinen Konzentrationen ist der Zerfall kinetisch langsam. Konzentriertes oder festes Ozon kann aber explodieren.

23. Zwei konzentrische Röhren an Hochspannung, dazwischen eine stille (dielektrisch behinderte) Entladung. Elektronen spalten $\mathrm{O_2}$, dann $\mathrm{O}+\mathrm{O_2}+\mathrm M\to\mathrm{O_3}+\mathrm M$. M nimmt Energie und Impuls auf, sonst zerfiele das $\mathrm{O_3}$ sofort wieder.

24. $3\cdot(-120)=-360\,\mathrm{kJ\,mol^{-1}}$ erwartet. Gemessen $-208\,\mathrm{kJ\,mol^{-1}}$. Die Differenz $-208-(-360)=+152\,\mathrm{kJ\,mol^{-1}}$ ist die Resonanzenergie.

25. Eine Addition würde das aromatische $\pi$-System zerstören und die Resonanzenergie verlieren. Bei der Substitution bleibt der Ring erhalten.

26. Das Anion ist durch die Verteilung der Ladung über vier gleichwertige Sauerstoffatome stark stabilisiert. Darum gibt die Säure das Proton leicht ab. Das Perchlorat-Ion ist thermodynamisch ein Oxidationsmittel ($\approx+1{,}2\,\mathrm V$), aber kinetisch inert: Die Barriere ist hoch, es gibt keinen einfachen Reaktionsweg.

27. Positive Rückkopplung (Autokatalyse) und verzögerte negative Rückkopplung. Brusselator mit $A=2$: stationärer Punkt $(2,B/2)$, $B_\mathrm c=1+A^2=5$. Bei $B=4<5$ stabil, bei $B=6>5$ instabil und Grenzzyklus.

28. Nein. In einem geschlossenen System bei konstantem $T$ und $p$ sinkt die freie Enthalpie des Gesamtsystems stetig, nur Zwischenprodukte schwingen. Im geschlossenen Gefäß sind die Schwingungen vorübergehend. Dauerhafte Schwingungen sind im offenen Reaktor (stationärer Zufluss) möglich.

29. Die Reaktionskoordinate ist keine Zeit, und ein Reaktionsnetzwerk hat keine einzelne Koordinate. Die freie Enthalpie schwingt nicht. Richtig: $G$ der Gesamtreaktion fällt monoton (geschlossen, konstantes $T$ und $p$), die Konzentrationen der Zwischenprodukte schwingen in der Zeit.

30. $\mathrm{IO_3^-}+2\,\mathrm{H_2O_2}+\mathrm{CH_2(COOH)_2}+\mathrm{H^+}\to\mathrm{ICH(COOH)_2}+2\,\mathrm{O_2}+3\,\mathrm{H_2O}$. Farblos: wenig Iod. Bernstein: freies Iod ohne Iodid. Dunkelblau: Iod und Iodid bilden mit Stärke einen tiefblauen Komplex.

31. Die Knallgasreaktion hat eine hohe Aktivierungsenergie. Platin bindet $\mathrm{H_2}$ dissoziativ und senkt die Barriere. Die frei werdende Wärme erhitzt den Schwamm bis zur Zündung. $2\,\mathrm{H_2}+\mathrm{O_2}\to2\,\mathrm{H_2O}$, $\Delta H\approx-572\,\mathrm{kJ\,mol^{-1}}$.

32. Chrom bleibt bei $+6$. Die beiden Peroxogruppen (O mit $-1$) stammen von $\mathrm{H_2O_2}$. Gleichung: $\mathrm{Cr_2O_7^{2-}}+4\,\mathrm{H_2O_2}+2\,\mathrm{H^+}\to2\,\mathrm{CrO_5}+5\,\mathrm{H_2O}$.

33. $c_\mathrm{fl}=1140/32\approx35{,}6\,\mathrm{mol\,L^{-1}}$. Verhältnis $35{,}6/0{,}0087\approx4100$.

<a id="chap-weitere-uebungen"></a>

## 11 Weitere Übungen, Selbsttests, Wissensfragen und Rechenbeispiele

Dieses Kapitel sammelt eigene Aufgaben, Selbsttests, Wissensfragen und Rechenbeispiele zum Stoff der Stunde. Sie stammen nicht vom Dozenten und sind keine Aufgaben aus bewerteten Übungsblättern. Alle Zahlenwerte sind nachgerechnet. Die Kästen haben dieselben Farben wie im übrigen Text, die cyanfarbenen sind Selbsttests, die grünen Rechenbeispiele und Musterantworten.

### 11.1 Übungsaufgaben

Eigene Übungen, sie sagen nichts darüber, was geprüft wird. A1 übt die vom Dozent genannte Oxidationszahl.

1.  Bestimme die Oxidationszahlen von Schwefel in $\mathrm{H_2S_2O_8}$, Chrom in $\mathrm{CrO_5}$, Chlor in $\mathrm{HClO_4}$, Mangan in $\mathrm{KMnO_4}$ und von $\mathrm O$ in $\mathrm{O_3}$.

2.  Gib die Bindungsordnung von $\mathrm O_2$ aus $(n_\mathrm b-n_\mathrm a)/2$ an (acht bindende, vier antibindende Elektronen) und berechne $\mu=\sqrt{n(n+2)}\,\mu_\mathrm B$ für zwei ungepaarte Elektronen.

3.  Berechne $\Delta H$ der Ozonbildung $3\,\mathrm O_2\rightleftharpoons2\,\mathrm O_3$ aus $+494$ und $-210\,\mathrm{kJ\,mol^{-1}}$ und erkläre, warum man dauernd Energie zuführen muss.

4.  Wie viel mal höher ist die Sauerstoffkonzentration in flüssigem Sauerstoff ($1140\,\mathrm{g\,L^{-1}}$, $M=32\,\mathrm{g\,mol^{-1}}$) als in Luft ($0{,}0087\,\mathrm{mol\,L^{-1}}$)?

5.  Ordne die $\mathrm{O{-}O}$-Bindungslängen $1{,}49$, $1{,}278$ und $1{,}21\,\text{\AA}$ den Stoffen $\mathrm{H_2O_2}$, $\mathrm{O_3}$, $\mathrm O_2$ zu und begründe die Reihenfolge.

### 11.2 Lösungen

1.  $\mathrm S$: $+6$ (zwei Peroxo-$\mathrm O$ mit $-1$, sechs $\mathrm O$ mit $-2$, zwei $\mathrm H$ $+1$: $2+2S-2-12=0$). $\mathrm{Cr}$ in $\mathrm{CrO_5}$: $+6$ (zwei Peroxogruppen, ein Oxo-$\mathrm O$). $\mathrm{Cl}$ in $\mathrm{HClO_4}$: $+7$. $\mathrm{Mn}$ in $\mathrm{KMnO_4}$: $+7$ ($1+x-8=0$). $\mathrm O$ in $\mathrm O_3$: $0$.

2.  $\mathrm{BO}=(8-4)/2=2$. $\mu=\sqrt{2\cdot4}\,\mu_\mathrm B=2{,}83\,\mu_\mathrm B$, paramagnetisch.

3.  $+494-210\,\mathrm{kJ\,mol^{-1}}=+284\,\mathrm{kJ\,mol^{-1}}$ für zwei Mol $\mathrm O_3$. Endotherm und ein Gleichgewicht, ohne ständige Energiezufuhr (Entladung, UV) kommt kein Ozon heraus.

4.  $1140/32\approx35{,}6\,\mathrm{mol\,L^{-1}}$, geteilt durch $0{,}0087$ ergibt etwa $4100$.

5.  $\mathrm{H_2O_2}$ ($\mathrm O{-}\mathrm O$ einfach) $1{,}49\,\text{\AA}$, $\mathrm O_3$ ($1{,}5$-fach) $1{,}278\,\text{\AA}$, $\mathrm O_2$ (doppelt) $1{,}21\,\text{\AA}$. Je höher die Bindungsordnung, desto kürzer die Bindung.

### 11.3 Selbsttests mit Musterantworten

**Oxidationszahlen und Redox**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ändert ein Katalysator, was nicht? Was heißt metastabil?
>
> 2.  Wie bestimmt man die Oxidationszahl von $\mathrm O$ in $\mathrm{H_2O_2}$? Wie unterscheidet sie sich von der Formalladung?
>
> **Muster:** (1) Er senkt $E_\mathrm A$ und beschleunigt Hin- und Rückreaktion, er ändert $\Delta H$, $\Delta G$ und das Gleichgewicht nicht. Metastabil: thermodynamisch instabil, kinetisch gehemmt. (2) Valenzelektronen minus zugeordnete Elektronen ($6-7=-1$), Bindungselektronen gehen ganz an das elektronegativere Atom, bei der Formalladung je zur Hälfte.

**Wasserstoffperoxid**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Beschreibe Aufbau und Oxidationszahl von $\mathrm{H_2O_2}$ und nenne zwei Herstellungswege.
>
> 2.  Warum ist $\mathrm{H_2O_2}$ redox-amphoter, und wann zerfällt es?
>
> **Muster:** (1) Open-book-Struktur, nicht flach, $\mathrm O$ bei $-1$; Labor $\mathrm{BaO_2}+\mathrm{H_2SO_4}$, technisch Anthrachinonverfahren. (2) $\mathrm O$ bei $-1$ kann nach $-2$ reduziert oder nach $0$ oxidiert werden. Der Zerfall (Disproportionierung) läuft mit Katalysatoren wie $\mathrm{MnO_2}$ schnell.

**Chemische Oszillationen und Versuche**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum ist Ozon gewinkelt mit zwei gleich langen Bindungen, und wie nennt man diesen Sachverhalt?
>
> 2.  Warum ist $\mathrm O_2$ paramagnetisch, $\mathrm O_3$ diamagnetisch? Warum ist Ozon nicht aromatisch?
>
> **Muster:** (1) Zwei gleichwertige Grenzformeln verteilen die $\pi$-Elektronen auf beide Bindungen, Mesomerie, 1,5-fach-Bindung ($1{,}278\,\text{\AA}$). (2) $\mathrm O_2$ hat zwei ungepaarte Elektronen in $\pi^*$, $\mathrm O_3$ nur gepaarte. Ozon ist offenkettig mit vier $\pi$-Elektronen, Aromatizität braucht einen Ring mit $4n+2$.

### 11.4 Rechenbeispiele und weitere Ergänzungen

**Grundlagen: Kinetik, Oxidationszahlen, Redox**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Für einen Elementarschritt $\mathrm A+\mathrm B\to$ Produkte gilt $v=k\,[\mathrm A][\mathrm B]$. Bei mehrstufigen oder katalysierten Reaktionen folgt das Geschwindigkeitsgesetz nicht aus der Gleichung, die Ordnungen sind experimentell zu bestimmen. Meist wächst die Geschwindigkeit mit den Konzentrationen. Flüssiger Sauerstoff hat etwa $36\,\mathrm{mol\,L^{-1}}$, Luft etwa $0{,}0087\,\mathrm{mol\,L^{-1}}$ Sauerstoff, das sind rund $4000$-mal mehr. An Oberflächen wächst die Fläche je Masse beim Zerteilen.

**Rechenbeispiele**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Zerfallsenthalpie von $\mathrm{H_2O_2}$
> Mit $\Delta_\mathrm fH^\circ(\mathrm{H_2O_2},\mathrm l)=-187{,}8\,\mathrm{kJ\,mol^{-1}}$ und $\Delta_\mathrm fH^\circ(\mathrm{H_2O},\mathrm l)=-285{,}8\,\mathrm{kJ\,mol^{-1}}$ gilt für $2\,\mathrm{H_2O_2}\to2\,\mathrm{H_2O}+\mathrm O_2$ ($\Delta_\mathrm fH^\circ(\mathrm O_2)=0$): $\Delta H=2(-285{,}8)-2(-187{,}8)\,\mathrm{kJ\,mol^{-1}}=-196\,\mathrm{kJ\,mol^{-1}}$, also $-98\,\mathrm{kJ\,mol^{-1}}$ je Mol $\mathrm{H_2O_2}$. Stark exotherm, trotzdem metastabil.

**Rechenbeispiele**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Wellenlängengrenze für die Spaltung von $\mathrm O_2$
> Für ein Mol Photonen gilt $\lambda=N_\mathrm A hc/\Delta H=119\,627\,\mathrm{kJ\,mol^{-1}}\cdot\,\mathrm{nm}/\Delta H$. Mit $\Delta H=494\,\mathrm{kJ\,mol^{-1}}$ ergibt sich $\lambda\le242\,\mathrm{nm}$, das passt zur Folie.

### 11.5 Typische Fehler und Wissensfragen

> [!ACHTUNG] Typische Fehler
> - Oxidationszahl $\ne$ Formalladung: Bindungselektronen ganz zum elektronegativeren Atom gegen je zur Hälfte. In $\mathrm O_3$ ist jedes $\mathrm O$ bei Oxidationszahl $0$, die Formalladungen sind $+1$, $0$, $-1$.
>
> - Ozon ist *nicht aromatisch* (offenkettig, vier $\pi$-Elektronen, Aromatizität braucht einen Ring mit $4n+2$). Es wechselt nicht zwischen den Grenzformeln hin und her.
>
> - Ein Katalysator verschiebt das Gleichgewicht nicht. „Perchlorat reagiert nicht“ ist kinetisch (inert) gemeint.
>
> - Tafelhalbgleichung $\mathrm{H_2O_2}\to\mathrm O_2+2\,\mathrm H^++2\,e^-$ ist die saure Schreibweise, alkalisch mit $\mathrm{OH^-}$.

| Frage | Antwort |
|:---|:---|
| Oxidationszahl von $\mathrm O$ in $\mathrm{H_2O_2}$? | $-1$ ($6-7$ Elektronen). |
| Warum redox-amphoter? | $-1$ kann nach $-2$ reduziert oder nach $0$ oxidiert werden. |
| Zwei Herstellungswege für $\mathrm{H_2O_2}$? | $\mathrm{BaO_2}+\mathrm{H_2SO_4}$ (Labor), Anthrachinonverfahren (technisch). |
| Struktur von Ozon? | Gewinkelt, kein Ring, zwei gleich lange Bindungen ($1{,}278\,\text{\AA}$), Mesomerie. |
| Magnetismus von $\mathrm O_2$ und $\mathrm O_3$? | $\mathrm O_2$ paramagnetisch, $\mathrm O_3$ diamagnetisch. |
| Warum muss man zur Bildung von Ozon Energie zuführen? | $3\,\mathrm O_2\rightleftharpoons2\,\mathrm O_3$ ist endotherm ($+284\,\mathrm{kJ\,mol^{-1}}$), die Konzentration hält man nur durch ständige Zufuhr aufrecht. |
