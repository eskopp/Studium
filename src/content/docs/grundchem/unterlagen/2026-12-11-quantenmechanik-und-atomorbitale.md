---
title: "Vorlesung 11.12.2026: Quantenmechanik, Atomorbitale und stehende Wellen"
description: "Lösung der Schrödinger-Gleichung: Produktansatz, Quantenzahlen, Bornsche Deutung der Wellenfunktion, Gestalt der Atomorbitale und Knotenflächen, dazu ein Exkurs zum Kundtschen Rohr."
weight: 3
datum: 2026-12-11
---

- **Thema:** Quantenmechanik, Atomorbitale und stehende Wellen
- **Fach:** Grundlagen der Chemie
- **Vorlesung vom:** 11. Dezember 2026
- **Gehalten von:** Prof. Scharff
- **Semester:** Wintersemester 2026/27

*Zum Nacharbeiten, für Studierende der Technischen Physik*

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.


## Zusammenfassung

Das Skript arbeitet die Vorlesung vom 11. Dezember 2026 nach. Die Vorlesung setzte die Lösung der Schrödinger-Gleichung fort: Sie zeigte, wie aus dem Produktansatz die Gestalt der Atomorbitale folgt, erklärte die Quantenzahlen, die Bornsche Deutung der Wellenfunktion und die Knotenflächen und schob einen Exkurs zum Kundtschen Rohr ein. Das Skript folgt diesem Ablauf und ergänzt in gekennzeichneten Abschnitten die Mathematik dahinter: Polar- und Kugelkoordinaten, die Separation der Schrödinger-Gleichung und die Kugelflächenfunktionen. Mehrere Aussagen an der Tafel waren mathematisch ungenau oder falsch. Das Skript zeigt jeweils das Tafelbild, den Verlauf in der Vorlesung und die korrekte Aussage. Grundlage sind Tafelbilder, Folien, Fotos der Orbitalmodelle, die eigene Mitschrift und die Tonaufnahme. Alle Rechnungen wurden nachgerechnet.

## Hinweise zur Benutzung

Die Vorlesung „Grundlagen der Chemie“ hält Prof. Scharff. Wo im Skript „der Dozent“ steht, ist er gemeint.

**Woher stammen die Aussagen?** Jede Aussage gehört zu einer von mehreren Sorten, die man am Aussehen erkennt:

- **Normaler Text** gibt den Inhalt der Vorlesung wieder. Wo möglich, steht dahinter ein Zeitstempel <span class="zeit">[Aufn. 0:19]</span> auf der Tonaufnahme.

- **Grüne Kästen** sind fachliche Ergänzungen aus der Literatur oder eigene Herleitungen. Sie standen nicht in der Vorlesung. Dazu zählt auch die Mathematik der Kapitel [4](#chap-koordinaten) und [5](#chap-separation), die über die Chemievorlesung hinausgeht.

- **Orange Kästen** („Noch nicht sicher“) enthalten Aussagen, die ich nicht belegen kann, oder Stellen, an denen die Aufnahme nicht zu verstehen war.

- **Blaue Kästen** enthalten Merksätze und eigene Lernempfehlungen. Rote Kästen warnen vor typischen Fehlern.

**Violette Kästen** mit dem Titel „Besonders wichtig“ enthalten Inhalte, die der Dozent oder meine Mitschrift ausdrücklich hervorgehoben haben. Unter jedem Kasten steht, *von wem* die Hervorhebung stammt. Es gibt zwei Herkünfte:

- **Dozent:** ein Rahmen oder ein rotes Kreuz an der Tafel oder eine ausdrückliche Aussage in der Aufnahme (zum Beispiel „das muss man wissen“).

- **Eigene Mitschrift:** rote oder gelbe Markierung, Kreuz, Rahmen oder Randnotiz in meiner handschriftlichen Mitschrift. Das ist meine eigene Gewichtung und keine Aussage des Dozenten.

Eigene Lernempfehlungen stehen *nicht* in einem violetten Kasten, sondern in einem blauen Merkkasten mit dem Vermerk „Eigene Empfehlung“.

**Prüfungshinweise.** Der Dozent hat in dieser Vorlesung einzelne Dinge ausdrücklich als wissenswert bezeichnet und eine Frage als mögliche Prüfungsfrage genannt (Vorzeichen der Orbitallappen, Abschnitt [7.4](#sec-vorzeichen)). Außerdem sagte er, was man *nicht* auswendig wissen müsse (die Winkelfunktionen, Abschnitt [7.1](#sec-winkelfunktionen), und die Wertetabelle, Abschnitt [8.1](#sec-dz2)). Nur diese Stellen heißen im Skript „prüfungsrelevant“. Übungsfragen, die ich selbst gestellt habe, stehen getrennt in Kapitel [12](#chap-pruefung) und [13](#chap-aufgaben). Eine Übersicht aller Hervorhebungen steht in Kapitel [14](#chap-uebersicht).

**Fehler an der Tafel.** Vier Aussagen der Tafel sind mathematisch nicht korrekt, und meine Mitschrift hat sie übernommen (Abschnitt [9.6](#sec-fehlerliste)). Das Skript korrigiert nichts stillschweigend: Es zeigt immer zuerst, was an der Tafel stand, und danach die korrekte Aussage. Bei den Knotenflächen steht die Korrektur in einem eigenen violetten Kasten, weil die falschen Aussagen an der Tafel ein rotes Kreuz trugen.

**Zeitangaben.** Die Aufnahme begann um 9:10 Uhr, die Uhrzeiten der Fotos stimmen damit überein (ein Foto um 9:25 Uhr gehört zum Stempel <span class="zeit">[Aufn. 0:15]</span>). Ein Stempel <span class="zeit">[Aufn. 1:12]</span> bedeutet 1 Stunde 12 Minuten nach Beginn, also 10:22 Uhr. Die Fotos tragen die Uhrzeit ihrer Aufnahme.

**Quellen.** Das Quellenverzeichnis am Ende nennt Fotos, Mitschrift, Aufnahme und die benutzte Literatur. Zwei Quellen sind fehleranfällig: das automatische Transkript der Aufnahme und die automatisch erzeugte Zusammenfassung. Die Zusammenfassung hat einige Fehler der Tafel stillschweigend verbessert und zählt nicht als Hervorhebung. Zahlen und Aussagen habe ich nur aus dem Transkript übernommen, wenn sie mit den Fotos oder der Literatur übereinstimmen.

**Abgrenzung.** Die verpasste Vorlesung vom 4. Dezember wird gesondert nachgearbeitet. Wo hier Stoff aus ihr vorausgesetzt wird (zum Beispiel der Hamilton-Operator), steht ein Hinweis.

<a id="chap-einstieg"></a>

## 1 Einstieg: Orbitalmodelle und Überblick

### 1.1 Wo die Vorlesung ansetzt

Die Vorlesung setzte die Berechnungen „aus der Lösung der Schrödinger-Gleichung nach dem Produktansatz“ fort <span class="zeit">[Aufn. 0:00]</span>. Die Orbitale sind also die Lösungen der Schrödinger-Gleichung für das Elektron im Atom. Prof. Scharff wiederholte kurz, wie sich der Radialteil und der Winkelanteil der Lösung unterscheiden <span class="zeit">[Aufn. 0:05]</span>. Danach folgten diese Themen:

1.  die trigonometrischen Funktionen für die Winkelanteile der p- und d-Orbitale (Kapitel [7](#chap-formen)),

2.  die Verbindung zur Bohrschen Bahn: stehende Wellen auf einer Kreisbahn und ein Exkurs zum Kundtschen Rohr (Kapitel [2](#chap-wellen)),

3.  der Welle-Teilchen-Dualismus, die dreidimensionale Schrödinger-Gleichung und die Bornsche Deutung der Wellenfunktion (Kapitel [3](#chap-schroedinger)),

4.  die Quantenzahlen (Kapitel [6](#chap-quantenzahlen)),

5.  die Konstruktion eines $3d_{z^2}$-Orbitals aus der Winkelfunktion (Kapitel [8](#chap-dz2)),

6.  die Knotenflächen (Kapitel [9](#chap-knoten)).

Prof. Scharff schloss die Besprechung der Orbitalgestalt ab <span class="zeit">[Aufn. 1:25]</span>. Als Nächstes folgen die Grenzorbitalmethode, die Molekülorbitalmethode und die chemische Bindung <span class="zeit">[Aufn. 1:25]</span>.

> [!MERKE] Merke
> **Eigene Empfehlung.** Das Kapitel [3](#chap-schroedinger) und das Kapitel [9](#chap-knoten) bilden den Kern der Vorlesung. Die Kapitel [4](#chap-koordinaten) und [5](#chap-separation) sind Mathematik zum Verstehen. Wer nur die Stoffgrenze der Chemievorlesung lernen will, kann sie beim ersten Durchgang überspringen.

### 1.2 Die Orbitalmodelle im Hörsaal

Prof. Scharff hatte Modelle der Orbitale aufgestellt, „dass man das vielleicht noch mal anschauen kann“ <span class="zeit">[Aufn. 0:00]</span>. Die Modelle sind Rotationskörper oder Gussteile aus Holz und Kunststoff und tragen auf einem Achsenkreuz die Form der Orbitale.

- Das **s-Orbital** ist kugelsymmetrisch <span class="zeit">[Aufn. 0:01]</span>. Im Foto ist es die dunkelrote Kugel (Abbildung [1.3](#abb-modell-pult)).

- Es gibt **drei p-Orbitale**, die senkrecht zueinander stehen <span class="zeit">[Aufn. 0:01]</span>. Der Dozent bemerkte dazu, dass er vier solcher Modelle sehe: „Was sie vier sind, ist mir ein Rätsel. Eines zur Reserve wahrscheinlich. Es sind natürlich nur drei.“ Am Pult stehen im Foto drei blaue Modelle (Abbildung [1.3](#abb-modell-pult)); auf dem Tisch stehen mehrere blaue Modelle zusammen.

- Die **d-Orbitale** stehen auf einem eigenen Tisch. Die meisten haben vier Lappen, eines hat zwei Keulen und einen Ring <span class="zeit">[Aufn. 0:02]</span>. Der Dozent scherzte, das sehe aus wie ein Saturnring mit einer Keule, und erklärte, dass solche Modelle Rotationskörper sind. Man könne sie deshalb auf einer Drehbank herstellen <span class="zeit">[Aufn. 0:02]</span>.

- Das **f-Orbital** zeigte Prof. Scharff „nur mal so zum Anschauen“ <span class="zeit">[Aufn. 0:01]</span>. Es habe „eine noch kompliziertere Gestalt“, lasse sich nicht mehr drehen, weil es keine Rotationsfigur ist, und sei als Kunststoff gegossen <span class="zeit">[Aufn. 0:03]</span>. Er nannte als Beispiel ein f-Orbital mit dem Winkelanteil $y^3-3yx^2$ <span class="zeit">[Aufn. 0:03]</span>. Die Komplexität der äußeren Form wachse mit der Nebenquantenzahl <span class="zeit">[Aufn. 0:04]</span>.

<figure id="abb-modell-tisch">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/modell_tisch.jpg" alt="Die Orbitalmodelle auf einem Tisch vor der Tafel. Links stehen die blauen Hantelmodelle zusammen, in der Mitte gelbe Modelle mit mehreren Lappen und m" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 1.1: Die Orbitalmodelle auf einem Tisch vor der Tafel. Links stehen die blauen Hantelmodelle zusammen, in der Mitte gelbe Modelle mit mehreren Lappen und mit einem Ring, rechts ein langgestrecktes gelbes Modell mit Wulst, dahinter die dunkelrote Kugel. Die Beschriftung der Modelle ist im Foto nicht lesbar. *Eigene Aufnahme in der Vorlesung, 8:57 Uhr.*

</figcaption>

</figure>

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/modell_nah.jpg" alt="Die gelben d-Modelle und die blauen p-Modelle aus der Nähe. Die Farben stehen für das Vorzeichen der Wellenfunktion in den Lappen (Abschnitt [7.4](#se" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 1.2: Die gelben d-Modelle und die blauen p-Modelle aus der Nähe. Die Farben stehen für das Vorzeichen der Wellenfunktion in den Lappen (Abschnitt [7.4](#sec-vorzeichen)). *Eigene Aufnahme in der Vorlesung, 8:59 Uhr.*

</figcaption>

</figure>

<figure id="abb-modell-pult">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/modell_pult.jpg" alt="Am Pult von links nach rechts: die dunkelrote Kugel, drei blaue Hantelmodelle und auf grauem Sockel ein langgestrecktes gelbes Modell. Links auf dem T" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 1.3: Am Pult von links nach rechts: die dunkelrote Kugel, drei blaue Hantelmodelle und auf grauem Sockel ein langgestrecktes gelbes Modell. Links auf dem Tisch stehen gelbe Modelle mit mehreren Lappen. *Eigene Aufnahme in der Vorlesung, 9:13 Uhr.*

</figcaption>

</figure>

> [!UNSICHER] Noch nicht sicher
> Die Modelle sind im Foto nicht beschriftet. Ich ordne sie nur nach ihrer Form und nach dem, was Prof. Scharff sagte:
>
> - Das langgestreckte gelbe Modell auf dem grauen Sockel (Abbildung [1.3](#abb-modell-pult)) ist ein Rotationskörper mit zwei Keulen und einem Wulst in der Mitte. Das erinnert an das $d_{z^2}$-Orbital mit Ring <span class="zeit">[Aufn. 0:02]</span>. Auf dem Tisch (Abbildung [1.1](#abb-modell-tisch)) steht außerdem ein gelbes Modell mit Ring und Keulen. Welches der beiden Modelle das $d_{z^2}$-Orbital ist, kann ich nicht sagen.
>
> - Das f-Orbital nannte der Dozent ein gegossenes Modell mit flachen „Paddeln“, das keine Rotationsfigur ist <span class="zeit">[Aufn. 0:03]</span>. Welches Modell auf den Fotos das ist, geht aus den Fotos und dem Transkript nicht hervor.
>
> - Die Aufnahme nennt zu keinem Modell eine Beschriftung.

<a id="sec-f-notiz"></a>

### 1.3 Das f-Orbital und meine Notiz dazu

In meiner Mitschrift steht neben dem Vermerk „Bitte nacharbeiten“ die abgebrochene Notiz „f-Orbital nicht“. Sie bedeutet, dass die f-Orbitale nicht wichtig sind. Das habe ich auch während der Vorlesung so festgehalten. Ich habe die Aufnahme darauf geprüft:

> [!WICHTIG] Besonders wichtig
> **Die f-Orbitale sind für diese Vorlesung nicht wichtig.** Sie wurden hauptsächlich zur Veranschaulichung gezeigt. Daraus folgt *kein* Ausschluss aus der Prüfung: Der Dozent hat dazu nichts gesagt. Das Skript behandelt sie nur kurz (Abschnitt [7.5](#sec-forbitale)).
>
> **Herkunft der Hervorhebung:** Eigene Mitschrift: der Vermerk „f-Orbital nicht“ (Seite 2 der Mitschrift), nach meiner Angabe: f-Orbitale sind nicht wichtig. Dozent: Aufnahme <span class="zeit">[Aufn. 0:01]</span>, er zeigt das f-Orbital „nur mal so zum Anschauen“ und nennt die „Grenzorbitale“ „die aktiven“. Eine Aussage des Dozenten zur Prüfung steht im Transkript nicht.

Das Transkript enthält keinen Satz der Art „die f-Orbitale sind nicht wichtig“ oder „die f-Orbitale kommen in der Prüfung nicht dran“. Die Aussage stammt also aus meiner Mitschrift und nicht vom Dozenten.

### 1.4 Arbeitsnotizen aus der Mitschrift

Meine Mitschrift enthält mehrere Vermerke, die ich als Aufgaben behandelt habe. Die Tabelle zeigt, wo sie erledigt sind.

| Vermerk in der Mitschrift | erledigt in |
|:---|:---|
| „Wdh: Orbitale als Schrödinger-Lösung. Bitte nacharbeiten“ | Kapitel [3](#chap-schroedinger), [5](#chap-separation), [6](#chap-quantenzahlen) |
| „Zusammenhang Radialteil, Orbitalteil“ | Abschnitt [5.1](#sec-produktansatz) |
| „Bild: das mit dem vollen Kreis“ | Abschnitt [2.3](#sec-kreisbahn) |
| „Exkurs: Kund’sches Rohr“ | Abschnitt [2.4](#sec-kundt) |
| „Zum Nacharbeiten: bei 100 % verliert man die Kontur“ | Abschnitt [3.4](#sec-97) |
| „Beispiel: $d_{z^2}$-Orbital“ und „großes Bild“ | Kapitel [8](#chap-dz2) |
| „Nacharbeitung: Was sind Knotenflächen (vgl. inneren und ebenen Knotenflächen)“ | Kapitel [9](#chap-knoten) |
| „Analogie: Mücke, Straßenlaterne nachts“ | Abschnitt [3.5](#sec-muecke) |
| „Was ist ein Pleonasmus?“ | [Absatz unter dieser Tabelle](#ref-pleonasmus) |

<a id="ref-pleonasmus"></a>

**Was ist ein Pleonasmus?** Ein Pleonasmus ist eine Formulierung, die dasselbe doppelt sagt, zum Beispiel „weißer Schimmel“ oder „runder Kreis“. Prof. Scharff sprach das Wort ganz am Anfang aus <span class="zeit">[Aufn. 0:00]</span>.

> [!UNSICHER] Noch nicht sicher
> Auf welche Formulierung sich das Wort am Anfang der Vorlesung bezog, ist im Transkript nicht zu erkennen. Es steht dort in einem Wortwechsel über die „Lösung der Schrödinger-Gleichung“. Ich vermute, dass der Dozent die Wendung „Berechnungen aus der Lösung“ meinte. Das ist eine Vermutung.

Außerdem erwähnt die Mitschrift am Rand, dass das $d_{z^2}$-Orbital bei einem Museumsshop als Krawatte erhältlich sei. Das war eine Anekdote des Dozenten ohne Prüfungsbezug <span class="zeit">[Aufn. 0:42]</span>.

<a id="chap-wellen"></a>

## 2 Wellen: Dualismus, stehende Wellen, Kundtsches Rohr

<a id="sec-dualismus"></a>

### 2.1 Der Welle-Teilchen-Dualismus

Prof. Scharff kam auf den Welle-Teilchen-Dualismus zurück, weil die Orbitale auf Wellen beruhen <span class="zeit">[Aufn. 0:26]</span>. Er schrieb den Satz nochmals deutlich an: Das Elektron sei ein klassisches Beispiel dafür, dass wir hier einen Welle-Teilchen-Dualismus vorfinden <span class="zeit">[Aufn. 0:26]</span>.

> [!WICHTIG] Besonders wichtig
> **Das Elektron zeigt einen Welle-Teilchen-Dualismus.** Es verhält sich in manchen Versuchen wie ein Teilchen und in anderen wie eine Welle. Prof. Scharff schließt daraus <span class="zeit">[Aufn. 0:27]</span>: Es ist „weder das eine noch das andere“. Es hat Eigenschaften, die denen eines Teilchens ähneln, und andere, die denen einer Welle ähneln. Eine griffige Erklärung dafür gebe es im Moment nicht <span class="zeit">[Aufn. 0:27]</span>. Auch Licht zeige beide Seiten (Teilchen: photoelektrischer Effekt) <span class="zeit">[Aufn. 0:28]</span>.
>
> **Herkunft der Hervorhebung:** Dozent: an der Tafel mit rotem Rahmen umrandet (Abbildung [3.1](#abb-tafel-schroedinger)). Aufnahme <span class="zeit">[Aufn. 0:26]</span>: „Das Elektron ist ein klassisches Beispiel dafür, dass wir hier Welle-Teilchen-Dualismus vorfinden. Ganz wichtig, das muss man natürlich wissen.“ Ein rotes Kreuz ist im Foto nicht zu erkennen. Eigene Mitschrift: „Welle-Teilchen-Dualismus“ in Rot mit Kreuz im Kreis und dem Randvermerk, das Zeichen markiere Wichtiges.

> [!UNSICHER] Noch nicht sicher
> Der Dozent sagte, man müsse den Dualismus „natürlich wissen“. Das Transkript dieser Stelle ist lückenhaft (<span class="zeit">[Aufn. 0:26]</span> bis <span class="zeit">[Aufn. 0:27]</span>). Ich habe die Aussage deshalb wörtlich übernommen und keine eigene Formel in den violetten Kasten gesetzt. Die Gleichung, die den Dualismus beschreibt, ist die de-Broglie-Beziehung des vorigen Skripts; sie steht im nächsten Abschnitt als Ergänzung.

### 2.2 Die de-Broglie-Wellenlänge

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Jedem Teilchen mit Impuls $p$ ordnet man eine Wellenlänge zu (de Broglie, 1924):
>
> <a id="gl-debroglie"></a>
>
> $$
> \lambda = \frac{h}{p}
>
> \tag{2.1}
> $$
>
> Für Geschwindigkeiten weit unter der Lichtgeschwindigkeit ($v\ll c$) gilt $p=m\cdot v$ und damit $\lambda\approx h/(m\cdot v)$. Für große Geschwindigkeiten ist $p=\gamma\, m\, v$ mit dem Lorentzfaktor $\gamma$ einzusetzen.
>
> **Beispiel: das Elektron im Wasserstoffatom, $n=1$.** Nach dem Bohrschen Modell ist $v\approx2{,}19\cdot10^6\,\mathrm{m/s}$, das ist etwa ein Prozent der Lichtgeschwindigkeit. Mit $m=9{,}109\cdot10^{-31}\,\mathrm{kg}$ und $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$ folgt
>
> $$
> \lambda=\frac{h}{m\,v}\approx\frac{6{,}626\cdot10^{-34}}{9{,}109\cdot10^{-31}\cdot2{,}19\cdot10^{6}}\,\mathrm m\approx 3{,}32\cdot10^{-10}\,\mathrm m = 0{,}332\,\mathrm{nm}.
> $$
>
> Das ist genau der Umfang $2\pi a_0$ der ersten Bohrschen Bahn mit dem Bohrschen Radius $a_0=0{,}0529\,\mathrm{nm}$. Es passt also genau eine Wellenlänge auf die Bahn.

<a id="sec-kreisbahn"></a>

### 2.3 Stehende Wellen auf der Kreisbahn

Prof. Scharff verband den Dualismus mit der Bohrschen Bahn <span class="zeit">[Aufn. 0:14]</span>. Er zeigte eine Folie mit zwei Bildern (Abbildung [2.1](#abb-stehende-welle)): Die schwarze Kreislinie ist die Bohrsche Bahn, die rote Linie ist eine Welle, die sich auf dieser Bahn befindet <span class="zeit">[Aufn. 0:15]</span>.

<figure id="abb-stehende-welle">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_stehende_welle.jpg" alt="Folie: Eine Elektronenwelle auf einer Kreisbahn. Links (a) passen fünf Wellenlängen genau auf den Umfang, . Rechts (b) sind es , die Welle schließt si" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.1: Folie: Eine Elektronenwelle auf einer Kreisbahn. Links (a) passen fünf Wellenlängen genau auf den Umfang, $n=5$. Rechts (b) sind es $n=4\frac 12$, die Welle schließt sich nicht. Der Bildtext der Folie ist unten abgeschnitten. *Eigene Aufnahme in der Vorlesung, 9:25 Uhr.*

</figcaption>

</figure>

Seine Aussage <span class="zeit">[Aufn. 0:15]</span>: Immer wenn ein ganzzahliges Vielfaches der Wellenlänge auf den Umfang der Bahn passt, „läuft die Welle in sich selbst hinein“. Bei einer Zahl wie viereinhalb „klappt das nicht mehr“ <span class="zeit">[Aufn. 0:16]</span>.

> [!UNSICHER] Noch nicht sicher
> Im Transkript steht an dieser Stelle zuerst „Durchmesser“ und gleich danach „Umfang“ <span class="zeit">[Aufn. 0:15]</span>. Gemeint ist der Umfang, wie die Folie zeigt.

Prof. Scharff zog daraus den Schluss <span class="zeit">[Aufn. 0:23]</span>: Die Bohrschen Bahnen sind nur deshalb „gestuft“, weil nur dann eine stehende Welle möglich ist. Das Bohrsche Atommodell hatten wir dafür „ganz anders berechnet“, nämlich mit einem Postulat. Hier ergebe sich die Quantelung „aus der Existenz oder Nichtexistenz einer stehenden Welle“ <span class="zeit">[Aufn. 0:24]</span>. Dass beide Wege zum gleichen Ergebnis führen, sei ein Hinweis, dass an beiden etwas dran sei <span class="zeit">[Aufn. 0:24]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Rechnung.** Auf der Kreisbahn mit Radius $r$ muss der Umfang ein ganzes Vielfaches der Wellenlänge sein. Mit der de-Broglie-Beziehung folgt für $v\ll c$:
>
> <a id="gl-bohrbedingung"></a>
>
> $$
> 2\pi r = n\,\lambda = n\,\frac{h}{m\,v}
>   \quad\Longleftrightarrow\quad
>   m\,v\,r = n\,\frac{h}{2\pi}=n\,\hbar,\qquad n=1,2,3,\dots
>
> \tag{2.2}
> $$
>
> Das ist genau die Bohrsche Bedingung für den Drehimpuls $L=m\,v\,r$. Die Forderung, dass die Welle nach einem Umlauf wieder mit sich selbst zusammenpasst (die *Randbedingung*), erzwingt ganze Zahlen. Diese Zahl ist die Quantenzahl. So entsteht die Quantelung bei den gebundenen Zuständen, die hier behandelt werden (Elektron im Wasserstoffatom): aus einer Wellengleichung und Randbedingungen. Sie gilt nicht für jedes Problem. Ein freies Teilchen hat zum Beispiel jede Energie. Außerdem ist $m\,v\,r=n\hbar$ die Aussage des Bohrschen Modells mit festen Kreisbahnen. In der Quantenmechanik des Atoms ist der Betrag des Bahndrehimpulses $\sqrt{l(l+1)}\,\hbar$ mit $l\le n-1$, im Grundzustand also null und nicht $\hbar$. Das Bild der stehenden Welle erklärt das Prinzip der Quantelung, nicht die genauen Werte. Die gleiche Idee steckt in der Quantenzahl $m$ der Kugelflächenfunktionen (Abschnitt [5.4](#sec-phi-gleichung)).
>
>
> <figure>
>
> <img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-01.svg" alt="Eigene Zeichnung zur Folie. Die graue Linie ist die Bahn, die farbige Linie die Welle. Links geht die Welle nach einem Umlauf stetig in sich über. Rec" loading="lazy" />
>
> <figcaption>
>
> Abbildung 2.2: Eigene Zeichnung zur Folie. Die graue Linie ist die Bahn, die farbige Linie die Welle. Links geht die Welle nach einem Umlauf stetig in sich über. Rechts springt sie bei $0^\circ$ ($=360^\circ$).
>
> </figcaption>
>
> </figure>

<a id="sec-kundt"></a>

### 2.4 Exkurs: das Kundtsche Rohr

Der Dozent schob einen Exkurs ein, um stehende Wellen anschaulich zu machen <span class="zeit">[Aufn. 0:16]</span>. Er nannte es „einen der liebsten Versuche in der Wellenlehre“ und sagte, es gehöre „ungenau zum Thema“ <span class="zeit">[Aufn. 0:16]</span>. Der Dozent zeichnete das Rohr zuerst auf einem Tablet, das an die Wand projiziert wurde (Abbildung [2.4](#abb-ipad-kundt)), und später an die Tafel (Abbildung [2.3](#abb-tafel-kundt)). Meine Mitschrift enthält dieselbe Skizze.

<figure id="abb-tafel-kundt">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_kundt.jpg" alt="Tafelbild zum Kundtschen Rohr: das Rohr mit zwei Abschlüssen, die Stimmgabel und die Beschriftung „Lycopodium-Samen“. Das Foto ist unscharf. Eigene Au" style="width:70%" loading="lazy" />

<figcaption>

Abbildung 2.3: Tafelbild zum Kundtschen Rohr: das Rohr mit zwei Abschlüssen, die Stimmgabel und die Beschriftung „Lycopodium-Samen“. Das Foto ist unscharf. *Eigene Aufnahme in der Vorlesung, 9:36 Uhr.*

</figcaption>

</figure>

<figure id="abb-ipad-kundt">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/ipad_kundt.jpg" alt="Die an die Wand projizierte Zeichnung des Dozenten: das Rohr mit der roten stehenden Welle, die Stimmgabel und die Häufchen des Pulvers in den Schwing" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 2.4: Die an die Wand projizierte Zeichnung des Dozenten: das Rohr mit der roten stehenden Welle, die Stimmgabel und die Häufchen des Pulvers in den Schwingungsknoten. *Eigene Aufnahme in der Vorlesung, 9:32 Uhr.*

</figcaption>

</figure>

#### 2.4.1 Aufbau und Ablauf

Prof. Scharff beschrieb den Aufbau so <span class="zeit">[Aufn. 0:16]</span>:

- Eine Röhre ist auf der einen Seite verschlossen, auf der anderen Seite gibt es ein „verschiebbares Element“ mit Griff (einen Kolben). Man kann ihn hin und her schieben.

- Eine **Stimmgabel** erzeugt einen Ton mit bestimmter Frequenz und damit eine Schallwelle mit bestimmter Wellenlänge <span class="zeit">[Aufn. 0:18]</span>.

- In die Röhre kommt ein feines Pulver. Prof. Scharff nannte es „Lycopodium-Samen“ <span class="zeit">[Aufn. 0:18]</span>. Er sagte dazu, es sei „ganz feiner Staub“, der sich gut eigne <span class="zeit">[Aufn. 0:19]</span>.

Schallwellen sind **Druckwellen** <span class="zeit">[Aufn. 0:19]</span>. Man erhält Schwingungsbäuche und Schwingungsknoten. Prof. Scharff stellt den Abstand der beiden Abschlüsse so ein, dass er „genau dem ganzen Vielfachen einer Wellenlänge“ entspricht <span class="zeit">[Aufn. 0:20]</span>. Dann bildet sich eine **stehende Welle** <span class="zeit">[Aufn. 0:20]</span>. An den Schwingungsbäuchen wird das Pulver „weggewischt“, es sammelt sich in Häufchen an den Schwingungsknoten <span class="zeit">[Aufn. 0:21]</span>. Man kann so die Wellenlänge messen, indem man die Knoten zählt <span class="zeit">[Aufn. 0:23]</span>.

> [!ACHTUNG] Vorsicht
> **Botanisch falsch:** Das Pulver besteht aus *Sporen*, nicht aus Samen. Die Sporen stammen vom Keulen-Bärlapp (*Lycopodium clavatum*). Mehr dazu in Kapitel [10](#chap-baerlapp).

> [!UNSICHER] Noch nicht sicher
> Der Dozent sagte, der Abstand der Abschlüsse müsse ein ganzes Vielfaches der Wellenlänge sein. Für ein Rohr, das an beiden Enden geschlossen ist, gilt genauer: Er muss ein ganzes Vielfaches der *halben* Wellenlänge sein (siehe den Kasten „[Abstand der Knoten](#ref-kundt-knotenabstand)“ in diesem Abschnitt). Das Transkript ist an dieser Stelle lückenhaft, ich habe nur diese Abweichung festgehalten.

<figure id="abb-tikz-kundt">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-02.svg" alt="Eigene Zeichnung zum Kundtschen Rohr, nach Tafelbild und Skizze. Rot: Auslenkung der Luftteilchen (Hüllkurve der stehenden Welle). Blau: Häufchen des " loading="lazy" />

<figcaption>

Abbildung 2.5: Eigene Zeichnung zum Kundtschen Rohr, nach Tafelbild und Skizze. Rot: Auslenkung der Luftteilchen (Hüllkurve der stehenden Welle). Blau: Häufchen des Pulvers an den Bewegungsknoten. Der Abstand benachbarter Knoten ist $\lambda/2$.

</figcaption>

</figure>

#### 2.4.2 Physik der stehenden Schallwelle

<a id="ref-kundt-knotenabstand"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zwei Arten von Knoten.** Eine Schallwelle ist eine Längswelle: Die Luftteilchen schwingen längs der Röhre. Man kann sie auf zwei Arten beschreiben, mit der *Auslenkung* $\xi$ der Luftteilchen oder mit der *Druckabweichung* $p'$. Beide sind gegeneinander um eine Viertelwellenlänge verschoben:
>
> $$
> \xi(x,t)=\xi_0\,\sin(k x)\,\cos(\omega t),\qquad
>   p'(x,t)\propto-\frac{\partial\xi}{\partial x}\propto-\cos(k x)\,\cos(\omega t),
>   \qquad k=\frac{2\pi}{\lambda}.
> $$
>
> An den Stellen, an denen die Auslenkung null ist (*Bewegungsknoten*), ist die Druckschwankung am größten (*Druckbauch*). Dort sammelt sich das Pulver, denn dort bewegt sich die Luft nicht. An den Bewegungsbäuchen strömt die Luft hin und her und bläst das Pulver weg. Von den Wänden aus gesehen: An einer festen Wand kann die Luft nicht hineinschwingen, dort ist immer ein Bewegungsknoten und ein Druckbauch. Wenn Prof. Scharff von „Schwingungsknoten“ spricht, meint er die Bewegungsknoten.
>
> **Abstand der Knoten.** Zwei benachbarte Bewegungsknoten haben den Abstand $d=\lambda/2$, weil $\sin(kx)$ nach jeder halben Wellenlänge null wird. Mit der Frequenz $f$ der Stimmgabel folgt die Schallgeschwindigkeit
>
> <a id="gl-kundt-c"></a>
>
> $$
> c=\lambda\,f=2\,d\,f.
>
> \tag{2.3}
> $$
>
> **Beispiel:** Bei $f=1700\,\mathrm{Hz}$ und $c=343\,\mathrm{m/s}$ (Luft bei $20\,^\circ\mathrm C$) ist $\lambda=0{,}202\,\mathrm m$ und $d=10{,}1\,\mathrm{cm}$. Zählt man $N$ Häufchen über die Länge $L$, ist $d\approx L/(N-1)$.
>
> **Resonanzbedingung.** Eine stehende Welle bildet sich nur, wenn die Randbedingungen erfüllt sind:
>
>
> | Rohr | Bedingung | Länge |
> |:---|:---|:---|
> | beide Enden geschlossen (Bewegungsknoten) | $\sin(kL)=0$ | $L=n\,\dfrac{\lambda}{2}$,  $n=1,2,\dots$ |
> | ein Ende offen (Bewegungsbauch), ein Ende geschlossen | $\cos(kL)=0$ | $L=(2n-1)\,\dfrac{\lambda}{4}$ |
>
>
> Die Länge $L$ lässt sich über den Kolben so einstellen, dass die erste Bedingung für die Frequenz der Stimmgabel erfüllt ist. Dann ist das Rohr in Resonanz und die Häufchen sind scharf. Wo die Stirnfläche selbst schwingt, ist der Knoten nicht exakt an der Wand, sondern ein wenig versetzt (Endkorrektur). Auch die genaue Bewegung des Pulvers hängt von strömenden Grenzschichten an der Wand ab (*akustisches Strömen*), der Abstand der Häufchen ist trotzdem durch die Welle festgelegt.
>
> Das Rohr hat Kundt 1866 erfunden, um die Schallgeschwindigkeit in Gasen und festen Stäben zu messen \[K1\].

> [!ACHTUNG] Vorsicht
> Das Kundtsche Rohr **veranschaulicht die Quantelung durch Randbedingungen**, nicht mehr. Es ist kein Verfahren, um Atomorbitale zu bestimmen oder zu messen. Man misst mit ihm die Wellenlänge und die Geschwindigkeit von *Schall*. Prof. Scharff selbst sagt: „Genau so ist das hier natürlich auch“, wenn man in die Materie übersetzt <span class="zeit">[Aufn. 0:23]</span>. Gemeint ist: Auch bei der Elektronenwelle bestimmen die Randbedingungen, welche Wellen möglich sind.

|  | Elektron auf Kreisbahn | Schallwelle im Rohr | Elektron im Atom |
|:---|:---|:---|:---|
| Welle | $\psi\propto\mathrm{e}^{\mathrm{i}\,m\varphi}$ | $\xi\propto\sin(kx)$ | $\psi(r,\theta,\varphi)$ |
| Randbedingung | $\psi(\varphi+2\pi)=\psi(\varphi)$ | $\xi=0$ an festen Wänden | $\psi\to0$ für $r\to\infty$, eindeutig |
| Quantelung | ganze Zahl $n$ | ganze Zahl $n$ | $n,\,l,\,m$ |

<a id="chap-schroedinger"></a>

## 3 Die Schrödinger-Gleichung und die Wellenfunktion

<a id="sec-sg3d"></a>

### 3.1 Die dreidimensionale Schrödinger-Gleichung

Prof. Scharff erinnerte daran, dass wir die Schrödinger-Gleichung bisher nur „in dieser Form mit dem Hamilton-Operator“ hingeschrieben haben, und schrieb sie nun ausführlich auf <span class="zeit">[Aufn. 0:29]</span>. Das war Stoff der Vorlesung vom 4. Dezember, die ich nicht besucht habe.

<figure id="abb-tafel-schroedinger">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_schroedinger.jpg" alt="Die Tafel zur Schrödinger-Gleichung. Oben links Winkelanteile und Kundtsches Rohr. Unten links der Rahmen „Welle-Teilchen-Dualismus“ und die dreidimen" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 3.1: Die Tafel zur Schrödinger-Gleichung. Oben links Winkelanteile und Kundtsches Rohr. Unten links der Rahmen „Welle-Teilchen-Dualismus“ und die dreidimensionale Schrödinger-Gleichung, rechts der Rahmen mit der Bornschen Deutung. *Eigene Aufnahme in der Vorlesung, 9:47 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Dreidimensionale Schrödinger-Gleichung (Schreibweise der Tafel):**
>
> <a id="gl-sg3d"></a>
>
> $$
> \frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}+\frac{\partial^2\psi}{\partial z^2}
>   +\frac{8\pi^2 m}{h^2}\,(E-V)\,\psi=0
>
> \tag{3.1}
> $$
>
> Die Größen:
>
> - $x,\,y,\,z$: Raumkoordinaten,
>
> - $\psi$: Wellenfunktion,
>
> - $h$: Plancksche Konstante,
>
> - $m$: Teilchenmasse, hier die Elektronenmasse <span class="zeit">[Aufn. 0:32]</span>,
>
> - $E$: Gesamtenergie,
>
> - $V$: potenzielle Energie.
>
> **Herkunft der Hervorhebung:** Dozent: Aufnahme <span class="zeit">[Aufn. 0:29]</span>: „Das muss man jetzt unbedingt auswendig wissen, würde ich mal sagen.“ An der Tafel steht die Gleichung ohne Rahmen und ohne Kreuz (Abbildung [3.1](#abb-tafel-schroedinger)). Eigene Mitschrift: die Gleichung ist abgeschrieben, daneben der Vermerk „Tafelbild, dankbar“ mit Smiley. Eine eigene Markierung als wichtig trägt sie dort nicht.

#### Zusammenhang mit der modernen Schreibweise

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Mit dem reduzierten Planckschen Wirkungsquantum $\hbar=h/(2\pi)$ gilt $\dfrac{8\pi^2m}{h^2}=\dfrac{2m}{\hbar^2}$. Mit dem Laplace-Operator $\nabla^2=\dfrac{\partial^2}{\partial x^2}+\dfrac{\partial^2}{\partial y^2}+\dfrac{\partial^2}{\partial z^2}$ wird aus Gleichung [(3.1)](#gl-sg3d)
>
> <a id="gl-sg-stat"></a>
>
> $$
> \nabla^2\psi+\frac{2m}{\hbar^2}\,(E-V)\,\psi=0
>   \quad\Longleftrightarrow\quad
>   \underbrace{\left(-\frac{\hbar^2}{2m}\nabla^2+V\right)}_{\hat H}\psi=E\,\psi .
>
> \tag{3.2}
> $$
>
> Die rechte Form ist die Gleichung mit dem Hamilton-Operator $\hat H$, die Prof. Scharff aus der Vorlesung vom 4. Dezember meint: Der erste Summand ist die kinetische Energie, $V$ die potenzielle Energie. Die Gleichung heißt *zeitunabhängige* oder *stationäre* Schrödinger-Gleichung. Sie ist eine Eigenwertgleichung: Beim Wasserstoffatom gibt es für gebundene Zustände ($E<0$) nur für bestimmte Werte der Energie $E$ Lösungen $\psi$, die überall endlich und eindeutig sind und im Unendlichen verschwinden. Das ist wieder die Quantelung durch Randbedingungen. Sie gilt für dieses Problem der gebundenen Zustände und ist keine allgemeine Regel: Für $E>0$ (nicht gebundenes Elektron) gibt es Lösungen für jede Energie.
>
> **Zeitabhängige Gleichung.** Die allgemeine Gleichung lautet
>
> <a id="gl-sg-zeit"></a>
>
> $$
> \mathrm{i}\hbar\,\frac{\partial\Psi(\mathbf r,t)}{\partial t}=\hat H\,\Psi(\mathbf r,t).
>
> \tag{3.3}
> $$
>
> Ist $V$ nicht von der Zeit abhängig, trennt der Ansatz $\Psi(\mathbf r,t)=\psi(\mathbf r)\,\mathrm{e}^{-\mathrm{i}E t/\hbar}$ die Zeit ab und führt auf Gleichung [(3.2)](#gl-sg-stat). Der Zeitfaktor hat den Betrag eins, deshalb ist $\left|\Psi\right|^2=\left|\psi\right|^2$ zeitunabhängig. Darum haben die Orbitale eine feste Form.
>
> **Das Wasserstoffatom.** Hier ist $V$ die Coulomb-Energie des Elektrons im Feld des Kerns, $V(r)=-\dfrac{e^2}{4\pi\varepsilon_0\,r}$ mit dem Abstand $r$ vom Kern. Weil $V$ nur von $r$ abhängt, passen Kugelkoordinaten und der Produktansatz (Kapitel [4](#chap-koordinaten) und [5](#chap-separation)). Die erlaubten Energien sind $E_n=-\dfrac{m e^4}{8\varepsilon_0^2h^2}\dfrac1{n^2}$, genau wie im Bohrschen Modell.

<a id="sec-born"></a>

### 3.2 Die Bornsche Deutung der Wellenfunktion

Der Dozent kam zu „einer Kernaussage“, einer Interpretation der Wellenfunktion <span class="zeit">[Aufn. 0:33]</span>. Er sagte: Das sei „eine ganz wichtige Geschichte für uns Chemiker auf jeden Fall“. Die Physiker interessiere die Orbitalform weniger, für die Chemie sei sie wichtig, weil sich viele Eigenschaften aus der chemischen Bindung ableiten <span class="zeit">[Aufn. 0:37]</span>.

> [!WICHTIG] Besonders wichtig
> **Tafel:** „Hat die Wellenfunktion eines Teilchens an der Stelle $\mathbf r$ den Wert $\psi$, so ist die Wahrscheinlichkeit, das Teilchen in dem infinitesimalen Volumen $\mathrm{d}\tau=\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z$ anzutreffen, proportional zu $\left|\psi\right|^2\,\mathrm{d}\tau$.“
>
> <a id="gl-born"></a>
>
> $$
> \mathrm{d}P\;\propto\;\left|\psi(\mathbf r)\right|^2\,\mathrm{d}\tau,\qquad \mathrm{d}\tau=\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z
>
> \tag{3.4}
> $$
>
> Mit anderen Worten <span class="zeit">[Aufn. 0:35]</span>: $\left|\psi\right|^2$ sagt etwas über die *Aufenthaltswahrscheinlichkeit* des Elektrons. Je größer $\left|\psi\right|^2$ an einer Stelle ist, desto wahrscheinlicher ist das Elektron dort. Die Funktion wird „nie null“, die Wahrscheinlichkeit werde „nach außen hin immer geringer“ <span class="zeit">[Aufn. 0:36]</span>. Weil man den Betrag quadriert, sei das Ergebnis nie negativ <span class="zeit">[Aufn. 0:37]</span>.
>
> **Herkunft der Hervorhebung:** Dozent: an der Tafel mit rotem Rahmen umrandet (Abbildung [3.1](#abb-tafel-schroedinger)), kein Kreuz im Foto. Aufnahme <span class="zeit">[Aufn. 0:37]</span>: „Das ist eine ganz wichtige Geschichte für uns Chemiker auf jeden Fall.“ Eigene Mitschrift: roter Rahmen, Kreuz im Kreis und das Wort „Wichtig“ in Rot.

> [!ACHTUNG] Vorsicht
> Die Aussage „die Funktion wird nie null“ gilt für große Abstände: $\psi$ wird dort beliebig klein, aber nicht null. An den *Knotenflächen* (Kapitel [9](#chap-knoten)) ist $\psi$ genau null. Prof. Scharff hat das in der Vorlesung später gezeigt <span class="zeit">[Aufn. 1:05]</span>.

<a id="sec-wahrscheinlichkeit"></a>

### 3.3 Wahrscheinlichkeit, Dichte, Wellenfunktion: sauber getrennt

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Vier Begriffe werden oft vermischt. Sie haben verschiedene Einheiten und verschiedene Aufgaben.
>
>
> | Größe | Zeichen | Einheit | Bedeutung |
> |:---|:---|:---|:---|
> | Wellenfunktion | $\psi(\mathbf r)$, komplex oder reell | $\mathrm m^{-3/2}$ | Lösung der Schrödinger-Gleichung. Kann negativ sein. Selbst keine Wahrscheinlichkeit. |
> | Wahrscheinlichkeitsdichte | $\rho(\mathbf r)=\left\vert \psi\right\vert ^2$ | $\mathrm m^{-3}$ | Wahrscheinlichkeit je Volumen. Nie negativ. |
> | Wahrscheinlichkeit im Volumen $V$ | $P(V)=\int_V\left\vert \psi\right\vert ^2\,\mathrm{d}\tau$ | dimensionslos | Zahl zwischen 0 und 1. |
> | Radiale Verteilung | $D(r)=r^2R(r)^2$ | $\mathrm m^{-1}$ | Wahrscheinlichkeit je Abstand $r$, über alle Richtungen summiert. |
>
>
> **Normierung.** Das Elektron ist irgendwo. Deshalb fordert man für ein gebundenes Elektron $\int\left|\psi\right|^2\,\mathrm{d}\tau=1$ über den ganzen Raum. Das ist möglich, weil die Wellenfunktionen der gebundenen Zustände im Unendlichen genügend schnell abfallen. Die Streuzustände ($E>0$) mit ebenen Wellen lassen sich nicht auf $1$ normieren, sie werden anders behandelt (Wellenpakete, Normierung auf eine Delta-Funktion). Das Wasserstoffproblem dieses Skripts betrifft die gebundenen Zustände. Mit dieser Forderung wird aus „proportional“ in Gleichung [(3.4)](#gl-born) ein Gleichheitszeichen: $\mathrm{d}P=\left|\psi\right|^2\mathrm{d}\tau$. Eine Lösung der Schrödinger-Gleichung ist nur bis auf einen konstanten Faktor festgelegt, die Normierung legt den Faktor fest. Das ist die „Normierungskonstante“ $N$ der Winkelfunktionen (Abschnitt [7.1](#sec-winkelfunktionen)).
>
> **Beispiel: das 1s-Orbital.** Für den Grundzustand des Wasserstoffatoms ist $\psi_{1s}=\dfrac{\mathrm{e}^{-r/a_0}}{\sqrt{\pi a_0^3}}$ mit dem Bohrschen Radius $a_0=0{,}0529\,\mathrm{nm}$. Die Dichte $\rho=\left|\psi\right|^2$ ist am *Kern* ($r=0$) am größten und nimmt nach außen ab. Die Wahrscheinlichkeit, das Elektron in einer dünnen Kugelschale zwischen $r$ und $r+\mathrm{d}r$ zu finden, ist aber $D(r)\mathrm{d}r$ mit
>
> <a id="gl-radial1s"></a>
>
> $$
> D(r)=4\pi r^2\,\left|\psi_{1s}\right|^2=\frac{4\,r^2}{a_0^3}\,\mathrm{e}^{-2r/a_0}.
>
> \tag{3.5}
> $$
>
> Sie ist *nicht* am Kern am größten, denn dort ist das Volumen der Schale null. Sie hat ihr Maximum bei $r=a_0$, genau beim Radius der ersten Bohrschen Bahn. Der mittlere Abstand ist $\langle r\rangle=\tfrac32a_0$.

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-03.svg" alt="Eigene Zeichnung: radiale Verteilung des 1s-Orbitals. Die getönte Fläche bis ist 97 % der Gesamtfläche." loading="lazy" />

<figcaption>

Abbildung 3.2: Eigene Zeichnung: radiale Verteilung des 1s-Orbitals. Die getönte Fläche bis $r=3{,}49\,a_0$ ist 97 % der Gesamtfläche.

</figcaption>

</figure>

<a id="sec-97"></a>

### 3.4 Punktwolken und die 97-Prozent-Kontur

Prof. Scharff zeigte eine Punktwolke für das s-Orbital (Abbildung [3.3](#abb-punktwolke)). Die Punktdichte soll ein Maß der Aufenthaltswahrscheinlichkeit sein <span class="zeit">[Aufn. 0:48]</span>. Er betonte <span class="zeit">[Aufn. 0:49]</span>: Das sei „nicht ein Schwarm von Elektronen“, sondern „nur ein Elektron“. Innen, in Kernnähe, sind die Punkte dichter, nach außen immer weniger, und „an den Grenzen des Universums“ gehe die Wahrscheinlichkeit gegen null <span class="zeit">[Aufn. 0:49]</span>.

<figure id="abb-punktwolke">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_punktwolke.jpg" alt="Folie: Punktwolke eines s-Orbitals. Jeder Punkt ist ein möglicher Aufenthaltsort des einen Elektrons. Die Dichte der Punkte entspricht . Eigene Aufnah" style="width:70%" loading="lazy" />

<figcaption>

Abbildung 3.3: Folie: Punktwolke eines s-Orbitals. Jeder Punkt ist ein möglicher Aufenthaltsort des *einen* Elektrons. Die Dichte der Punkte entspricht $\left|\psi\right|^2$. *Eigene Aufnahme in der Vorlesung, 9:59 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Die Punktdichte im Bild entspricht der Aufenthaltswahrscheinlichkeit.** Viele Punkte dicht beieinander bedeuten einen Bereich, in dem das Elektron mit großer Wahrscheinlichkeit ist. Die Punkte sind Möglichkeiten, wo ein einzelnes Elektron angetroffen werden könnte, und nicht viele Elektronen <span class="zeit">[Aufn. 0:49]</span>.
>
> **Herkunft der Hervorhebung:** Dozent: ausdrückliche Aussage in der Aufnahme, <span class="zeit">[Aufn. 1:09]</span> bis <span class="zeit">[Aufn. 1:10]</span>. Das Transkript ist an dieser Stelle verstümmelt („Blutdichte“, „Aufpreiswahrscheinlichkeit“). Sinngemäß: „Die Punktdichte entspricht der Größe der Aufenthaltswahrscheinlichkeit“, dann „ich mach hier mal so ein rotes Kreuzchen dran. Das ist auch eine ganz fundamentale Geschichte, die man wissen muss.“ Kurz danach folgt die Mückenanalogie (Abschnitt [3.5](#sec-muecke)). Dass das Kreuz zur Punktdichte gehört, ist nur eine *mögliche* Zuordnung und kein gesicherter Vorlesungsinhalt (siehe den Kasten „[Zuordnung des roten Kreuzes](#ref-kreuz-zuordnung)“). Eigene Mitschrift: „Zum Nacharbeiten: bei 100 % verliert man die Kontur“. Das ist ein Arbeitsvermerk und keine Hervorhebung.

<a id="ref-kreuz-zuordnung"></a>

> [!UNSICHER] Noch nicht sicher
> **Zuordnung des roten Kreuzes bei <span class="zeit">[Aufn. 1:09]</span>.** Eine mögliche Zuordnung ist, dass das Kreuz zur Aussage über die Punktdichte gehört; kurz danach folgt die Mückenanalogie <span class="zeit">[Aufn. 1:10]</span>. Diese Zuordnung ist nicht gesichert. Ich habe sie an den Tafelbildern geprüft und kann sie nicht belegen:
>
> - Die Aussage zur Punktdichte steht auf keinem Tafelbild. Sie wurde nur gesprochen, an der Tafel stand dazu nichts, woran ein Kreuz hätte stehen können.
>
> - Es gibt kein Foto, das die Kästen der Knotenflächen vor <span class="zeit">[Aufn. 1:21]</span> zeigt. Das Foto von <span class="zeit">[Aufn. 1:21]</span> zeigt rote Kreuze in Kreisen an *beiden* Kästen.
>
> - Zu <span class="zeit">[Aufn. 1:09]</span> war nur der Kasten „innere Knotenflächen $\widehat=n-1$“ geschrieben <span class="zeit">[Aufn. 1:06]</span>, der Kasten „ebene Knotenflächen“ kam erst bei <span class="zeit">[Aufn. 1:14]</span>. Wenn das Kreuz an der Tafel entstand, kommt zu diesem Zeitpunkt nur der erste Kasten infrage.
>
> Offen bleibt daher, ob das Kreuz bei <span class="zeit">[Aufn. 1:09]</span> an der Tafel entstand, an welchem Kasten und ob es überhaupt zur Punktdichte gehört. Auch die Aussage „ganz fundamentale Geschichte, die man wissen muss“ gehört nach dem Wortlaut wahrscheinlich zur Punktdichte, ist aber wegen des verstümmelten Transkripts ebenfalls nicht gesichert. Beides ist deshalb getrennt dokumentiert.

#### Die Kontur und warum es keine Kontur bei 100 Prozent gibt

Prof. Scharff <span class="zeit">[Aufn. 0:49]</span>: Um ein Orbital mit einer Kontur zu beschreiben, müsse man sich auf einen bestimmten Prozentsatz der Aufenthaltswahrscheinlichkeit beschränken, zum Beispiel $97\,\%$. „Wenn Sie 100 % haben, haben Sie keine Kontur.“ Es sei unendlich weit, es brauche die Festlegung auf einen Prozentsatz <span class="zeit">[Aufn. 0:50]</span>. Beim Konstruieren des $d_{z^2}$-Orbitals sagte er das noch einmal <span class="zeit">[Aufn. 1:03]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Rechnung für das 1s-Orbital.** Die Wahrscheinlichkeit, das Elektron innerhalb einer Kugel mit Radius $R$ zu finden, ist
>
> <a id="gl-p97"></a>
>
> $$
> P(r<R)=\int_0^{R}D(r)\,\mathrm{d}r = 1-\mathrm{e}^{-2R/a_0}\left(1+\frac{2R}{a_0}+\frac{2R^2}{a_0^2}\right).
>
> \tag{3.6}
> $$
>
> Die Klammer ist für jedes endliche $R$ größer als eins, und $\mathrm{e}^{-2R/a_0}>0$. Darum ist $P(r<R)<1$ für *jedes* endliche $R$. Erst für $R\to\infty$ wird $P=1$. Eine Fläche, die 100 % umschließt, müsste im Unendlichen liegen und ist keine Kontur mehr. Die Zahlen:
>
>
> | $P(r<R)$               |  $90\,\%$ |  $97\,\%$ |  $99\,\%$ |
> |:-------------------------|------------:|------------:|------------:|
> | $R/a_0$                |  $2{,}66$ |  $3{,}49$ |  $4{,}20$ |
> | $R$ in $\mathrm{nm}$ | $0{,}141$ | $0{,}185$ | $0{,}222$ |
>
>
> Die Wahl von 90, 95, 97 oder 99 % ist Konvention. Die Größe des gezeichneten Orbitals hängt deshalb von dieser Wahl ab. Die *Form* bleibt gleich.
>
> **Vorsicht bei den Bildern.** Es gibt drei verschiedene Darstellungen, die oft vermischt werden:
>
> 1.  die Punktwolke oder Konturfläche von $\left|\psi\right|^2$ (hängt von der Wahl der 97 % ab, Abbildung [3.3](#abb-punktwolke)),
>
> 2.  das Konturdiagramm in einer Ebene mit Linien gleicher Dichte (Abbildung [9.3](#abb-kontur)),
>
> 3.  der Polarplot der Winkelfunktion allein (Kapitel [8](#chap-dz2)). Er hängt nicht von $r$ ab und ist *keine* 97-Prozent-Kontur.

<a id="sec-muecke"></a>

### 3.5 Die Mücke an der Straßenlaterne

Prof. Scharff brachte ein Bild, um sich die Aufenthaltswahrscheinlichkeit vorzustellen <span class="zeit">[Aufn. 1:10]</span>: Das Elektron sei so ähnlich wie eine Mücke, die nachts um eine Straßenlaterne fliegt, „immer so Pinguine“, also in einer unregelmäßigen Bewegung um den Kern, „nicht mehr Bohrsche Bahn, sondern einfach nur so“. Meine Mitschrift hat dazu den Vermerk „Analogie: Mücke, Straßenlaterne nachts“.

Prof. Scharff warnte *sofort* vor den Grenzen dieses Bildes <span class="zeit">[Aufn. 1:10]</span>:

- Es zeige sich hier „die Unzulässigkeit der Verheiratung des klassischen Modells“ mit dem quantenmechanischen: „Das ist irgendwie so nicht richtig.“

- Man könne so denken, „aber wir wissen nicht“, wie sich das Elektron um den Kern bewegt. Sicher bewege es sich nicht auf einer Kreisbahn <span class="zeit">[Aufn. 1:10]</span>.

- Die Quantenmechanik sage nur etwas über die Aufenthaltswahrscheinlichkeit. Welche Bewegung das Elektron tatsächlich ausführt, „wissen wir nicht“ <span class="zeit">[Aufn. 1:11]</span>. Die Vorstellung, dass es „da zackelt“, müsse nicht falsch sein, es gebe aber keine Beweise <span class="zeit">[Aufn. 1:11]</span>.

- Fazit <span class="zeit">[Aufn. 1:11]</span>: „Wir wissen nur über die Aufenthaltswahrscheinlichkeit durch das Psi-Quadrat, den Betrag.“

> [!ACHTUNG] Vorsicht
> **Grenzen der Analogie.** Eine Mücke hat zu jedem Zeitpunkt einen Ort und fliegt auf einer *klassischen Bahn*. Die Wahrscheinlichkeitsverteilung beschreibt nur unser Unwissen über die Bahn. Die Wellenfunktion des Elektrons ist etwas anderes: Sie beschreibt keine unbekannte Bahn des Elektrons, und das Elektron hat im Orbital keinen scharfen Ort, den wir nur nicht kennen. Man kann die Mücke fotografieren und so die Bahn nachträglich kennen. Beim Elektron gibt es zwischen den Messungen keine solche Bahn. Die Analogie darf also nur dazu dienen, „wo ist mehr Dichte“ zu verstehen, und nicht, wie sich ein Elektron bewegt.

<a id="chap-koordinaten"></a>

## 4 Exkurs: Polar- und Kugelkoordinaten

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Dieses Kapitel ist ein mathematischer Exkurs. Er stand nicht in der Vorlesung. Der Dozent benutzte aber Polarkoordinaten beim Zeichnen des $d_{z^2}$-Orbitals („das ist die Länge dieses Strahls, Sie erinnern sich an die Polarformeln“, <span class="zeit">[Aufn. 0:58]</span>), und die Orbitale sind in Kugelkoordinaten geschrieben (Winkel $\Theta$ und $\Phi$ auf der Tafel). Das Kapitel gibt die Mathematik dahinter, so wie ich sie als Student der Technischen Physik zum Verstehen brauche. Die Rechnungen sind mit einem Computeralgebrasystem nachgeprüft.

### 4.1 Polarkoordinaten in der Ebene

Ein Punkt in der Ebene lässt sich auf zwei Arten angeben: durch seine kartesischen Koordinaten $(x,y)$ oder durch den *Abstand* $r$ vom Ursprung und den *Winkel* $\varphi$ zur $x$-Achse.

<a id="gl-polar"></a>

$$
x=r\cos\varphi,\qquad y=r\sin\varphi
  \qquad\Longleftrightarrow\qquad
  r=\sqrt{x^2+y^2},\qquad \varphi=\operatorname{atan2}(y,x)
  
\tag{4.1}
$$

Der Winkelbereich ist $r\ge0$ und $0\le\varphi<2\pi$. Der Winkel $\varphi$ wird im Bogenmaß gemessen (ein Vollkreis ist $2\pi$, also $360^\circ$). Die Umkehrung mit $\arctan(y/x)$ allein ist mehrdeutig, weil sie die Vorzeichen von $x$ und $y$ vergisst. Deshalb nimmt man $\operatorname{atan2}$, das den richtigen Quadranten liefert.

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-04.svg" alt="Polarkoordinaten in der Ebene (eigene Zeichnung)." loading="lazy" />

<figcaption>

Abbildung 4.1: Polarkoordinaten in der Ebene (eigene Zeichnung).

</figcaption>

</figure>

**Flächenelement.** Beim Wechsel der Koordinaten ändert sich das Flächenstück. Ein kleines Stück zwischen $r$ und $r+\mathrm{d}r$ und zwischen $\varphi$ und $\varphi+\mathrm{d}\varphi$ ist fast ein Rechteck mit den Seiten $\mathrm{d}r$ und $r\,\mathrm{d}\varphi$ (Bogenlänge). Es ist also

<a id="gl-da"></a>

$$
\mathrm{d}A=\mathrm{d}x\,\mathrm{d}y=r\,\mathrm{d}r\,\mathrm{d}\varphi .
  
\tag{4.2}
$$

**Probe:** Fläche eines Kreises mit Radius $R$: $\displaystyle\int_0^{2\pi}\!\!\int_0^R r\,\mathrm{d}r\,\mathrm{d}\varphi=2\pi\cdot\frac{R^2}{2}=\pi R^2$.

**Polardiagramm einer Funktion.** Die Vorlesung zeichnet eine Funktion $r=f(\theta)$ ein: Zu jedem Winkel wird ein Strahl der Länge $f(\theta)$ gezeichnet. Das heißt Polardiagramm oder Polarplot. Mit diesem Handwerkszeug entsteht die Form der Orbitale (Kapitel [8](#chap-dz2)).

### 4.2 Kugelkoordinaten im Raum

Im Raum gibt man einen Punkt durch den Abstand $r$ vom Ursprung, den *Polarwinkel* $\theta$ (gemessen von der $z$-Achse) und den *Azimutwinkel* $\varphi$ (gemessen in der $xy$-Ebene von der $x$-Achse) an.

<a id="gl-kugel"></a>

$$
x=r\sin\theta\cos\varphi,\qquad y=r\sin\theta\sin\varphi,\qquad z=r\cos\theta
  
\tag{4.3}
$$

<a id="gl-kugel-rueck"></a>

$$
r=\sqrt{x^2+y^2+z^2},\qquad \theta=\arccos\frac zr,\qquad \varphi=\operatorname{atan2}(y,x)
  
\tag{4.4}
$$

**Winkelbereiche:**

$$
r\ge0,\qquad 0\le\theta\le\pi\;(0^\circ\text{ bis }180^\circ),\qquad 0\le\varphi<2\pi\;(0^\circ\text{ bis }360^\circ).
$$

Warum läuft $\theta$ nur bis $\pi$ und $\varphi$ bis $2\pi$? Mit $\theta$ von $0$ bis $\pi$ geht man vom Nordpol zum Südpol, mit $\varphi$ von $0$ bis $2\pi$ einmal um die $z$-Achse herum. Das reicht, um jeden Punkt genau einmal zu erreichen (außer auf der $z$-Achse und im Ursprung, wo die Winkel nicht eindeutig sind).

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-05.svg" alt="Kugelkoordinaten des Punktes (eigene Zeichnung, schiefe Projektion). ist der Winkel zur -Achse, der Winkel der Projektion von in die -Ebene zur -Achse" loading="lazy" />

<figcaption>

Abbildung 4.2: Kugelkoordinaten $(r,\theta,\varphi)$ des Punktes $P$ (eigene Zeichnung, schiefe Projektion). $\theta$ ist der Winkel zur $z$-Achse, $\varphi$ der Winkel der Projektion von $P$ in die $xy$-Ebene zur $x$-Achse. Die Winkel sind nur skizziert, die Projektion verzerrt sie.

</figcaption>

</figure>

> [!ACHTUNG] Vorsicht
> In der Mathematik werden $\theta$ und $\varphi$ manchmal vertauscht. In der Physik und Chemie ist die Schreibweise von Gleichung [(4.3)](#gl-kugel) üblich: $\theta$ von der $z$-Achse aus, $\varphi$ in der $xy$-Ebene. Auf der Tafel gilt dieselbe Schreibweise: Das $p_z$-Orbital hat den Winkelanteil $\cos\Theta$ und das $p_x$-Orbital $\sin\Theta\cos\Phi$ (Abbildung [7.1](#abb-tafel-winkel)).

### 4.3 Die Jacobi-Determinante und das Volumenelement

Beim Wechsel der Koordinaten ändert sich das Volumenstück. Der Umrechnungsfaktor ist der Betrag der *Jacobi-Determinante* der Abbildung $(r,\theta,\varphi)\mapsto(x,y,z)$:

$$
J=\det\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}
  =\begin{vmatrix}
    \sin\theta\cos\varphi & r\cos\theta\cos\varphi & -r\sin\theta\sin\varphi\\
    \sin\theta\sin\varphi & r\cos\theta\sin\varphi & \phantom{-}r\sin\theta\cos\varphi\\
    \cos\theta & -r\sin\theta & 0
  \end{vmatrix}.
$$

Entwickelt man die Determinante nach der dritten Zeile und fasst $\sin^2\varphi+\cos^2\varphi=1$ zusammen, ergibt sich

<a id="gl-dtau"></a>

$$
J=r^2\sin\theta,\qquad \mathrm{d}\tau=\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z=r^2\sin\theta\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}\varphi .
  
\tag{4.5}
$$

**Bedeutung der Faktoren.** Das Volumenstück ist fast ein Quader mit den Kantenlängen $\mathrm{d}r$ (radial), $r\,\mathrm{d}\theta$ (Längenkreis, Bogen) und $r\sin\theta\,\mathrm{d}\varphi$ (Breitenkreis, Bogen). Der Faktor $\sin\theta$ kommt daher, dass die Breitenkreise zu den Polen hin kleiner werden: Der Breitenkreis hat den Radius $r\sin\theta$.

**Probe:** Volumen einer Kugel:

$$
\int_0^{2\pi}\!\!\mathrm{d}\varphi\int_0^{\pi}\!\sin\theta\,\mathrm{d}\theta\int_0^R r^2\,\mathrm{d}r=2\pi\cdot2\cdot\frac{R^3}{3}=\frac43\pi R^3 .
$$

**Verbindung zur Chemie:** Mit Gleichung [(4.5)](#gl-dtau) wird die Bornsche Wahrscheinlichkeit (Gleichung [(3.4)](#gl-born)) zu $\mathrm{d}P=\left|\psi\right|^2\,r^2\sin\theta\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}\varphi$. Der Faktor $r^2$ erklärt, warum die radiale Verteilung (Gleichung [(3.5)](#gl-radial1s)) nicht am Kern am größten ist.

### 4.4 Der Laplace-Operator in Kugelkoordinaten

Die Schrödinger-Gleichung [(3.2)](#gl-sg-stat) enthält den Laplace-Operator $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$. In Kugelkoordinaten lautet er

<a id="gl-laplace-kugel"></a>

$$
\nabla^2=\frac1{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial}{\partial r}\right)
  +\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial}{\partial\theta}\right)
  +\frac1{r^2\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}.
  
\tag{4.6}
$$

Man kürzt die beiden letzten Terme mit dem *Winkelanteil* zusammen:

<a id="gl-lambda"></a>

$$
\nabla^2=\frac1{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial}{\partial r}\right)-\frac{\hat\Lambda^2}{r^2},\qquad
  \hat\Lambda^2=-\left[\frac1{\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial}{\partial\theta}\right)+\frac1{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\right].
  
\tag{4.7}
$$

Der Operator $\hat\Lambda^2$ hängt nur von den Winkeln ab (er ist das Quadrat des Drehimpulsoperators geteilt durch $\hbar^2$). Das ist der Schlüssel zur Separation im nächsten Kapitel.

> [!MERKE] Merke
> **Eigene Empfehlung.** Merke die drei Dinge, die die Kapitel [5](#chap-separation) bis [8](#chap-dz2) brauchen: (1) $x=r\sin\theta\cos\varphi$, $y=r\sin\theta\sin\varphi$, $z=r\cos\theta$. (2) $\mathrm{d}\tau=r^2\sin\theta\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}\varphi$. (3) Der Laplace-Operator zerfällt in einen radialen Teil und einen Winkelteil.

<a id="chap-separation"></a>

## 5 Der Produktansatz: Radialteil und Winkelteil

<a id="sec-produktansatz"></a>

### 5.1 Was an der Tafel stand

Prof. Scharff wiederholte <span class="zeit">[Aufn. 0:05]</span>, wie die Lösung der Schrödinger-Gleichung für das Atom aufgebaut ist: Sie zerfällt in einen *Radialteil* und einen *Winkelteil*. Das Foto zeigt die beiden Zeilen, die er dazu anschrieb (Abbildung [5.1](#abb-tafel-radius)).

<figure id="abb-tafel-radius">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_radius.jpg" alt="Die Tafelanschrift zum Produktansatz. Erste Zeile: „ Abstand des Elektrons vom Kernmittelpunkt“. Zweite Zeile: „ winkelabhängiger Anteil (trigonometri" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 5.1: Die Tafelanschrift zum Produktansatz. Erste Zeile: „$R(r)=$ Abstand des Elektrons vom Kernmittelpunkt“. Zweite Zeile: „$\Theta(\theta)-\Phi(\varphi)=$ winkelabhängiger Anteil (trigonometrische Funktionen)“. *Eigene Aufnahme in der Vorlesung, 9:54; die Zeilen wurden um <span class="zeit">[Aufn. 0:05]</span> bis <span class="zeit">[Aufn. 0:07]</span> angeschrieben Uhr.*

</figcaption>

</figure>

Wörtlich im Transkript <span class="zeit">[Aufn. 0:05]</span> bis <span class="zeit">[Aufn. 0:07]</span>: „Außerdem ist $R(r)$ der Abstand des Elektrons vom Kernmittelpunkt“, dann „den Winkelanteil, und das ist eben groß Theta von klein Theta minus groß Phi von klein Phi“. Der Dozent erklärt: Der winkelabhängige Anteil bestimmt die *Form*, das $R$ bestimmt nur die *Größe*, und die Größe gehört zur Hauptquantenzahl <span class="zeit">[Aufn. 0:07]</span>. Meine Mitschrift enthält beide Zeilen in derselben Schreibweise und mit dem Vermerk „Wdh: Zusammenhang Radialteil, Orbitalteil“.

> [!ACHTUNG] Vorsicht
> **Beide Zeilen sind in dieser Form nicht korrekt.**
>
> 1.  Der *Abstand* des Elektrons vom Kern ist die Koordinate $r$. $R(r)$ ist die *Radialfunktion*: eine Funktion, die jedem Abstand $r$ einen Funktionswert zuordnet. Sie ist kein Abstand.
>
> 2.  Zwischen $\Theta(\theta)$ und $\Phi(\varphi)$ gehört ein *Produkt*, kein Minus. Auf dem Foto und im Transkript steht ein Minuszeichen.

> [!UNSICHER] Noch nicht sicher
> Ob der Dozent an der Tafel nur einen Bindestrich schreiben wollte und „und“ meinte, kann ich nicht belegen. Das Foto zeigt ein Minuszeichen, das Transkript sagt „minus“. Ich dokumentiere daher beides so, wie es dasteht. Die Fotos von <span class="zeit">[Aufn. 0:08]</span> bis <span class="zeit">[Aufn. 0:44]</span> zeigen die Zeile unverändert. Die Frage, was gemeint war, kann nur der Dozent klären.

### 5.2 Der korrekte Produktansatz

Die Wellenfunktion des Elektrons im Wasserstoffatom hängt von den drei Kugelkoordinaten $r$, $\theta$, $\varphi$ ab (Kapitel [4](#chap-koordinaten)). Man sucht sie als *Produkt* von drei Funktionen, die jeweils nur von einer Koordinate abhängen:

<a id="gl-produkt"></a>

$$
\psi(r,\theta,\varphi)=R(r)\cdot\Theta(\theta)\cdot\Phi(\varphi).
  
\tag{5.1}
$$

Fasst man die beiden Winkelfunktionen zusammen und trägt die Quantenzahlen ein, ist das

<a id="gl-produkt-nlm"></a>

$$
\psi_{n\,l\,m}(r,\theta,\varphi)=R_{n\,l}(r)\cdot Y_l^m(\theta,\varphi),\qquad
  Y_l^m(\theta,\varphi)=\Theta_l^m(\theta)\cdot\Phi_m(\varphi).
  
\tag{5.2}
$$

Dabei ist $R_{nl}(r)$ der **Radialteil** und $Y_l^m$ der **Winkelteil** (Kugelflächenfunktion). Der Radialteil legt fest, *wie sich die Wellenfunktion mit dem Abstand vom Kern ändert*. Dadurch ist die *Größe* des Orbitals bestimmt. Der Winkelteil legt fest, *wie sie sich mit der Richtung ändert*, und damit die *Form* und die Ausrichtung. Das ist der Satz Prof. Scharffs, nur mit den richtigen Namen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Warum ein Produkt, und warum keine Differenz?** Die Idee des Produktansatzes ist, dass sich die Schrödinger-Gleichung in drei getrennte Gleichungen zerlegen lässt. Das funktioniert nur beim Produkt: Setzt man Gleichung [(5.1)](#gl-produkt) in die Schrödinger-Gleichung ein, teilt durch $R\,\Theta\,\Phi$ und sortiert, steht links ein Ausdruck, der nur von $r$ abhängt, rechts einer, der nur von $\theta$ und $\varphi$ abhängt. Beide müssen gleich einer Konstanten sein, sonst könnte man $r$ ändern, ohne dass sich die rechte Seite ändert. Bei einer Summe oder Differenz lassen sich die Variablen nicht auf diese Weise trennen. Die folgende Probe zeigt es an einem Beispiel.
>
> **Probe an einem Beispiel.** Das $p_x$-Orbital hat den Winkelanteil $\sin\theta\cos\varphi$ (Tafel). Das ist ein Produkt. Mit dem Winkelanteil $\hat\Lambda^2$ aus Gleichung [(4.7)](#gl-lambda) gilt $\hat\Lambda^2(\sin\theta\cos\varphi)=2\,\sin\theta\cos\varphi$: Es ist eine Eigenfunktion mit dem Eigenwert $l(l+1)=2$ für $l=1$. Die *Differenz* $\sin\theta-\cos\varphi$ ist dagegen keine Eigenfunktion von $\hat\Lambda^2$. Sie liefert Terme wie $\cos\varphi/\sin^2\theta$, die sich nicht auf ein Vielfaches der Ausgangsfunktion zurückführen lassen. Eine Differenz kann also kein Winkelanteil einer Lösung sein.

<a id="sec-separation"></a>

### 5.3 Die Separation der Schrödinger-Gleichung

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Dieser Abschnitt geht über die Chemievorlesung hinaus. Er zeigt, wo die Quantenzahlen herkommen.
>
> **Ausgangspunkt.** Gleichung [(3.2)](#gl-sg-stat) mit $V=V(r)$ in Kugelkoordinaten (Gleichung [(4.6)](#gl-laplace-kugel)), mit der reduzierten Masse $\mu$ des Elektrons:
>
> $$
> \frac1{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial\psi}{\partial r}\right)-\frac{\hat\Lambda^2\psi}{r^2}+\frac{2\mu}{\hbar^2}\bigl(E-V(r)\bigr)\psi=0 .
> $$
>
> Setzt man $\psi=R(r)\,Y(\theta,\varphi)$ ein, multipliziert mit $r^2/(R\,Y)$ und sortiert, erhält man
>
> $$
> \underbrace{\frac{1}{R}\frac{\mathrm{d}}{\mathrm{d}r}\!\left(r^2\frac{\mathrm{d}R}{\mathrm{d}r}\right)+\frac{2\mu r^2}{\hbar^2}\bigl(E-V(r)\bigr)}_{\text{hängt nur von }r\text{ ab}}
>   \;=\;
>   \underbrace{\frac{\hat\Lambda^2Y}{Y}}_{\text{hängt nur von }\theta,\varphi\text{ ab}} .
> $$
>
> Beide Seiten sind gleich einer Konstanten, die man $l(l+1)$ nennt. Das liefert zwei Gleichungen:
>
> <a id="gl-winkel-gl"></a>
>
> <a id="gl-radial-gl"></a>
>
> $$
> \begin{align*}
>   \hat\Lambda^2\,Y(\theta,\varphi)&=l(l+1)\,Y(\theta,\varphi), \tag{5.3}\\
>   -\frac{\hbar^2}{2\mu}\frac1{r^2}\frac{\mathrm{d}}{\mathrm{d}r}\!\left(r^2\frac{\mathrm{d}R}{\mathrm{d}r}\right)+\left[\frac{\hbar^2\,l(l+1)}{2\mu\,r^2}+V(r)\right]R&=E\,R. 
> \tag{5.4}\end{align*}
> $$
>
> Die Winkelgleichung hat mit $V$ nichts mehr zu tun: Ihre Lösungen sind für *jedes* Zentralpotenzial dieselben. Deshalb sehen alle s-, p- und d-Orbitale in jedem Atom gleich aus. Die Radialgleichung enthält das Potenzial und die Drehimpulsbarriere $\hbar^2l(l+1)/(2\mu r^2)$.
>
> **Aufspaltung der Winkelgleichung.** Mit $Y=\Theta(\theta)\,\Phi(\varphi)$ trennt man nochmals und führt die Konstante $m^2$ ein:
>
> <a id="gl-phi-gl"></a>
>
> <a id="gl-theta-gl"></a>
>
> $$
> \begin{align*}
>   \frac{\mathrm{d}^2\Phi}{\mathrm{d}\varphi^2}&=-m^2\,\Phi, \tag{5.5}\\
>   \frac1{\sin\theta}\frac{\mathrm{d}}{\mathrm{d}\theta}\!\left(\sin\theta\frac{\mathrm{d}\Theta}{\mathrm{d}\theta}\right)+\left[l(l+1)-\frac{m^2}{\sin^2\theta}\right]\Theta&=0. 
> \tag{5.6}\end{align*}
> $$

<a id="sec-phi-gleichung"></a>

### 5.4 Woher die Quantenzahlen kommen

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Die Magnetquantenzahl $m$ aus der Eindeutigkeit.** Gleichung [(5.5)](#gl-phi-gl) hat die Lösungen $\Phi_m(\varphi)=\dfrac{1}{\sqrt{2\pi}}\mathrm{e}^{\mathrm{i}m\varphi}$. Die Wellenfunktion muss nach einem vollen Umlauf um die $z$-Achse wieder dieselbe sein: $\Phi(\varphi+2\pi)=\Phi(\varphi)$. Das gelingt nur für ganze Zahlen $m=0,\pm1,\pm2,\dots$ Das ist genau die Bedingung der stehenden Welle auf der Kreisbahn aus Abschnitt [2.3](#sec-kreisbahn): Es muss eine ganze Zahl von Wellenlängen auf den Umfang passen.
>
> **Die Nebenquantenzahl $l$ aus der Endlichkeit.** Gleichung [(5.6)](#gl-theta-gl) hat nur dann Lösungen, die auf der ganzen Kugel (also auch an den Polen $\theta=0$ und $\theta=\pi$) endlich bleiben, wenn $l=0,1,2,\dots$ eine ganze Zahl ist und $\left|m\right|\le l$ gilt. Die Lösungen sind die zugeordneten Legendre-Funktionen $P_l^{\left|m\right|}(\cos\theta)$. Zusammen mit $\Phi_m$ ergeben sie die **Kugelflächenfunktionen** $Y_l^m(\theta,\varphi)$. Es gibt zu jedem $l$ genau $2l+1$ Werte von $m$ (Abschnitt [6.1](#sec-quanten-regeln)).
>
> **Die Hauptquantenzahl $n$ aus der Radialgleichung.** Die Radialgleichung [(5.4)](#gl-radial-gl) hat für das Coulomb-Potenzial bei gebundenen Zuständen ($E<0$) nur dann normierbare Lösungen (die im Unendlichen auf null abfallen), wenn die Energie die Werte $E_n=-\dfrac{\mu e^4}{8\varepsilon_0^2h^2n^2}$ hat und $n\ge l+1$ gilt, also $l\le n-1$. Für $E>0$ gibt es Lösungen zu jeder Energie, sie sind aber nicht normierbar (Streuzustände). Die Lösungen sind $R_{nl}(r)\propto\rho^l\,\mathrm{e}^{-\rho/2}\,L^{2l+1}_{n-l-1}(\rho)$ mit $\rho=\dfrac{2r}{n\,a_0}$ und einem Laguerre-Polynom vom Grad $n-l-1$. Dieser Grad ist die Zahl der Nullstellen des Radialteils (Abschnitt [9.3](#sec-knotenzahl)).

Die Tabelle fasst die Lösungen für Wasserstoff in atomaren Einheiten zusammen ($a_0=1$, $r$ in Einheiten von $a_0$). Die Funktionen sind so normiert, dass $\int_0^\infty R_{nl}^2\,r^2\,\mathrm{d}r=1$ gilt. Ich habe die Normierung und die Radialgleichung [(5.4)](#gl-radial-gl) für alle sechs Funktionen mit einem Computeralgebrasystem nachgeprüft.

| Orbital | $n$, $l$ | $R_{nl}(r)$ | Energie $E_n$ |
|:---|:---|:---|:---|
| 1s | $1,\,0$ | $2\,\mathrm{e}^{-r}$ | $-\tfrac12$ |
| 2s | $2,\,0$ | $\dfrac1{2\sqrt2}\,(2-r)\,\mathrm{e}^{-r/2}$ | $-\tfrac18$ |
| 2p | $2,\,1$ | $\dfrac1{2\sqrt6}\,r\,\mathrm{e}^{-r/2}$ | $-\tfrac18$ |
| 3s | $3,\,0$ | $\dfrac2{81\sqrt3}\,(27-18r+2r^2)\,\mathrm{e}^{-r/3}$ | $-\tfrac1{18}$ |
| 3p | $3,\,1$ | $\dfrac8{27\sqrt6}\,\left(1-\dfrac r6\right)r\,\mathrm{e}^{-r/3}$ | $-\tfrac1{18}$ |
| 3d | $3,\,2$ | $\dfrac4{81\sqrt{30}}\,r^2\,\mathrm{e}^{-r/3}$ | $-\tfrac1{18}$ |

Die Energie in der letzten Spalte ist in Hartree angegeben. Ein Hartree sind $27{,}211\,\mathrm{eV}$. Für $n=1$ ergibt sich $-13{,}6\,\mathrm{eV}$. Die Energie hängt beim Wasserstoff nur von $n$ ab, nicht von $l$ und $m$. In einem Mehrelektronenatom gilt das nicht mehr.

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-06.svg" alt="Eigene Zeichnung: Radialteil der s-Orbitale von Wasserstoff, in Einheiten des Bohrschen Radius. Alle Kurven sind bei auf den Wert eins normiert, damit" loading="lazy" />

<figcaption>

Abbildung 5.2: Eigene Zeichnung: Radialteil der s-Orbitale von Wasserstoff, in Einheiten des Bohrschen Radius. Alle Kurven sind bei $r=0$ auf den Wert eins normiert, damit die Nulldurchgänge (Knoten) gut zu sehen sind. Die Höhen der echten Funktionen sind verschieden (Tabelle).

</figcaption>

</figure>

### 5.5 Was bestimmt was

| Teil | Funktion | legt fest | Quantenzahl |
|:---|:---|:---|:---|
| Radialteil | $R_{nl}(r)$ | Größe, radiale Knoten | $n$ (und $l$) |
| Polarwinkelteil | $\Theta_l^{\left\vert m\right\vert }(\theta)$ | Form in $\theta$-Richtung | $l$, $\left\vert m\right\vert $ |
| Azimutteil | $\Phi_m(\varphi)=\mathrm{e}^{\mathrm{i}m\varphi}$ | Form in $\varphi$-Richtung, Ausrichtung | $m$ |

Die auf der Tafel gezeigten Winkelfunktionen sind genau die Funktionen $Y_l^m$ für $l=1$ und $l=2$ in der *reellen* Form. Sie stehen in Kapitel [7](#chap-formen).

<a id="chap-quantenzahlen"></a>

## 6 Die Quantenzahlen

Prof. Scharff schrieb die Quantenzahlen „nochmal ganz eindeutig“ an, „weil das eben auch große Wichtigkeit hat“ <span class="zeit">[Aufn. 0:38]</span>. Die Tafel zeigt zunächst eine Tabelle mit den Spalten $n$, $l$, $m$ (Abbildung [6.1](#abb-tafel-gesamt)) und später die Fortsetzung für $n=3$ (Abbildung [6.2](#abb-tafel-n3)).

<figure id="abb-tafel-gesamt">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_gesamt.jpg" alt="Die Tafel um [Aufn. 0:44]: oben die Winkelfunktionen und das Kundtsche Rohr, unten die dreidimensionale Schrödinger-Gleichung, die Tabelle „Quantenzah" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 6.1: Die Tafel um <span class="zeit">[Aufn. 0:44]</span>: oben die Winkelfunktionen und das Kundtsche Rohr, unten die dreidimensionale Schrödinger-Gleichung, die Tabelle „Quantenzahlen“ (bis $n=2$, $l=1$) und rechts die Erklärung der drei Zahlen. *Eigene Aufnahme in der Vorlesung, 9:54 Uhr.*

</figcaption>

</figure>

<figure id="abb-tafel-n3">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_quantenzahlen_n3.jpg" alt="Fortsetzung der Tabelle für mit und den Werten von . Eigene Aufnahme in der Vorlesung, 9:57 Uhr." style="width:80%" loading="lazy" />

<figcaption>

Abbildung 6.2: Fortsetzung der Tabelle für $n=3$ mit $l=0,1,2$ und den Werten von $m$. *Eigene Aufnahme in der Vorlesung, 9:57 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Tafel:**
>
>
> | $n$ | $l$ |           $m$           |
> |:-----:|:-----:|:-------------------------:|
> |   1   |   0   |             0             |
> |   2   |   0   |             0             |
> |   2   |   1   |      $-1,\;0,\;+1$      |
> |   3   |   0   |             0             |
> |   3   |   1   |      $-1,\;0,\;+1$      |
> |   3   |   2   | $-2,\,-1,\;0,\;+1,\,+2$ |
>
>
> - $n$ = **Hauptquantenzahl** (Größe, Anzahl der Knotenflächen),
>
> - $l$ = **Nebenquantenzahl** (Orbitalsymmetrie),
>
> - $m$ = **Magnetquantenzahl** (Orbitalausrichtung).
>
> **Herkunft der Hervorhebung:** Dozent: Aufnahme <span class="zeit">[Aufn. 0:47]</span>: „Diese Quantenzahlen-Geschichte, die müssten Sie schon auch wissen. Ja, das ist schon eine wichtige Geschichte.“ An der Tafel ist die Tabelle ohne Rahmen und ohne Kreuz (Abbildung [6.1](#abb-tafel-gesamt)). Eigene Mitschrift: die Tabelle mit schwarzem Kreuz im Kreis, in der Zeile $n=2$, $l=1$ die Werte $-1,0,+1$ gelb markiert.

> [!ACHTUNG] Vorsicht
> Die Klammer „Anzahl der Knotenflächen“ hinter $n$ stimmt so nicht. Die *Gesamtzahl* der Knotenflächen ist $n-1$, die der radialen Knoten $n-l-1$ (Kapitel [9](#chap-knoten)). Die Zahl $n$ selbst ist keine Anzahl von Knotenflächen. Meine Mitschrift hat an dieser Stelle den Zusatz „Anzahl d. inneren Knotenfl.“ und übernimmt damit dieselbe Ungenauigkeit.

<a id="sec-quanten-regeln"></a>

### 6.1 Die Regeln für die erlaubten Werte

Prof. Scharff erklärte die Regeln am Beispiel, ohne sie als Formel hinzuschreiben <span class="zeit">[Aufn. 0:40]</span> bis <span class="zeit">[Aufn. 0:47]</span>:

- Für $n=1$ gibt es nur $l=0$ und nur $m=0$. Das Orbital ist kugelsymmetrisch <span class="zeit">[Aufn. 0:40]</span>.

- Für $n=2$ gibt es $l=0$ (wieder ein s-Orbital, „es gibt auch s-Orbitale in der zweiten Achterperiode“) und $l=1$ mit den drei Magnetquantenzahlen $-1$, $0$, $+1$ <span class="zeit">[Aufn. 0:42]</span>. Diese drei sind die drei p-Orbitale, die man an den Modellen sieht.

- Für $n=3$ kommt $l=2$ hinzu, mit den fünf Werten $-2,\,-1,\,0,\,+1,\,+2$ <span class="zeit">[Aufn. 0:44]</span>. Das sind die fünf d-Orbitale.

- Man könne die Regeln so weiterführen, auch für f-Orbitale mit $n=4$, „dann haben Sie entsprechende Merkwürdigkeiten“ <span class="zeit">[Aufn. 0:46]</span>.

- Je größer die Hauptquantenzahl, desto vielfältiger werden die möglichen Aufenthaltsräume der Elektronen <span class="zeit">[Aufn. 0:47]</span>.

**Die Regeln als Formeln:**

<a id="gl-regeln"></a>

$$
n=1,2,3,\dots\qquad
  l=0,1,\dots,n-1\qquad
  m=-l,\,-l+1,\dots,\,0,\dots,\,l-1,\,l .
  
\tag{6.1}
$$

Zu jedem $l$ gibt es $2l+1$ Werte von $m$, also $2l+1$ Orbitale. Zu jedem $n$ gibt es damit

<a id="gl-n2"></a>

$$
\sum_{l=0}^{n-1}(2l+1)=n^2
  
\tag{6.2}
$$

Orbitale. Die Summe $1+3+5+\dots+(2n-1)$ ist die Summe der ersten $n$ ungeraden Zahlen und ergibt $n^2$.

| $n$ | $l$ | Name | $m$ | Zahl der Orbitale | Orbitalsymmetrie (Tafel, Foto) |
|:--:|:--:|:--:|:---|:--:|:---|
| 1 | 0 | 1s | $0$ | 1 | kugelsymmetrisch |
| 2 | 0 | 2s | $0$ | 1 | kugelsymmetrisch |
| 2 | 1 | 2p | $-1,0,+1$ | 3 | hantelförmig |
| 3 | 0 | 3s | $0$ | 1 | kugelsymmetrisch |
| 3 | 1 | 3p | $-1,0,+1$ | 3 | hantelförmig |
| 3 | 2 | 3d | $-2,-1,0,+1,+2$ | 5 | vier Lappen oder Keule mit Ring (Kapitel [7](#chap-formen)) |

**Anzahl der Orbitale je Schale:** $n=1$: 1; $n=2$: $1+3=4$; $n=3$: $1+3+5=9$. Das entspricht $n^2=1,\,4,\,9$.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Buchstaben s, p, d, f stehen für $l=0,1,2,3$. Sie stammen aus der Spektroskopie (sharp, principal, diffuse, fundamental). Danach geht es alphabetisch weiter: g für $l=4$ und so fort. Die Namen eines Orbitals setzen sich aus $n$ und dem Buchstaben für $l$ zusammen (zum Beispiel $3d$ für $n=3$, $l=2$).

### 6.2 Der Spin

Prof. Scharff sprach den Spin an <span class="zeit">[Aufn. 0:40]</span>: Die Spinquantenzahl, „die vierte“, ergebe sich nicht aus den übrigen Quantenzahlen, sondern sei durch Beobachtung gefunden worden. Sie entspreche dem Pauli-Verbot: Es gibt nur zwei Spinzustände, Spin hoch und Spin runter, deshalb passen in ein Orbital zwei Elektronen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Spinquantenzahl hat für das Elektron die Werte $m_s=+\tfrac12$ und $m_s=-\tfrac12$. Das Pauli-Prinzip besagt, dass zwei Elektronen eines Atoms nicht in allen vier Quantenzahlen $n,l,m,m_s$ übereinstimmen dürfen. In ein Orbital passen deshalb höchstens zwei Elektronen mit entgegengesetztem Spin. In eine Schale mit der Hauptquantenzahl $n$ passen $2n^2$ Elektronen: 2, 8, 18 für $n=1,2,3$.

<a id="sec-reell-komplex"></a>

### 6.3 Warum $p_x$ und $p_y$ keine einzelne Magnetquantenzahl haben

Die Tafel ordnet den drei Werten $m=-1,0,+1$ die drei Ausrichtungen der p-Orbitale zu <span class="zeit">[Aufn. 0:42]</span>. Das ist eine Vereinfachung, die man kennen sollte.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Lösungen der Winkelgleichung sind die komplexen Kugelflächenfunktionen $Y_l^m\propto\Theta_l^{\left|m\right|}(\theta)\,\mathrm{e}^{\mathrm{i}m\varphi}$ (Abschnitt [5.4](#sec-phi-gleichung)). Sie haben eine *feste* Magnetquantenzahl $m$ (der Drehimpuls um die $z$-Achse ist $m\hbar$). Das $p_z$-Orbital ist eine solche Funktion: $p_z\propto\cos\theta\propto Y_1^0$, also $m=0$.
>
> Die Orbitale $p_x$ und $p_y$ auf der Tafel sind dagegen *reelle Linearkombinationen* von $Y_1^{+1}$ und $Y_1^{-1}$:
>
> <a id="gl-px-py"></a>
>
> $$
> p_x=\frac{Y_1^{-1}-Y_1^{+1}}{\sqrt2}\propto\sin\theta\cos\varphi,\qquad
>   p_y=\frac{\mathrm{i}\,\bigl(Y_1^{-1}+Y_1^{+1}\bigr)}{\sqrt2}\propto\sin\theta\sin\varphi .
>
> \tag{6.3}
> $$
>
> Weil $Y_1^{+1}$ und $Y_1^{-1}$ zur selben Energie gehören, ist jede Linearkombination wieder eine Lösung der Schrödinger-Gleichung. Man nimmt die reellen, weil sie sich als Hanteln entlang der $x$- und $y$-Achse zeichnen lassen. Sie haben aber *kein scharfes* $m$: Wendet man den Operator $\hat L_z=-\mathrm{i}\hbar\,\partial/\partial\varphi$ auf $\cos\varphi$ an, entsteht $\mathrm{i}\hbar\sin\varphi$. Das ist ein Vielfaches des $p_y$-Winkelanteils und kein Vielfaches des $p_x$-Winkelanteils. Das $p_x$-Orbital ist deshalb keine Eigenfunktion von $\hat L_z$. Der *Betrag* des Bahndrehimpulses ist dagegen auch für $p_x$ und $p_y$ bestimmt: Alle Orbitale mit demselben $l$ sind Eigenfunktionen von $\hat\Lambda^2$ und damit von $\hat L^2$ mit dem Eigenwert $l(l+1)\hbar^2$, also $\left|\mathbf L\right|=\sqrt{l(l+1)}\,\hbar$. Nur die $z$-Komponente $L_z=m\hbar$ hat bei den reellen Orbitalen $p_x$, $p_y$ keinen scharfen Wert.
>
>
> | reelles Orbital | Magnetquantenzahl(en) $m$ | Eigenschaft |
> |:---|:---|:---|
> | s | $0$ | eindeutig, $L_z=0$ |
> | $p_z$ | $0$ | eindeutig |
> | $p_x$, $p_y$ | $+1$ und $-1$ gemischt | Linearkombination |
> | $d_{z^2}$ | $0$ | eindeutig |
> | $d_{xz}$, $d_{yz}$ | $+1$ und $-1$ gemischt | Linearkombination |
> | $d_{xy}$, $d_{x^2-y^2}$ | $+2$ und $-2$ gemischt | Linearkombination |
>
>
> Alle reellen Orbitale mit $m=0$ (also auch das s-Orbital, $p_z$ und $d_{z^2}$) haben einen scharfen Wert von $L_z$, nämlich null. Die Zuordnung „ein Wert von $m$, ein Orbital“ aus der Tafel gilt also nur für die Zahl der Orbitale, nicht für ihre Benennung nach den Achsen.

> [!MERKE] Merke
> **Eigene Empfehlung.** Wenn du die Quantenzahlen übst, rechne zuerst die Zahl der Orbitale nach den Regeln [(6.1)](#gl-regeln) und [(6.2)](#gl-n2). Die Zuordnung zu den Modellen (drei p-Hanteln, fünf d-Orbitale) merkst du dir später über die Form.

<a id="chap-formen"></a>

## 7 Die Formen der Atomorbitale

<a id="sec-winkelfunktionen"></a>

### 7.1 Die Winkelfunktionen von der Tafel

Der Dozent sagte, dass der winkelabhängige Anteil „trigonometrische Funktionen“ sind <span class="zeit">[Aufn. 0:08]</span>. Er machte „eine kleine Tabelle“, „für die p- und für die d-Orbitale“ <span class="zeit">[Aufn. 0:08]</span> (Abbildung [7.1](#abb-tafel-winkel)). Dabei schrieb er den Faktor $N$ vor jede Funktion und erklärte: „$N$ ist nur ein Maßstabsfaktor“ <span class="zeit">[Aufn. 0:09]</span>. Beim $d_{yz}$-Orbital verschrieb er sich und korrigierte beim Anschreiben, es müsse „Kosinus“ heißen <span class="zeit">[Aufn. 0:11]</span>.

<figure id="abb-tafel-winkel">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_winkelanteile.jpg" alt="Die Tafel mit den Winkelfunktionen der p- und d-Orbitale. Links: s (kugelsymmetrisch) und , , . Mitte: , , . Rechts: und . Eigene Aufnahme in der Vorl" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 7.1: Die Tafel mit den Winkelfunktionen der p- und d-Orbitale. Links: s (kugelsymmetrisch) und $p_x$, $p_y$, $p_z$. Mitte: $d_{xz}$, $d_{yz}$, $d_{xy}$. Rechts: $d_{x^2-y^2}$ und $d_{z^2}$. *Eigene Aufnahme in der Vorlesung, 9:25 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Man muss wissen, dass die Winkelanteile der Orbitale trigonometrische Funktionen sind. Man muss *nicht* wissen, welche.**
>
> Die Tafel (mit dem Maßstabsfaktor $N$):
>
>
> |  |  |  |  |
> |:---|:---|:---|:---|
> | s: | kugelsymmetrisch | $d_{xz}$: | $N\cdot\sin\Theta\cdot\cos\Theta\cdot\cos\Phi$ |
> | $p_x$: | $N\cdot\sin\Theta\cdot\cos\Phi$ | $d_{yz}$: | $N\cdot\sin\Theta\cdot\cos\Theta\cdot\sin\Phi$ |
> | $p_y$: | $N\cdot\sin\Theta\cdot\sin\Phi$ | $d_{xy}$: | $N\cdot\sin^2\Theta\cdot\sin2\Phi$ |
> | $p_z$: | $N\cdot\cos\Theta$ | $d_{x^2-y^2}$: | $N\cdot\sin^2\Theta\cdot\cos2\Phi$ |
> |  |  | $d_{z^2}$: | $N\cdot(3\cos^2\Theta-1)$ |
>
>
> **Herkunft der Hervorhebung:** Dozent: Aufnahme <span class="zeit">[Aufn. 0:48]</span>: „Vielleicht wäre es gut zu wissen, dass es trigonometrische Funktionen sind, aber welche, das müssen Sie nicht auswendig wissen, zumindest nicht in meiner Prüfung.“ Das ist *keine* Hervorhebung der Funktionen, sondern die ausdrückliche Aussage, dass man sie nicht lernen muss. Eigene Mitschrift: die Funktionen sind abgeschrieben und mit einer Klammer zusammengefasst, ohne Kreuz oder Markierung.

Zum Zeichnen eines Orbitals aus einer solchen Funktion sagte der Dozent später, er werde es „eh nie machen“ <span class="zeit">[Aufn. 1:02]</span> (das Transkript ist an dieser Stelle lückenhaft). Das Zeichnen steht in Kapitel [8](#chap-dz2).

> [!ACHTUNG] Vorsicht
> **Schreibfehler in meiner Mitschrift.** Ich habe die Tafel an zwei Stellen falsch abgeschrieben: Bei $p_z$ steht $N\cdot\cos\Phi$ statt $N\cdot\cos\Theta$, und bei $d_{xz}$ steht $\sin\Phi$ statt $\sin\Theta$. Die Tafel (Abbildung [7.1](#abb-tafel-winkel)) ist an diesen Stellen richtig. Alle Funktionen der Tafel stimmen mathematisch (siehe den Kasten „[Prüfung der Tafelfunktionen](#ref-tafelfunktionen-pruefung)“).

<a id="ref-tafelfunktionen-pruefung"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Prüfung der Tafelfunktionen.** Ich habe jede Funktion der Tafel eingesetzt und gezeigt: Sie ist eine Eigenfunktion des Winkelanteils $\hat\Lambda^2$ aus Gleichung [(4.7)](#gl-lambda) mit dem Eigenwert $l(l+1)$, nämlich $2$ für die p-Funktionen und $6$ für die d-Funktionen. Sie sind also tatsächlich Lösungen der Winkelgleichung [(5.3)](#gl-winkel-gl).
>
> Die Funktionen tragen ihre Namen zu Recht. Mit $x=r\sin\theta\cos\varphi$, $y=r\sin\theta\sin\varphi$, $z=r\cos\theta$ gilt:
>
>
> | Orbital | Winkelfunktion | kartesisch | Normierung $N$ | Eigenwert $l(l+1)$ |
> |:---|:---|:---|:---|:---|
> | $p_x$ | $\sin\theta\cos\varphi$ | $x/r$ | $\sqrt{3/4\pi}$ | 2 |
> | $p_y$ | $\sin\theta\sin\varphi$ | $y/r$ | $\sqrt{3/4\pi}$ | 2 |
> | $p_z$ | $\cos\theta$ | $z/r$ | $\sqrt{3/4\pi}$ | 2 |
> | $d_{xz}$ | $\sin\theta\cos\theta\cos\varphi$ | $xz/r^2$ | $\sqrt{15/4\pi}$ | 6 |
> | $d_{yz}$ | $\sin\theta\cos\theta\sin\varphi$ | $yz/r^2$ | $\sqrt{15/4\pi}$ | 6 |
> | $d_{xy}$ | $\sin^2\theta\sin2\varphi$ | $2xy/r^2$ | $\sqrt{15/16\pi}$ | 6 |
> | $d_{x^2-y^2}$ | $\sin^2\theta\cos2\varphi$ | $(x^2-y^2)/r^2$ | $\sqrt{15/16\pi}$ | 6 |
> | $d_{z^2}$ | $3\cos^2\theta-1$ | $(2z^2-x^2-y^2)/r^2$ | $\sqrt{5/16\pi}$ | 6 |
>
>
> Die Normierung $N$ ist so gewählt, dass das Integral von $\left|N\,f\right|^2$ über die Einheitskugel gleich eins ist ($\int\left|Y\right|^2\,\sin\theta\,\mathrm{d}\theta\,\mathrm{d}\varphi=1$). Ich habe es für alle Funktionen nachgerechnet. Der „Maßstabsfaktor“ der Tafel ist also genau diese Normierungskonstante. Sie ist für jedes Orbital eine andere Zahl. Sie legt den Maßstab fest, ändert aber nichts an der Form und den Vorzeichen. Prof. Scharff nimmt später für das $d_{z^2}$-Orbital die Zahl $5$ (Abschnitt [8.1](#sec-dz2)). Das ist die Wahl eines praktischen Maßstabs für die Zeichnung und keine Normierung.

### 7.2 Eigene Zeichnungen der Winkelfunktionen

Prof. Scharff sagte <span class="zeit">[Aufn. 0:48]</span>, dass man sich die Orbitale mit der Aufenthaltswahrscheinlichkeit „visualisieren“ könne. Die folgende Abbildung zeigt einfachere Bilder: den Betrag der Winkelfunktion als Abstand vom Ursprung, also einen Polarplot (Kapitel [4](#chap-koordinaten)). Rot ist ein positives Vorzeichen der Funktion, blau ein negatives.

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-07.svg" alt="Eigene Zeichnung: Polarplot einiger Winkelfunktionen. Der Abstand vom Ursprung ist der Betrag der Winkelfunktion, die Farbe ihr Vorzeichen. Das ist di" loading="lazy" />

<figcaption>

Abbildung 7.2: Eigene Zeichnung: Polarplot einiger Winkelfunktionen. Der Abstand vom Ursprung ist der Betrag der Winkelfunktion, die Farbe ihr Vorzeichen. Das ist die Darstellung der *Winkelfunktion allein*, keine Wahrscheinlichkeitskontur (siehe Abschnitt [3.4](#sec-97)). Die räumliche Form entsteht durch Drehen: bei $p_z$ um die $z$-Achse, bei den anderen als Schnitt durch den Körper.

</figcaption>

</figure>

#### Zum Ausprobieren

Wähle eine Winkelfunktion und eine Schnittebene. Die Knotenebenen erkennt man daran, dass der Plot dort durch den Ursprung läuft und die Farbe wechselt. Bei $p_x$ in der $xz$-Ebene sieht man zwei Lappen, bei $d_{z^2}$ die beiden Knotenkegel als Vorzeichenwechsel.

<div data-applet="winkelfunktionen"><noscript>Für die Simulation wird JavaScript benötigt.</noscript></div>

> [!TIP] Mehr dazu in der großen Simulation
> Die Orbitale des Wasserstoffatoms mit allen Quantenzahlen als drehbare dreidimensionale Punktwolke, mit Vorzeichen der Wellenfunktion und radialer Verteilung: [Atomorbitale in 3D](https://applets.erikskopp.de/chemie/atomorbitale/).

> [!TIP] Mehr dazu in der großen Simulation
> Stationäre Zustände und Wellenpakete in eindimensionalen Potentialen, mit Tunneleffekt und Vergleich mit der Theorie: [Schrödinger-Gleichung in einer Dimension](https://applets.erikskopp.de/physik/schroedinger-gleichung/).

### 7.3 Die Orbitale auf den Fotos

<figure id="abb-s-radial">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_s_radial.jpg" alt="Folie: s-Orbital, aufgeschnitten. Außen die rote Schale (positives Vorzeichen der Wellenfunktion), innen eine blaue Kugel mit dem entgegengesetzten Vo" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 7.3: Folie: s-Orbital, aufgeschnitten. Außen die rote Schale (positives Vorzeichen der Wellenfunktion), innen eine blaue Kugel mit dem entgegengesetzten Vorzeichen. Zwischen beiden liegt eine kugelförmige Knotenfläche. Es ist ein s-Orbital mit einem radialen Knoten, also $n=2$ ($2s$). *Eigene Aufnahme in der Vorlesung, 10:14 Uhr.*

</figcaption>

</figure>

<figure id="abb-p-ohne">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_p_ohne.jpg" alt="Folie: p-Orbital ohne radialen Knoten (): zwei Lappen mit entgegengesetztem Vorzeichen, getrennt durch eine Knotenebene. Eigene Aufnahme in der Vorles" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 7.4: Folie: p-Orbital ohne radialen Knoten ($2p$): zwei Lappen mit entgegengesetztem Vorzeichen, getrennt durch eine Knotenebene. *Eigene Aufnahme in der Vorlesung, 10:22 Uhr.*

</figcaption>

</figure>

<figure id="abb-p-mit">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_p_mit.jpg" alt="Folie: p-Orbital mit einem radialen Knoten. Der rote Lappen enthält eine kleine blaue Kugel. Das Orbital hat insgesamt zwei Schalen und passt zu einem" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 7.5: Folie: p-Orbital mit einem radialen Knoten. Der rote Lappen enthält eine kleine blaue Kugel. Das Orbital hat insgesamt zwei Schalen und passt zu einem $3p$-Orbital (eine radiale Knotenfläche, $n-l-1=1$). *Eigene Aufnahme in der Vorlesung, 10:26 Uhr.*

</figcaption>

</figure>

<figure id="abb-d-orbital">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_d.jpg" alt="Folie: ein d-Orbital mit vier Lappen und abwechselnden Vorzeichen (rot, blau, rot, blau). Welche Achse es betrifft, ist nicht zu erkennen. Eigene Aufn" style="width:70%" loading="lazy" />

<figcaption>

Abbildung 7.6: Folie: ein d-Orbital mit vier Lappen und abwechselnden Vorzeichen (rot, blau, rot, blau). Welche Achse es betrifft, ist nicht zu erkennen. *Eigene Aufnahme in der Vorlesung, 10:29 Uhr.*

</figcaption>

</figure>

> [!UNSICHER] Noch nicht sicher
> Die Folien tragen in den Fotos *keine Beschriftung* mit $n$ und $l$. Ich habe die Zuordnung mit einer Knotenzählung vorgenommen (Kapitel [9](#chap-knoten)) und nicht allein nach dem Aussehen:
>
> - Abbildung [7.3](#abb-s-radial): Die Folie ist kugelsymmetrisch ($l=0$) mit einer kugelförmigen Knotenfläche, also $n=2$. Der Dozent sagte dazu: „eine Kugel in der Kugel“ und eine „kugelförmige Knotenfläche“ <span class="zeit">[Aufn. 1:04]</span>. Er nannte keine Quantenzahlen dazu.
>
> - Abbildung [7.5](#abb-p-mit): Die Folie zeigt einen Lappen mit innerer Kugel. Das passt zu einem p-Orbital mit *einem* radialen Knoten. Die Formel $n-l-1=1$ mit $l=1$ ergibt $n=3$. Der Dozent sprach hier von „höherer Hauptquantenzahl“ <span class="zeit">[Aufn. 1:16]</span>. Seine Rechnung mit $n=2$ <span class="zeit">[Aufn. 1:17]</span> ist mit der falschen Formel $n-1$ entstanden (Abschnitt [9.2](#sec-knotenverlauf)).
>
> - Abbildung [7.6](#abb-d-orbital): Das Foto zeigt vier abwechselnd gefärbte Lappen. Ob es $d_{xy}$, $d_{xz}$, $d_{yz}$ oder $d_{x^2-y^2}$ ist, hängt von der Lage der Achsen ab, und die Achsen sind nicht beschriftet.

> [!ACHTUNG] Vorsicht
> **„Die Form ist überall dieselbe“: stimmt nicht für alle fünf d-Orbitale.** Prof. Scharff sagte <span class="zeit">[Aufn. 0:45]</span>: „Und Sie sehen, die Form ist überall dieselbe. Es ist nur die Frage, wie sie im Raum ausgerichtet sind.“ Er begründete es mit einem Gedankenexperiment: Man drehe ein Orbital und folge der Spur, dann komme man zu dem Ring <span class="zeit">[Aufn. 0:46]</span>. Auf eine Rückfrage aus dem Hörsaal beharrte er darauf.
>
> Die vier Orbitale $d_{xy}$, $d_{xz}$, $d_{yz}$ und $d_{x^2-y^2}$ haben tatsächlich dieselbe Form und sind nur gegeneinander gedreht (Abbildung oben, $d_{xy}$ und $d_{x^2-y^2}$ unterscheiden sich um eine Drehung von $45^\circ$ um die $z$-Achse). Das $d_{z^2}$-Orbital hat eine *andere* Form: zwei Keulen auf der $z$-Achse und einen Ring in der $xy$-Ebene. Es lässt sich nicht durch eine Drehung aus den anderen vier gewinnen. Man kann es aber als Linearkombination zweier Kleeblatt-Orbitale schreiben (nämlich $d_{z^2-x^2}$ und $d_{y^2-z^2}$). Das ist wohl gemeint, wenn Prof. Scharff einen Zusammenhang herstellt. Das ist eine Deutung von mir.

<a id="sec-vorzeichen"></a>

### 7.4 Das Vorzeichen der Orbitallappen

> [!WICHTIG] Besonders wichtig
> **Prüfungsfrage:** Warum haben die Orbitallappen unterschiedliche Vorzeichen, warum werden sie mit Plus und Minus gekennzeichnet?
>
> **Antwort Prof. Scharffs:** Es ist nicht die elektrische Ladung, sondern **das Vorzeichen der Wellenfunktion** $\psi$.
>
> **Herkunft der Hervorhebung:** Dozent: sprach die Frage ausdrücklich als Prüfungsfrage an, Aufnahme <span class="zeit">[Aufn. 1:12]</span>. Das Transkript ist an dieser Stelle verstümmelt, deshalb sind hier nur die klaren Teile wörtlich zitiert: „Auch hier gibt es blau und rot“, „Ein Lappen ist negativ, ein Lappen ist positiv, Wellenfunktion. Nicht etwa Ladung“, „immer wieder eine Prüfung, warum ist das bloß so minus“, „es ist nur das Vorzeichen der Wellenfunktion. Das ist etwas, was man einfach wissen muss.“ Eigene Mitschrift: „Prüfungsfrage: Warum $-$ und $+$? Nicht Ladung, sondern Vorzeichen der Wellenfunktion.“

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung, nicht aus der Vorlesung)
> **Frage:** Warum haben die Lappen eines Orbitals unterschiedliche Vorzeichen?
>
> **Kurzantwort.** Weil die Wellenfunktion $\psi$ selbst eine Funktion mit Vorzeichen ist. Das Plus und das Minus (oder rot und blau) geben an, ob $\psi$ in diesem Lappen positiv oder negativ ist. Das hat nichts mit der Ladung des Elektrons zu tun und nichts mit einer negativen Wahrscheinlichkeit.
>
> **Ausführliche Antwort.**
>
> 1.  **Vorzeichen der reellen Wellenfunktion.** Für die reellen Orbitale (die der Tafel) ist $\psi=R(r)\,Y(\theta,\varphi)$ eine reelle Funktion, die positive und negative Werte annimmt. Beim $p_z$-Orbital ist $\psi\propto R(r)\cos\theta$. Für $\theta<90^\circ$ (oben) ist $\cos\theta>0$, für $\theta>90^\circ$ (unten) ist $\cos\theta<0$. Das Vorzeichen wechselt auf der Ebene $\theta=90^\circ$, der Knotenebene, auf der $\psi=0$ ist.
>
> 2.  **Relative Phase.** Das Minuszeichen ist eine Phase: $-1=\mathrm{e}^{\mathrm{i}\pi}$. Die beiden Lappen schwingen sozusagen „gegenphasig“, mit einer Phasendifferenz von $\pi$ ($180^\circ$). Das ist dasselbe wie bei einer stehenden Welle, bei der die Auslenkung links und rechts eines Knotens entgegengesetzt ist (Kundtsches Rohr, Abschnitt [2.4](#sec-kundt)). Eine Wellenfunktion ist stetig, deshalb muss sie beim Wechsel von Plus zu Minus durch null gehen. So entstehen die Knotenflächen.
>
> 3.  **Keine elektrische Ladung.** Das Elektron hat in jedem Lappen dieselbe Ladung $-e$. Die Ladungsdichte ist $-e\,\left|\psi\right|^2$ und hängt vom *Betrag*, nicht vom Vorzeichen von $\psi$ ab. Beide Lappen eines $p$-Orbitals haben dieselbe Ladungsverteilung.
>
> 4.  **Keine negative Wahrscheinlichkeit.** Die Aufenthaltswahrscheinlichkeitsdichte ist $\left|\psi\right|^2\ge0$. Sie ist in beiden Lappen eines $p$-Orbitals gleich groß. Ein negatives $\psi$ bedeutet nicht „das Elektron ist dort weniger“.
>
> 5.  **Ein globaler Vorzeichenwechsel ändert nichts.** Die Funktionen $\psi$ und $-\psi$ (allgemein $\mathrm{e}^{\mathrm{i}\alpha}\psi$ mit beliebigem $\alpha$) haben dasselbe $\left|\psi\right|^2$ und beschreiben denselben physikalischen Zustand. Welcher Lappen „plus“ heißt, ist Konvention. Physikalisch bedeutsam ist nur das *relative* Vorzeichen zweier Teile.
>
> 6.  **Wirkung bei der Überlagerung.** Wenn sich zwei Wellenfunktionen überlagern, addiert man die $\psi$, nicht die $\left|\psi\right|^2$:
>
>     $$
>     \left|\psi_A+\psi_B\right|^2=\left|\psi_A\right|^2+\left|\psi_B\right|^2+2\,\psi_A\psi_B .
>     $$
>
>     Der letzte Term ist der Interferenzterm. Haben die beiden Orbitale an der Stelle das gleiche Vorzeichen, ist er positiv: *konstruktive Interferenz*, die Dichte steigt. Haben sie entgegengesetztes Vorzeichen, ist er negativ: *destruktive Interferenz*, die Dichte sinkt, in der Mitte bis auf null.
>
> 7.  **Bedeutung für die chemische Bindung.** Bildet man ein Molekülorbital aus zwei Atomorbitalen, überlappen deren Lappen. Passen die Vorzeichen zusammen (plus auf plus), entsteht eine Anhäufung der Elektronendichte zwischen den Kernen: ein *bindendes* Orbital. Passen sie nicht (plus auf minus), entsteht dazwischen eine Knotenfläche: ein *antibindendes* Orbital. Das ist der Grund, warum Prof. Scharff das Vorzeichen als „wichtig“ bezeichnet: Es wird bei den Molekülorbitalen gebraucht, die in der nächsten Vorlesung beginnen <span class="zeit">[Aufn. 1:25]</span>.
>
>
> <figure>
>
> <img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-08.svg" alt="Eigene Zeichnung (eindimensionales Modell, zwei s-artige Funktionen im Abstand Längeneinheiten). Grau: die Einzelfunktionen. Farbig: Summe und Differe" loading="lazy" />
>
> <figcaption>
>
> Abbildung 7.7: Eigene Zeichnung (eindimensionales Modell, zwei s-artige Funktionen im Abstand $2{,}4$ Längeneinheiten). Grau: die Einzelfunktionen. Farbig: Summe und Differenz. Bei der Summe wächst die Amplitude zwischen den Kernen, bei der Differenz gibt es einen Knoten in der Mitte.
>
> </figcaption>
>
> </figure>

<a id="sec-forbitale"></a>

### 7.5 Die f-Orbitale kurz eingeordnet

Für $l=3$ gibt es $2l+1=7$ f-Orbitale, die erst für $n\ge4$ auftreten (Gleichung [(6.1)](#gl-regeln)). Prof. Scharff zeigte nur ein Modell und nannte als Winkelanteil $y^3-3yx^2$ <span class="zeit">[Aufn. 0:03]</span>. Das ist ein reelles f-Orbital mit sechs Lappen, das sich bis auf das Vorzeichen als $\sin^3\theta\,\sin3\varphi$ schreiben lässt und drei Knotenebenen hat, die alle die $z$-Achse enthalten. Die f-Orbitale sind bei den Lanthanoiden besetzt, den Elementen der $4f$-Reihe, bei denen die f-Elektronen „die aktiven“ Elektronen sind <span class="zeit">[Aufn. 0:01]</span>. Für die Vorlesung und dieses Skript sind sie nur eine Randbemerkung. Die Formen werden mit größerem $l$ komplexer <span class="zeit">[Aufn. 0:04]</span>.

<a id="chap-dz2"></a>

## 8 Konstruktion des $3d_{z^2}$-Orbitals

<a id="sec-dz2"></a>

### 8.1 Was der Dozent gezeigt hat

Der Dozent wollte zeigen, „wie wir von diesen trigonometrischen Funktionen auf eine wirkliche Orbitalgestalt kommen“ <span class="zeit">[Aufn. 0:54]</span>. Er wählte das $3d_{z^2}$-Orbital, „einfach deswegen, weil sie so schön aussehen“, es sei „das bekannteste“ <span class="zeit">[Aufn. 0:51]</span>. Der Winkelanteil ist nach der Tafel

<a id="gl-fdz2"></a>

$$
f(\theta)=5\cdot\bigl(3\cos^2\theta-1\bigr).
  
\tag{8.1}
$$

Die Zahl $5$ ist „der Maßstabsfaktor“ <span class="zeit">[Aufn. 0:54]</span>. Dann ging er so vor:

1.  Er rechnete für eine Reihe von Winkeln $\theta$ den Wert $r=f(\theta)$ aus (Wertetabelle, Abbildung [8.1](#abb-tafel-dz2)).

2.  Er trug die Werte in ein Polarkoordinatensystem ein: Zu jedem Winkel zeichnete er einen Strahl der Länge $\left|r\right|$ <span class="zeit">[Aufn. 0:58]</span> (Abbildung [8.2](#abb-polar-dz2)).

3.  Er spiegelte das Bild an den Achsen <span class="zeit">[Aufn. 0:58]</span> und gab „das vollständige Orbital“ zusammen <span class="zeit">[Aufn. 1:01]</span>.

4.  Er las die Vorzeichen ab: Der Ring ist negativ, oben und unten ist es positiv <span class="zeit">[Aufn. 1:01]</span>.

<figure id="abb-tafel-dz2">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_3dz2.jpg" alt="Die Tafel mit der Wertetabelle des -Orbitals: oben , links die Quantenzahlen für , in der Mitte die Werte für bis Grad, rechts für bis Grad. Eigene Au" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 8.1: Die Tafel mit der Wertetabelle des $3d_{z^2}$-Orbitals: oben $5\cdot(3\cos^2\Theta-1)$, links die Quantenzahlen für $n=3$, in der Mitte die Werte für $\Theta=0$ bis $54$ Grad, rechts für $60$ bis $90$ Grad. *Eigene Aufnahme in der Vorlesung, 10:08 Uhr.*

</figcaption>

</figure>

<figure id="abb-polar-dz2">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_polar.jpg" alt="Folie: das fertige Polardiagramm der Funktion mit Plus und Minus. Rot gezeichnet: die oberen und unteren Lappen mit Plus, die beiden schmalen seitlich" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 8.2: Folie: das fertige Polardiagramm der Funktion mit Plus und Minus. Rot gezeichnet: die oberen und unteren Lappen mit Plus, die beiden schmalen seitlichen Lappen mit Minus. Gradzahlen am Rand. *Eigene Aufnahme in der Vorlesung, 10:09 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Das Ausrechnen einer solchen Wertetabelle und das Zeichnen des Orbitals daraus ist nicht Prüfungsstoff.** Was man verstehen soll <span class="zeit">[Aufn. 1:02]</span>: wie man aus dem Produktansatz und den trigonometrischen Funktionen zu einer Orbitalgestalt kommt. Der Maßstabsfaktor spielt keine Rolle, „man kann genauso gut 2 nehmen“, denn die äußere Kontur eines Orbitals setzt immer die Beschränkung auf einen bestimmten Prozentsatz der Aufenthaltswahrscheinlichkeit voraus <span class="zeit">[Aufn. 1:03]</span>.
>
> **Herkunft der Hervorhebung:** Dozent: Aufnahme <span class="zeit">[Aufn. 1:02]</span>: „Außerdem wird niemand verlangen, dass Sie es ausrechnen“ (Transkript lückenhaft), „Aber ich werde es eh nie machen.“ Meine Mitschrift hat neben der Wertetabelle einen Vermerk mit Smiley, sinngemäß: kommt laut Dozent nicht in der Prüfung dran. Beides gilt für das *Ausrechnen* der Tabelle, nicht für die Aussage, dass die Form aus dem Winkelanteil folgt.

### 8.2 Die Wertetabelle: Original und Nachrechnung

Die Tabelle der Tafel (Abbildung [8.1](#abb-tafel-dz2)), ergänzt durch die exakten Werte von $f(\theta)=5\,(3\cos^2\theta-1)$. Ich habe jeden Wert nachgerechnet.

| $\theta$ | $\cos^2\theta$ | $f(\theta)$ exakt | Tafel $r$ | Bemerkung |
|---:|---:|---:|---:|:---|
| $0^\circ$ | $1{,}0000$ | $10{,}000$ | $10$ |  |
| $10^\circ$ | $0{,}9698$ | $9{,}548$ | $9{,}5$ | Tafel auf halbe Einheiten gerundet |
| $20^\circ$ | $0{,}8830$ | $8{,}245$ | $8{,}25$ |  |
| $30^\circ$ | $0{,}7500$ | $6{,}250$ | $6{,}25$ |  |
| $40^\circ$ | $0{,}5868$ | $3{,}802$ | $3{,}8$ |  |
| $50^\circ$ | $0{,}4132$ | $1{,}198$ | $1{,}2$ |  |
| $54^\circ$ | $0{,}3455$ | $0{,}182$ | $0$ | nicht null, nur nahe null |
| $54{,}74^\circ$ | $0{,}3333$ | $0{,}000$ | fehlt | Nullstelle (siehe den Kasten „[Die Nullstellen exakt](#ref-nullstellen-exakt)“) |
| $60^\circ$ | $0{,}2500$ | $-1{,}250$ | $-1{,}25$ |  |
| $70^\circ$ | $0{,}1170$ | $-3{,}245$ | $-3{,}25$ |  |
| $80^\circ$ | $0{,}0302$ | $-4{,}548$ | $-4{,}5$ | Tafel abgerundet, genauer $-4{,}55$ |
| $90^\circ$ | $0{,}0000$ | $-5{,}000$ | $-5$ |  |

Das Ergebnis der Nachrechnung:

- Alle Werte der Tafel stimmen im Rahmen der Rundung. Die Tafelwerte sind teils auf $0{,}25$ oder $0{,}5$ gerundet.

- Bei $54^\circ$ steht an der Tafel genau $0$. Der Dozent sagt dazu: „Da wäre das nämlich 0“ <span class="zeit">[Aufn. 0:56]</span>. Das stimmt nur gerundet, denn der Funktionswert ist $0{,}182$. Die echte Nullstelle liegt bei $54{,}7356^\circ$.

- In meiner Mitschrift steht bei $90^\circ$ der Wert $-5{,}5$ statt $-5$. Das ist ein Schreibfehler von mir, die Tafel hat $-5$.

<a id="ref-nullstellen-exakt"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Die Nullstellen exakt.** $f(\theta)=0$ bedeutet $3\cos^2\theta=1$, also $\cos\theta=\pm\dfrac1{\sqrt3}$. Im Bereich $0^\circ\le\theta\le180^\circ$ gibt es zwei Lösungen:
>
> <a id="gl-magic"></a>
>
> $$
> \theta_1=\arccos\frac1{\sqrt3}=\arctan\sqrt2\approx54{,}7356^\circ,\qquad
>   \theta_2=180^\circ-\theta_1\approx125{,}2644^\circ.
>
> \tag{8.2}
> $$
>
> Die Umformung mit dem Arkustangens folgt aus $\tan^2\theta_1=\dfrac{1-\cos^2\theta_1}{\cos^2\theta_1}=\dfrac{2/3}{1/3}=2$. Der Winkel $54{,}7356^\circ$ ist der „magische Winkel“. Er kommt in der Physik an vielen Stellen vor, etwa in der Festkörper-NMR.

### 8.3 Das Polardiagramm

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-09.svg" alt="Eigene Zeichnung: Polardiagramm von in einer Ebene, die die -Achse enthält. Der Abstand vom Ursprung ist der Betrag , die Farbe das Vorzeichen (rot po" loading="lazy" />

<figcaption>

Abbildung 8.3: Eigene Zeichnung: Polardiagramm von $f(\theta)=5\,(3\cos^2\theta-1)$ in einer Ebene, die die $z$-Achse enthält. Der Abstand vom Ursprung ist der *Betrag* $\left|f(\theta)\right|$, die Farbe das *Vorzeichen* (rot positiv, blau negativ). Die Punkte sind die Werte der Wertetabelle. Die gestrichelten Linien sind die Nullstellen bei $54{,}74^\circ$ und $125{,}26^\circ$ (jeweils zur positiven und negativen $x$-Seite). Es ist ein Schnitt, nicht die räumliche Form.

</figcaption>

</figure>

**Warum man nur einen Teil rechnen muss.** Die Funktion hängt nur von $\cos^2\theta$ ab. Deshalb ist $f(-\theta)=f(\theta)$ und $f(180^\circ-\theta)=f(\theta)$: Das Bild ist spiegelsymmetrisch zur $z$-Achse und zur $xy$-Ebene. Prof. Scharff rechnete nur $0^\circ$ bis $90^\circ$ aus und spiegelte den Rest <span class="zeit">[Aufn. 0:58]</span>. Die Funktion hängt außerdem nicht vom Winkel $\varphi$ ab, das $d_{z^2}$-Orbital ist *rotationssymmetrisch um die $z$-Achse*.

### 8.4 Vom Schnitt zum Körper: Rotation um die $z$-Achse

Weil $f$ nicht von $\varphi$ abhängt, entsteht die räumliche Form durch Drehen des Schnitts um die $z$-Achse:

- Die beiden positiven Lappen oben und unten werden zu zwei **Keulen** (Rotationskörper) entlang der $z$-Achse.

- Die beiden schmalen negativen Lappen links und rechts werden zu einem **Ring** (Torus) in der $xy$-Ebene um die $z$-Achse. Das ist der „Saturnring“ des Dozenten.

Die Nullstellen bei $54{,}7356^\circ$ und $125{,}2644^\circ$ werden dabei zu zwei **Kegeln**, die Keulen und Ring trennen (Kapitel [9](#chap-knoten)).

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-10.svg" alt="Eigene Skizze: Aus dem Schnitt der vorigen Abbildung entsteht durch Drehen um die -Achse eine Form aus zwei Keulen (rot, ) und einem Ring um die Mitte" loading="lazy" />

<figcaption>

Abbildung 8.4: Eigene Skizze: Aus dem Schnitt der vorigen Abbildung entsteht durch Drehen um die $z$-Achse eine Form aus zwei Keulen (rot, $+$) und einem Ring um die Mitte (blau, $-$). Der Ring ist nur angedeutet, nicht maßstäblich.

</figcaption>

</figure>

Das passt zur Aussage Prof. Scharffs, solche Modelle seien Rotationskörper und könnten auf der Drehbank hergestellt werden <span class="zeit">[Aufn. 0:02]</span>. Ein Rotationskörper aus zwei Keulen mit Wulst steht im Hörsaal (Abbildung [1.3](#abb-modell-pult)). Welches Orbital das Modell darstellt, ist nicht beschriftet (Kapitel [1](#chap-einstieg)).

> [!ACHTUNG] Vorsicht
> **Ein Polarplot der Winkelfunktion ist keine 97-Prozent-Wahrscheinlichkeitskontur.** Das Polardiagramm zeigt nur $\left|f(\theta)\right|$, also die Abhängigkeit von der *Richtung*. Die Wahrscheinlichkeitsdichte ist $\left|\psi\right|^2=R_{32}(r)^2\,\left|Y\right|^2$ und hängt auch vom Abstand $r$ ab (Abschnitt [3.4](#sec-97)). Eine echte Kontur ist die Fläche, die 97 % der Aufenthaltswahrscheinlichkeit einschließt. Sie ist *dicker* und hat andere Proportionen als das Polardiagramm, weil das Quadrat der Funktion und der Radialteil eingehen. Auch deshalb ist der „Maßstabsfaktor“ egal. Das Polardiagramm der Vorlesung gibt die richtigen Winkel, die Nullstellen und die Vorzeichen wieder, aber nicht die Größe des Orbitals.

<a id="chap-knoten"></a>

## 9 Knotenflächen

Dieses Kapitel ist das wichtigste und zugleich das heikelste der Vorlesung. Der Dozent nannte es „eine Geschichte, die sehr, sehr wichtig ist“ <span class="zeit">[Aufn. 1:03]</span>. Die beiden Formeln, die er dazu anschrieb, tragen ein rotes Kreuz an der Tafel, und *beide sind in dieser Form falsch*. Der Dozent selbst bemerkte später, dass etwas nicht stimmt, und korrigierte sich <span class="zeit">[Aufn. 1:20]</span> bis <span class="zeit">[Aufn. 1:24]</span>. Dieses Kapitel zeigt zuerst, was er anschrieb, dann den Verlauf, dann die richtige Aussage.

### 9.1 Was ist eine Knotenfläche?

Eine **Knotenfläche** ist eine Fläche im Raum, auf der die Wellenfunktion null ist: $\psi=0$. Auf ihr ist auch die Aufenthaltswahrscheinlichkeitsdichte $\left|\psi\right|^2$ null. Auf beiden Seiten einer Knotenfläche hat $\psi$ ein entgegengesetztes Vorzeichen (Abschnitt [7.4](#sec-vorzeichen)). Prof. Scharff erklärte das am aufgeschnittenen s-Orbital: Zwischen der blauen und der roten Kugel gebe es einen Bereich, in dem das Elektron mit der Wahrscheinlichkeit null anzutreffen sei <span class="zeit">[Aufn. 1:05]</span> (Abbildung [7.3](#abb-s-radial)).

Er fügte an <span class="zeit">[Aufn. 1:09]</span>: Zwischen den Bereichen werde kein Elektron „ausgetauscht“, das sei aber im Wellenmodell „im Grunde kein Problem“. Er verwies auf das Kundtsche Rohr: Links und rechts eines Schwingungsknotens sei Bewegung, am Knoten selbst nicht. Das Elektron könne „genauso da sein wie da“ (Transkript lückenhaft).

Es gibt zwei Arten von Knotenflächen. Prof. Scharff unterscheidet sie: **innere, gebogene** (kugelförmige) und **ebene**. „Das muss man ganz deutlich unterscheiden“ <span class="zeit">[Aufn. 1:15]</span>. In der Fachsprache heißen sie *radiale Knoten* (Kugelschalen um den Kern) und *Winkelknoten* (Flächen, die durch den Kern gehen).

<a id="sec-knotenverlauf"></a>

### 9.2 Das Tafelbild und der Verlauf der Vorlesung

<figure id="abb-tafel-knoten">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_knoten.jpg" alt="Das Tafelbild der beiden Knotenformeln um 10:31 Uhr ([Aufn. 1:21]). Oben: „Anzahl innerer (gebogener) Knotenflächen pro Orbitallappen “. Unten: „Anzah" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 9.1: Das Tafelbild der beiden Knotenformeln um 10:31 Uhr (<span class="zeit">[Aufn. 1:21]</span>). Oben: „Anzahl innerer (gebogener) Knotenflächen pro Orbitallappen $\widehat=n-1$“. Unten: „Anzahl der ebenen Knotenflächen $\widehat=l$“. An beiden Rahmen steht oben links ein rotes Kreuz im Kreis. *Eigene Aufnahme in der Vorlesung, 10:31 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Original der Tafel, *falsch* in dieser Form:**
>
> 1.  „Anzahl innerer (gebogener) Knotenflächen pro Orbitallappen $\widehat=n-1$.“
>
> 2.  „Anzahl der ebenen Knotenflächen $\widehat=l$.“
>
> **Korrekt für wasserstoffartige Atomorbitale** (Begründung in Abschnitt [9.3](#sec-knotenzahl)):
>
> <a id="gl-knoten"></a>
>
> $$
> \underbrace{n-l-1}_{\text{radiale (kugelförmige) Knoten}}\;+\;\underbrace{l}_{\text{Winkelknoten}}\;=\;\underbrace{n-1}_{\text{Knoten insgesamt}}
>
> \tag{9.1}
> $$
>
>
> - Die Zahl der **radialen**, kugelförmigen Knotenflächen ist $n-l-1$. Die Formel $n-1$ der Tafel gilt für die radialen Knoten *nur bei s-Orbitalen* ($l=0$).
>
> - Die Zahl der **Winkelknoten** ist $l$ (für die reellen Orbitale, siehe [Abschnitt 9.3](#sec-knotenzahl)). Sie sind aber *nicht immer eben*: Das $d_{z^2}$-Orbital hat zwei *Kegelflächen* bei $54{,}7356^\circ$ und $125{,}2644^\circ$ (Abschnitt [8.1](#sec-dz2)).
>
> - Die Zahl $n-1$ ist die **Gesamtzahl** der Knotenflächen und nicht die der inneren.
>
> **Herkunft der Hervorhebung:** Dozent: an der Tafel beide Aussagen mit Rahmen und einem roten Kreuz im Kreis oben links (Abbildung [9.1](#abb-tafel-knoten)). Aufnahme: „Jetzt kommen wir zu einer Geschichte, die sehr, sehr wichtig ist“ <span class="zeit">[Aufn. 1:03]</span>, später „Das muss man ganz deutlich unterscheiden: diese inneren Knoten und die ebenen Knoten“ <span class="zeit">[Aufn. 1:15]</span>. Zu <span class="zeit">[Aufn. 1:09]</span> sagt der Dozent, er mache „so ein rotes Kreuzchen dran“. Eine mögliche Zuordnung dieses Kreuzes ist die Punktdichte (Abschnitt [3.4](#sec-97)); sie ist nicht gesichert, und an welchem Kasten es steht, ist nicht belegbar. Die beiden Kreuze im Foto von <span class="zeit">[Aufn. 1:21]</span> gelten unabhängig davon. Eigene Mitschrift: beide Aussagen mit rotem Rahmen und Kreuz im Kreis, dazu später ein roter Zusatz „Falsch“ und „wahrsch.: $n-l-1$“.

#### Der Verlauf im Transkript

| Aufn. | Was gesagt oder angeschrieben wurde |
|:---|:---|
| <span class="zeit">[Aufn. 1:03]</span> | „Jetzt kommen wir zu einer Geschichte, die sehr, sehr wichtig ist“: die Zahl der Knotenflächen in einem Orbital. |
| <span class="zeit">[Aufn. 1:04]</span> bis <span class="zeit">[Aufn. 1:05]</span> | s-Orbital, aufgeschnitten: „Kugel in der Kugel“, eine kugelförmige Knotenfläche, dazwischen $0$ Aufenthaltswahrscheinlichkeit. |
| <span class="zeit">[Aufn. 1:05]</span> | „Offensichtlich abhängig von der Zahl $n$.“ |
| <span class="zeit">[Aufn. 1:06]</span> bis <span class="zeit">[Aufn. 1:07]</span> | Anschrieb: „Anzahl (in Klammern gebogener) Knotenflächen pro Orbitallappen entspricht $n-1$.“ |
| <span class="zeit">[Aufn. 1:07]</span> bis <span class="zeit">[Aufn. 1:08]</span> | $n=1$: keine innere Knotenfläche. $n=2$: $2-1=1$, eine innere Knotenfläche. |
| <span class="zeit">[Aufn. 1:13]</span> | $p_z$: eine Knotenfläche, „eine ebene Knotenfläche“, die Ebene der Achsen $x$ und $y$. Das sei „keine innere Knotenfläche“. |
| <span class="zeit">[Aufn. 1:14]</span> | Anschrieb: Anzahl der ebenen Knotenflächen entspricht $l$. „Bei $l=0$ haben wir keine. Bei $l=1$ eine.“ Der Dozent: „Das nächste Mal müsste man sagen, ob $l$ entspricht. Stimmt das? Das können wir gleich noch mal verifizieren.“ |
| <span class="zeit">[Aufn. 1:15]</span> | $d$-Orbitale: „Sie haben immer zwei Knotenflächen“, eine ist die Ebene von $x$ und $y$, die andere die von $x$, $y$, $z$ (Transkript lückenhaft). |
| <span class="zeit">[Aufn. 1:16]</span> bis <span class="zeit">[Aufn. 1:17]</span> | p-Orbital bei höherer Hauptquantenzahl mit innerem Knoten. Vorzeichen: positiv, negativ (kleine rote Kugel), wieder positiv, groß blau negativ. „Pro Orbitallappen $n-1$. Hier hätten wir $n=2$, also $2-1=1$.“ |
| <span class="zeit">[Aufn. 1:19]</span> | $d$-Orbital: zwei ebene Knotenflächen, $l=2$. „Fairerweise muss man sagen, … es gibt keine inneren Knotenflächen.“ |
| <span class="zeit">[Aufn. 1:20]</span> | „Wenn wir $n=3$ haben, wäre das $n-\dots$, das passt ja nicht.“ „Das ist falsch.“ |
| <span class="zeit">[Aufn. 1:20]</span> bis <span class="zeit">[Aufn. 1:21]</span> | „Warten Sie mal, da muss ich nochmal selbst überlegen.“ Das Foto der Tafel <span class="zeit">[Aufn. 1:21]</span> zeigt noch die ursprünglichen Formeln. |
| <span class="zeit">[Aufn. 1:21]</span> bis <span class="zeit">[Aufn. 1:22]</span> | Versuch mit $l$: „$l=0$, … $l=1$ … $l=2$ …“, danach „Lassen Sie das mal weg. Das stimmt auf jeden Fall. Alles, was die Ebenen betrifft“, dann „aber das ist Unsinn“ (Bezug unklar). |
| <span class="zeit">[Aufn. 1:22]</span> bis <span class="zeit">[Aufn. 1:23]</span> | $n=4$ mit $l=2$: gleiche Zahl ebener Knotenflächen wie bei $n=3$, aber ein zusätzlicher Knoten innen. |
| <span class="zeit">[Aufn. 1:23]</span> bis <span class="zeit">[Aufn. 1:24]</span> | Rechnung im Transkript verstümmelt: „$n$ minus 1 ist gleich 3 minus 2 minus 1 ist gleich … 4 minus 2 … minus 1 …“, dann „So stimmt es.“ |
| <span class="zeit">[Aufn. 1:24]</span> | „Hab ich Sie nur gemacht, um Ihre Aufmerksamkeit zu testen. Das ist Ihnen klar?“ Dann „Völlig einsichtig, $n$ und $l$ plus 1.“ |

> [!UNSICHER] Noch nicht sicher
> Der Dozent hat sich korrigiert, aber das Transkript der Stelle <span class="zeit">[Aufn. 1:23]</span> bis <span class="zeit">[Aufn. 1:24]</span> ist verstümmelt, und ich gebe den Wortlaut deshalb nur so weit wieder, wie er erkennbar ist. Das ist für die Mathematik unerheblich: Die richtige Aussage ist eindeutig und steht in Gleichung [(9.1)](#gl-knoten) und in Abschnitt [9.3](#sec-knotenzahl). Erkennbar ist im Transkript „3 minus 2 minus 1“ (für $n=3$, $l=2$ ergibt das $0$ innere Knoten, passend zu „keine inneren Knotenflächen“ <span class="zeit">[Aufn. 1:19]</span>), eine Rechnung für $n=4$ und am Ende „$n$ und $l$ plus 1“. Ob der Dozent die Formel an der Tafel änderte, ist nicht dokumentiert. Das letzte Foto der Tafel entstand um <span class="zeit">[Aufn. 1:21]</span>, also vor der Korrektur. Meine eigene Randnotiz „wahrsch.: $n-l-1$“ deckt sich mit der Literatur.

> [!ACHTUNG] Vorsicht
> **Warum $n-1$ nicht stimmen kann.** Setzt man $n=3$ und $l=2$ ein (ein $3d$-Orbital), ergibt $n-1$ zwei innere Knotenflächen. Das $3d$-Orbital hat aber keine kugelförmige Knotenfläche, wie Prof. Scharff selbst sagte <span class="zeit">[Aufn. 1:19]</span>. Mit $n-l-1=3-2-1=0$ stimmt es. Ebenso: $2p$ hat nach $n-1$ eine radiale Knotenfläche, in Wahrheit hat es keine ($2-1-1=0$).

<a id="sec-knotenzahl"></a>

### 9.3 Die korrekte Knotenzahl und ihre Begründung

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Eine Lösung der Schrödinger-Gleichung ist $\psi_{nlm}=R_{nl}(r)\,Y_l^m(\theta,\varphi)$ (Gleichung [(5.2)](#gl-produkt-nlm)). Sie ist null, wenn der Radialteil oder der Winkelteil null ist.
>
> **Radiale Knoten: Nullstellen von $R_{nl}(r)$ für $r>0$.** Der Radialteil ist ein Polynom vom Grad $n-l-1$ in $r$, multipliziert mit $r^l\,\mathrm{e}^{-r/(na_0)}$. Das ist ein Laguerre-Polynom. Ein Polynom vom Grad $n-l-1$ hat $n-l-1$ Nullstellen. Der Faktor $r^l$ ist nur bei $r=0$ null (dann zählt es nicht als Kugelschale) und die Exponentialfunktion nie. Jede Nullstelle $r_i$ ist eine Kugelfläche mit dem Radius $r_i$ um den Kern. Beispiele in Einheiten von $a_0$:
>
>
> | Orbital | Radialteil (Tabelle Kapitel [5](#chap-separation)) | Radien der Knoten |
> |:---|:---|:---|
> | 1s | $2\,\mathrm{e}^{-r}$ | keine |
> | 2s | $(2-r)\,\mathrm{e}^{-r/2}/(2\sqrt2)$ | $r=2$ |
> | 2p | $r\,\mathrm{e}^{-r/2}/(2\sqrt6)$ | keine |
> | 3s | $(27-18r+2r^2)\,\mathrm{e}^{-r/3}\cdots$ | $r=\tfrac{9\mp3\sqrt3}{2}\approx1{,}90;\;7{,}10$ |
> | 3p | $r\,(6-r)\,\mathrm{e}^{-r/3}\cdots$ | $r=6$ |
> | 3d | $r^2\,\mathrm{e}^{-r/3}\cdots$ | keine |
>
>
> **Winkelknoten: Nullstellen der reellen Orbitale.** Die Aussage „$l$ Winkelknoten“ gilt für die *reellen* Orbitale, wie sie an der Tafel stehen. Die Winkelfunktion ist ein Produkt $\Theta_l^{\left|m\right|}(\theta)\cdot\Phi_m(\varphi)$. Die reelle Form des Azimutteils ist $\cos(m\varphi)$ oder $\sin(m\varphi)$. Sie hat $\left|m\right|$ Nullstellen zwischen $0$ und $\pi$. Jede Nullstelle ist eine *Ebene*, die die $z$-Achse enthält. Der Polarwinkelteil $\Theta_l^{\left|m\right|}(\theta)=P_l^{\left|m\right|}(\cos\theta)$ hat $l-\left|m\right|$ Nullstellen zwischen $0$ und $\pi$. Jede Nullstelle ist ein *Kegel* um die $z$-Achse mit dem Öffnungswinkel $\theta_i$. Der Kegel mit $\theta_i=90^\circ$ ist die $xy$-Ebene, ein Sonderfall, bei dem der Kegel flach ist. Die Gesamtzahl der Winkelknoten ist $\left|m\right|+(l-\left|m\right|)=l$.
>
> **Komplexe Kugelflächenfunktionen.** Bei den komplexen $Y_l^m\propto\Theta_l^{\left|m\right|}(\theta)\,\mathrm{e}^{\mathrm{i}m\varphi}$ ist $\left|\mathrm{e}^{\mathrm{i}m\varphi}\right|=1$. Die Dichte $\left|Y_l^m\right|^2$ ist dann nur auf den $l-\left|m\right|$ Kegeln null (und für $m\neq0$ auf der $z$-Achse). Die $\left|m\right|$ Knotenebenen durch die $z$-Achse gibt es nur im Real- und im Imaginärteil. Die Zahl $l$ zählt also die Knoten der reellen Orbitale oder der Real- und Imaginärteile, nicht die Nullstellen der Dichte eines komplexen $Y_l^m$.
>
> **Gesamtzahl:** $(n-l-1)+l=n-1$.

<a id="sec-knotentabelle"></a>

### 9.4 Vergleichstabelle der Knotenflächen

Die folgende Tabelle ist nachgerechnet. Sie vergleicht die Zahl der Knoten nach der korrekten Formel mit der Aussage der Tafel für die radialen Knoten ($n-1$).

| Orbital | $n$ | $l$ | radial $n-l-1$ | Winkel $l$ | gesamt $n-1$ | Tafel $n-1$ für radial | Tafel stimmt? |
|:---|:--:|:--:|:--:|:--:|:--:|:--:|:---|
| 1s | 1 | 0 | 0 | 0 | 0 | 0 | ja |
| 2s | 2 | 0 | 1 | 0 | 1 | 1 | ja (Zufall, $l=0$) |
| 2p | 2 | 1 | 0 | 1 | 1 | 1 | **nein** (richtig $0$) |
| 3s | 3 | 0 | 2 | 0 | 2 | 2 | ja ($l=0$) |
| 3p | 3 | 1 | 1 | 1 | 2 | 2 | **nein** (richtig $1$) |
| 3d | 3 | 2 | 0 | 2 | 2 | 2 | **nein** (richtig $0$) |

Die Knotenflächen der einzelnen Orbitale, mit den Lagen im Raum (Radien in Einheiten von $a_0$ für Wasserstoff):

| Orbital | radiale Knoten | Winkelknoten (Lage) |
|:---|:---|:---|
| 1s | keine | keine |
| 2s | Kugel $r=2$ | keine |
| $2p_x$ | keine | Ebene $x=0$ (die $yz$-Ebene) |
| $2p_y$ | keine | Ebene $y=0$ (die $xz$-Ebene) |
| $2p_z$ | keine | Ebene $z=0$ (die $xy$-Ebene) |
| 3s | Kugeln $r=1{,}90$ und $r=7{,}10$ | keine |
| $3p_{x,y,z}$ | Kugel $r=6$ | je eine Ebene wie bei $2p$ |
| $3d_{xy}$ | keine | zwei Ebenen $x=0$ und $y=0$ |
| $3d_{xz}$ | keine | zwei Ebenen $z=0$ und $x=0$ |
| $3d_{yz}$ | keine | zwei Ebenen $z=0$ und $y=0$ |
| $3d_{x^2-y^2}$ | keine | zwei Ebenen $y=x$ und $y=-x$ (beide enthalten die $z$-Achse) |
| $3d_{z^2}$ | keine | **zwei Kegel** bei $\theta=54{,}7356^\circ$ und $125{,}2644^\circ$ |

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-11.svg" alt="Eigene Zeichnung: Schnitte durch einige Orbitale. Gestrichelt: radiale Knoten (Kugeln). Durchgezogen: Winkelknoten (Ebenen oder Kegel). Die Vorzeichen" loading="lazy" />

<figcaption>

Abbildung 9.2: Eigene Zeichnung: Schnitte durch einige Orbitale. Gestrichelt: radiale Knoten (Kugeln). Durchgezogen: Winkelknoten (Ebenen oder Kegel). Die Vorzeichen $+$ und $-$ wechseln beim Überschreiten jeder Knotenfläche. Die Schnitte für $2s$, $3p_z$ und $3d_{z^2}$ liegen in der $xz$-Ebene, der für $3d_{xy}$ in der $xy$-Ebene. Das $+$ im Inneren der Kugel von $3p_z$ ist oben, das $-$ unten.

</figcaption>

</figure>

### 9.5 Das Konturdiagramm der Folie

<figure id="abb-kontur">

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/folie_kontur.jpg" alt="Folie: Konturdiagramm eines p-Orbitals mit radialem Knoten in einer Ebene, die die -Achse enthält. Die Zahlen an den Linien sind die Konturwerte, das " style="width:55%" loading="lazy" />

<figcaption>

Abbildung 9.3: Folie: Konturdiagramm eines p-Orbitals mit radialem Knoten in einer Ebene, die die $z$-Achse enthält. Die Zahlen an den Linien sind die Konturwerte, das Vorzeichen $+$ oder $-$ steht in den Lappen. Außen oben $-$, innen oben $+$, innen unten $-$, außen unten $+$. *Eigene Aufnahme in der Vorlesung, 10:28 Uhr.*

</figcaption>

</figure>

Der Dozent: „Da sehen Sie auch an den Höhenlinien, wie die Dichte ungefähr verläuft“ <span class="zeit">[Aufn. 1:18]</span>. Die Vorzeichen wechseln von innen nach außen, wie bei einem $3p_z$-Orbital, dessen Winkelanteil $\cos\theta$ und dessen Radialteil bei $r=6\,a_0$ das Vorzeichen wechselt.

> [!UNSICHER] Noch nicht sicher
> Die Folie nennt weder $n$ und $l$ noch die Einheit der Konturwerte (0,5; 1; 1,4; 2; 4,08). Es ist nicht erkennbar, ob die Linien Konturen von $\psi$ oder von $\left|\psi\right|^2$ sind. Die Zuordnung zu einem $3p_z$-Orbital beruht auf den Vorzeichen und der Form, nicht auf einer Beschriftung. Prof. Scharff sagt, die Knotenfläche sei in diesem Bild „nicht völlig kugelförmig“ <span class="zeit">[Aufn. 1:18]</span>. Für das Wasserstoffatom ist die radiale Knotenfläche eines $3p$-Orbitals exakt eine Kugel (Abschnitt [9.3](#sec-knotenzahl)). Ich kann nicht klären, ob die Folie ein anderes System zeigt oder ob der Dozent die Form der Konturlinien meinte.

<a id="sec-fehlerliste"></a>

### 9.6 Zusammenstellung der Korrekturen

| Aussage der Tafel | Quelle | Korrekt | Kapitel |
|:---|:---|:---|:---|
| $R(r)=$ Abstand des Elektrons vom Kernmittelpunkt | Foto, Aufn. <span class="zeit">[Aufn. 0:05]</span>, Mitschrift | $r$ ist der Abstand, $R(r)$ die Radialfunktion | [5](#chap-separation) |
| $\Theta(\theta)-\Phi(\varphi)$ als Winkelanteil | Foto, <span class="zeit">[Aufn. 0:06]</span>, Mitschrift | Produkt $\Theta(\theta)\cdot\Phi(\varphi)$, zusammen $Y_l^m$ | [5](#chap-separation) |
| Zahl der inneren Knotenflächen pro Lappen $=n-1$ | Foto <span class="zeit">[Aufn. 1:21]</span>, <span class="zeit">[Aufn. 1:06]</span>, rotes Kreuz, Mitschrift | radiale Knoten $=n-l-1$; $n-1$ ist die Gesamtzahl | [9](#chap-knoten) |
| Zahl der ebenen Knotenflächen $=l$ | Foto <span class="zeit">[Aufn. 1:21]</span>, <span class="zeit">[Aufn. 1:14]</span>, rotes Kreuz, Mitschrift | Winkelknoten $=l$, nicht immer eben (Kegel bei $d_{z^2}$) | [9](#chap-knoten) |
| $n$ gibt die „Anzahl KF“ an | Foto <span class="zeit">[Aufn. 0:44]</span> | Gesamtzahl der Knoten ist $n-1$ | [6](#chap-quantenzahlen) |
| Alle fünf d-Orbitale haben dieselbe Form | <span class="zeit">[Aufn. 0:45]</span> | gilt nicht für $d_{z^2}$ | [7](#chap-formen) |
| Funktion wird „nie null“ | <span class="zeit">[Aufn. 0:36]</span> | nicht an Knotenflächen | [3](#chap-schroedinger) |
| $r(54^\circ)=0$ | Foto <span class="zeit">[Aufn. 0:58]</span> | $f(54^\circ)=0{,}18$, Nullstelle bei $54{,}7356^\circ$ | [8](#chap-dz2) |

**Fehler in meiner Mitschrift, die nicht von der Tafel stammen:** $p_z=N\cos\Phi$ statt $\cos\Theta$, $d_{xz}$ mit $\sin\Phi$ statt $\sin\Theta$, $-5{,}5$ statt $-5$ bei $90^\circ$ (Kapitel [7](#chap-formen) und [8](#chap-dz2)).

> [!MERKE] Merke
> **Eigene Empfehlung.** Merke die Reihenfolge: Zuerst die *Gesamtzahl* $n-1$. Dann teilt sich diese in $l$ Winkelknoten und $n-l-1$ radiale Knoten auf. Wenn eine der beiden Zahlen bekannt ist, ergibt sich die andere. Prüfe jede Aussage mit $1s$, $2p$ und $3d$ gegen: Dort stimmen die Tafelformeln nicht.

<a id="chap-baerlapp"></a>

## 10 Exkurs: 420 Millionen Jahre Evolution im Dienste der Quantenmechanik

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Dieses Kapitel ist **eine eigene Ergänzung** und kein Vorlesungsstoff. Es entstand aus einem Hinweis, den ich nach der Vorlesung bei meiner Arbeit von einer Geologin bekam, und aus einer Anmerkung des Dozenten zum Pulver im Kundtschen Rohr. Die Quellen stehen am Ende des Skripts mit dem Kürzel in eckigen Klammern. Was ich nicht belegen konnte, steht in orangen Kästen.

> [!VERTIEFUNG] Anmerkung
> Nach der Vorlesung habe ich mich noch mit jemandem unterhalten, und dabei sind mir zwei Dinge aufgefallen.
>
> Erstens kommt das Pulver, das der Dozent „Lycopodium-Samen“ nannte, vom Bärlapp. *Lycopodium* ist einfach der lateinische Name der Gattung. Das habe ich über die Pflanzenbestimmungs-App erfahren, mit der ich arbeite. Mein erster Gedanke war, dass man mit dem Pulver Wellen und Orbitale bestimmen kann. Gemessen wird aber die Wellenlänge von Schall (Abschnitt [2.4](#sec-kundt)). Das Rohr zeigt nur, dass die Randbedingungen eine stehende Welle erzwingen. Bei der Elektronenwelle ist es genauso (Abschnitt [2.3](#sec-kreisbahn)).
>
> Zweitens hat mir eine Geologin erzählt, dass es Bärlappgewächse schon seit 420 Millionen Jahren gibt. Was davon belegt ist, steht in Abschnitt [10.2](#sec-evolution). Die Zahl gilt für die Entwicklungslinie der Lycophyten.

### 10.1 Botanische Einordnung

Der Dozent sagte „Lycopodium-Samen“ <span class="zeit">[Aufn. 0:18]</span>. Das ist botanisch nicht richtig, denn die Bärlappe bilden **Sporen** und keine Samen. Die Einordnung nach der Systematik in der Wikipedia \[B1\] ist:

| Rang            | Name                                          |
|:----------------|:----------------------------------------------|
| Klasse          | Lycopodiopsida \[B1\]                         |
| Ordnung         | Lycopodiales \[B1\]                           |
| Familie         | Lycopodiaceae (Bärlappgewächse) \[B1\]        |
| Gattung         | *Lycopodium* L. (Linné 1753) \[B1\]           |
| Art des Pulvers | *Lycopodium clavatum* (Keulen-Bärlapp) \[B2\] |

Die Grenzen der Gattung *Lycopodium* sind nicht fest: In einer neueren Systematik ist *Lycopodium* eine von neun Gattungen der Unterfamilie Lycopodioideae und hat neun bis fünfzehn Arten \[B1\]. Die Gruppe heißt im Englischen *clubmosses*, sie sind aber keine Moose.

> [!UNSICHER] Noch nicht sicher
> Ich habe zwei übliche Angaben nicht im Original prüfen können: dass die Lycophyten zu den Gefäßpflanzen gehören und dass die Bärlappe sich über Sporen vermehren. Beides ist Lehrbuchwissen, aber die Seite der Britannica war nicht lesbar. Ich habe es nicht als Ergebnis dieser Recherche gewertet.

<a id="sec-evolution"></a>

### 10.2 Evolutionsgeschichte: von 420 Millionen Jahren und der Frage, wer da gemeint ist

Die Zahl „420 Millionen Jahre“ gilt nicht für alle Gruppen gleich. Man muss drei Ebenen unterscheiden:

| Ebene | Was die Quellen sagen | Alter |
|:---|:---|:---|
| **Frühe Lycophyten** (Entwicklungslinie) | Die Gattung *Baragwanathia* gilt als einer der ältesten bekannten Lycophyten. Die Funde stammen aus dem späten Silur bis frühen Devon \[B4, B5\]. | Spanne $427$ bis $393$ Mio. Jahre \[B4\]; *B. brevifolia* etwa $422$ Mio. Jahre, unteres Pridoli (Silur) \[B4, B6\] |
| **Heutige Ordnungen** Lycopodiales und Selaginellales | Material, das den heutigen Ordnungen zugeordnet wird, wurde in Ablagerungen aus dem Karbon und dem Jura gefunden \[B3\]. | Karbon und Jura (kein genaues Alter angegeben) |
| **Gattung *Lycopodium*** | Die geprüften Quellen nennen kein Alter der Gattung. | nicht belegt |

Die Geologin hatte also im Kern recht: Die Entwicklungslinie der Lycophyten, zu der die heutigen Bärlappe gehören, reicht rund $420$ Millionen Jahre zurück. Wichtig ist die Unterscheidung. „Bärlappgewächse“ im engen Sinn (Familie Lycopodiaceae) und die Gattung *Lycopodium* sind jünger oder nicht gesondert datiert. *Baragwanathia* ist eine frühe Verwandte, aber nicht die Pflanze, deren Sporen im Rohr liegen.

> [!UNSICHER] Noch nicht sicher
> Das Alter von *Baragwanathia* ist umstritten. Die erste Fundstelle in Victoria (Australien) galt wegen versteinerter Graptolithen der Gattung *Monograptus* als spätsilurisch. Das wurde widerlegt, weil diese Gattung bis ins frühe Devon vorkommt, und Conodonten bestätigten für diese Fundstelle ein frühdevonisches Alter. Von einer anderen Fundstelle in Victoria gibt es dagegen Exemplare, die zusammen mit spätsilurischen Graptolithen vorkommen \[B4\]. *B. brevifolia* ist auf das untere Pridoli datiert, etwa $422$ Mio. Jahre \[B4, B6\]. Die Zahl $420$ ist daher ein Näherungswert für das späte Silur und kein exaktes Datum. Ich habe nur diese Angaben aus den zugänglichen Quellen geprüft.

### 10.3 Sporen statt Samen

Eine *Spore* ist eine einzelne Zelle zur Verbreitung. Ein *Samen* enthält dagegen einen Embryo mit Nährgewebe und Samenschale. Das Pulver im Kundtschen Rohr besteht aus Sporen. Die Eigenschaften der Sporen von *Lycopodium clavatum*, soweit ich sie belegen konnte:

- **Größe:** Der Durchmesser ist einheitlich und beträgt etwa $31{,}0\pm2{,}2\,\mu\mathrm m$. Unversehrte Sporen liegen zwischen $24$ und $36\,\mu\mathrm m$ \[B2\].

- **Aufbau:** Die Oberfläche zeigt ein netzartiges Muster feiner Leisten und eine dreiteilige Struktur \[B2\].

- **Material:** Die Wand besteht aus *Sporopollenin*, einem stark vernetzten Polymer aus Kohlenstoff, Wasserstoff und Sauerstoff \[B2, B7\]. Ein Übersichtsartikel nennt es „das am wenigsten bekannte, aber härteste natürliche Biopolymer“ \[B7\]. Die Wand hat feine Kanäle im Nanometerbereich \[B7\].

Zu Dichte, Ölgehalt und der Wasserabweisung des Pulvers habe ich in den geprüften Quellen keine belastbaren Zahlen gefunden. Ich nenne deshalb keine.

### 10.4 Warum das Pulver im Kundtschen Rohr gut ist

Der Dozent nannte das Pulver „ganz feinen Staub“, der sich gut eigne <span class="zeit">[Aufn. 0:19]</span>. Dazu passt die einheitliche Korngröße von rund $30\,\mu\mathrm m$. In der Literatur zum Kundtschen Rohr werden neben Lycopodium auch Korkstaub und Talk genannt \[B8\]. Dass gerade die gleichmäßige, kleine Korngröße die Häufchen scharf macht, ist *meine Deutung*, die ich hier nicht belegen kann. Das Pulver bleibt in Bewegung, solange die Luft strömt, und sammelt sich dort, wo die Luft ruht, den Bewegungsknoten (Abschnitt [2.4](#sec-kundt)). Kundt hat die Methode 1866 beschrieben \[K1\].

### 10.5 Botanik, Geologie, Akustik und Quantenmechanik

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/skript-12.svg" alt="Eigene Zeichnung (nicht maßstäblich): Die Linie der Lycophyten, ein Versuch aus dem 19. Jahrhundert mit dem Pulver ihrer Sporen und die Quantenmechani" loading="lazy" />

<figcaption>

Abbildung 10.1: Eigene Zeichnung (nicht maßstäblich): Die Linie der Lycophyten, ein Versuch aus dem 19. Jahrhundert mit dem Pulver ihrer Sporen und die Quantenmechanik des 20. Jahrhunderts.

</figcaption>

</figure>

Die Verbindung ist eine Analogie und keine Ableitung: Eine stehende Welle mit Knoten, im Rohr durch das Pulver sichtbar gemacht, ist das anschauliche Bild für die Wellen, die auch das Elektron im Atom beschreiben (Kapitel [2](#chap-wellen) und [9](#chap-knoten)). Die Pflanze liefert dafür nur den Staub. Dass dieser aus einer Entwicklungslinie stammt, die weit älter ist als jede Wissenschaft, ist ein hübscher Zufall und keine physikalische Aussage.

<a id="chap-formeln"></a>

## 11 Formelsammlung

Die Sammlung fasst alle Formeln des Skripts zusammen. Formeln, die der Dozent an der Tafel hatte, sind mit **(T)** markiert. Alle anderen sind Ergänzungen. Die Winkelfunktionen der Tafel muss man laut Dozent nicht auswendig können (Abschnitt [7.1](#sec-winkelfunktionen)).

### Wellen und Dualismus

$$
\begin{align*}
  \lambda&=\frac hp,\qquad \lambda\approx\frac h{mv}\;(v\ll c) &&\text{de Broglie}\\
  2\pi r&=n\lambda\;\Longrightarrow\; mvr=n\hbar &&\text{stehende Welle auf der Kreisbahn}\\
  c&=\lambda f=2\,d\,f &&\text{Kundtsches Rohr}\\
  L&=n\frac\lambda2\;(\text{beide Enden zu}),\qquad L=(2n-1)\frac\lambda4\;(\text{ein Ende offen}) &&\text{Resonanz}
\end{align*}
$$

Dabei ist $d$ der Abstand zweier benachbarter Bewegungsknoten, $L$ die Länge des Rohres.

### Schrödinger-Gleichung und Born

$$
\begin{align*}
  \frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}+\frac{\partial^2\psi}{\partial z^2}+\frac{8\pi^2m}{h^2}(E-V)\psi&=0 &&\text{(T)}\\
  \nabla^2\psi+\frac{2m}{\hbar^2}(E-V)\psi=0\;&\Longleftrightarrow\;\hat H\psi=E\psi,\quad\hat H=-\frac{\hbar^2}{2m}\nabla^2+V\\
  \mathrm{i}\hbar\,\partial_t\Psi&=\hat H\Psi,\quad\Psi=\psi\,\mathrm{e}^{-\mathrm{i}Et/\hbar}\\
  \mathrm{d}P&\propto\left|\psi\right|^2\mathrm{d}\tau,\quad\mathrm{d}\tau=\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z &&\text{(T)}\\
  \int\left|\psi\right|^2\mathrm{d}\tau&=1 &&\text{Normierung}\\
  D(r)&=r^2R(r)^2 &&\text{radiale Verteilung}\\
  P(r<R)&=1-\mathrm{e}^{-2R/a_0}\Bigl(1+\tfrac{2R}{a_0}+\tfrac{2R^2}{a_0^2}\Bigr) &&\text{1s}
\end{align*}
$$

### Koordinaten

$$
\begin{align*}
  x&=r\cos\varphi,\quad y=r\sin\varphi,\quad \mathrm{d}A=r\,\mathrm{d}r\,\mathrm{d}\varphi\\
  x&=r\sin\theta\cos\varphi,\quad y=r\sin\theta\sin\varphi,\quad z=r\cos\theta\\
  r&=\sqrt{x^2+y^2+z^2},\quad\theta=\arccos\frac zr,\quad\varphi=\operatorname{atan2}(y,x)\\
  \mathrm{d}\tau&=r^2\sin\theta\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}\varphi\\
  \nabla^2&=\frac1{r^2}\partial_r\bigl(r^2\partial_r\bigr)-\frac{\hat\Lambda^2}{r^2}
\end{align*}
$$

### Produktansatz und Quantenzahlen

$$
\begin{align*}
  \psi_{nlm}(r,\theta,\varphi)&=R_{nl}(r)\cdot\Theta_l^m(\theta)\cdot\Phi_m(\varphi)=R_{nl}(r)\,Y_l^m(\theta,\varphi)\\
  \hat\Lambda^2Y_l^m&=l(l+1)\,Y_l^m,\qquad\Phi_m=\tfrac1{\sqrt{2\pi}}\mathrm{e}^{\mathrm{i}m\varphi}\\
  n&=1,2,\dots;\quad l=0,\dots,n-1;\quad m=-l,\dots,l\qquad\text{(T)}\\
  \text{Zahl der Orbitale}&:\ 2l+1\text{ je Unterschale},\ n^2\text{ je Schale},\ 2n^2\text{ Elektronen}
\end{align*}
$$

### Winkelfunktionen (T)

|  |  |  |  |  |  |
|:---|:---|:---|:---|:---|:---|
| $p_x$ | $\sin\theta\cos\varphi$ | $N$ | $d_{xz}$ | $\sin\theta\cos\theta\cos\varphi$ | $N$ |
| $p_y$ | $\sin\theta\sin\varphi$ | $N$ | $d_{yz}$ | $\sin\theta\cos\theta\sin\varphi$ | $N$ |
| $p_z$ | $\cos\theta$ | $N$ | $d_{xy}$ | $\sin^2\theta\sin2\varphi$ | $N$ |
|  |  |  | $d_{x^2-y^2}$ | $\sin^2\theta\cos2\varphi$ | $N$ |
|  |  |  | $d_{z^2}$ | $3\cos^2\theta-1$ | $N$ |

Normierungen $N$: $p$: $\sqrt{3/4\pi}$; $d_{xz},d_{yz}$: $\sqrt{15/4\pi}$; $d_{xy},d_{x^2-y^2}$: $\sqrt{15/16\pi}$; $d_{z^2}$: $\sqrt{5/16\pi}$.

### Knotenflächen (Korrektur der Tafel)

$$
\begin{align*}
  \text{radiale Knoten}&=n-l-1,\qquad\text{Winkelknoten}=l,\qquad\text{insgesamt}=n-1\\
  d_{z^2}:\ \theta_{1,2}&=\arccos\!\bigl(\pm1/\sqrt3\bigr)=54{,}7356^\circ,\ 125{,}2644^\circ
\end{align*}
$$

Die Knotenzahlen gelten für wasserstoffartige Atomorbitale in der reellen Darstellung.

### Wasserstoff, atomare Einheiten ($a_0=1$), gebundene Zustände

$$
\begin{align*}
  E_n&=-\frac{1}{2n^2}\,E_\mathrm h=-\frac{13{,}6\,\mathrm{eV}}{n^2},\qquad a_0=0{,}0529\,\mathrm{nm}\\
  \langle r\rangle_{1s}&=\tfrac32a_0,\qquad r_\mathrm{wahrsch.}(1s)=a_0,\qquad R_{97\%}(1s)=3{,}49\,a_0
\end{align*}
$$

<a id="chap-pruefung"></a>

## 12 Prüfungsfragen

### 12.1 Prüfungshinweise des Dozenten

Die folgende Liste enthält *nur* Aussagen des Dozenten zur Prüfung, mit Zeitstempel. Es sind alle, die ich in der Aufnahme gefunden habe. Der Dozent hat keine weiteren Fragen genannt.

| Aufn. | Aussage Prof. Scharffs | Kapitel |
|:---|:---|:---|
| <span class="zeit">[Aufn. 0:26]</span> | Welle-Teilchen-Dualismus: „muss man natürlich wissen“ | [2.1](#sec-dualismus) |
| <span class="zeit">[Aufn. 0:29]</span> | Dreidimensionale Schrödinger-Gleichung: „unbedingt auswendig wissen“ | [3.1](#sec-sg3d) |
| <span class="zeit">[Aufn. 0:37]</span> | Bornsche Deutung: „ganz wichtig für uns Chemiker“ (keine Aussage zur Prüfung) | [3.2](#sec-born) |
| <span class="zeit">[Aufn. 0:47]</span> | Quantenzahlen: „die müssten Sie schon auch wissen“ | [6](#chap-quantenzahlen) |
| <span class="zeit">[Aufn. 0:48]</span> | Winkelfunktionen: „müssen Sie nicht auswendig wissen, zumindest nicht in meiner Prüfung“ | [7.1](#sec-winkelfunktionen) |
| <span class="zeit">[Aufn. 1:02]</span> | Wertetabelle und Zeichnen des Orbitals: „ich werde es eh nie machen“ | [8.1](#sec-dz2) |
| <span class="zeit">[Aufn. 1:09]</span> | Punktdichte entspricht der Aufenthaltswahrscheinlichkeit: „ganz fundamentale Geschichte, die man wissen muss“ | [3.4](#sec-97) |
| <span class="zeit">[Aufn. 1:12]</span> | **Prüfungsfrage:** Warum haben die Orbitallappen Vorzeichen? | [7.4](#sec-vorzeichen) |

### 12.2 Eigene Übungsfragen mit Musterantworten

Diese Fragen habe ich selbst formuliert. Sie stammen *nicht* vom Dozenten und sagen nichts darüber, was geprüft wird.

1.  **Was bedeutet der Welle-Teilchen-Dualismus?**\
    Ein Objekt wie das Elektron zeigt in manchen Versuchen Teilcheneigenschaften (Ort, Stoß, Ladung) und in anderen Welleneigenschaften (Beugung, Interferenz, stehende Wellen). Es ist weder das eine noch das andere. Die de-Broglie-Beziehung $\lambda=h/p$ verbindet beide Seiten. Das Elektron im Atom wird deshalb durch eine Wellenfunktion beschrieben.

2.  **Schreibe die dreidimensionale Schrödinger-Gleichung auf und erkläre alle Größen.**\
    $\dfrac{\partial^2\psi}{\partial x^2}+\dfrac{\partial^2\psi}{\partial y^2}+\dfrac{\partial^2\psi}{\partial z^2}+\dfrac{8\pi^2m}{h^2}(E-V)\psi=0$. Dabei sind $x,y,z$ die Raumkoordinaten, $\psi$ die Wellenfunktion, $h$ das Plancksche Wirkungsquantum, $m$ die Masse des Teilchens (hier des Elektrons), $E$ die Gesamtenergie und $V$ die potenzielle Energie.

3.  **Was sagt $\left|\psi\right|^2$ aus?**\
    $\left|\psi\right|^2\,\mathrm{d}\tau$ ist (nach der Normierung) die Wahrscheinlichkeit, das Teilchen im kleinen Volumen $\mathrm{d}\tau$ zu finden. $\left|\psi\right|^2$ ist eine Dichte und nie negativ. $\psi$ selbst ist keine Wahrscheinlichkeit.

4.  **Warum haben die Orbitallappen unterschiedliche Vorzeichen?**\
    Siehe die Musterantwort in Abschnitt [7.4](#sec-vorzeichen). Kurz: Es ist das Vorzeichen der Wellenfunktion, nicht die Ladung. Bei einer Überlagerung entscheidet das relative Vorzeichen über Verstärkung oder Auslöschung.

5.  **Warum zeichnet man Orbitale mit einer Kontur bei 90 oder 97 Prozent?**\
    Weil $\psi$ nach außen nur abfällt und nie genau null wird. Eine Kontur, die 100 % der Wahrscheinlichkeit umschließt, läge im Unendlichen. Man legt deshalb einen Prozentsatz fest. Für das 1s-Orbital sind das $3{,}49\,a_0$ bei 97 %.

6.  **Nenne Wertebereiche und Bedeutung von $n$, $l$ und $m$.**\
    $n=1,2,\dots$ (Größe, Energie), $l=0,\dots,n-1$ (Form: s, p, d, …), $m=-l,\dots,+l$ (Ausrichtung). Zu jedem $l$ gibt es $2l+1$ Orbitale, zu jedem $n$ gibt es $n^2$ Orbitale.

7.  **Wie viele und welche Knotenflächen hat das $3p$-Orbital?**\
    Radiale Knoten $n-l-1=1$ (eine Kugelschale bei $r=6\,a_0$). Winkelknoten $l=1$ (eine Ebene durch den Kern). Insgesamt $n-1=2$.

8.  **Die Tafel sagt: die Zahl der inneren Knotenflächen ist $n-1$. Stimmt das?**\
    Nein. $n-1$ ist die Gesamtzahl der Knotenflächen. Radiale Knoten gibt es $n-l-1$. Die Formel $n-1$ gilt für radiale Knoten nur bei s-Orbitalen. Ein $3d$-Orbital hat nach der falschen Formel zwei, in Wahrheit keinen.

9.  **Die Tafel sagt: die Zahl der ebenen Knotenflächen ist $l$. Stimmt das?**\
    Die Zahl $l$ stimmt für alle Winkelknoten, aber sie sind nicht immer eben. Das $d_{z^2}$-Orbital hat zwei Kegelflächen bei $54{,}7356^\circ$ und $125{,}2644^\circ$.

10. **Was ist der Unterschied zwischen $r$ und $R(r)$?**\
    $r$ ist der Abstand vom Kern, eine Koordinate. $R(r)$ ist die Radialfunktion, ein Faktor der Wellenfunktion. Sie bestimmt die Größe des Orbitals.

11. **Was ist der Produktansatz, und warum steht kein Minus zwischen den Winkelfunktionen?**\
    $\psi=R(r)\,\Theta(\theta)\,\Phi(\varphi)$. Nur beim Produkt trennen sich die Variablen in der Schrödinger-Gleichung in drei gewöhnliche Gleichungen. Bei einer Differenz geht das nicht.

12. **Was zeigt das Kundtsche Rohr, und was nicht?**\
    Es zeigt, dass Randbedingungen eine stehende Welle erzwingen. Das Pulver sammelt sich an den Bewegungsknoten, deren Abstand $\lambda/2$ ist. Man bestimmt damit die Wellenlänge von Schall. Orbitale kann man damit nicht bestimmen.

13. **Warum ist die Mücke an der Straßenlaterne nur eine begrenzte Analogie?**\
    Eine Mücke hat zu jedem Zeitpunkt einen Ort und eine klassische Flugbahn. Die Wellenfunktion beschreibt keine solche Bahn, sondern nur die Wahrscheinlichkeit, das Elektron bei einer Messung zu finden. Der Dozent warnte selbst davor, das klassische Bild zu übernehmen.

14. **Warum ist der Polarplot einer Winkelfunktion keine Wahrscheinlichkeitskontur?**\
    Der Polarplot zeigt nur die Abhängigkeit von der Richtung. Die Wahrscheinlichkeitsdichte enthält auch den Radialteil und das Quadrat der Funktion.

<a id="chap-aufgaben"></a>

## 13 Übungsaufgaben mit Lösungen

Alle Aufgaben sind eigene Übungen und stammen nicht vom Dozenten. Die Lösungen stehen direkt unter jeder Aufgabe. Konstanten: $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$, $m_\mathrm e=9{,}109\cdot10^{-31}\,\mathrm{kg}$, $a_0=0{,}0529\,\mathrm{nm}$, $1\,\mathrm{eV}=1{,}602\cdot10^{-19}\,\mathrm J$.

### 13.1 Quantenzahlen und Knotenflächen

**Aufgabe 1.** Gib alle erlaubten Kombinationen $(n,l)$ für $n=4$ an, nenne die Orbitalnamen und zähle die Orbitale und die Elektronenplätze.

*Lösung.* $l=0,1,2,3$: $4s$ (1 Orbital), $4p$ (3), $4d$ (5), $4f$ (7). Das sind $1+3+5+7=16=n^2$ Orbitale und $2n^2=32$ Elektronenplätze.

**Aufgabe 2.** Welche Tripel $(n,l,m)$ sind verboten? $(2,2,0)$, $(3,1,-2)$, $(1,0,0)$, $(4,3,-3)$, $(2,1,1)$, $(1,1,0)$.

*Lösung.* Erlaubt sind nur $l\le n-1$ und $\left|m\right|\le l$. Verboten: $(2,2,0)$ weil $l=2>n-1=1$; $(3,1,-2)$ weil $\left|m\right|=2>l=1$; $(1,1,0)$ weil $l=1>n-1=0$. Erlaubt: $(1,0,0)$, $(4,3,-3)$, $(2,1,1)$.

**Aufgabe 3.** Bestimme für $4s$, $4p$, $4d$, $4f$ und $5d$ die Zahl der radialen Knoten, der Winkelknoten und die Gesamtzahl.

*Lösung.*

| Orbital | radial $n-l-1$ | Winkel $l$ | gesamt $n-1$ |
|:--------|:----------------:|:------------:|:--------------:|
| $4s$  |        3         |      0       |       3        |
| $4p$  |        2         |      1       |       3        |
| $4d$  |        1         |      2       |       3        |
| $4f$  |        0         |      3       |       3        |
| $5d$  |        2         |      2       |       4        |

**Aufgabe 4.** Berechne die Radien der radialen Knoten des $3s$-Orbitals aus $R_{30}\propto 27-18r+2r^2$ (in Einheiten von $a_0$).

*Lösung.* $2r^2-18r+27=0\Rightarrow r=\dfrac{18\pm\sqrt{324-216}}4=\dfrac{9\pm3\sqrt3}2$, also $r_1\approx1{,}90\,a_0$ und $r_2\approx7{,}10\,a_0$.

**Aufgabe 5.** Die Tafel behauptet: „Anzahl der inneren Knotenflächen $=n-1$“. Finde ein Gegenbeispiel mit Orbitalen aus der Vorlesung.

*Lösung.* Das $3d$-Orbital: $n-1=2$, aber das Orbital hat keine Kugelschale als Knoten ($n-l-1=0$). Ebenso das $2p$-Orbital: $n-1=1$, tatsächlich $0$.

### 13.2 Orbitalfunktionen

**Aufgabe 6.** Zeige, dass $\hat\Lambda^2\cos\theta=2\cos\theta$ gilt (Eigenwert $l(l+1)$ mit $l=1$).

*Lösung.* $\hat\Lambda^2f=-\dfrac1{\sin\theta}\dfrac{\mathrm{d}}{\mathrm{d}\theta}\!\left(\sin\theta\,f'\right)$ für $f(\theta)=\cos\theta$, $f'=-\sin\theta$. Dann $-\dfrac1{\sin\theta}\dfrac{\mathrm{d}}{\mathrm{d}\theta}\bigl(-\sin^2\theta\bigr)=\dfrac{2\sin\theta\cos\theta}{\sin\theta}=2\cos\theta$.

**Aufgabe 7.** Bestimme die Normierung $N$ des $p_z$-Winkelanteils $N\cos\theta$.

*Lösung.* $N^2\int_0^{2\pi}\!\!\int_0^\pi\cos^2\theta\,\sin\theta\,\mathrm{d}\theta\,\mathrm{d}\varphi=N^2\cdot2\pi\cdot\dfrac23=1\Rightarrow N=\sqrt{3/(4\pi)}$.

**Aufgabe 8.** Welche Vorzeichen hat $d_{xy}\propto\sin^2\theta\,\sin2\varphi$ in den vier Quadranten der $xy$-Ebene? Wo liegen die Knotenebenen?

*Lösung.* In der $xy$-Ebene ($\theta=90^\circ$) ist das Vorzeichen $\operatorname{sgn}(\sin2\varphi)$: $+$ im ersten und dritten Quadranten, $-$ im zweiten und vierten. Die Knoten sind $\sin2\varphi=0$, also $\varphi=0^\circ,\,90^\circ$: die Ebenen $y=0$ und $x=0$.

**Aufgabe 9.** Berechne $f(\theta)=5(3\cos^2\theta-1)$ für $\theta=45^\circ$ und $\theta=75^\circ$ und gib das Vorzeichen an.

*Lösung.* $f(45^\circ)=5\,(3\cdot0{,}5-1)=2{,}5$ (positiv). $f(75^\circ)=5\,(3\cdot0{,}0670-1)=5\cdot(-0{,}799)=-3{,}99$ (negativ).

**Aufgabe 10.** Wie groß ist die Wahrscheinlichkeit, das Elektron im 1s-Zustand näher als $a_0$ am Kern zu finden?

*Lösung.* Nach Gleichung [(3.6)](#gl-p97) mit $R=a_0$: $P=1-\mathrm{e}^{-2}(1+2+2)=1-5\mathrm{e}^{-2}\approx0{,}323$, also $32{,}3\,\%$.

**Aufgabe 11.** Zeige, dass die radiale Verteilung $D(r)\propto r^2\mathrm{e}^{-2r/a_0}$ des 1s-Orbitals bei $r=a_0$ ihr Maximum hat.

*Lösung.* $\dfrac{\mathrm{d}}{\mathrm{d}r}\bigl(r^2\mathrm{e}^{-2r/a_0}\bigr)=\bigl(2r-\tfrac{2r^2}{a_0}\bigr)\mathrm{e}^{-2r/a_0}=0\Rightarrow r=a_0$.

### 13.3 Polar- und Kugelkoordinaten

**Aufgabe 12.** Gib den Punkt $(x,y)=(-1,\,1)$ in Polarkoordinaten an.

*Lösung.* $r=\sqrt2$, $\varphi=\operatorname{atan2}(1,-1)=135^\circ$ ($=3\pi/4$).

**Aufgabe 13.** Wandle $(x,y,z)=(1,\,1,\,\sqrt2)$ in Kugelkoordinaten um.

*Lösung.* $r=\sqrt{1+1+2}=2$, $\theta=\arccos(\sqrt2/2)=45^\circ$, $\varphi=\operatorname{atan2}(1,1)=45^\circ$.

**Aufgabe 14.** Wandle $(r,\theta,\varphi)=(3,\,60^\circ,\,30^\circ)$ in kartesische Koordinaten um.

*Lösung.* $x=3\sin60^\circ\cos30^\circ=3\cdot\tfrac{\sqrt3}2\cdot\tfrac{\sqrt3}2=2{,}25$; $y=3\sin60^\circ\sin30^\circ=\tfrac{3\sqrt3}4\approx1{,}299$; $z=3\cos60^\circ=1{,}5$.

**Aufgabe 15.** Zeige, dass die Jacobi-Determinante der Polarkoordinaten $J=r$ ist, und berechne damit die Fläche eines Kreissektors mit Radius $R$ und Öffnungswinkel $\alpha$.

*Lösung.* $J=\begin{vmatrix}\cos\varphi&-r\sin\varphi\\\sin\varphi&r\cos\varphi\end{vmatrix}=r\cos^2\varphi+r\sin^2\varphi=r$. Fläche: $\int_0^\alpha\!\!\int_0^Rr\,\mathrm{d}r\,\mathrm{d}\varphi=\tfrac12R^2\alpha$.

**Aufgabe 16.** Berechne das Volumen einer Kugelschale zwischen $R_1$ und $R_2$ mit $\mathrm{d}\tau=r^2\sin\theta\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}\varphi$.

*Lösung.* $4\pi\int_{R_1}^{R_2}r^2\,\mathrm{d}r=\tfrac{4\pi}3\bigl(R_2^3-R_1^3\bigr)$.

### 13.4 Kundtsches Rohr und stehende Wellen

**Aufgabe 17.** Im Kundtschen Rohr hat die Stimmgabel die Frequenz $f=2000\,\mathrm{Hz}$. Die Pulverhäufchen haben den Abstand $d=8{,}6\,\mathrm{cm}$. Bestimme die Schallgeschwindigkeit.

*Lösung.* $\lambda=2d=0{,}172\,\mathrm m$, $c=\lambda f=344\,\mathrm{m/s}$.

**Aufgabe 18.** Bei $c=343\,\mathrm{m/s}$ und $f=1715\,\mathrm{Hz}$ ist das Rohr beidseitig geschlossen und $0{,}60\,\mathrm m$ lang. Wie viele Häufchen entstehen?

*Lösung.* $\lambda=c/f=0{,}200\,\mathrm m$, $\lambda/2=0{,}100\,\mathrm m$. Aus $L=n\lambda/2$ folgt $n=6$. Zwischen den Enden sind $6$ Abschnitte, also $7$ Knoten (zwei davon an den Abschlüssen).

**Aufgabe 19.** Berechne die tiefsten drei Resonanzfrequenzen eines $0{,}50\,\mathrm m$ langen Rohres bei $343\,\mathrm{m/s}$, (a) beidseitig geschlossen, (b) einseitig offen.

*Lösung.* (a) $f_n=n\,c/(2L)=343,\,686,\,1029\,\mathrm{Hz}$. (b) $f_n=(2n-1)\,c/(4L)=171{,}5,\,514{,}5,\,857{,}5\,\mathrm{Hz}$.

**Aufgabe 20.** Die Schallgeschwindigkeit in Luft ist $c(\vartheta)=331{,}3\,\mathrm{m/s}\cdot\sqrt{1+\vartheta/273{,}15\,^\circ\mathrm C}$. Wie ändert sich der Häufchenabstand bei $2000\,\mathrm{Hz}$ von $20\,^\circ\mathrm C$ auf $30\,^\circ\mathrm C$?

*Lösung.* $c(20)=343{,}2\,\mathrm{m/s}$ und $c(30)=349{,}0\,\mathrm{m/s}$. $d=c/(2f)$ steigt von $8{,}58\,\mathrm{cm}$ auf $8{,}73\,\mathrm{cm}$.

**Aufgabe 21.** Welche Wellenlänge hat ein Elektron auf der zweiten Bohrschen Bahn, und wie viele Wellenlängen passen auf den Umfang?

*Lösung.* $r_2=4a_0$, Umfang $2\pi\cdot4a_0=8\pi a_0$. Aus $2\pi r_n=n\lambda_n$ folgt $\lambda_2=4\pi a_0\approx0{,}665\,\mathrm{nm}$. Es passen $n=2$ Wellenlängen auf den Umfang.

**Aufgabe 22.** Welche de-Broglie-Wellenlänge hat ein Elektron mit der kinetischen Energie $100\,\mathrm{eV}$ (nichtrelativistisch)?

*Lösung.* $p=\sqrt{2mE}=\sqrt{2\cdot9{,}109\cdot10^{-31}\cdot1{,}602\cdot10^{-17}}\,\mathrm{kg\,m/s}=5{,}40\cdot10^{-24}\,\mathrm{kg\,m/s}$, also $\lambda=h/p=1{,}23\cdot10^{-10}\,\mathrm m=0{,}123\,\mathrm{nm}$.

<a id="chap-uebersicht"></a>

## 14 Übersicht: hervorgehobene Inhalte

Diese Übersicht sammelt alle Inhalte, die in der Vorlesung oder in meiner Mitschrift hervorgehoben wurden, zur gezielten Wiederholung. Die Spalten zeigen, von wem die Hervorhebung stammt:

- **D**: Hervorhebung durch den Dozenten (Rahmen oder rotes Kreuz an der Tafel, ausdrückliche Aussage in der Aufnahme).

- **M**: Hervorhebung in meiner eigenen Mitschrift (rote oder gelbe Markierung, Kreuz, Rahmen, Randnotiz).

Eigene didaktische Empfehlungen stehen nie in dieser Tabelle, sondern in den blauen Merkkästen.

| Inhalt | Gleichung | Hervorhebung | Kap. |
|:---|:---|:---|---:|
| Welle-Teilchen-Dualismus | keine (Satz) | **D:** roter Rahmen, <span class="zeit">[Aufn. 0:26]</span> „Ganz wichtig, das muss man natürlich wissen“. **M:** rot, Kreuz im Kreis. | [2](#chap-wellen) |
| Dreidimensionale Schrödinger-Gleichung | $\partial_x^2\psi+\partial_y^2\psi+\partial_z^2\psi+\dfrac{8\pi^2m}{h^2}(E-V)\psi=0$ | **D:** <span class="zeit">[Aufn. 0:29]</span> „unbedingt auswendig wissen“. **M:** abgeschrieben, nicht markiert. | [3](#chap-schroedinger) |
| Bornsche Deutung | $\mathrm{d}P\propto\left\vert \psi\right\vert ^2\mathrm{d}\tau$ | **D:** roter Rahmen, <span class="zeit">[Aufn. 0:37]</span> „ganz wichtige Geschichte für uns Chemiker“. **M:** roter Rahmen, Kreuz im Kreis, „Wichtig“. | [3](#chap-schroedinger) |
| Punktdichte entspricht der Aufenthaltswahrscheinlichkeit | keine | **D:** <span class="zeit">[Aufn. 1:09]</span> bis <span class="zeit">[Aufn. 1:10]</span>, „rotes Kreuzchen“, „ganz fundamentale Geschichte“. Zuordnung des Kreuzes zur Punktdichte nur möglich, nicht gesichert; im Foto nicht belegbar (Transkript verstümmelt). | [3](#chap-schroedinger) |
| Quantenzahlen $n,l,m$ | $l\le n-1$, $\left\vert m\right\vert \le l$ | **D:** <span class="zeit">[Aufn. 0:47]</span> „müssten Sie schon auch wissen“. **M:** Kreuz im Kreis an der Tabelle, $m=-1,0,+1$ gelb. | [6](#chap-quantenzahlen) |
| Winkelfunktionen | trigonometrisch, siehe Tabelle | **D:** <span class="zeit">[Aufn. 0:48]</span> *nicht* auswendig zu lernen, nur dass es trigonometrische Funktionen sind. | [7](#chap-formen) |
| Ausrechnen der $3d_{z^2}$-Tabelle | $5(3\cos^2\theta-1)$ | **D:** <span class="zeit">[Aufn. 1:02]</span> „ich werde es eh nie machen“. **M:** Vermerk mit Smiley, sinngemäß nicht prüfungsrelevant. | [8](#chap-dz2) |
| f-Orbitale | keine | **M:** Vermerk „f-Orbital nicht“, nach meiner Angabe: nicht wichtig. **D:** <span class="zeit">[Aufn. 0:01]</span> nur „zum Anschauen“, keine Aussage zur Prüfung. | [1](#chap-einstieg) |
| **Anzahl der inneren Knotenflächen** | Tafel: $n-1$ (**falsch**). Richtig: radial $n-l-1$ | **D:** Rahmen und rotes Kreuz im Kreis (Foto <span class="zeit">[Aufn. 1:21]</span>). **M:** roter Rahmen, Kreuz, später „Falsch“, „wahrsch.: $n-l-1$“. | [9](#chap-knoten) |
| **Anzahl der ebenen Knotenflächen** | Tafel: $l$ (zu allgemein). Richtig: Winkelknoten $l$, auch Kegel | **D:** Rahmen und rotes Kreuz im Kreis. **M:** roter Rahmen, Kreuz. | [9](#chap-knoten) |
| **Vorzeichen der Orbitallappen** | $\psi=R\cdot Y$, Vorzeichen von $\psi$, nicht Ladung | **D:** <span class="zeit">[Aufn. 1:12]</span>, genannt als Prüfungsfrage. **M:** „Prüfungsfrage: Warum $-$ und $+$?“ | [7](#chap-formen) |

### Ausdrückliche Warnungen, die der Dozent nicht als wichtig bezeichnete

- Das Bild der Mücke an der Straßenlaterne ist nur begrenzt anwendbar; man wisse nur die Aufenthaltswahrscheinlichkeit, nicht die Bewegung <span class="zeit">[Aufn. 1:10]</span>. Siehe Abschnitt [3.5](#sec-muecke).

- Die Punktwolke zeigt *ein* Elektron und nicht einen Schwarm <span class="zeit">[Aufn. 0:49]</span>. Siehe Abschnitt [3.4](#sec-97).

### Wie sicher sind diese Angaben?

- Die Hervorhebungen an der Tafel stammen aus den Fotos (roter Rahmen um den Dualismus und die Bornsche Deutung, Kreuze im Kreis an den beiden Knoten-Kästen). Die Hervorhebungen der Mitschrift habe ich bei $300\,\mathrm{dpi}$ gelesen. Die Aussagen des Dozenten stammen aus dem Transkript.

- Das Transkript ist an mehreren Stellen verstümmelt, besonders bei <span class="zeit">[Aufn. 1:09]</span>, <span class="zeit">[Aufn. 1:12]</span> und <span class="zeit">[Aufn. 1:23]</span>. Wo ich den Wortlaut nur sinngemäß wiedergebe, steht es dabei.

- Eine Aussage des Dozenten zu einem Kreuz bei den trigonometrischen Funktionen (<span class="zeit">[Aufn. 0:47]</span>) ist im Transkript nicht zu verstehen. Ich habe sie nicht als Hervorhebung gewertet.

- Die automatisch erzeugte Zusammenfassung hat einige Fehler der Tafel stillschweigend verbessert und die Prüfungshinweise nicht herausgehoben. Sie zählt nicht als Quelle für Hervorhebungen.

- **Die fehlerhaften Tafelaussagen** (Knotenflächen) tragen ein rotes Kreuz des Dozenten und stehen in meiner Mitschrift. Die korrigierten Aussagen stehen im violetten Kasten in Kapitel [9](#chap-knoten).

- Meine Arbeitsnotizen („bitte nacharbeiten“, „bei 100 % verliert man die Kontur“, „Was ist ein Pleonasmus?“ und andere, siehe Tabelle in Kapitel [1](#chap-einstieg)) sind Aufgaben und keine Hervorhebungen.

- Der schwarze Rahmen um den Vermerk „aus letzter VL: Schrödinger nur mit Hamilton-Operator“ in meiner Mitschrift ist ein Verweis auf die Vorlesung vom 4. Dezember und keine Hervorhebung. Die Notiz „f-Orbital nicht“ steht dagegen in der Tabelle (nicht wichtig, ohne Aussage zur Prüfung).

## 15 Anhang

### 15.1 Ablauf der Vorlesung mit Zeitstempeln

Die Aufnahme dauert gut 85 Minuten und begann um 9:10 Uhr. Die Zeiten sind nach dem Transkript auf die Minute gerundet.

| Aufn. | Uhr | Inhalt |
|:---|:---|:---|
| 0:00 | 9:10 | Einstieg, Orbitalmodelle (s, p, d, f) |
| 0:05 | 9:15 | Radialteil und Winkelanteil (Tafel) |
| 0:08 | 9:18 | Winkelfunktionen der p- und d-Orbitale |
| 0:14 | 9:24 | Bohrsche Bahn und stehende Welle (Folie) |
| 0:16 | 9:26 | Exkurs Kundtsches Rohr |
| 0:23 | 9:33 | Bohrsches Postulat und stehende Welle |
| 0:26 | 9:36 | Welle-Teilchen-Dualismus |
| 0:29 | 9:39 | Dreidimensionale Schrödinger-Gleichung |
| 0:33 | 9:43 | Bornsche Deutung der Wellenfunktion |
| 0:38 | 9:48 | Quantenzahlen $n$, $l$, $m$, Spin |
| 0:47 | 9:57 | Hinweis zum Lernen der Quantenzahlen und Winkelfunktionen |
| 0:48 | 9:58 | Punktwolke, 97-Prozent-Kontur |
| 0:51 | 10:01 | Konstruktion des $3d_{z^2}$-Orbitals |
| 0:52 | 10:02 | Anekdote zu Orbitalmodellen im Museumsshop |
| 0:54 | 10:04 | Wertetabelle, Polardiagramm |
| 1:03 | 10:13 | Knotenflächen: s-Orbital |
| 1:10 | 10:20 | Mücke an der Straßenlaterne |
| 1:12 | 10:22 | p-Orbital, Vorzeichen, ebene Knotenfläche |
| 1:15 | 10:25 | d-Orbitale, innere und ebene Knoten |
| 1:16 | 10:26 | p-Orbital mit radialem Knoten, Konturdiagramm |
| 1:19 | 10:29 | d-Orbital |
| 1:20 | 10:30 | Zweifel an der Knotenformel, Korrektur |
| 1:24 | 10:34 | Abschluss der Orbitalgestalt, Ausblick auf die chemische Bindung |

### 15.2 Fotos

Es entstanden 40 Fotos. 20 davon sind abgedruckt, alle zugeschnitten, ohne Personen und ohne Metadaten. Die übrigen sind Dubletten, Hörsaalaufnahmen oder zeigen Personen so, dass ein Zuschnitt nichts mehr übrig ließe. Die Fotos tragen die Uhrzeit der Aufnahme.

### 15.3 Quellen

#### Eigene Unterlagen

- Fotos von Tafel, Folien und Modellen (Vorlesung vom 11. Dezember 2026).

- Handschriftliche Mitschrift (vier Seiten, bei $300\,\mathrm{dpi}$ gelesen).

- Tonaufnahme und das automatisch erzeugte Transkript der Aufnahme (fehleranfällig, nur mit Gegenprüfung benutzt).

- Die automatisch erzeugte Zusammenfassung (nicht als Quelle für Hervorhebungen benutzt).

#### Literatur und Quellen im Netz

Die folgenden Quellen habe ich am 11. Dezember 2026 gelesen (die Kürzel stehen im Text von Kapitel [2](#chap-wellen) und Kapitel [10](#chap-baerlapp)).

- A. Kundt: *Ueber eine neue Art akustischer Staubfiguren und über die Anwendung derselben zur Bestimmung der Schallgeschwindigkeit in festen Körpern und Gasen*. Annalen der Physik 127 (1866), S. 497 bis 523. DOI 10.1002/andp.18662030402 (Angabe nach der Literaturliste von \[B8\]; die Originalarbeit habe ich nicht gelesen).

- Wikipedia: *Lycopodium* (Systematik, Gattungsumfang). <https://en.wikipedia.org/wiki/Lycopodium>.

- R. C. Mundargi et al.: *Eco-friendly streamlined process for sporopollenin exine capsule extraction*. Scientific Reports 6 (2016), 19960. DOI 10.1038/srep19960 (Größe und Aufbau der Sporen von *Lycopodium clavatum*).

- UCMP Berkeley: *Lycophyta: Fossil Record*. <https://ucmp.berkeley.edu/plants/lycophyta/lycofr.html>.

- Wikipedia: *Baragwanathia* (Zeitspanne, Datierungsstreit). <https://en.wikipedia.org/wiki/Baragwanathia>.

- UCMP Berkeley: *Introduction to the Lycopsida*. <https://ucmp.berkeley.edu/IB181/VPL/Lyco/LycoTitle.html>.

- P. Kraft und Z. Kvaček: *Where the lycophytes come from? A piece of the story from the Silurian of peri-Gondwana*. Gondwana Research 45 (2017), S. 180 bis 190. DOI 10.1016/j.gr.2017.02.001 (Angabe nach der Literaturliste von \[B4\]).

- G. Mackenzie et al.: *Sporopollenin, the least known yet toughest natural biopolymer*. Frontiers in Materials 2 (2015). DOI 10.3389/fmats.2015.00066.

- Wikipedia: *Kundt’s tube*. <https://en.wikipedia.org/wiki/Kundt's_tube>.

Die Seite der Britannica zu *Baragwanathia* war nicht lesbar und ist nicht benutzt. Eine Arbeit von Gensel und Berry zur frühen Lycophyten-Evolution konnte ich nicht belegen und habe sie deshalb nicht zitiert.

#### Klassische Arbeiten und Lehrbücher

Diese Quellen stehen für die Herkunft der Begriffe. Ich habe den Inhalt dort nicht erneut nachgelesen. Alle Formeln dieses Skripts habe ich selbst mit einem Computeralgebrasystem nachgerechnet (Normierung, Eigenwertgleichungen, Nullstellen, Jacobi-Determinante, Wertetabelle).

- N. Bohr: *On the constitution of atoms and molecules*. Philosophical Magazine 26 (1913), S. 1 bis 25.

- E. Schrödinger: *Quantisierung als Eigenwertproblem (Erste Mitteilung)*. Annalen der Physik 79 (1926), S. 361 bis 376.

- M. Born: *Zur Quantenmechanik der Stoßvorgänge*. Zeitschrift für Physik 37 (1926), S. 863 bis 867.

- Übliche Lehrbücher der Quantenmechanik und Physikalischen Chemie für das Wasserstoffatom (Radialfunktionen, Kugelflächenfunktionen).

### 15.4 Offene Punkte

- Ob der Dozent die Knotenformel an der Tafel änderte, ist nicht dokumentiert (Abschnitt [9.2](#sec-knotenverlauf)).

- Das rote Kreuz bei <span class="zeit">[Aufn. 1:09]</span> gehört möglicherweise zur Punktdichte. Diese Zuordnung ist nicht gesichert, und das Foto kann sie nicht bestätigen (Abschnitt [3.4](#sec-97)).

- Die Zuordnung der Orbitalmodelle im Hörsaal bleibt offen (Kapitel [1](#chap-einstieg)).

- Die Folien zeigen keine Beschriftung ($n$, $l$); die Zuordnung zu Orbitalen beruht auf Knotenzählung (Abschnitt [7.5](#sec-forbitale) und Kapitel [7](#chap-formen)).

- Was der Dozent mit „$\Theta-\Phi$“ meinte, kann nur er selbst klären (Kapitel [5](#chap-separation)).

<a id="chap-weitere-uebungen"></a>

## 16 Weitere Übungen, Selbsttests, Wissensfragen und Rechenbeispiele

Dieses Kapitel sammelt eigene Aufgaben, Selbsttests, Wissensfragen und Rechenbeispiele zum Stoff der Stunde. Sie stammen nicht vom Dozenten und sind keine Aufgaben aus bewerteten Übungsblättern. Alle Zahlenwerte sind nachgerechnet. Die Kästen haben dieselben Farben wie im übrigen Text, die cyanfarbenen sind Selbsttests, die grünen Rechenbeispiele und Musterantworten.

### 16.1 Übungsaufgaben

Eigene Übungen. Sie sagen nichts darüber, was geprüft wird. A1 übt die vom Dozent genannten Quantenzahlen. Zuerst ohne Blick in die Lösungen rechnen.

1.  Welche Tripel $(n,l,m)$ sind erlaubt? (a) $(2,2,0)$, (b) $(3,1,-2)$, (c) $(4,3,-3)$, (d) $(1,0,0)$. Wie viele Orbitale und Elektronen hat die Schale $n=3$?

2.  Gib für $5p$ und für $3d_{z^2}$ die radialen Knoten, Winkelknoten und die Gesamtzahl an.

3.  Ein Elektron hat $v=2{,}19\cdot10^6\,\mathrm{m/s}$. Berechne $\lambda$ und vergleiche sie mit dem Umfang $2\pi a_0$ ($a_0=0{,}0529\,\mathrm{nm}$).

4.  Wie groß ist die Wahrscheinlichkeit, das 1s-Elektron bei $r<3\,a_0$ zu finden?

5.  Welche Werte von $L_z$ sind für ein $3d$-Elektron erlaubt (größter Wert in $\mathrm{J\,s}$)? Wie groß ist $\left|\mathbf L\right|$?

6.  Bei $E=-3{,}4\,\mathrm{eV}$ und bei $E=+3{,}4\,\mathrm{eV}$ im Feld eines Protons: Wann ist die Energie im behandelten Wasserstoffproblem gequantelt?

### 16.2 Lösungen

1.  (a) Nein, $l=2>n-1=1$. (b) Nein, $\left|m\right|=2>l=1$. (c) Ja ($4f$). (d) Ja ($1s$). Schale $n=3$: $1+3+5=9=n^2$ Orbitale, $2n^2=18$ Elektronen.

2.  $5p$: radial $5-1-1=3$, Winkel $1$, gesamt $4$. $3d_{z^2}$: radial $0$, Winkel $2$ (zwei Kegel), gesamt $2$.

3.  $\lambda=h/(m\,v)\approx3{,}32\cdot10^{-10}\,\mathrm m=0{,}332\,\mathrm{nm}$. Umfang $2\pi\cdot0{,}0529\,\mathrm{nm}=0{,}332\,\mathrm{nm}$: genau eine Wellenlänge passt auf die Bahn ($n=1$, Bohrsches Modell).

4.  $P=1-\mathrm{e}^{-6}(1+6+18)=1-25\,\mathrm{e}^{-6}\approx0{,}938$, also etwa $94\,\%$.

5.  $m=-2,\dots,+2$, also $L_z=-2\hbar,\dots,+2\hbar$, der größte ist $2\hbar=2{,}11\cdot10^{-34}\,\mathrm{J\,s}$. $\left|\mathbf L\right|=\sqrt6\,\hbar\approx2{,}45\,\hbar$ ist größer als $2\hbar$.

6.  Bei $-3{,}4\,\mathrm{eV}$ (gebunden): erlaubt sind nur $E_n=-13{,}6\,\mathrm{eV}/n^2$, hier $n=2$. Bei $+3{,}4\,\mathrm{eV}$ ist das Elektron nicht gebunden, es gibt Lösungen für jede Energie.

<a id="sec-zusammenfassung"></a>

### 16.3 Selbsttests mit Musterantworten

**Die dreidimensionale Schrödinger-Gleichung**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was besagt der Dualismus, und welche Gleichung verbindet beide Seiten? Schreibe die Schrödinger-Gleichung mit allen Größen auf. *Antwort: oben.*
>
> 2.  Für welche Zustände ist im Wasserstoffproblem die Energie gequantelt, und warum?
>
> **Muster:** (1) Das Elektron verhält sich je nach Versuch wie Teilchen oder Welle, verbunden durch $\lambda=h/p$; Gleichung [(3.1)](#gl-sg3d) mit $x,y,z$ in m, $\psi$ in $\mathrm m^{-3/2}$, $h$ in J s, $m$ in kg, $E$, $V$ in J. (2) Gebundene Zustände ($E<0$), weil nur dafür endliche, normierbare Lösungen existieren und das nur bei $E_n$ gelingt.

**Punktwolke, Kontur und die Grenze der Anschauung**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was bedeuten $\psi$, $\left|\psi\right|^2$ und $\left|\psi\right|^2\mathrm{d}\tau$? Welche Einheit hat jede Größe?
>
> 2.  Warum gibt es keine Kontur, die $100\,\%$ der Aufenthaltswahrscheinlichkeit umschließt?
>
> 3.  Wo liegt beim 1s-Orbital das Maximum von $\left|\psi\right|^2$ und wo das von $D(r)$? Warum unterscheiden sie sich?
>
> **Muster:** (1) $\psi$: Wellenfunktion ($\mathrm m^{-3/2}$, kann negativ sein); $\left|\psi\right|^2$: Dichte ($\mathrm m^{-3}$); $\left|\psi\right|^2\mathrm{d}\tau$: Wahrscheinlichkeit im Volumen, dimensionslos. (2) $P(r<R)<1$ für jedes endliche $R$, eine 100-Prozent-Kontur läge im Unendlichen. (3) $\left|\psi\right|^2$ am Kern, $D(r)$ bei $a_0$, weil das Volumen der Schale mit $r^2$ wächst und am Kern null ist.

**Die drei Quantenzahlen**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was legen $n$, $l$ und $m$ jeweils physikalisch fest? Warum hat $p_x$ keinen scharfen Wert von $L_z$, aber einen von $\left|\mathbf L\right|$?
>
> 2.  Was ist an den Tafelzeilen „$R(r)=$ Abstand“ und „$\Theta-\Phi$“ falsch?
>
> **Muster:** (1) $n$: Energie und Größe; $l$: Betrag $\sqrt{l(l+1)}\hbar$ und Form; $m$: $L_z=m\hbar$. $p_x$ ist Mischung aus $m=\pm1$, hat also kein scharfes $L_z$, gehört aber zu $l=1$ und hat daher $\left|\mathbf L\right|=\sqrt2\hbar$. (2) $R(r)$ ist eine Funktion und kein Abstand, zwischen $\Theta$ und $\Phi$ steht ein Produkt.

**Vom Winkelanteil zur Orbitalgestalt am Beispiel $3d_{z^2}$**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Welche Formen haben s-, p- und d-Orbitale? Welches d-Orbital fällt heraus?
>
> 2.  Beantworte die Prüfungsfrage zum Vorzeichen der Lappen in zwei Sätzen.
>
> **Muster:** (1) s Kugel, p Hantel mit Knotenebene, d vier Lappen mit wechselndem Vorzeichen, $d_{z^2}$ Keulen und Ring. (2) Es ist das Vorzeichen der Wellenfunktion, nicht die Ladung. Das relative Vorzeichen entscheidet bei Überlagerung über bindend oder antibindend.

**Knotenflächen**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist eine Knotenfläche? Welche Knotenzahlen hat $4d$, und warum gilt $l$ Winkelknoten nur für reelle Orbitale?
>
> **Muster:** Fläche mit $\psi=0$, $\psi$ wechselt das Vorzeichen. $4d$: radial $1$, Winkel $2$, gesamt $3$. Bei komplexen $Y_l^m$ hat die Dichte nur die Kegel, die Ebenen gibt es nur im Real- und Imaginärteil.

### 16.4 Rechenbeispiele und weitere Ergänzungen

**Welle-Teilchen-Dualismus**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Gleichung hinter dem Dualismus ist die de-Broglie-Beziehung
>
> $$
> \lambda=\frac hp,\qquad \lambda\approx\frac h{m\,v}\quad(v\ll c).
> 
> $$
>
> Dabei ist $\lambda$ die Wellenlänge in $\mathrm m$, $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$ das Plancksche Wirkungsquantum, $p$ der Impuls in $\mathrm{kg\,m/s}$, $m$ die Masse und $v$ die Geschwindigkeit. Die Näherung $p=m\,v$ gilt nur weit unter der Lichtgeschwindigkeit $c$. Für das Elektron im Wasserstoffatom ($v\approx2{,}19\cdot10^6\,\mathrm{m/s}$, etwa $1\,\%$ von $c$) ist sie erlaubt: $\lambda\approx0{,}332\,\mathrm{nm}$.

**Radialteil und Winkelteil**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Kugelkoordinaten.** Ein Punkt hat den Abstand $r\ge0$ vom Ursprung, den Polarwinkel $\theta\in[0,\pi]$ zur $z$-Achse und den Azimutwinkel $\varphi\in[0,2\pi)$ in der $xy$-Ebene:
>
> $$
> x=r\sin\theta\cos\varphi,\qquad y=r\sin\theta\sin\varphi,\qquad z=r\cos\theta .
> $$
>
> Das Volumenelement ist $\mathrm{d}\tau=r^2\sin\theta\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}\varphi$. Der Faktor $r^2\sin\theta$ erklärt, warum die radiale Verteilung $D(r)$ den Faktor $r^2$ enthält.
>
> **Woher die Quantenzahlen kommen.** (a) Nach einem Umlauf um die $z$-Achse muss $\Phi(\varphi+2\pi)=\Phi(\varphi)$ gelten, also $\Phi_m\propto\mathrm{e}^{\mathrm{i}m\varphi}$ mit ganzem $m$. Das ist dieselbe Bedingung wie bei der stehenden Welle auf der Kreisbahn. (b) Die Winkelgleichung hat auf der ganzen Kugel nur dann endliche Lösungen, wenn $l=0,1,2,\dots$ und $\left|m\right|\le l$ ist. (c) Für gebundene Zustände ($E<0$) hat die Radialgleichung nur dann im Unendlichen verschwindende Lösungen, wenn $E=E_n$ und $l\le n-1$ ist.

**Die drei Quantenzahlen**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> - $n$ legt beim Wasserstoffatom die Energie $E_n=-13{,}6\,\mathrm{eV}/n^2$ und die Größe des Orbitals fest. Bei Atomen mit mehreren Elektronen hängt die Energie auch von $l$ ab.
>
> - $l$ legt den *Betrag* des Bahndrehimpulses fest: $\left|\mathbf L\right|=\sqrt{l(l+1)}\,\hbar$. Das gilt für alle Orbitale zu diesem $l$, auch für die reellen wie $p_x$ und $p_y$.
>
> - $m$ legt die *Komponente* des Bahndrehimpulses längs der $z$-Achse fest:
>
> <a id="gl-lz"></a>
>
>   $$
>   L_z=m\,\hbar,\qquad m=-l,\dots,+l .
>
>     
>   $$
>
>   Dabei ist $\hbar=h/2\pi=1{,}055\cdot10^{-34}\,\mathrm{J\,s}$. Das Orbital $Y_l^m\propto\mathrm{e}^{\mathrm{i}m\varphi}$ ist eine Eigenfunktion von $\hat L_z=-\mathrm{i}\hbar\,\partial/\partial\varphi$ mit dem Eigenwert $m\hbar$. Für $l=1$ gibt es drei erlaubte Einstellungen der $z$-Komponente: $-\hbar$, $0$, $+\hbar$. Der Name „Magnetquantenzahl“ kommt daher, dass ein Magnetfeld in $z$-Richtung die Energie der Zustände je nach $m$ verschiebt (Zeeman-Effekt). Ohne Magnetfeld haben alle $m$ eines $l$ dieselbe Energie, deshalb ist die Ausrichtung der Orbitale im Raum zunächst willkürlich.
>
> **Gültigkeit:** $L_z=m\hbar$ hat nur bei den komplexen $Y_l^m$ einen scharfen Wert. Die reellen Orbitale $p_x$, $p_y$, $d_{xy}$ und andere sind Mischungen aus $+m$ und $-m$. Bei ihnen ist $\left|\mathbf L\right|$ weiterhin bestimmt, aber $L_z$ nicht. Alle reellen Orbitale mit $m=0$ haben dagegen ein scharfes $L_z=0$: das s-Orbital, $p_z$ und $d_{z^2}$.

**Winkelfunktionen**

> [!VERTIEFUNG] Freiwillige Vertiefung: Tafel der Winkelfunktionen
> Die Tabelle der Winkelfunktionen mit Maßstabsfaktor $N$ und die Nachprüfung stehen in [Kapitel 7](#chap-formen) („Die Formen der Atomorbitale“). Sie ist laut Dozent nicht zu lernen.

**Vom Winkelanteil zur Orbitalgestalt am Beispiel $3d_{z^2}$**

> [!VERTIEFUNG] Freiwillige Vertiefung: Rechnung zu $3d_{z^2}$
> Zum Verständnis genügt: $f(\theta)\propto3\cos^2\theta-1$ ist bei $\theta=0^\circ$ positiv (Keulen), bei $90^\circ$ negativ (Ring) und null bei $\cos\theta=\pm1/\sqrt3$, also $54{,}74^\circ$ und $125{,}26^\circ$ (zwei Kegel). Wertetabelle, Polardiagramm und Nachrechnung stehen in der Langfassung (Kapitel „Konstruktion des $3d_{z^2}$-Orbitals“).

**Rechenbeispiele**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): de-Broglie-Wellenlänge eines beschleunigten Elektrons
> Ein Elektron wird aus der Ruhe mit $U=100\,\mathrm V$ beschleunigt. Aus $e\,U=\tfrac12m\,v^2$ folgt $p=\sqrt{2\,m\,e\,U}$ und
>
> $$
> \lambda=\frac{h}{\sqrt{2\,m\,e\,U}}=\frac{6{,}626\cdot10^{-34}}{\sqrt{2\cdot9{,}109\cdot10^{-31}\cdot1{,}602\cdot10^{-19}\cdot100}}\,\mathrm m\approx0{,}123\,\mathrm{nm}.
> $$
>
> Gültigkeit: $v\approx5{,}9\cdot10^6\,\mathrm{m/s}$ ist nur etwa $2\,\%$ von $c$, die Näherung $p=m\,v$ ist erlaubt. Die Wellenlänge liegt in der Größe von Atomabständen.

**Rechenbeispiele**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Wahrscheinlichkeit im 1s-Orbital
> Für $R=a_0$ gibt Gleichung [(3.6)](#gl-p97) $P(r<a_0)=1-\mathrm{e}^{-2}(1+2+2)=1-5\,\mathrm{e}^{-2}\approx0{,}323$. Das Elektron ist mit etwa $32\,\%$ innerhalb der ersten Bohrschen Bahn und mit $68\,\%$ außerhalb.

### 16.5 Weitere Abbildungen

**Stehende Welle und Quantelung**

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/zusatz-01.svg" alt="Eigene Zeichnung zur Folie. Die graue Linie ist die Bahn, die farbige die Welle. Rechts springt sie nach einem Umlauf." loading="lazy" />

<figcaption>

Abbildung 16.1: Eigene Zeichnung zur Folie. Die graue Linie ist die Bahn, die farbige die Welle. Rechts springt sie nach einem Umlauf.

</figcaption>

</figure>

**Form, Ausrichtung und Vorzeichen**

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/zusatz-02.svg" alt="Eigene Zeichnung: Polarplot einiger Winkelfunktionen. Der Abstand vom Ursprung ist der Betrag der Winkelfunktion, die Farbe ihr Vorzeichen (rot , blau" loading="lazy" />

<figcaption>

Abbildung 16.2: Eigene Zeichnung: Polarplot einiger Winkelfunktionen. Der Abstand vom Ursprung ist der Betrag der Winkelfunktion, die Farbe ihr Vorzeichen (rot $+$, blau $-$). Das ist die Winkelfunktion allein und keine Wahrscheinlichkeitskontur.

</figcaption>

</figure>

### 16.6 Typische Fehler und Wissensfragen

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
