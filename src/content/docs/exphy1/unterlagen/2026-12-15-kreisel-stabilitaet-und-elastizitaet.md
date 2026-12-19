---
title: "Vorlesung 15.12.2026: Kreiselbewegung, Stabilität freier Drehachsen und Elastizität"
description: "Drehmomentfreier und schwerer Kreisel mit Präzession, Stabilität freier Drehachsen, Kreiselkompass, die Erde als Kreisel und das Hookesche Gesetz mit Querkontraktion, Kompression und Scherung."
weight: 2
datum: 2026-12-15
---

- **Thema:** Kreiselbewegung, Stabilität freier Drehachsen und Elastizität
- **Fach:** Experimentalphysik 1
- **Vorlesung vom:** 15. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

*Zum Nacharbeiten, für Studierende der Technischen Physik*

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.


## Zusammenfassung

Das Skript arbeitet die Vorlesung vom 15. Dezember 2026 nach. Sie schloss die Rotation starrer Körper ab und begann das Kapitel über Festkörper. Behandelt wurden der drehmomentfreie und der schwere symmetrische Kreisel mit der Präzessionsfrequenz, die Stabilität freier Drehachsen aus den Eulerschen Gleichungen, der kardanisch aufgehängte Kreisel, der Kreisel unter Zwang mit dem Kreiselkompass, die Erde als symmetrischer Kreisel und zuletzt das Hookesche Gesetz mit Querkontraktion, Kompression und Scherung. Das Skript folgt dem Gang der Vorlesung, ergänzt die Tafelrechnungen Zeile für Zeile und rechnet alle Formeln nach. Wo die Tafel oder die Aufnahme unklar ist, steht das im Text.

## Hinweise zur Benutzung

Die Vorlesung „Experimentalphysik 1“ hält Prof. Dr. Jörg Kröger. Wo im Skript „der Dozent“ steht, ist er gemeint.

**Woher stammen die Aussagen?** Jede Aussage gehört zu einer von mehreren Sorten, die man am Aussehen erkennt:

- **Normaler Text** gibt den Inhalt der Vorlesung wieder. Wo möglich, steht dahinter ein Zeitstempel <span class="zeit">[Aufn. 0:19]</span> auf der Tonaufnahme.

- **Grüne Kästen** sind eigene Ergänzungen: Standardwissen der Mechanik, Herleitungen und eigene Rechnungen. Sie standen nicht in der Vorlesung. Alle Formeln und Zahlen sind nachgerechnet, Zahlenwerte aus der Literatur sind als solche gekennzeichnet.

- **Orange Kästen** („Noch nicht sicher“) enthalten Aussagen, die ich nicht belegen kann, oder Stellen, an denen die Aufnahme nicht zu verstehen war.

- **Blaue Kästen** enthalten Merksätze und eigene Lernempfehlungen. Rote Kästen warnen vor typischen Fehlern.

**Violette Kästen** mit dem Titel „Besonders wichtig“ enthalten Inhalte, die der Dozent oder meine Mitschrift ausdrücklich hervorgehoben haben. Unter jedem Kasten steht, *von wem* die Hervorhebung stammt. Es gibt zwei Herkünfte:

- **Dozent:** ein Rahmen an der Tafel oder auf der Folie oder eine ausdrückliche Aussage in der Aufnahme.

- **Eigene Mitschrift:** Rahmen, Markierung oder Randnotiz in meiner handschriftlichen Mitschrift. Das ist meine eigene Gewichtung und keine Aussage des Dozenten.

Eigene Lernempfehlungen stehen *nicht* in einem violetten Kasten, sondern in einem blauen Merkkasten mit dem Vermerk „eigene Empfehlung“. Eine Übersicht aller Hervorhebungen steht in Kapitel [10](#chap-uebersicht).

**Zeitangaben.** Die Aufnahme begann um 17:00 Uhr. Ein Stempel <span class="zeit">[Aufn. 1:12]</span> bedeutet 1 Stunde 12 Minuten nach Beginn, also 18:12 Uhr. Die Fotos tragen die Uhrzeit ihrer Aufnahme. Zwischen 0:52 und 0:56 ist die Aufnahme lückenhaft, der Dozent machte Platz an der Tafel.

**Abweichungen von den Folien und der Tafel.** Einzelne Aussagen an der Tafel sind nicht korrekt (Abschnitt [11.1](#sec-fehlerliste)). Das Skript korrigiert nichts stillschweigend: Es zeigt zuerst, was an der Tafel stand, und danach die richtige Aussage.

**Schreibweise.** Vektoren stehen fett ($\boldsymbol{L}$, $\boldsymbol{\omega}$), der Trägheitstensor als fetter Großbuchstabe ($\mathbf{I}$). Die Hauptachsen heißen $a$, $b$, $c$, die zugehörigen Trägheitsmomente $I_a\le I_b\le I_c$. Die Winkelgeschwindigkeit der Eigenrotation heißt $\omega$, die der Präzession $\omega_P$.

**Quellen.** Das Quellenverzeichnis am Ende nennt Folien, Fotos, Mitschrift und Aufnahme. Zwei Quellen sind fehleranfällig: das automatische Transkript der Aufnahme und die automatisch erzeugte Zusammenfassung. Das Transkript verwechselt oft Fachwörter (zum Beispiel „Rezession“ statt Präzession). Zahlen und Formeln habe ich nur übernommen, wenn sie mit den Fotos der Tafel oder einer eigenen Rechnung übereinstimmen. Die Zusammenfassung zählt nicht als Hervorhebung.

<a id="chap-rueckblick"></a>

## 1 Rückblick und Überblick

### 1.1 Der Rückblick zu Beginn

Die Vorlesung begann mit einer Zusammenfassung der letzten Stunde. Der Dozent schrieb vier Stichpunkte an die Tafel (Abbildung [1.1](#abb-uebersicht)) und sprach sie durch <span class="zeit">[Aufn. 0:00]</span>:

<figure id="abb-uebersicht">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_uebersicht.jpg" alt="Tafel zu Beginn: Trägheitstensor, Trägheitsellipsoid, Eulersche Gleichungen und die Nutationsbewegung des drehmomentfreien symmetrischen Kreisels. Eig" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 1.1: Tafel zu Beginn: Trägheitstensor, Trägheitsellipsoid, Eulersche Gleichungen und die Nutationsbewegung des drehmomentfreien symmetrischen Kreisels. *Eigene Aufnahme in der Vorlesung, 17:05 Uhr.*

</figcaption>

</figure>

- **Trägheitstensor $\mathbf{I}$.** Er verknüpft Drehimpuls und Winkelgeschwindigkeit: $\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}$. Die doppelte Unterstreichung zeigt an, dass es sich um einen Tensor handelt, also um eine Matrix <span class="zeit">[Aufn. 0:00]</span>. Die Rotationsenergie ist $W_{\mathrm{rot}}=\tfrac12\,\boldsymbol{\omega}^{T}\mathbf{I}\,\boldsymbol{\omega}$.

- **Folge des Tensorcharakters.** Die Gleichung sieht aus wie bei der Drehung um eine feste Achse (dort gilt für die Komponente entlang der Achse $L_{\mathrm{Achse}}=I_{\mathrm{Achse}}\,\omega$). Weil $\mathbf{I}$ aber ein Tensor ist, zeigen $\boldsymbol{L}$ und $\boldsymbol{\omega}$ im Allgemeinen *nicht* mehr in dieselbe Richtung <span class="zeit">[Aufn. 0:01]</span>.

- **Trägheitsellipsoid.** Es ist die Fläche $1=\boldsymbol{\rho}^{T}\mathbf{I}\,\boldsymbol{\rho}$. Entlang einer Richtung $\boldsymbol{\rho}$ liest man an der Spitze des Vektors den Wert $1/\sqrt{I}$ für das Trägheitsmoment in dieser Richtung ab <span class="zeit">[Aufn. 0:02]</span>.

- **Eulersche Gleichungen.** $\mathbf{I}\,\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}=\boldsymbol{M}$. Der Dozent sagte, sie seien „vom Himmel gefallen“, weil er sie nicht bewiesen habe <span class="zeit">[Aufn. 0:03]</span>.

Die Eulerschen Gleichungen „brauchen wir und werden wir heute brauchen“, um die Dynamik des Kreisels zu durchleuchten <span class="zeit">[Aufn. 0:02]</span>. Ihr Vorteil ist, dass sie im körperfesten Bezugssystem gelten. Dort ist der Trägheitstensor eine Matrix mit zeitlich konstanten Einträgen, und im besten Fall ist dieses System das Hauptachsensystem, in dem $\mathbf{I}$ nur Einträge auf der Diagonale hat <span class="zeit">[Aufn. 0:03]</span>.

> [!MERKE] Merke (eigene Empfehlung)
> Die Eulerschen Gleichungen sind der Werkzeugkasten für den Rest der Vorlesung. Der Dozent hat sie nicht ausdrücklich als wichtig oder prüfungsrelevant bezeichnet, nur als etwas, das „wir heute brauchen“. Deshalb steht dieser Kasten in Blau.
>
> $$
> \mathbf{I}\,\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}=\boldsymbol{M}.
> $$
>
> Die linke Seite steht im körperfesten System $K$, das äußere Drehmoment $\boldsymbol{M}$ im Laborsystem $L$ (Klammern „in K“ und „in L“ an der Tafel). Die Gleichung ist deshalb noch keine Gleichung in einem einzigen System, „aber das Beste, was wir machen können“ <span class="zeit">[Aufn. 0:04]</span>. Für eine Rechnung in Komponenten muss man das Drehmoment ebenfalls ins körperfeste System umrechnen, indem man den im Laborsystem gegebenen Vektor mit der Drehmatrix des Körpers in dieses System dreht. Die Komponentengleichungen in [Abschnitt 4.2](#ref-euler-ausgang) gelten nur, wenn alle Größen im selben System stehen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Im Hauptachsensystem lauten die Eulerschen Gleichungen in Komponenten
>
> $$
> \begin{align*}
>   I_a\dot\omega_a &= (I_b-I_c)\,\omega_b\omega_c + M_a,\\
>   I_b\dot\omega_b &= (I_c-I_a)\,\omega_c\omega_a + M_b,\\
>   I_c\dot\omega_c &= (I_a-I_b)\,\omega_a\omega_b + M_c.
> \end{align*}
> $$
>
> Das ist die Form, die der Dozent in Kapitel [4](#chap-stabilitaet) für $\boldsymbol{M}=\boldsymbol{0}$ benutzt (Tafel, Abbildung [4.2](#abb-hilfsgroessen)). Sie folgt aus $\boldsymbol{\omega}\times\boldsymbol{L}$ mit $\boldsymbol{L}=(I_a\omega_a,I_b\omega_b,I_c\omega_c)$.

### 1.2 Ablauf der Vorlesung

| Aufnahme | Thema | Kapitel |
|:---|:---|:---|
| <span class="zeit">[Aufn. 0:00]</span> | Rückblick: Tensor, Ellipsoid, Eulersche Gleichungen | [1](#chap-rueckblick) |
| <span class="zeit">[Aufn. 0:05]</span> | Versuche zum drehmomentfreien Kreisel, Sichtbarmachen der momentanen Drehachse | [2](#chap-versuche) |
| <span class="zeit">[Aufn. 0:11]</span> | Schwerer Kreisel, Fahrradrad, Kinderkreisel, kardanischer Kreisel | [3](#chap-schwerer) |
| <span class="zeit">[Aufn. 0:20]</span> | Herleitung der Präzessionsfrequenz (Folien 76 bis 78) | [3](#chap-schwerer) |
| <span class="zeit">[Aufn. 0:30]</span> | Stabilität freier Achsen, Video, Eulersche Gleichungen (Folie 84) | [4](#chap-stabilitaet) |
| <span class="zeit">[Aufn. 0:48]</span> | Kardanisch aufgehängter Kreisel, Kreisel unter Zwang (Folien 85 und 86) | [5](#chap-zwang) |
| <span class="zeit">[Aufn. 1:02]</span> | Kreiselkompass (Folie 87) | [5](#chap-zwang) |
| <span class="zeit">[Aufn. 1:07]</span> | Die Erde als symmetrischer Kreisel (bis Folie 91) | [6](#chap-erde) |
| <span class="zeit">[Aufn. 1:13]</span> | Kapitel 6: Festkörper, Hookesches Gesetz, Querkontraktion, Kompression, Scherung | [7](#chap-festkoerper) |
| <span class="zeit">[Aufn. 1:25]</span> | Klausur, Wackelstein | [8](#chap-klausur) |

Die Folien 72 bis 75 der Rotation um freie Achsen (Nutation, Rastpolkegel) standen schon im Skript zur Vorlesung vom 9. Dezember. Der Dozent knüpfte hier an sie an.

<a id="sec-arbeitsnotizen"></a>

### 1.3 Meine Arbeitsnotizen und wo sie erledigt sind

Meine Mitschrift enthält blaue Randnotizen, die Aufgaben für dieses Skript sind. Sie zählen nicht als Hervorhebung. Die Tabelle zeigt, wo jede Notiz abgearbeitet ist.

| Notiz in der Mitschrift | Erledigt in |
|:---|:---|
| „2. Exp: Das Bild + Video“ (Sichtbarmachen der Drehachse) | Abschnitt [2.2](#sec-drehachse), Abbildung [2.2](#abb-sichtbar). Das Video liegt nur lokal vor, im Repository sind keine Aufnahmen. |
| „3. Exp: Schwebender Kreisel ?“ | Abschnitt [2.3](#sec-magnet). |
| „Hier fehlt was Großes, bitte aus Bild ergänzen“ (Fall 1) | Abschnitt [4.4](#sec-fall1) mit Tafelfoto, Abbildung [4.3](#abb-fall1). |
| „Bild: Seite, das was er da an die Seite geschrieben hat, bzw. A, B, C = Hauptträgheitsachsen“ | Abschnitt [4.3](#sec-hilfsgroessen), Abbildung [4.2](#abb-hilfsgroessen). $A$, $B$, $C$ sind Abkürzungen für Verhältnisse von Trägheitsmomenten und keine Achsen. |
| „Was ist das hier in  “nahezu gleich”?“ (Fall 2, „nahezu gleich“ eingekreist; die Handschrift ist schwer zu lesen) | Abschnitt [4.7](#sec-nahezu). |
| „Auch keine Ahnung, bitte Tafelbild einfügen“ (Ende von Fall 2) | Abbildung [4.4](#abb-fall2), Abschnitt [4.5](#sec-fall2). |
| „Aufsicht: ich kann nicht malen, deswegen auch hier nur das Tafelbild“ und „Seitenansicht: bitte nimm das Tafelbild, auch Skizze von Tafel $\boldsymbol{\omega}$, $\boldsymbol{L}$ und B-Achse sind komplanar“ | Abschnitt [5.2](#sec-zwang), Abbildung [5.3](#abb-aufsicht). |
| „Bitte Definitionen vervollständigen“ (Querkontraktion, Kasten mit $\kappa=1/K=\frac3E(1-2\mu)$) | Abschnitt [7.6](#sec-definitionen). |

Die Randnotizen „Folie 85 kurz behandelt“ und „Folie 86 nur kurz behandelt“ sind Hinweise auf den Umfang und keine Aufgaben. Der Vermerk „neue Präsentation“ bei Folie 3 der Festkörper bedeutet, dass die Folien zu Kapitel 6 neu nummeriert sind (Folie 1 ist die erste Folie von Kapitel 6).

<a id="chap-versuche"></a>

## 2 Der drehmomentfreie symmetrische Kreisel: Versuche

Der Dozent hatte für diese Stunde viele Versuche vorbereitet (Abbildung [2.1](#abb-aufbau)). Sie zeigen die Begriffe, die in den letzten Stunden theoretisch eingeführt wurden.

<figure id="abb-aufbau">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/versuch_aufbau.jpg" alt="Der Versuchstisch vor der Vorlesung. Von links nach rechts: der Aufbau mit Querstange für das Fahrradrad, der blaue kardanisch aufgehängte Kreisel, da" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 2.1: Der Versuchstisch vor der Vorlesung. Von links nach rechts: der Aufbau mit Querstange für das Fahrradrad, der blaue kardanisch aufgehängte Kreisel, das Fahrrad-Vorderrad und die Drehscheibe. *Eigene Aufnahme in der Vorlesung, 16:44 Uhr.*

</figcaption>

</figure>

- **Drehmomentfrei** heißt: Die Summe aller äußeren Drehmomente um den Massenmittelpunkt ist null, $\boldsymbol{M}=\boldsymbol{0}$. Der Drehimpuls $\boldsymbol{L}$ bleibt dann nach Betrag und Richtung konstant.

- **Symmetrischer Kreisel** heißt: Zwei der drei Hauptträgheitsmomente sind gleich. Die dritte Achse ist die **Figurenachse**.

### 2.1 Versuch 1: Der Kreisel auf der Spitze

Der Dozent zeigte einen symmetrischen Kreisel, dessen Massenmittelpunkt ungefähr in der Spitze liegt <span class="zeit">[Aufn. 0:05]</span>. Lagert man ihn auf dieser Spitze, ist er näherungsweise drehmomentfrei gelagert. Man müsste ihn dann auch schräg stellen können, ohne dass er umkippt.

Das gelang nur eingeschränkt: Die Spitze liegt in einer Mulde, und sobald der Kreisel schräg steht, geht sie ein wenig aus der Mulde heraus. Der Dozent sagte, der Kreisel sei nicht schön austariert und müsste an dieser Stelle neu justiert werden <span class="zeit">[Aufn. 0:06]</span>.

Das typische Bild ist trotzdem zu sehen: Die Figurenachse ist die Symmetrieachse des Kreisels. Wird der Kreisel angedreht, so ist die Drehimpulsachse raumfest, und die Figurenachse läuft auf einem Kegel um sie herum. Diese Kippbewegung heißt **Nutation** <span class="zeit">[Aufn. 0:06]</span>. Der Drehimpuls bleibt dabei nach Richtung und Betrag gleich, obwohl die Figurenachse dauernd kippt.

Meine Mitschrift hält fest: Der Dozent schlägt gegen den Kreisel, damit er nutiert.

<a id="sec-drehachse"></a>

### 2.2 Versuch 2: Die momentane Drehachse sichtbar machen

Die Folie 75 zeigt einen Kniff, mit dem man die *momentane Drehachse* sichtbar macht (Abbildung [2.2](#abb-sichtbar)). Am Kreisel sitzt eine Farbscheibe, die in drei Sektoren geteilt ist (rot, weiß, schwarz). Ein Metallstab, der aus der Mitte herausragt, ist die Figurenachse des Kreisels <span class="zeit">[Aufn. 0:07]</span>.

<figure id="abb-sichtbar">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_sichtbarmachung.jpg" alt="Folie 75 (links) und das projizierte Bild der Farbscheibe (rechts). Auf der Folie: „Am Ort des Durchstoßpunktes der momentanen Drehachse ist die Farbs" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 2.2: Folie 75 (links) und das projizierte Bild der Farbscheibe (rechts). Auf der Folie: „Am Ort des Durchstoßpunktes der momentanen Drehachse ist die Farbsegmentierung deutlich zu erkennen, da die Bahngeschwindigkeit wegen des geringen Abstands zur Drehachse klein ist; überall sonst sind die Farben verwischt.“ *Eigene Aufnahme in der Vorlesung, 16:59 Uhr.*

</figcaption>

</figure>

Der Dozent drehte den Kreisel an und stieß ihn an, sodass er nutierte. Man erkennt:

- Die Figurenachse wandert auf einem Kegel um die momentane Drehachse <span class="zeit">[Aufn. 0:07]</span>.

- Weg von der Drehachse mischen sich beim Drehen die Farben. In der Nähe des Durchstoßpunktes der momentanen Drehachse kann man die Farbsektoren gut erkennen, weil sich dort die Scheibe kaum bewegt <span class="zeit">[Aufn. 0:08]</span>.

- Der Durchstoßpunkt der momentanen Drehachse wandert auf der Scheibe. Er fällt nicht mit der Figurenachse zusammen <span class="zeit">[Aufn. 0:09]</span>.

Das Video dieses Versuchs liegt nur in meinem lokalen Archiv, im Repository sind keine Aufnahmen. Der Dozent sagte, jeder könne den Versuch nach der Vorlesung selbst ausprobieren <span class="zeit">[Aufn. 0:09]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Warum bleibt die Farbscheibe am Durchstoßpunkt erkennbar? Die Bahngeschwindigkeit eines Punktes im Abstand $r$ von der momentanen Drehachse ist $v=\omega\,r$. Nahe der Achse ist $r$ klein, also bewegt sich die Scheibe dort kaum, und das Auge sieht die einzelnen Farben. Weiter außen ist $v$ groß, und die drei Farben verschmieren zu einem Mischton.

<a id="sec-magnet"></a>

### 2.3 Versuch 3: Der schwebende Kreisel

Meine Mitschrift enthält die Notiz „3. Exp: schwebender Kreisel ?“. Der Dozent erwähnte dazu einen Kreisel aus Magneten, den man in einem Magnetfeld schweben lassen kann <span class="zeit">[Aufn. 0:09]</span>.

Er sagte, dass die Anordnung dafür sehr sauber stehen muss, mit der Fläche parallel zum Boden. Dann könne man einen symmetrischen, drehmomentfreien Kreisel schön schweben sehen. Der Versuch ließ sich in der Vorlesung nicht durchführen, weil das Magnetfeld nicht ausreichend gleichmäßig war. Es sei ein Spiel, das man sich zu Weihnachten wünschen könne: „nicht teuer, aber man kann den ganzen Tag damit verbringen, das zu justieren“ <span class="zeit">[Aufn. 0:10]</span>.

> [!UNSICHER] Noch nicht sicher
> Das Transkript ist an dieser Stelle verstümmelt („ein magnetischer, der kann auch einen Magneten anziehen“). Ich habe aus dem Zusammenhang geschlossen, dass es sich um einen schwebenden Magnetkreisel handelt. Der Name des Spielzeugs wurde nicht genannt, und der Versuch kam nicht zustande. Eine physikalische Erklärung gab es in der Vorlesung nicht.

<a id="chap-schwerer"></a>

## 3 Der schwere symmetrische Kreisel und die Präzession

Der Dozent führte neben dem drehmomentfreien Kreisel eine weitere Bewegung vor: die **Präzession** <span class="zeit">[Aufn. 0:11]</span>. Sie tritt auf, sobald der Kreisel „schwer“ ist, das heißt, sobald die Schwerkraft ein Drehmoment erzeugt. Das ist der Fall, wenn der Massenmittelpunkt nicht im Aufhängepunkt liegt <span class="zeit">[Aufn. 0:12]</span>.

### 3.1 Versuche

**Das Fahrradrad** (Aufnahme ab <span class="zeit">[Aufn. 0:12]</span>). Der Dozent empfahl, vor dem Verschrotten eines alten Fahrrads das Vorderrad auszubauen, die Felge mit einem um sie gewickelten Gewicht zu beschweren (großes Trägheitsmoment) und eine Achse hindurchführen zu lassen, damit man das Rad auf einer Seite in die Hand nehmen kann <span class="zeit">[Aufn. 0:12]</span>.

- Hält man das ruhende Rad an der Achse, fällt es herunter, sobald man die Achse loslässt.

- Hält man das schnell drehende Rad an der Achse, fällt es nicht herunter. Das Rad „weicht senkrecht zum Herunterfallen aus“ <span class="zeit">[Aufn. 0:13]</span>.

- Als Gegenprobe gegen den Verdacht, es klebe etwas an der Hand, hängte er die Achse in eine Schlinge. Auch dann fällt das drehende Rad nicht <span class="zeit">[Aufn. 0:13]</span>.

- Weil der Massenmittelpunkt nicht im Aufhängepunkt liegt (der Dozent sagte, er sei „weg von der Drehachse“), nennt man das einen **schweren Kreisel** <span class="zeit">[Aufn. 0:14]</span>.

Der Dozent bat die Studierenden, das Rad nach der Vorlesung selbst anzuwerfen und zu fühlen, was es heißt, die Richtung der Drehachse zu ändern: Man übt dann selbst ein Drehmoment aus, und das macht sich stark bemerkbar <span class="zeit">[Aufn. 0:14]</span>. Meine Mitschrift hält das Experiment als „4. Exp: Seil von der Decke, Achse, Reifen von Fahrrad“ fest.

**Der Kinderkreisel** (Aufnahme ab <span class="zeit">[Aufn. 0:15]</span>). Beim Kreisel, der nicht im Massenmittelpunkt aufgehängt ist, entstehen zwei Bewegungen zugleich: Nutation und Präzession. Je nachdem, wo das Gewicht liegt, überwiegt die Präzession. Stößt man die Achse an, erscheint die Nickbewegung, und man sieht die allgemeine Bewegung des Kreisels: **Präzession und Nutation zusammen** <span class="zeit">[Aufn. 0:15]</span>.

**Der kardanisch aufgehängte Kreisel** (Aufnahme ab <span class="zeit">[Aufn. 0:16]</span>). Er hat zwei Rahmenachsen und die Drehachse, und alle drei Achsen schneiden sich im Massenmittelpunkt. Egal, wie man ihn stellt, bleibt er drehmomentfrei <span class="zeit">[Aufn. 0:16]</span>. Der Dozent sagte „kräftefrei und drehmomentfrei“. Die Unterscheidung ist wichtig: Die *resultierende* Kraft ist null (der Massenmittelpunkt ruht, sonst würde er beschleunigt), und in diesem Sinn ist „kräftefrei“ richtig. Einzelne Kräfte, nämlich die Schwerkraft und die Lagerkräfte, wirken aber weiter und heben sich auf. Entscheidend ist das verschwindende resultierende Drehmoment um den Massenmittelpunkt. Der Dozent brachte ihn auf Touren und kippte den Rahmen: Die Drehimpulsachse blieb im Raum fest <span class="zeit">[Aufn. 0:17]</span>. Danach schraubte er ein Zusatzgewicht an die Achse, sodass der Massenmittelpunkt aus dem Schnittpunkt der drei Achsen herauswanderte. Der Kreisel war jetzt schwer. Zu Beginn passierte nichts, bis das Gewicht etwas weiter außen saß; dann zeigte sich die Präzession <span class="zeit">[Aufn. 0:18]</span>. Die Gewichtsschrauben ließen sich in der Vorlesung nicht mehr verstellen, weil ein Schraubendreher fehlte <span class="zeit">[Aufn. 0:19]</span>. Der genaue Ablauf dieses Versuchs ist im Transkript nur lückenhaft überliefert. Meine Mitschrift führt den Versuch als „5. Exp: kardanischer Kreisel“.

> [!TIP] Mehr dazu in der großen Simulation
> Den Versuch zum Selbstausprobieren, einschließlich des Zusatzgewichts, das den Kreisel schwer macht: [Kardanisch aufgehängter Kreisel](https://applets.erikskopp.de/physik/kardanischer-kreisel/).

<figure id="abb-tafelpraez">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_praezession.jpg" alt="Tafel zur Präzession (siehe Abschnitt 3.2): Wegen …, , die Präzessionskreisfrequenz, der Kinderkreisel und die Bemerkung zur Gültig" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 3.1: Tafel zur Präzession (siehe Abschnitt [3.2](#sec-herleitung)): Wegen …, $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$, die Präzessionskreisfrequenz, der Kinderkreisel und die Bemerkung zur Gültigkeit. *Eigene Aufnahme in der Vorlesung, 17:30 Uhr.*

</figcaption>

</figure>

<a id="sec-herleitung"></a>

### 3.2 Herleitung der Präzessionsfrequenz

Die Herleitung steht auf den Folien 76 bis 78 und an der Tafel (Abschnitt 5.4.4.2 „Der schwere symmetrische Kreisel“, <span class="zeit">[Aufn. 0:20]</span>).

<figure id="abb-folie76">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_schwerer_kreisel.jpg" alt="Folie 76: Der schwere symmetrische Kreisel. Die Aufhängung liegt im Punkt , zeigt von dort zum Massenmittelpunkt, greift im Massenmittelpunkt an. steh" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 3.2: Folie 76: Der schwere symmetrische Kreisel. Die Aufhängung liegt im Punkt $A$, $\boldsymbol{r}$ zeigt von dort zum Massenmittelpunkt, $m\boldsymbol{g}$ greift im Massenmittelpunkt an. $\boldsymbol{M}$ steht senkrecht auf $\boldsymbol{r}$ und $m\boldsymbol{g}$. *Eigene Aufnahme in der Vorlesung, 17:21 Uhr.*

</figcaption>

</figure>

**Aufbau.** Der Kreisel ist an einem Punkt aufgehängt, und der Kreisel selbst hängt außerhalb dieser Aufhängung. Dann wirkt die Gewichtskraft $m\boldsymbol{g}$ im Massenmittelpunkt. Über den Hebelarm $\boldsymbol{r}$ erzeugt sie das Drehmoment

$$
\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}.
$$

Dabei ist $\boldsymbol{r}$ der Ortsvektor des Massenmittelpunkts relativ zum Ort der Aufhängung (meine Randnotiz zur rechten Handregel). Die Gleichung $\boldsymbol{M}\neq\boldsymbol{0}$ führt auf $\dot{\boldsymbol{L}}\neq\boldsymbol{0}$ <span class="zeit">[Aufn. 0:20]</span>.

**Vereinfachung.** Zuerst nimmt der Dozent an, dass der Kreisel nur um seine Figurenachse $c$ dreht. Dann gilt $\boldsymbol{L}\parallel\boldsymbol{\omega}\parallel c$, und es gibt noch keine Nutation <span class="zeit">[Aufn. 0:21]</span>. Das Drehmoment $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$ steht senkrecht auf der Zeichenebene der Folie (rechte Handregel) <span class="zeit">[Aufn. 0:22]</span>. Der Drehimpuls zeigt entlang der Figurenachse, also entlang des Hebelarms <span class="zeit">[Aufn. 0:23]</span>.

> [!ACHTUNG] Vorsicht
> **Fehler an der Tafel.** An der Tafel steht „Wegen $\boldsymbol{M}\parallel\boldsymbol{L}$“ (Abbildung [3.1](#abb-tafelpraez)), und der Dozent sagt in der Aufnahme dasselbe <span class="zeit">[Aufn. 0:23]</span>. Das kann nicht stimmen: Aus $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$ folgt, dass $\boldsymbol{M}$ *senkrecht* auf $\boldsymbol{r}$ steht. Weil $\boldsymbol{L}$ entlang von $\boldsymbol{r}$ zeigt, ist $\boldsymbol{M}\perp\boldsymbol{L}$, und genau so zeigt es auch die Folie 76 (Abbildung [3.2](#abb-folie76)). Die weitere Rechnung bleibt richtig, denn sie braucht nur $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$ und $\mathrm{d}\boldsymbol{L}\perp\boldsymbol{L}$. Meine Mitschrift hat den Fehler übernommen (siehe Abschnitt [11.1](#sec-fehlerliste)).

**Rechnung.** Mit $\dot{\boldsymbol{L}}=\boldsymbol{M}$ folgt $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$. Die Änderung des Drehimpulses zeigt also in Richtung des Drehmoments <span class="zeit">[Aufn. 0:24]</span>. Der Drehimpuls ändert sich damit nicht in Richtung der Schwerkraft, sondern senkrecht dazu: Die Figurenachse dreht sich seitlich weg. Das haben die Versuche gezeigt.

<figure id="abb-folie77">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_praezessionsfrequenz.jpg" alt="Folie 77: Herleitung der Präzessionsfrequenz. Das Dreieck aus , und dem Winkel ; darunter das gerahmte Ergebnis . Eigene Aufnahme in der Vorlesung, 17" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 3.3: Folie 77: Herleitung der Präzessionsfrequenz. Das Dreieck aus $\boldsymbol{L}$, $\mathrm{d}\boldsymbol{L}$ und dem Winkel $\mathrm{d}\varphi$; darunter das gerahmte Ergebnis $\omega_P=\mathrm{d}\varphi/\mathrm{d}t=M/(I\omega)$. *Eigene Aufnahme in der Vorlesung, 17:25 Uhr.*

</figcaption>

</figure>

Aus dem Dreieck der Folie 77 liest man ab: Bei kleinem Winkel $\mathrm{d}\varphi$, um den sich der Drehimpulsvektor dreht, ist $\left|\mathrm{d}\boldsymbol{L}\right|=L\,\mathrm{d}\varphi$ <span class="zeit">[Aufn. 0:24]</span>. Daraus folgt

$$
\left|\dot{\boldsymbol{L}}\right|=\left|\frac{\mathrm{d}\boldsymbol{L}}{\mathrm{d}t}\right|=L\,\frac{\mathrm{d}\varphi}{\mathrm{d}t}=L\,\dot\varphi=M.
$$

Dabei ist $L=\left|\boldsymbol{L}\right|$ der Betrag des Drehimpulses. Er bleibt bei einem Drehmoment, das senkrecht auf $\boldsymbol{L}$ steht, konstant, nur die Richtung ändert sich. Links steht deshalb der Betrag der Ableitung des Vektors und nicht die Ableitung des Betrags. Weiter ist $\dot\varphi$ genau die Winkelgeschwindigkeit der Präzessionsbewegung, also $\omega_P=\dot\varphi$ <span class="zeit">[Aufn. 0:25]</span>. Mit $L=I\omega$ ergibt sich:

> [!WICHTIG] Besonders wichtig
> **Präzessionskreisfrequenz des schweren symmetrischen Kreisels**
>
> $$
> \omega_P=\dot\varphi=\frac{M}{L}=\frac{M}{I\,\omega}.
> $$
>
> Dabei ist $M$ der Betrag des äußeren Drehmoments, $I$ das Trägheitsmoment um die Figurenachse und $\omega$ die Winkelgeschwindigkeit der Eigenrotation um die Figurenachse. Mit anderen Worten: Wenn man das Drehmoment, das Trägheitsmoment und die Drehgeschwindigkeit kennt, kann man die Präzessionskreisfrequenz ausrechnen <span class="zeit">[Aufn. 0:26]</span>.
>
> **Bemerkung (Tafel und Mitschrift):** Die Herleitung gilt für $\omega_P\ll\omega$.
>
> **Geltungsbereich dieser Form:** Sie folgt unmittelbar für eine *waagerechte* Figurenachse, bei der $\boldsymbol{M}\perp\boldsymbol{L}$ und $\left|\mathrm{d}\boldsymbol{L}\right|=L\,\mathrm{d}\varphi$ gilt. Für eine geneigte Achse gilt $\omega_P=M/(I\omega\sin\alpha)=m g r/(I\omega)$, siehe den Abschnitt zum Kinderkreisel.
>
> **Herkunft der Hervorhebung:** Dozent: gerahmte Formel auf Folie 77. An der Tafel steht das Ergebnis in Anführungszeichen als „Präzessionskreisfrequenz“ und ist mit einer geschweiften Klammer zum Kinderkreisel verbunden (Abbildung [3.1](#abb-tafelpraez)). Eigene Mitschrift: Randnotiz „Präzessionskreisfrequenz“ mit Klammer zum Kinderkreisel; die Bemerkung zur Gültigkeit habe ich in der Mitschrift mit einem Rahmen versehen. Der Dozent sagte die Gültigkeitsbedingung ausdrücklich in der Aufnahme <span class="zeit">[Aufn. 0:28]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Voraussetzungen der Formel.** $\omega_P=M/(I\omega)$ gilt unmittelbar für eine *waagerechte* Figurenachse ($\alpha=90^\circ$). Für eine geneigte Achse ist $\omega_P=M/(I\omega\sin\alpha)=m g r/(I\omega)$ ($\sin\alpha\neq0$). Beide gelten für einen symmetrischen Kreisel mit festem Aufhängepunkt, wenn die Eigenrotation um die Figurenachse deutlich schneller ist als die Präzession ($\omega_P\ll\omega$). Dann zeigt der Drehimpuls näherungsweise entlang der Figurenachse, $L\approx I\omega$, wobei $I$ das Trägheitsmoment um die Figurenachse ist. Der Hebelarm $r$ ist der Abstand zwischen Aufhängepunkt und Massenmittelpunkt, und $M=m g r\sin\alpha$ ist das Drehmoment der Schwerkraft, wenn die Figurenachse den Winkel $\alpha$ mit der Vertikalen bildet.

### 3.3 Der Kinderkreisel

Der Dozent nannte das einen „Kinderkreisel“, ohne zu wissen, warum er so heißt <span class="zeit">[Aufn. 0:27]</span>. Jetzt schließt die Figurenachse mit der Vertikalen den Winkel $\alpha$ ein (Folie 78).

<figure id="abb-folie78">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_kinderkreisel.jpg" alt="Folie 78: Präzession des Kinderkreisels. Die Figurenachse schließt mit der Vertikalen den Winkel ein, liegt auf einem Kreis mit dem Radius . Eigene Au" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 3.4: Folie 78: Präzession des Kinderkreisels. Die Figurenachse schließt mit der Vertikalen den Winkel $\alpha$ ein, $\mathrm{d}\boldsymbol{L}$ liegt auf einem Kreis mit dem Radius $\left|\boldsymbol{L}\right|\sin\alpha$. *Eigene Aufnahme in der Vorlesung, 17:28 Uhr.*

</figcaption>

</figure>

Man rechnet dieselbe Gleichung, muss aber darauf achten, dass Drehmoment und Drehimpuls *projiziert* werden <span class="zeit">[Aufn. 0:27]</span>:

$$
\begin{align*}
  M &= m\,g\,r\,\sin\alpha, &
  \mathrm{d}L &= L\,\sin\alpha\;\mathrm{d}\varphi.
\end{align*}
$$

Dann ist $\left|\dot{\boldsymbol{L}}\right|=L\sin\alpha\,\dot\varphi=M=m g r\sin\alpha$, und der Faktor $\sin\alpha$ kürzt sich:

$$
\omega_P=\frac{m\,g\,r}{I\,\omega}.
$$

Dabei ist $I$ das Trägheitsmoment des Kinderkreisels um seine Figurenachse <span class="zeit">[Aufn. 0:28]</span>. Allgemein gilt $\omega_P=M/(I\omega\sin\alpha)$, für waagerechte Achse ($\alpha=90^\circ$) also $M/(I\omega)$. Die Präzessionsfrequenz hängt damit in der Näherung der langsamen Präzession *nicht* vom Neigungswinkel $\alpha$ ab. Das gilt für $\sin\alpha\neq0$: Bei senkrechter Achse ($\alpha=0$) ist $M=0$, und die Kürzung ist nicht zulässig. Die exakte Gleichung im Kasten „[Wie gut ist die Näherung?](#ref-naeherung-praezession)“ enthält $\cos\vartheta$ und zeigt eine kleine Winkelabhängigkeit. Bei gleichem Trägheitsmoment präzessiert ein schwererer Kreisel oder einer mit größerem Hebelarm schneller, ein schnellerer Kreisel (größeres $\omega$) präzessiert langsamer.

### 3.4 Gültigkeit: $\omega_P\ll\omega$

Der Dozent sagte, die Rechnung gelte für Präzessionskreisfrequenzen, die *sehr viel kleiner* sind als die Kreisfrequenz der Drehung <span class="zeit">[Aufn. 0:28]</span>. Andernfalls muss man die beiden Winkelgeschwindigkeiten als *Vektoren* zur Gesamtwinkelgeschwindigkeit $\boldsymbol{\omega}_P+\boldsymbol{\omega}_F$ addieren, wobei $\omega_F$ die Winkelgeschwindigkeit des Körpers um seine Figurenachse ist. „Das kompliziert die ganze Geschichte etwas“, das behandelte er nicht <span class="zeit">[Aufn. 0:29]</span>. Als Beispiel nannte er die Scheibe im Bohrer, bei der die Präzession bei hoher Drehzahl sehr viel kleiner war <span class="zeit">[Aufn. 0:29]</span>.

<a id="ref-naeherung-praezession"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wie gut ist die Näherung?** Für einen symmetrischen Kreisel mit den Trägheitsmomenten $I_1$ (um eine Querachse durch den festen Aufhängepunkt) und $I_3$ (um die Figurenachse) gilt für die gleichförmige Präzession unter dem Winkel $\vartheta$ zur Vertikalen die exakte Gleichung
>
> $$
> I_1\cos\vartheta\;\omega_P^{2}-I_3\,\omega_3\,\omega_P+m\,g\,r=0,
> $$
>
> wobei $\omega_3$ die Komponente der Winkelgeschwindigkeit entlang der Figurenachse ist. Für große $\omega_3$ hat sie eine langsame Lösung, die gegen $\omega_P=m g r/(I_3\omega_3)$ geht. Ich habe das mit $I_1=0{,}02\,\mathrm{kg\,m^2}$, $I_3=0{,}01\,\mathrm{kg\,m^2}$, $m=1\,\mathrm{kg}$, $r=0{,}1\,\mathrm{m}$, $\vartheta=40^\circ$ und $\omega_3=2\pi\cdot50\,\mathrm{s^{-1}}$ nachgerechnet: Die exakte langsame Lösung ist $0{,}3127\,\mathrm{s^{-1}}$, die Näherung gibt $0{,}3123\,\mathrm{s^{-1}}$. Die Abweichung beträgt 0,15 %, bei $\omega_P/\omega_3\approx10^{-3}$. Die Bedingung $\omega_P\ll\omega$ ist also keine Formalie: Sie bestimmt, wie genau die einfache Formel ist.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Vektorform.** Die Präzession lässt sich als Vektorgleichung schreiben: $\dot{\boldsymbol{L}}=\boldsymbol{\omega}_P\times\boldsymbol{L}=\boldsymbol{M}$. Der Vektor $\boldsymbol{\omega}_P$ liegt vertikal (parallel zur Schwerkraft). Bei horizontaler Figurenachse steht $\boldsymbol{\omega}_P$ senkrecht auf $\boldsymbol{L}$, und es gilt $\omega_P L=M$, also genau die Formel von oben.

> [!TIP] Mehr dazu in der großen Simulation
> Präzession und Nutation des schweren Kreisels, mit den Lagrange-Gleichungen gelöst und mit der exakten gleichmäßigen Präzession verglichen, gibt es im Applets-Portal: [Schwerer Kreisel](https://applets.erikskopp.de/physik/kreisel/).

<a id="chap-stabilitaet"></a>

## 4 Stabilität freier Drehachsen

Dieses Kapitel gehört zu Abschnitt (d) „Stabilität der freien Achsen“ der Vorlesung. Die Frage lautet: Ein Körper rotiert drehmomentfrei um eine Achse. Man stört die Drehung ein wenig. Bleibt die Drehung nahe an der ursprünglichen Achse (stabil), oder entfernt sie sich davon (instabil)?

### 4.1 Das Video und Folie 84

Der Dozent zeigte ein Video, in dem ein Professor mit einer Hochgeschwindigkeitskamera die Rotation eines Quaders um seine drei Hauptachsen filmt <span class="zeit">[Aufn. 0:31]</span>. Auf meinem Foto steht der Titel „Stabilität der Rotation eines momentenfreien Kreisels um die drei Hauptträgheitsachsen“, der Kanal ist „Technische Universität Berlin“. Die Untertitel des Videos waren im Hörsaal schlecht zu lesen <span class="zeit">[Aufn. 0:33]</span>. Das Foto zeigt eine Person, es steht deshalb nicht im Skript.

Beobachtet wurde Folgendes <span class="zeit">[Aufn. 0:33]</span>:

- Dreht man den Quader um die erste stabile Achse, bleibt die Drehung die ganze Zeit um diese Achse.

- Dasselbe gilt für die dritte Achse.

- Bei der Achse in der Mitte „wandert“ der Quader: Die Drehachse bleibt nicht, wo sie war.

<figure id="abb-folie84">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_instabile_achsen.jpg" alt="Folie 84: Instabile freie Achsen. Rotation um Achsen mit mittlerem Trägheitsmoment. Links der Quader mit der Drehung um die Achse („instabil“), rechts" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 4.1: Folie 84: Instabile freie Achsen. Rotation um Achsen mit mittlerem Trägheitsmoment. Links der Quader mit der Drehung um die Achse $b$ („instabil“), rechts der Zustand, in den er übergeht („stabil“). *Eigene Aufnahme in der Vorlesung, 17:38 Uhr.*

</figcaption>

</figure>

Das wollen wir mit den Eulerschen Gleichungen verstehen <span class="zeit">[Aufn. 0:34]</span>.

<a id="ref-euler-ausgang"></a>

### 4.2 Aufgabe und Eulersche Gleichungen für $\boldsymbol{M}=\boldsymbol{0}$

Der Dozent machte es sich einfach: Man stelle sich ins Weltall, wo es kaum Gravitation gibt, und lasse den Körper los. Dann ist er kräftefrei und drehmomentfrei, das äußere Drehmoment ist null <span class="zeit">[Aufn. 0:34]</span>. Meine Mitschrift schreibt dazu „im All (gravitationslos)“.

Die Hauptachsen seien so sortiert, dass $I_a<I_b<I_c$ gilt, alle drei Trägheitsmomente also verschieden sind. Sind zwei gleich (symmetrischer Kreisel), gibt es die Unterscheidung „mittlere Achse“ nicht. An der Tafel stehen dann die Eulerschen Gleichungen im körperfesten Hauptachsensystem (in der Mitschrift als „speziell: $M=0$“ markiert):

$$
\begin{align*}
  I_a\,\dot\omega_a &= (I_b-I_c)\,\omega_b\,\omega_c,\\
  I_b\,\dot\omega_b &= (I_c-I_a)\,\omega_c\,\omega_a,\\
  I_c\,\dot\omega_c &= (I_a-I_b)\,\omega_a\,\omega_b.
\end{align*}
$$

Beim Anschreiben unterliefen dem Dozenten einige Vorzeichen- und Indexfehler, die er selbst bemerkte („irgendwas stimmt hier nicht“) und korrigierte <span class="zeit">[Aufn. 0:36]</span>. Der Stand an der Tafel ist richtig, und die drei Gleichungen stimmen mit der Ergänzung in Kapitel [1](#chap-rueckblick) überein.

<a id="sec-hilfsgroessen"></a>

### 4.3 Die Hilfsgrößen $A$, $B$, $C$

Um die Gleichungen übersichtlich zu schreiben, führt der Dozent drei Abkürzungen ein (Abbildung [4.2](#abb-hilfsgroessen)). Meine Mitschrift enthält dazu die Notiz, dass ich „das, was er da an die Seite geschrieben hat“ und „$A$, $B$, $C$ = Hauptträgheitsachsen“ nachtragen will. Das ist eine Verwechslung: $A$, $B$, $C$ sind *keine* Achsen, sondern Zahlen, die sich aus Verhältnissen der Trägheitsmomente ergeben. Die Achsen heißen $a$, $b$, $c$.

<figure id="abb-hilfsgroessen">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_hilfsgroessen.jpg" alt="Tafel mit den Abkürzungen , , im Rahmen (rechts). Links davon die Zeilen aus dem Rückblick. Eigene Aufnahme in der Vorlesung, 17:40 Uhr." style="width:90%" loading="lazy" />

<figcaption>

Abbildung 4.2: Tafel mit den Abkürzungen $A$, $B$, $C$ im Rahmen (rechts). Links davon die Zeilen aus dem Rückblick. *Eigene Aufnahme in der Vorlesung, 17:40 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Abkürzungen für die Stabilitätsanalyse**
>
> $$
> A:=\frac{I_b-I_c}{I_a}\le0,\qquad
>   B:=\frac{I_a-I_c}{I_b}\le0,\qquad
>   C:=\frac{I_a-I_b}{I_c}\le0.
> $$
>
> Dabei sind $I_a\le I_b\le I_c$ die Hauptträgheitsmomente. Die Eulerschen Gleichungen für $\boldsymbol{M}=\boldsymbol{0}$ lauten damit
>
> $$
> \dot\omega_a=A\,\omega_b\,\omega_c,\qquad
>   \dot\omega_b=-B\,\omega_a\,\omega_c,\qquad
>   \dot\omega_c=C\,\omega_a\,\omega_b.
> $$
>
> Alle drei Größen sind kleiner oder gleich null. Daraus folgen $AC\ge0$, $BC\ge0$ und $AB\ge0$, und das entscheidet über stabil oder instabil.
>
> **Herkunft der Hervorhebung:** Dozent: Die Definitionen stehen an der Tafel in einem Rahmen (Foto, Abbildung [4.2](#abb-hilfsgroessen)). Meine Mitschrift hat die Rahmen nicht übernommen (Notiz „Bild: Seite“), die Herkunft ist deshalb nur der Dozent.

<a id="sec-fall1"></a>

### 4.4 Fall 1: Drehung nahe der $a$-Achse (kleinstes Trägheitsmoment)

Der Körper dreht nahezu um die $a$-Achse, $\boldsymbol{\omega}\approx(\omega_a,0,0)$ <span class="zeit">[Aufn. 0:37]</span>. Dann sind $\omega_b$ und $\omega_c$ klein, ihr Produkt ist noch viel kleiner, und es gilt

$$
\dot\omega_a=A\,\omega_b\,\omega_c\approx0\quad\Rightarrow\quad\omega_a\approx\text{const.}
$$

Das ist, was der Dozent meint mit „$\omega_a$ ist konstant“ <span class="zeit">[Aufn. 0:40]</span>. Nun leitet man die zweite Gleichung noch einmal ab und setzt die dritte ein:

$$
\ddot\omega_b=-B\,\omega_a\,\dot\omega_c=-B\,C\,\omega_a^{2}\,\omega_b
  \qquad\Longleftrightarrow\qquad
  \ddot\omega_b+B\,C\,\omega_a^{2}\,\omega_b=0.
$$

Wegen $BC\ge0$ ist das die Gleichung einer harmonischen Schwingung <span class="zeit">[Aufn. 0:41]</span>. Ihre Lösung ist

$$
\omega_b(t)=\alpha\,\sin\!\bigl(\sqrt{BC}\;\omega_a\,t\bigr),
$$

also schwankt $\omega_b$ zwischen $+\alpha$ und $-\alpha$, und für $\omega_c$ gilt entsprechend dasselbe <span class="zeit">[Aufn. 0:42]</span>. Das ist **stabiles Verhalten**: Die Störung bleibt beschränkt <span class="zeit">[Aufn. 0:43]</span>.

<figure id="abb-fall1">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_fall1.jpg" alt="Tafel zu Fall 1: bleibt konstant, führt eine harmonische Schwingung aus, , „entsprechendes Ergebnis für “, „stabiles Verhalten“. Der Anfang der ersten" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 4.3: Tafel zu Fall 1: $\omega_a$ bleibt konstant, $\omega_b$ führt eine harmonische Schwingung aus, $\omega_b(t)=\alpha\sin(\sqrt{BC}\,\omega_a t)$, „entsprechendes Ergebnis für $\omega_c$“, „stabiles Verhalten“. Der Anfang der ersten Zeile ist am Bildrand abgeschnitten. *Eigene Aufnahme in der Vorlesung, 17:51 Uhr.*

</figcaption>

</figure>

Das ist die Stelle, an der meine Mitschrift „hier fehlt was Großes“ anmerkt: die Lösung der harmonischen Schwingung und die Aussage „stabil“.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Der Dozent nimmt $\omega_a>0$ an. Allgemein ist die Kreisfrequenz $\sqrt{BC}\,\left|\omega_a\right|$, in Fall 2 die Wachstumsrate $\sqrt{AC}\,\left|\omega_b\right|$ und in Fall 3 die Kreisfrequenz $\sqrt{AB}\,\left|\omega_c\right|$. Die Lösung $\omega_b(t)=\alpha\sin(\sqrt{BC}\,\omega_at)$ gilt für den Anfangswert $\omega_b(0)=0$. Allgemein steht in der Lösung eine Phase, $\alpha\sin(\sqrt{BC}\,\omega_at+\varphi)$. Die Kreisfrequenz $\sqrt{BC}\,\omega_a$ ändert sich dadurch nicht. Die Schwingungsdauer ist $2\pi/(\sqrt{BC}\,\omega_a)$.

<a id="sec-fall2"></a>

### 4.5 Fall 2: Drehung nahe der $b$-Achse (mittleres Trägheitsmoment)

Jetzt dreht der Körper nahezu um die $b$-Achse <span class="zeit">[Aufn. 0:44]</span>. Es sind $\omega_a,\omega_c\approx0$, und $\omega_b$ ist konstant, denn $\dot\omega_b=-B\omega_a\omega_c\approx0$ <span class="zeit">[Aufn. 0:45]</span>. Man leitet die erste Gleichung ab:

$$
\ddot\omega_a=A\,\omega_b\,\dot\omega_c=A\,C\,\omega_b^{2}\,\omega_a
  \qquad\Longleftrightarrow\qquad
  \ddot\omega_a-A\,C\,\omega_b^{2}\,\omega_a=0.
$$

Der Dozent betonte den Unterschied zum ersten Fall: „Hier kommt ein Minus, vorhin stand ein Plus“ <span class="zeit">[Aufn. 0:46]</span>. Wegen $AC\ge0$ ist die Lösung jetzt keine Schwingung, sondern eine Exponentialfunktion:

$$
\omega_a=\alpha\,\exp\!\bigl(\sqrt{AC}\;\omega_b\,t\bigr).
$$

Die Störung wächst also *exponentiell*. Der Dozent schloss daraus „rasche Einstellung einer Drehung um die $a$-Achse“ (so steht es an der Tafel, Abbildung [4.4](#abb-fall2)) <span class="zeit">[Aufn. 0:47]</span>. Das gilt nur für den Anfang der Bewegung, siehe den roten Kasten „[Korrektur zur Tafel](#ref-fall2-korrektur)“ am Ende von Abschnitt 4.5.

<figure id="abb-fall2">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_fall2.jpg" alt="Tafel zu Fall 2: „ nahezu gleich -Achse (mittleres )“, mit „“ unter , , „d. h. rasche Einstellung einer Drehung um -Achse“. Eigene Aufnahme in der Vor" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 4.4: Tafel zu Fall 2: „$\omega$ nahezu gleich $b$-Achse (mittleres $I$)“, $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$ mit „$\geq 0$“ unter $AC\,\omega_b^2$, $\omega_a=\alpha\exp(\sqrt{AC}\,\omega_b\,t)$, „d. h. rasche Einstellung einer Drehung um $a$-Achse“. *Eigene Aufnahme in der Vorlesung, 17:49 Uhr.*

</figcaption>

</figure>

Der Dozent sagte dazu, ein Körper, der anfangs um die Achse mittleren Trägheitsmoments gedreht wird, neige dazu, in die Achse des kleinsten Trägheitsmoments hinüberzugehen <span class="zeit">[Aufn. 0:47]</span>. Sicher ist: Die $b$-Achse ist **keine stabile Achse** <span class="zeit">[Aufn. 0:47]</span>, die kleine Störung wächst zunächst exponentiell. Das ist die Antwort auf meine Notiz „auch keine Ahnung, bitte Tafelbild einfügen“.

<a id="ref-fall2-korrektur"></a>

> [!ACHTUNG] Vorsicht
> **Korrektur zur Tafel.** Die Aussage „Einstellung einer Drehung um die $a$-Achse“ gilt nur für die ersten Momente der Linearisierung. Für einen idealen Körper ohne Reibung bleiben Drehimpuls und Rotationsenergie erhalten, und die Drehung *stellt sich nicht dauerhaft auf die $a$-Achse ein*. Ich habe die Eulerschen Gleichungen mit $I_a=1$, $I_b=2$, $I_c=3$, $\omega_b=1\,\mathrm{s^{-1}}$ und $\omega_a(0)=10^{-3}\,\mathrm{s^{-1}}$ numerisch über $60\,\mathrm{s}$ integriert: Der Anteil $\omega_a^2/\omega^2$ wächst bis höchstens $0{,}75$ und fällt wieder auf $10^{-6}$ zurück. Das Vorzeichen von $\omega_b$ wechselt, der Körper schlägt periodisch um. Das ist das typische Verhalten für Anfangsbedingungen nahe der $b$-Achse, nicht das einzig mögliche: Exakt auf der $b$-Achse und ohne Störung bleibt die Drehung bestehen, und Anfangsbedingungen nahe der $a$- oder $c$-Achse geben nur kleine Schwingungen. Die Stabilität der Achsen mit kleinstem und größtem Trägheitsmoment gilt außerdem nicht nur in der Linearisierung, sondern auch für die vollständige Dynamik, denn sie folgt aus den Erhaltungsgrößen (Drehimpulskugel und Energieellipsoid).
>
> Bei einem *realen* Körper mit Energieverlusten (Reibung, Verformung) ist es anders. Bei festem Betrag des Drehimpulses ist die Energie $E=L_a^2/(2I_a)+L_b^2/(2I_b)+L_c^2/(2I_c)\ge L^2/(2I_c)$, und das Minimum gehört zur Drehung um die Achse mit dem *größten* Trägheitsmoment. Verliert der Körper bei erhaltenem Gesamtdrehimpuls Energie (innere Dissipation, kein äußeres Drehmoment), strebt die Drehung deshalb gegen die $c$-Achse und nicht gegen die $a$-Achse (eigene Herleitung, nicht aus der Vorlesung).

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die vollständige Lösung ist $\omega_a(t)=\alpha_1\,e^{\lambda t}+\alpha_2\,e^{-\lambda t}$ mit $\lambda=\sqrt{AC}\,\omega_b$. Der Term mit $e^{+\lambda t}$ wächst und bestimmt nach kurzer Zeit das Verhalten. Die Näherung gilt nur, solange $\omega_a$ und $\omega_c$ klein bleiben. Sobald sie wachsen, ist die Linearisierung nicht mehr erlaubt, und der Körper „kippt“ in eine Bewegung, die man mit den vollständigen Eulerschen Gleichungen rechnen muss.

### 4.6 Fall 3: Drehung nahe der $c$-Achse (größtes Trägheitsmoment)

Der Dozent sagte, für die Achse des größten Trägheitsmoments rechne man ganz entsprechend wie im ersten Fall <span class="zeit">[Aufn. 0:48]</span>, und das Ergebnis sei stabil. Die Rechnung stand nicht an der Tafel.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Für $\boldsymbol{\omega}\approx(0,0,\omega_c)$ ist $\omega_c\approx\text{const}$, denn $\dot\omega_c=C\omega_a\omega_b\approx0$. Dann folgt
>
> $$
> \ddot\omega_a=A\,\omega_c\,\dot\omega_b=-A\,B\,\omega_c^{2}\,\omega_a
>   \qquad\Longleftrightarrow\qquad
>   \ddot\omega_a+A\,B\,\omega_c^{2}\,\omega_a=0.
> $$
>
> Wegen $AB\ge0$ ist das eine harmonische Schwingung. Die Drehung um die $c$-Achse ist also stabil, mit der Kreisfrequenz $\sqrt{AB}\,\omega_c$.

<a id="sec-nahezu"></a>

### 4.7 Was heißt „nahezu gleich“?

Meine Mitschrift hat bei „nahezu gleich $b$-Achse“ das Wort eingekreist und eine Frage dazugeschrieben. Die Handschrift ist schwer zu lesen. Ich lese die Frage als: „Was bedeutet hier “nahezu gleich”?“

Gemeint ist: Die Winkelgeschwindigkeit $\boldsymbol{\omega}$ zeigt fast in Richtung der betrachteten Achse. Der Anteil entlang dieser Achse ist groß, die Anteile entlang der beiden anderen Achsen sind *klein* gegen ihn. Im ersten Fall ist $\left|\omega_b\right|,\left|\omega_c\right|\ll\left|\omega_a\right|$. Das nennt man eine **kleine Störung**. Der Dozent schreibt dafür „$\omega_b,\omega_c\approx0$“.

Weil die Störungen klein sind, darf man Produkte aus zwei Störungen weglassen ($\omega_b\omega_c\approx0$). Die Gleichungen werden dadurch *linear* und lassen sich lösen. Die Frage, ob die Drehung stabil ist, bedeutet dann: Bleiben diese kleinen Störungen klein (Fall 1 und 3), oder wachsen sie (Fall 2)?

> [!UNSICHER] Noch nicht sicher
> Ich habe die Notiz am Rand nur teilweise lesen können. Mein Lesevorschlag („Was bedeutet nahezu gleich?“) ist eine Deutung. Wenn die Notiz etwas anderes meint, steht die Antwort darauf nicht in diesem Abschnitt.

### 4.8 Ergebnis

> [!MERKE] Merke (eigene Empfehlung)
> Merken, welche Achse stabil ist, geht am besten über das Trägheitsmoment der Achse:
>
>
> | Drehung um die Achse mit | Verhalten | Folge einer kleinen Störung |
> |:---|:---|:---|
> | kleinstem Trägheitsmoment $I_a$ | stabil | Schwingung um die Achse |
> | mittlerem Trägheitsmoment $I_b$ | **instabil** | anfangs exponentielles Wegkippen |
> | größtem Trägheitsmoment $I_c$ | stabil | Schwingung um die Achse |
>
>
> Der Dozent nannte dieses Ergebnis in der Vorlesung nicht ausdrücklich eine Prüfungsfrage. Die Herleitung mit den Eulerschen Gleichungen steht an der Tafel, das Ergebnis ist die zentrale Aussage dieses Kapitels.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zahlen zur Kontrolle.** Ich habe die Eulerschen Gleichungen für $M=0$ numerisch integriert, mit $I_a=1$, $I_b=2$, $I_c=3$ (in beliebigen Einheiten). Daraus ergeben sich $A=B=-1$ und $C=-1/3$.
>
> - Fall 1 mit $\omega_a=10\,\mathrm{s^{-1}}$ und $\omega_b(0)=10^{-3}\,\mathrm{s^{-1}}$: Die gemessene Kreisfrequenz von $\omega_b$ ist $5{,}7735\,\mathrm{s^{-1}}$, die Formel $\sqrt{BC}\,\omega_a$ gibt $5{,}7735\,\mathrm{s^{-1}}$.
>
> - Fall 2 mit $\omega_b=10\,\mathrm{s^{-1}}$ und $\omega_a(0)=10^{-6}\,\mathrm{s^{-1}}$: Nach $1\,\mathrm{s}$ ist $\omega_a$ um den Faktor $160{,}83$ gewachsen. Die Formel $\cosh(\sqrt{AC}\,\omega_b\,t)$ gibt ebenfalls $160{,}83$.
>
> - Fall 3: Die Störungen bleiben auf $10^{-3}\,\mathrm{s^{-1}}$ beschränkt.
>
> - Kontrolle der Erhaltungsgrößen: In der Rechnung im körperfesten System habe ich $L^2=L_a^2+L_b^2+L_c^2$ und die Rotationsenergie geprüft, beide sind auf 14 Stellen konstant. $L^2$ ist das Quadrat des Betrags und im Inertialsystem derselbe Wert. Den Vektor $\boldsymbol{L}$ im Inertialsystem habe ich nicht berechnet.
>
> In der Literatur heißt die Aussage über die instabile mittlere Achse auch *intermediate axis theorem* oder Dschanibekow-Effekt.

<a id="chap-zwang"></a>

> [!TIP] Mehr dazu in der großen Simulation
> Der drehmomentfreie Körper mit drei verschiedenen Trägheitsmomenten: stabile Drehung um die kleinste und größte Achse, Umkippen um die mittlere Achse (Tennisschläger-Effekt): [Freier Kreisel und die labile mittlere Achse](https://applets.erikskopp.de/physik/freier-kreisel/).

## 5 Kardanischer Kreisel, Kreisel unter Zwang und Kreiselkompass

### 5.1 Der kardanisch aufgehängte Kreisel

Unter Punkt (e) der Tafel steht (Abbildung [5.1](#abb-kardanisch)): „Kardanisch aufgehängter Kreisel: alle drei Drehachsen schneiden sich im Massenmittelpunkt des Kreisels.“ Der Dozent erinnerte daran, dass er diesen Kreisel zu Beginn der Stunde vorgeführt hatte <span class="zeit">[Aufn. 0:48]</span>. Auf der Folie 85 wird er nur kurz behandelt (meine Randnotiz).

<figure id="abb-kardanisch">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_kardanisch.jpg" alt="Tafel: (e) Kardanisch aufgehängter Kreisel, (f) Der Kreisel unter Zwang. Eigene Aufnahme in der Vorlesung, 17:51 Uhr." style="width:98%" loading="lazy" />

<figcaption>

Abbildung 5.1: Tafel: (e) Kardanisch aufgehängter Kreisel, (f) Der Kreisel unter Zwang. *Eigene Aufnahme in der Vorlesung, 17:51 Uhr.*

</figcaption>

</figure>

Das Schöne an dieser Aufhängung ist, dass der Kreisel in alle Richtungen drehbar und frei gelagert ist. Egal, wie man die Aufhängung einstellt, bleibt die Drehimpulsachse im Raum nach Richtung fest. Das ist ein besonderer Kreisel: drehmomentfrei, solange der Massenmittelpunkt im Schnittpunkt der drei Achsen liegt <span class="zeit">[Aufn. 0:49]</span>.

> [!TIP] Mehr dazu in der großen Simulation
> Rotor mit zwei Kardanrahmen zum Kippen und Drehen, mit fester Drehimpulsachse, Kardanwinkeln, Gimbal Lock, äußerem Drehmoment und Zusatzgewicht: [Kardanisch aufgehängter Kreisel](https://applets.erikskopp.de/physik/kardanischer-kreisel/).

<a id="sec-zwang"></a>

### 5.2 Der Kreisel unter Zwang (gefesselter Kreisel)

Unter Punkt (f) behandelt der Dozent den **Kreisel unter Zwang**, auch **gefesselter Kreisel** genannt <span class="zeit">[Aufn. 0:50]</span>. Dazu gehört die Anwendung „Kreiselkompass, Foucault-Gyroskop“ (Folie 86, Abbildung [5.2](#abb-folie86)). Meine Randnotiz: Folie 86 nur kurz behandelt.

<figure id="abb-folie86">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_kreisel_unter_zwang.jpg" alt="Ausschnitt aus Folie 86 (5.4.4.6): Kreisel unter Zwang. Rechts der Text: „Figurenachse steht senkrecht zur drehbaren Achse , die wiederum einen festen" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 5.2: Ausschnitt aus Folie 86 (5.4.4.6): Kreisel unter Zwang. Rechts der Text: „Figurenachse $A$ steht senkrecht zur drehbaren Achse $B$, die wiederum einen festen Winkel mit der Drehachse $C$ einschließt.“ Die Folie nennt als Quelle A. Recknagel, Physik, Mechanik (VEB, 1980). Das Bild des Namensgebers rechts oben ist abgeschnitten. *Eigene Aufnahme in der Vorlesung, 17:51 Uhr.*

</figcaption>

</figure>

**Aufbau.** Der Kreisel kann sich um die Achse $B$ drehen. Die Achse $B$ selbst bewegt sich insgesamt auf einer drehenden Plattform, die um die Achse $C$ dreht. Die Achse $B$ ist „fest“ und kann nicht verlassen werden; das ist der „Zwang“ <span class="zeit">[Aufn. 0:50]</span>. Der Dozent sagte: „Was der Kreisel nicht kann, ist die Achse $B$ zu verlassen.“

**Beobachtung.** Dreht sich die Plattform, so stellt sich die Drehachse des Kreisels so ein, dass sie auf die Drehachse der Plattform zukommt. Erst dann hört diese Drehbewegung des Kreisels auf <span class="zeit">[Aufn. 0:51]</span>. Hätte die Drehachse des Kreisels oben einen roten Punkt, würde der rote Punkt immer zur Drehachse der Plattform zeigen. Führt man den Versuch auf der Erde durch, zeigt der rote Punkt immer zum geographischen Nordpol, und man hat einen Kompass gebaut: den **Kreiselkompass** <span class="zeit">[Aufn. 0:52]</span>.

**Warum dreht sich der Kreisel?** Der Dozent erklärte das in einer Aufsicht und einer Seitenansicht. Die Aufnahme ist zwischen 0:52 und 0:56 lückenhaft, weil er Platz an der Tafel schaffte. Die Skizzen stehen auf der Tafel (Abbildung [5.3](#abb-aufsicht)), und ich gebe sie hier so wieder, wie sie auf dem Foto zu lesen sind. Meine Mitschrift enthält dazu die Notiz „Aufsicht: ich kann nicht malen, deswegen auch hier nur das Tafelbild“.

<figure id="abb-aufsicht">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_aufsicht_seitenansicht.jpg" alt="Tafel: Aufsicht (oben) und Seitenansicht (unten). Oben: zeigt aus der Zeichenebene heraus, zeigt nach unten und wird zu , . Unten: Das Drehmoment wird" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 5.3: Tafel: Aufsicht (oben) und Seitenansicht (unten). Oben: $\boldsymbol{\omega}$ zeigt aus der Zeichenebene heraus, $\boldsymbol{L}$ zeigt nach unten und wird zu $\boldsymbol{L}'$, $\Delta\boldsymbol{L}=\boldsymbol{L}'-\boldsymbol{L}\uparrow\uparrow\boldsymbol{M}$. Unten: Das Drehmoment $\boldsymbol{M}$ wird in die Komponenten $\boldsymbol{M}_\parallel$ und $\boldsymbol{M}_\perp$ zerlegt; „$\boldsymbol{M}_\parallel$ bewirkt die Drehung um die $B$-Achse“. Rechts: die Endkonfiguration, „$\boldsymbol{\omega}$, $\boldsymbol{L}$ und $B$-Achse komplanar“. *Eigene Aufnahme in der Vorlesung, 18:02 Uhr.*

</figcaption>

</figure>

- **Aufsicht** <span class="zeit">[Aufn. 0:56]</span>: Man blickt von oben auf die Drehachse. Der Daumen der rechten Hand zeigt in Richtung des Drehimpulses des rotierenden Kreisels. Der gefesselte Kreisel dreht seine Drehimpulsachse: Statt des ursprünglichen $\boldsymbol{L}$ gibt es ein neues $\boldsymbol{L}'$. Die Differenz ist $\Delta\boldsymbol{L}=\boldsymbol{L}'-\boldsymbol{L}$. Ist $\Delta\boldsymbol{L}$ klein genug, zeigt es wie vorhin in die Richtung des Drehmoments, das dafür erforderlich ist <span class="zeit">[Aufn. 0:57]</span>.

- **Seitenansicht** <span class="zeit">[Aufn. 0:58]</span>: $C$ ist die Drehachse der Plattform, $B$ die Achse des gefesselten Kreisels. Das Drehmoment hat eine Komponente parallel zur $B$-Achse ($\boldsymbol{M}_\parallel$) und eine senkrecht dazu ($\boldsymbol{M}_\perp$), die man mit einem Parallelogramm zerlegt <span class="zeit">[Aufn. 0:59]</span>.

- **Wirkung** <span class="zeit">[Aufn. 1:00]</span>: $\boldsymbol{M}_\parallel$ bewirkt die Drehung um die $B$-Achse (rechte Handregel).

- **Endkonfiguration** <span class="zeit">[Aufn. 1:00]</span>: $\boldsymbol{\omega}$, $\boldsymbol{L}$ und die $B$-Achse liegen in einer Ebene („komplanar“). Dann gibt es kein Drehmoment mehr, das ihn weiterdreht, die Drehung ist zu Ende, und der Kreisel ist „eingestellt“ (sinngemäß aus dem Transkript) <span class="zeit">[Aufn. 1:01]</span>.

> [!UNSICHER] Noch nicht sicher
> Die Aufnahme ist bei <span class="zeit">[Aufn. 0:56]</span> bis <span class="zeit">[Aufn. 1:01]</span> stark verstümmelt. Ich konnte die Achsenbezeichnungen ($B$, $C$) und die Zuordnung der Pfeile nur aus dem Tafelfoto und der Folie 86 ablesen. Die Aussage „Endkonfiguration: $\boldsymbol{\omega}$, $\boldsymbol{L}$ und $B$-Achse komplanar“ steht an der Tafel. Warum genau das die Gleichgewichtslage ist, hat der Dozent nur knapp begründet. In der Literatur wird die Einstellung oft als „Tendenz zur gleichsinnigen Parallelstellung der Drehachsen“ beschrieben. Das habe ich nicht gegen ein Lehrbuch geprüft und deshalb nicht als Aussage der Vorlesung übernommen.

<a id="sec-kompass"></a>

### 5.3 Der Kreiselkompass

Der Dozent zeigte auf der Folie 87 eine Ausführung des Kreiselkompasses (Abbildung [5.4](#abb-folie87)) <span class="zeit">[Aufn. 1:01]</span>. Die Folie zeigt den Blick auf den Südpol (Beschriftung „Südpol“), die Erde rotiert. Auf dem Äquator sind drei Stellungen $I$, $II$ und $III$ eingezeichnet.

<figure id="abb-folie87">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_kreiselkompass.jpg" alt="Folie 87: Kreiselkompass auf der rotierenden Erde, drei Stellungen , , . Quelle der Folie: F. Bader und F. Dorn, Physik (Band MS, Schroedel, 1983). Ei" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 5.4: Folie 87: Kreiselkompass auf der rotierenden Erde, drei Stellungen $I$, $II$, $III$. Quelle der Folie: F. Bader und F. Dorn, Physik (Band MS, Schroedel, 1983). *Eigene Aufnahme in der Vorlesung, 18:03 Uhr.*

</figcaption>

</figure>

- In Stellung $I$ ist der Kreiselkompass kardanisch aufgehängt aufgebaut <span class="zeit">[Aufn. 1:02]</span>.

- Die Erde dreht sich, und mit ihr dreht sich der Kreiselkompass. Die Stellung $II$ „gibt es eigentlich gar nicht“. Sie hilft zu verstehen, warum der Kreisel sich dreht: Wenn die Drehimpulsachse des Kreisels im Raum konstant bliebe, wäre er in dieser Stellung nicht mehr drehmomentfrei aufgehängt, es würde ein Drehmoment erzeugt <span class="zeit">[Aufn. 1:02]</span>.

- Das Drehmoment dreht die Achse, wie man sich mit der rechten Handregel klarmachen kann, in Richtung des geographischen Nordpols <span class="zeit">[Aufn. 1:03]</span>.

- Die wahre Stellung ist die Stellung $III$: Der Kreiselkompass hat sich zum Nordpol eingestellt <span class="zeit">[Aufn. 1:03]</span>.

Das ist gewissermaßen der gefesselte Kreisel: Er ist um die Achse $B$ fest und kann sich um die Achse $B$ drehen, und das Ganze bewegt sich auf der drehbaren Achse der Erde <span class="zeit">[Aufn. 1:03]</span>. Der Dozent baute dazu auch einen Versuch mit einer drehbaren Plattform auf und erwartete, dass der rote Punkt entlang einer Bahn läuft und zur Drehachse zeigt <span class="zeit">[Aufn. 1:04]</span>. Das Ergebnis ist im Transkript nicht zu verstehen. Ich beschreibe es deshalb nicht.

> [!UNSICHER] Noch nicht sicher
> Die Aufnahme zwischen <span class="zeit">[Aufn. 1:04]</span> und <span class="zeit">[Aufn. 1:07]</span> besteht überwiegend aus einzelnen Wörtern („geht der Mittelpunkt nach oben“, „der Heise-Komments“). Was genau auf der Plattform beobachtet wurde, kann ich daraus nicht rekonstruieren. Wer dabei war oder das Video hat, kann es nachtragen.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Idealisierter Plattformversuch und technischer Kreiselkompass.** Der gefesselte Kreisel auf der drehenden Plattform ist eine Idealisierung: Seine Achse stellt sich auf die Drehachse der Plattform ein. Ein technischer Kreiselkompass auf der Erde braucht zusätzlich eine Kopplung an die lokale Vertikale (also an die Schwerkraft) und eine Dämpfung. Ohne Dämpfung würde die Achse um die Nordrichtung *schwingen* und sich nicht einstellen. Er stellt sich in die *horizontale* Nordrichtung (Meridianrichtung) ein. Das ist „geographisch Nord“. Außerhalb des Äquators ist diese Richtung nicht dieselbe wie die räumliche Richtung der Erdachse. Die Vorlesung nannte diese Punkte nicht, und ich habe sie nicht gegen ein Lehrbuch geprüft.

<a id="chap-erde"></a>

## 6 Die Erde als symmetrischer Kreisel

Abschnitt 5.5 der Vorlesung wendet den schweren Kreisel auf die Erde an. Meine Mitschrift hält vier Stichpunkte fest: die dunkle Folie, die Sternbilder (Nordstern), die „Allgemeinbildung: Jahreszeiten“ und die Nutation der Erde.

### 6.1 Wulst, Drehmoment und Präzession

Die Erde dreht sich um ihre Achse, und sie ist kein perfekter Kugelkörper: Sie hat einen **Äquatorwulst** <span class="zeit">[Aufn. 1:07]</span>. Die Folie nennt (Abbildung [6.1](#abb-erde)):

- Poldurchmesser: $12\,713\,\mathrm{km}$,

- Äquatordurchmesser: $12\,756\,\mathrm{km}$,

- Winkel zwischen Erdachse und Ekliptik: $66{,}5^\circ$ (die Skizze zeigt $23{,}5^\circ$ zwischen Äquator und Ekliptikebene),

- Präzession der Erdachse, Platonisches Jahr: $25\,850$ Jahre.

<figure id="abb-erde">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_erde.jpg" alt="Folie zu 5.5: Die Erde als symmetrischer Kreisel. Präzessionskegel, Äquatorwulst, Ekliptikebene, Richtung Mond bzw. Sonne und die Zahlenangaben der Fo" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 6.1: Folie zu 5.5: Die Erde als symmetrischer Kreisel. Präzessionskegel, Äquatorwulst, Ekliptikebene, Richtung Mond bzw. Sonne und die Zahlenangaben der Folie. *Eigene Aufnahme in der Vorlesung, 18:07 Uhr.*

</figcaption>

</figure>

**Warum entsteht ein Drehmoment?** Der Äquatorwulst ist gegen die Ekliptik geneigt. Die Folie nennt „Richtung Mond bzw. Sonne“: Nicht nur die Sonne, auch der *Mond* übt ein solches Drehmoment aus, und er liefert den größeren Anteil an der lunisolaren Präzession. Nach Williams (1994, Tabelle 3) tragen die Beiträge erster Ordnung $34{,}46''$ pro Jahr (Mond) und $15{,}95''$ pro Jahr (Sonne) bei, der Mond also etwa das $2{,}2$-fache der Sonne (etwa $68\,\%$ zu $32\,\%$). Weitere, kleinere Korrekturterme kommen hinzu. Williams nennt die Präzession insgesamt „retrograd“ (rückläufig) mit etwa $50''$ pro Jahr, „roughly 1/3 due to the Sun and 2/3 from the Moon“. Der Dozent nannte nur die Sonne. Die Gravitationskräfte der Sonne auf die beiden Wulstteile sind verschieden groß: Auf den sonnenzugewandten Teil wirkt eine größere Kraft ($F_Z$) als auf den sonnenabgewandten ($F_A$). Die Folge ist ein Drehmoment, das die Erdachse kippen will <span class="zeit">[Aufn. 1:08]</span>. Die Erde dreht sich aber, und was ein gekippter Kreisel tut, haben wir gesehen: Er weicht senkrecht aus. Die Erdachse beschreibt also einen **Präzessionskegel** <span class="zeit">[Aufn. 1:08]</span>.

Diese Bewegung geschieht mit einer sehr großen Periode, deshalb merkt man im Alltag nichts davon <span class="zeit">[Aufn. 1:09]</span>. Die Periode ist das **Platonische Jahr** von $25\,850$ Jahren (Angabe der Folie).

> [!UNSICHER] Noch nicht sicher
> Das Transkript nennt als Wert „fünftausendachthundertfünfzig Jahre“. Das ist ein Erkennungsfehler: Die Folie sagt $25\,850$ Jahre, und eine Präzession in $5850$ Jahren würde auch nicht zu den Folien mit den Sternbildern passen. Ebenso steht im Transkript „einundzwanzig Grad“ für die Neigung des Äquators gegen die Ekliptik. Die Folie zeigt $23{,}5^\circ$.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zahlen dazu.** Die Abplattung ist $(12\,756-12\,713)/12\,756\approx0{,}34\,\%$. Die Erdachse läuft in $25\,850$ Jahren einmal auf dem Präzessionskegel herum. Der Präzessionsazimut ändert sich dabei um $360^\circ/25\,850\approx0{,}0139^\circ$ pro Jahr oder rund $50{,}1''$ (Bogensekunden) pro Jahr. Das ist der Umlaufwinkel auf dem Kegel und nicht der räumliche Winkel zwischen zwei Achsenrichtungen. In $100$ Jahren sind es $1{,}39^\circ$ Azimut, räumlich bei $23{,}5^\circ$ Kegelneigung nur etwa $0{,}55^\circ$. Als Kreisfrequenz ist $\omega_P=2\pi/(25\,850\,\mathrm{a})\approx7{,}70\cdot10^{-12}\,\mathrm{s^{-1}}$. Die Eigenrotation der Erde hat die Kreisfrequenz $\omega=2\pi/(86\,164\,\mathrm{s})\approx7{,}29\cdot10^{-5}\,\mathrm{s^{-1}}$ (Sterntag). Das Verhältnis ist $\omega_P/\omega\approx1{,}1\cdot10^{-7}$. Die Bedingung $\omega_P\ll\omega$ aus Kapitel [3](#chap-schwerer) ist für die Erde also sehr gut erfüllt.

### 6.2 Die Sternbilder

Die Präzession hat eine sichtbare Folge: Weil wir mitten auf der Erde stehen und die Drehachse einen Kegel beschreibt, blicken wir mit der Zeit auf einen anderen Teil des Sternenhimmels <span class="zeit">[Aufn. 1:09]</span>. Die Folie 90 zeigt die Bahn der Erdachsenspitze als Kreis um den ekliptischen Pol, mit den Jahreszahlen $-4500$ (4500 v. Chr.), $1950$, $8400$ und $14\,850$ n. Chr. <span class="zeit">[Aufn. 1:10]</span>.

Heute liegt der Polarstern fast genau in der Richtung der Erdachse (Jahr 1950 auf der Folie). Im Jahr $14\,850$ n. Chr. würde die Achse, wie die Folie zeigt, ganz woanders hinzeigen, in die Nähe des Sternbilds Leier. Der Dozent sagte, dann würde der Polarstern nicht mehr die Drehachse der Erde anzeigen <span class="zeit">[Aufn. 1:10]</span>. Die Sternbilder sind hier als Orientierung auf der Folie eingezeichnet (Drache, Kleiner Bär, Schwan, Leier).

> [!UNSICHER] Noch nicht sicher
> Das Transkript ist bei <span class="zeit">[Aufn. 1:10]</span> stark verstümmelt („eine magnetische Platte“, „Mischspektrum der Drehachse“). Ich gebe nur wieder, was mit der Folie übereinstimmt: Die Achse zeigt zu verschiedenen Zeiten auf verschiedene Sterne, und im Jahr $14\,850$ ist der Polarstern nicht mehr der Pol.

### 6.3 Ohne Wulst keine Präzession

Wäre die Erde eine ideale Kugel, gäbe es die Präzession nicht. Der Dozent begründete das so: Zu jedem Kräftepaar innerhalb der Kugel, das die Drehachse in eine Richtung kippen will, gibt es ein symmetrisch äquivalentes Paar, das sie in die andere Richtung kippen will <span class="zeit">[Aufn. 1:11]</span>. Die Drehmomente heben sich auf, und die Kugel ist kein schwerer Kreisel mehr. Der Äquatorwulst ist also die Ursache der Präzession.

> [!WICHTIG] Besonders wichtig
> **Äquatorwulst und Präzession**
>
> Die Präzession der Erdachse setzt voraus, dass die Erde einen **Äquatorwulst** hat. Bei einer idealen Kugelgestalt gibt es zu jedem Kräftepaar ein symmetrisch äquivalentes Paar mit entgegengesetztem Drehmoment, und die Präzession würde nicht stattfinden.
>
> **Herkunft der Hervorhebung:** Dozent: ausdrückliche Aussage <span class="zeit">[Aufn. 1:10]</span>, „Wichtig ist, dass die Erde wirklich einen Wulst hat“, danach die Begründung für die ideale Kugel <span class="zeit">[Aufn. 1:11]</span>. Das Transkript ist an dieser Stelle teilweise verstümmelt. Meine Mitschrift enthält dazu keine Markierung.

### 6.4 Jahreszeiten: das Drehmoment ist nicht konstant

Die Folie 91 zeigt vier Stellungen der Erde auf ihrer Bahn um die Sonne (Abbildung [6.2](#abb-drehmoment)) <span class="zeit">[Aufn. 1:11]</span>:

- an den **Äquinoktialpunkten** (21. März und 23. September) ist das gesamte von der Sonne ausgeübte Drehmoment auf die Erdachse null, $\boldsymbol{M}=\boldsymbol{0}$;

- an den **Solstitialpunkten** (21. Juni und 22. Dezember) ist die Achse zur Sonne hin oder von ihr weg geneigt, und es gibt ein endliches Drehmoment, $\boldsymbol{M}\neq\boldsymbol{0}$ <span class="zeit">[Aufn. 1:12]</span>.

<figure id="abb-drehmoment">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_drehmoment_sonne.jpg" alt="Folie 91: Bei der Bewegung der Erde um die Sonne bleibt das von der Sonne bewirkte Drehmoment nicht konstant. Gezeigt sind die Äquinoktialpunkte (21. " style="width:90%" loading="lazy" />

<figcaption>

Abbildung 6.2: Folie 91: Bei der Bewegung der Erde um die Sonne bleibt das von der Sonne bewirkte Drehmoment $\boldsymbol{M}$ nicht konstant. Gezeigt sind die Äquinoktialpunkte (21. März, 23. September, $M=0$) und die Solstitialpunkte (22. Dezember, 21. Juni, $M\neq 0$) mit den Kräften $F_1$ und $F_2$. *Eigene Aufnahme in der Vorlesung, 18:12 Uhr.*

</figcaption>

</figure>

Das Drehmoment ist also während der Bewegung keine Konstante <span class="zeit">[Aufn. 1:12]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die einfache Formel $\omega_P=M/(I\omega)$ setzt ein konstantes Drehmoment voraus. Für die Erde kann man sie deshalb nur mit einem über das Jahr gemittelten Drehmoment verwenden. Das hat der Dozent nicht gesagt, es folgt aber aus seiner Bemerkung, dass das Drehmoment nicht konstant ist.

### 6.5 Nutation der Erdachse

Die Erdachse macht neben der Präzession noch eine **Nutationsbewegung** <span class="zeit">[Aufn. 1:12]</span>. Der Dozent sagte, ihre Periode sei wesentlich kleiner, sie liege unter einem Jahr <span class="zeit">[Aufn. 1:12]</span>. Das ist eine Aussage aus der Vorlesung und keine gesicherte Tatsache, nach der Literatur passt sie nur auf kurzperiodische Anteile (siehe den Kasten „[Noch nicht sicher](#ref-nutation-unsicher)“ in diesem Abschnitt). Der Dozent verglich es mit dem Kreisel, den er angestoßen hatte, damit er nickt <span class="zeit">[Aufn. 1:12]</span>. Die Erde ist außerdem nicht mit der Sonne allein: Weitere Planeten und der Mond sorgen für periodische Störungen, sodass die Erdachse eine Nutation hat, die der Präzessionsbewegung überlagert ist <span class="zeit">[Aufn. 1:13]</span>. Eine Formel dazu gab es nicht; die Nutation des freien symmetrischen Kreisels haben wir ausgerechnet, „das können die Erdachsen natürlich auch“ <span class="zeit">[Aufn. 1:13]</span>.

<a id="ref-nutation-unsicher"></a>

> [!UNSICHER] Noch nicht sicher
> Das Transkript sagt „Periode färbt unter einem Jahr“, gemeint ist vermutlich „liegt unter einem Jahr“. Das passt nicht zur Literatur: Der wichtigste Anteil der Nutation der Erdachse hat eine Periode von rund $18{,}6$ Jahren, die vor allem durch die gegen die Erdbahn geneigte Mondbahn entsteht, mit einer Amplitude von etwa $9{,}2''$ in der Schiefe der Ekliptik (Spektrum Lexikon der Geowissenschaften, Stichwort Nutation; auch Williams 1994 nennt die $18{,}6$-jährige Nutation). Daneben gibt es kürzerperiodische Anteile mit deutlich kleineren Amplituden. Der Dozent nannte keine genauen Perioden. Ob er die kurzen Anteile meinte oder sich verkürzt ausdrückte, lässt sich aus der Aufnahme nicht klären.

<a id="chap-festkoerper"></a>

## 7 Kapitel 6: Festkörper und Elastizität

### 7.1 Einordnung

Mit Kapitel 6 beginnt der Dozent das vorletzte Kapitel der Vorlesung <span class="zeit">[Aufn. 1:13]</span>. An der Tafel steht: „6 Festkörper, Flüssigkeiten und Gase, 6.1 Festkörper, 6.1.1 Deformationen, (a) Hookesches Gesetz“. Der Dozent beschrieb den Weg der Vorlesung so: Am Anfang war der Massenpunkt, dann kamen Systeme von Massenpunkten, dann starre Körper, und jetzt sollen die kompliziertesten Dinge beschrieben werden: Festkörper, Flüssigkeiten und Gase <span class="zeit">[Aufn. 1:13]</span>. Er hofft, dass alles, was über Massenpunkte gelernt wurde, sich hier gut anwenden lässt <span class="zeit">[Aufn. 1:14]</span>. Wie weit der Stoff in dieser Stunde reicht, ließ er offen.

Im vierten Semester gibt es eine eigene Vorlesung zur Festkörperphysik, die viele dieser Aspekte sehr viel intensiver behandelt <span class="zeit">[Aufn. 1:15]</span>.

### 7.2 Das Federmodell des Festkörpers

Die meisten Festkörper bilden eine kristalline Struktur: Die Atome sitzen an wohlbestimmten Orten und sind untereinander gebunden <span class="zeit">[Aufn. 1:15]</span>. Das stellt man gern durch Federn dar, deren Federkonstanten $k_1$, $k_2$, $k_3$ in den drei Raumrichtungen verschieden sein können (Abbildung [7.1](#abb-federmodell)). Der Dozent nutzte das Modell mit Absicht, weil man über Federn und Federkräfte schon viel gehört hat und sofort an das Hookesche Kraftgesetz denkt. Man findet es am Festkörper wieder, und das zeigt, wie gut das Federmodell funktioniert <span class="zeit">[Aufn. 1:16]</span>.

<figure id="abb-federmodell">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_federmodell.jpg" alt="Folie 2 von Kapitel 6 (6.1 Festkörper): Federmodell des Festkörpers mit den Federkonstanten , , in den drei Richtungen. Eigene Aufnahme in der Vorlesu" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 7.1: Folie 2 von Kapitel 6 (6.1 Festkörper): Federmodell des Festkörpers mit den Federkonstanten $k_1$, $k_2$, $k_3$ in den drei Richtungen. *Eigene Aufnahme in der Vorlesung, 18:16 Uhr.*

</figcaption>

</figure>

> [!UNSICHER] Noch nicht sicher
> Der Dozent erwähnte auch Festkörper, bei denen die Atome „auf einen Haufen geworfen“ sind, also ohne Ordnung. Den Fachbegriff, den er dafür nannte, kann ich im Transkript nicht verstehen <span class="zeit">[Aufn. 1:15]</span>. Ich habe ihn deshalb nicht aufgenommen.

<a id="sec-hooke"></a>

### 7.3 Deformationen: das Hookesche Gesetz

Deformationen sind Verzerrungen oder Zusammendrückungen eines Festkörpers. Man kann dafür Gesetzmäßigkeiten finden, die sich im **Hookeschen Gesetz** zusammenfassen lassen <span class="zeit">[Aufn. 1:16]</span>. Meine Mitschrift hält fest, dass die Folie 3 zur „neuen Präsentation“ gehört.

**Experimenteller Befund.** Man spannt einen Stab an einem Ende ein und übt am anderen Ende eine Kraft $F$ aus. Dann ändert sich die Länge des Festkörpers um $\Delta L$, ähnlich wie bei einer Feder <span class="zeit">[Aufn. 1:17]</span>. Die Folie schreibt den Befund als

$$
F=E\,A\,\frac{\Delta L}{L},\qquad [E]=\mathrm{N/m^2}.
$$

<figure id="abb-hooke">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_hooke.jpg" alt="Folie 3 von Kapitel 6: Hookesches Gesetz. Experimenteller Befund , Definition der relativen Dehnung und der Zugspannung, gerahmt das Ergebnis . Eigene" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 7.2: Folie 3 von Kapitel 6: Hookesches Gesetz. Experimenteller Befund $|\boldsymbol{F}|=F=E\cdot A\cdot\Delta L/L$, Definition der relativen Dehnung $\varepsilon=\Delta L/L$ und der Zugspannung, gerahmt das Ergebnis $\sigma=E\cdot\varepsilon$. *Eigene Aufnahme in der Vorlesung, 18:18 Uhr.*

</figcaption>

</figure>

Um die Kraft $F$ und die Längenänderung $\Delta L$ ins Verhältnis zu setzen, führt man den **Elastizitätsmodul** $E$ ein <span class="zeit">[Aufn. 1:18]</span>. Die **Zugspannung** $\sigma$ ist Kraft pro Fläche, wobei die Kraft *senkrecht* auf der Fläche steht <span class="zeit">[Aufn. 1:18]</span>. Die **relative Dehnung** ist $\varepsilon=\Delta L/L$.

> [!WICHTIG] Besonders wichtig
> **Hookesches Gesetz für die Zugspannung**
>
> $$
> \frac{F}{A}=\sigma=E\cdot\varepsilon=E\,\frac{\Delta L}{L}.
> $$
>
> Dabei ist $F$ die Kraft, die *senkrecht* auf die Fläche $A$ wirkt, $\sigma$ die Zugspannung (Einheit $\mathrm{N/m^2}$), $\varepsilon=\Delta L/L$ die relative Dehnung (dimensionslos) und $E$ der Elastizitätsmodul (Einheit $\mathrm{N/m^2}$). Das Gesetz gilt nur im Proportionalitätsbereich (Abschnitt [7.4](#sec-proportional)), für einachsige Spannung im linear-elastischen Bereich.
>
> **Herkunft der Hervorhebung:** Dozent: gerahmte Formel $\sigma=E\cdot\varepsilon$ auf Folie 3 (Abbildung [7.2](#abb-hooke)); ausdrücklicher Hinweis in der Aufnahme <span class="zeit">[Aufn. 1:19]</span>, dass man bei dem Quotienten aufpassen müsse, weil die Kraft senkrecht auf der Fläche steht und das bei der Scherung anders ist (Transkript an dieser Stelle teilweise verstümmelt). Eigene Mitschrift: blauer Rahmen um den Quotienten $F/A$ mit Skizze der Fläche $A$ und der senkrechten Kraft $F$.

<a id="sec-proportional"></a>

### 7.4 Der Proportionalitätsbereich und die Fließgrenze

Das Hookesche Gesetz gilt nur begrenzt <span class="zeit">[Aufn. 1:19]</span>. Es gilt im **Proportionalitätsbereich**. Dieser ist dadurch gegeben, dass die Auftragung von $\sigma$ gegen $\varepsilon$ eine Gerade ergibt <span class="zeit">[Aufn. 1:19]</span>. Ingenieurinnen und Ingenieure interessieren sich besonders dafür, was beim Verlassen dieses Bereichs passiert <span class="zeit">[Aufn. 1:19]</span>. Dann dehnt sich der Körper weiter, aber es geschehen Änderungen im Festkörper selbst. Man kommt zur **Fließgrenze** <span class="zeit">[Aufn. 1:20]</span>.

- Im Proportionalitätsbereich (linear) sind die Verformungen **elastisch**: Nimmt man die Kraft weg, geht der Körper in seine Ausgangsform zurück.

- Jenseits der Fließgrenze sind die Verformungen **plastisch** <span class="zeit">[Aufn. 1:20]</span>.

<figure id="abb-spannung">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/skript-01.svg" alt="Schematische Skizze (eigene Zeichnung, nicht die Folie): Zugspannung gegen relative Dehnung. Im geraden Bereich gilt das Hookesche Gesetz, die Steigun" loading="lazy" />

<figcaption>

Abbildung 7.3: Schematische Skizze (eigene Zeichnung, nicht die Folie): Zugspannung gegen relative Dehnung. Im geraden Bereich gilt das Hookesche Gesetz, die Steigung ist der Elastizitätsmodul $E$.

</figcaption>

</figure>

Auf der Folie steht dazu, was in dieser Stunde nur mündlich erklärt wurde: Der Dozent sagte, am Ende sei die Zugspannung „komplett weg“ <span class="zeit">[Aufn. 1:20]</span>. Was damit gemeint ist (Bruch des Körpers), sagte er nicht ausdrücklich. Das Transkript ist an der Stelle verstümmelt.

**Drei Grenzen, die man unterscheiden muss.** In der Werkstoffkunde unterscheidet man (Literaturwissen, nicht aus der Vorlesung): Die *Proportionalitätsgrenze* ist das Ende des geraden Bereichs von $\sigma(\varepsilon)$. Die *Elastizitätsgrenze* ist die Grenze, bis zu der die Verformung nach Wegnahme der Kraft vollständig zurückgeht, sie kann etwas über der Proportionalitätsgrenze liegen. Die *Fließgrenze* ist die Spannung, ab der eine merkliche plastische Verformung zurückbleibt. Bei vielen Metallen liegen die drei Grenzen dicht beieinander.

<a id="sec-querkontraktion"></a>

### 7.5 Querkontraktion

Bei den üblichen Materialien geht eine Verlängerung durch Zugkraft mit einer **Querkontraktion** einher (der Dozent sagte „automatisch“; für auxetische Materialien trifft das nicht zu, siehe [Poissonzahl](#ref-poissonzahl) in diesem Abschnitt) <span class="zeit">[Aufn. 1:21]</span>. Das kann man gut an einem Gummibärchen beobachten: Zieht man es auseinander, wird es nicht nur länger, sondern auch dünner <span class="zeit">[Aufn. 1:21]</span>. Das gilt auch bei gewöhnlichen Festkörpern. Zur Längenänderung $\Delta L$ gehört eine Querkontraktion $\Delta D$ der Dicke $D$ <span class="zeit">[Aufn. 1:21]</span>.

<a id="ref-poissonzahl"></a>

Beides verknüpft man über die **Poissonzahl** $\mu$. Das Minuszeichen in der Definition sorgt dafür, dass $\mu$ für die üblichen Materialien positiv ist: Wird die Länge größer ($\Delta L/L>0$), nimmt die Dicke ab ($\Delta D/D<0$) <span class="zeit">[Aufn. 1:21]</span>. Es gibt auch Materialien mit negativer Poissonzahl (auxetische Materialien), die beim Dehnen dicker werden. Für einen stabilen isotropen linear-elastischen Körper mit endlichen positiven elastischen Moduln liegt $\mu$ zwischen $-1$ und $\tfrac12$ (Literaturwissen, nicht aus der Vorlesung).

**Zum Ausprobieren.** Wähle ein Material und ziehe am Stab. Die Verlängerung und die Verjüngung sind in Wirklichkeit winzig und im Bild stark übertrieben. Über der Elastizitätsgrenze gilt das Hookesche Gesetz nicht mehr.

<div data-applet="hooke-querkontraktion"><noscript>Für die Simulation wird JavaScript benötigt.</noscript></div>

<a id="sec-definitionen"></a>

### 7.6 Kompression, Schub und die Definitionen

Meine Mitschrift enthält die Aufgabe „Bitte Definitionen vervollständigen“, und darunter, blau gerahmt, die Gleichung $\kappa=1/K=\frac{3}{E}(1-2\mu)$. Die Folien zu Querkontraktion, Kompression und Scherung habe ich nicht fotografiert. Die folgenden Definitionen stammen daher aus der Aufnahme <span class="zeit">[Aufn. 1:21]</span>, aus meiner Mitschrift und aus der Literatur. Die Beziehungen habe ich selbst nachgerechnet.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Definitionen.** Für einen isotropen Körper und kleine Verformungen:
>
>
> | Größe | Definition | Einheit |
> |:---|:---|:---|
> | Relative Dehnung $\varepsilon$ | $\varepsilon=\Delta L/L$ | $1$ |
> | Zugspannung $\sigma$ | $\sigma=F_\perp/A$ | $\mathrm{N/m^2}$ |
> | Elastizitätsmodul $E$ | $\sigma=E\,\varepsilon$ | $\mathrm{N/m^2}$ |
> | Poissonzahl $\mu$ | $\mu=-\dfrac{\Delta D/D}{\Delta L/L}$ | $1$ |
> | Kompressionsmodul $K$ | $K=-\dfrac{\Delta p}{\Delta V/V}$ | $\mathrm{N/m^2}$ |
> | Kompressibilität $\kappa$ | $\kappa=1/K$ | $\mathrm{m^2/N}$ |
> | Schubspannung $\tau$ | $\tau=F_\parallel/A$ | $\mathrm{N/m^2}$ |
> | Schubmodul $G$ | $\tau=G\,\alpha$ | $\mathrm{N/m^2}$ |
>
>
> Dabei ist $\Delta p$ die Druckänderung, $\Delta V/V$ die relative Volumenänderung (bei Druckerhöhung negativ, daher das Minuszeichen), $F_\perp$ die senkrecht und $F_\parallel$ die tangential zur Fläche wirkende Kraft und $\alpha$ der Scherwinkel.

**Kompressionsmodul.** Der Dozent definierte das Kompressionsmodul als den Druck, den man auf den Körper ausübt, geteilt durch die relative Volumenänderung <span class="zeit">[Aufn. 1:22]</span>. Die **Kompressibilität** ist der Kehrwert des Kompressionsmoduls <span class="zeit">[Aufn. 1:22]</span>. Zu diesen Größen sagte er: „Die Dinger muss man schlucken, wie sie sind“ <span class="zeit">[Aufn. 1:22]</span>. Es sind Definitionen, keine Herleitungen.

> [!WICHTIG] Besonders wichtig
> **Kompressibilität**
>
> $$
> \kappa=\frac{1}{K}=\frac{3}{E}\,(1-2\mu).
> $$
>
> Dabei sind $K$ das Kompressionsmodul, $E$ der Elastizitätsmodul und $\mu$ die Poissonzahl. Die Gleichung gilt für einen isotropen Körper und kleine Verformungen. Ich habe sie nachgerechnet (siehe die nachfolgende Ergänzung): Sie stimmt, und sie ist äquivalent zu $K=E/\bigl(3(1-2\mu)\bigr)$.
>
> **Herkunft der Hervorhebung:** Eigene Mitschrift: blauer Rahmen um die Gleichung, daneben die Aufgabe „Bitte Definitionen vervollständigen“. Der Dozent nannte die Beziehungen zwischen den Größen <span class="zeit">[Aufn. 1:24]</span>, hob diese Gleichung aber nicht hervor. Die Herkunft ist also nur meine Mitschrift.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Herleitung von $K=E/(3(1-2\mu))$.** Für einen isotropen Körper gilt in jeder Richtung $\varepsilon_x=\bigl[\sigma_x-\mu(\sigma_y+\sigma_z)\bigr]/E$ und entsprechend für $y$ und $z$. Wirkt allseitig der Druck $p$, ist $\sigma_x=\sigma_y=\sigma_z=-p$, also
>
> $$
> \varepsilon_x=\varepsilon_y=\varepsilon_z=-\frac{p}{E}\,(1-2\mu).
> $$
>
> Für kleine Dehnungen ist die relative Volumenänderung $\Delta V/V=3\varepsilon_x=-3p\,(1-2\mu)/E$. Damit wird $K=-p/(\Delta V/V)=E/\bigl(3(1-2\mu)\bigr)$ und $\kappa=1/K=3(1-2\mu)/E$. Daraus folgt auch, dass $\mu<\tfrac12$ sein muss, damit $K$ positiv ist.

<a id="sec-scherung"></a>

### 7.7 Scherung

Bei der Scherung ist die Situation die nächst kompliziertere Verformung <span class="zeit">[Aufn. 1:23]</span>. Die Kraft bleibt nicht mehr senkrecht zur Fläche. Man definiert die **Schubspannung** $\tau=F/A$, wobei die Kraft $F$ *tangential* zur Fläche $A$ angreift <span class="zeit">[Aufn. 1:23]</span>. Das ist genau umgekehrt zur Situation bei der Zugspannung. Dazu gibt es eine ähnliche Beziehung: Der **Schubmodul** $G$ ist durch $G=\tau/\alpha$ gegeben, wobei $\alpha$ der **Scherwinkel** ist, der Winkel, um den sich der Körper verformt <span class="zeit">[Aufn. 1:24]</span>. Meine Mitschrift verweist hier auf Folie 6 der neuen Präsentation und hat den ganzen Abschnitt mit einer Ellipse umrandet.

> [!WICHTIG] Besonders wichtig
> **Scherung (Schubspannung und Schubmodul)**
>
> $$
> \tau=\frac{F}{A},\qquad G\,\alpha=\tau=\frac{F}{A}.
> $$
>
> Dabei ist $F$ die zur Fläche $A$ *tangentiale* Kraft, $\tau$ die Schubspannung, $\alpha$ der Scherwinkel (im Bogenmaß, für kleine Winkel, linear-elastisches Material) und $G$ der Schubmodul.
>
> **Herkunft der Hervorhebung:** Eigene Mitschrift: blaue Ellipse um den ganzen Abschnitt „c) Scherung $\tau$“ mit der Skizze der Fläche $A$ und der tangentialen Kraft $F$ und der Zeile „$G\alpha=\tau=F/A$“. Dozent: ausdrücklicher Hinweis in der Aufnahme <span class="zeit">[Aufn. 1:23]</span>, dass die Kraft tangential zur Fläche angreifen muss (im Gegensatz zur Zugspannung). Die Namen $G$ und $\alpha$ nannte er mit der Bemerkung, dass sie in anderen Büchern anders heißen können.

> [!UNSICHER] Noch nicht sicher
> Der Dozent nannte in der Vorlesung einen Namen für $G$, den das Transkript nicht wiedergibt („Bubquer oder Clausius Wohlwinkel“). In der Literatur heißt $G$ Schubmodul (auch Schermodul oder Torsionsmodul). Ich habe diesen Namen eingesetzt, kann aber nicht belegen, welchen der Dozent verwendete. Auch die Bezeichnung des Scherwinkels hat er mit einem Hinweis auf das Lehrbuch begleitet, den ich nicht verstehe <span class="zeit">[Aufn. 1:24]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zusammenhang zwischen $G$, $E$ und $\mu$.** Der Dozent sagte, zwischen $E$, $G$, $K$ und $\mu$ gebe es Beziehungen, die man ableiten könne und die er ableiten werde <span class="zeit">[Aufn. 1:24]</span>. Das geschah in dieser Stunde nicht. Für einen isotropen Körper gilt
>
> $$
> G=\frac{E}{2\,(1+\mu)},\qquad K=\frac{E}{3\,(1-2\mu)}.
> $$
>
> Herleitung für $G$: Eine reine Scherung mit der Schubspannung $\tau$ ist gleichwertig zu zwei Hauptspannungen $+\tau$ und $-\tau$ in einer um $45^\circ$ gedrehten Richtung. Die Dehnung in der Richtung von $+\tau$ ist $\varepsilon_1=\bigl[\tau-\mu(-\tau)\bigr]/E=\tau\,(1+\mu)/E$. Der Scherwinkel ist doppelt so groß, $\alpha=2\varepsilon_1=2\tau\,(1+\mu)/E$. Daraus folgt $G=\tau/\alpha=E/\bigl(2(1+\mu)\bigr)$.

> [!UNSICHER] Noch nicht sicher
> Die Bemerkung des Dozenten zur Prüfung bei dieser Stelle ist verstümmelt: „Wer will, kann das auswendig lernen. In den Klausuren werden sie das ganz verständlich brauchen, zumindest nicht in der Experimentalphysik.“ Sinngemäß meint er vermutlich, dass man diese Beziehungen in der Klausur nicht benötigt. Das steht auf keiner Folie. Ich würde es nicht als sichere Aussage zur Prüfung behandeln, bis es bestätigt ist <span class="zeit">[Aufn. 1:25]</span>.

### 7.8 Ausblick

Die Torsion eines Drahtes wollte der Dozent in der nächsten Stunde behandeln <span class="zeit">[Aufn. 1:25]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Der Schubmodul $G$ spielt im Praktikum eine Rolle: Im Versuch M7 (Torsionsmodul) wird er an einem tordierten Draht bestimmt. Die Beziehungen dieses Kapitels sind dafür die theoretische Grundlage.

<a id="chap-klausur"></a>

## 8 Klausur und Abschluss der Stunde

Gegen Ende der Stunde sprach der Dozent über die Klausur <span class="zeit">[Aufn. 1:26]</span>. Dieses Kapitel hält nur fest, was er dazu sagte. Das Transkript ist in diesem Teil an vielen Stellen verstümmelt, ich gebe deshalb nur wieder, was klar zu verstehen war.

> [!WICHTIG] Besonders wichtig
> **Hinweise zur Klausur**
>
> - Die Klausur dauert **120 Minuten**, nicht 90 <span class="zeit">[Aufn. 1:26]</span>.
>
> - In jeder Klausur gibt es **genau eine Aufgabe** „Wir wissen was“. Sie verlangt, *auswendig Gelerntes* wiederzugeben. Der Dozent sagte, man solle diese Aufgabe „auf jeden Fall machen“ <span class="zeit">[Aufn. 1:27]</span>.
>
> - Die übrigen Aufgaben liegen typischerweise auf dem Niveau der wöchentlichen Übungsaufgaben <span class="zeit">[Aufn. 1:27]</span>.
>
> - Die Klausur findet Anfang März statt, der Dozent nannte den **5. März** (2027) <span class="zeit">[Aufn. 1:27]</span>.
>
> **Herkunft der Hervorhebung:** Dozent: ausdrückliche Aussagen in der Aufnahme. Dauer <span class="zeit">[Aufn. 1:26]</span>, „Wir wissen was“-Aufgabe <span class="zeit">[Aufn. 1:26]</span> bis <span class="zeit">[Aufn. 1:27]</span>, Termin <span class="zeit">[Aufn. 1:27]</span>. Meine Mitschrift enthält zur Klausur keine Notiz. Die Aussagen sind in der Aufnahme nicht überall klar zu verstehen (siehe den orangen Kasten darunter).

> [!UNSICHER] Noch nicht sicher
> Bei <span class="zeit">[Aufn. 1:27]</span> lautet das Transkript „Fünfter, Dritter“ und „Anfang März“. Daraus folgt der 5. März, ich habe das aber nicht gegen eine schriftliche Ankündigung geprüft. Die Anzahl der Aufgaben (der Dozent fragte, ob „die fünf Aufgaben“ in 120 Minuten machbar seien) bezieht sich vermutlich auf die Probeklausur vom 14. Dezember und ist für die echte Klausur nicht gesichert. Auch die Bemerkung „Die Punkte sollten Sie eigentlich alle nach hinten bringen“ (<span class="zeit">[Aufn. 1:26]</span>) ist nicht zu verstehen und deshalb nicht aufgenommen. Eine Aussage des Dozenten, welche Themen „prüfungsrelevant“ sind, gab es in dieser Stunde nicht.

Zur Probeklausur: Der Dozent kündigte an, die Klausur und die Musterlösung am Mittwoch hochzuladen, damit man sich zur Vorbereitung für die Besprechung am Donnerstag die Musterlösung ansehen könne <span class="zeit">[Aufn. 1:30]</span>.

> [!UNSICHER] Noch nicht sicher
> Welche Klausur gemeint ist, sagt das Transkript nicht (vermutlich die Probeklausur vom 14. Dezember), und das Datum ist bei <span class="zeit">[Aufn. 1:30]</span> verstümmelt. Ich habe daraus keinen Termin abgeleitet.

### 8.1 Das keltische Wackelholz

Zum Schluss fragte der Dozent: „Kennen Sie das keltische Wackelholz?“ <span class="zeit">[Aufn. 1:30]</span>. Er führte es vor: Es dreht sich normal in die eine Richtung. Dreht man es in die andere Richtung, so dreht es sich wieder in die ursprüngliche Richtung zurück <span class="zeit">[Aufn. 1:31]</span>. Er fragte, ob man das verstehe, und lud ein, nach der Vorlesung nach vorne zu kommen, es anzuschauen und selbst zu drehen <span class="zeit">[Aufn. 1:31]</span>. Er sagte außerdem, dass man als Physikstudentin oder Physikstudent immer einen Kreisel in der Tasche haben müsse (Transkript lückenhaft) <span class="zeit">[Aufn. 1:31]</span>.

Eine Erklärung gab der Dozent in der Vorlesung nicht. Das Thema passt zu dieser Stunde, weil es um Drehbewegungen geht, aber ich ergänze hier bewusst keine eigene Deutung.

> [!UNSICHER] Noch nicht sicher
> Zwischen <span class="zeit">[Aufn. 1:28]</span> und <span class="zeit">[Aufn. 1:30]</span> spricht der Dozent über mehrere andere Dinge (unter anderem über ein Lehrbuch). Das Transkript besteht dort aus nicht zusammenhängenden Satzteilen. Ich habe nichts daraus übernommen.

<a id="chap-uebungen"></a>

## 9 Übungsaufgaben mit Lösungen

Die Aufgaben sind eigene Aufgaben zum Stoff dieser Stunde. Sie stammen nicht vom Dozenten, und es sind keine Aufgaben aus bewerteten Übungsblättern. Die Zahlenwerte habe ich mit einem Programm nachgerechnet. Der Elastizitätsmodul von Stahl ($E=210\,\mathrm{GPa}$) und die Poissonzahl $\mu=0{,}3$ sind gängige Literaturwerte, die in der Vorlesung nicht genannt wurden.

### 9.1 Aufgaben

1.  **Präzession eines Rades.** Ein Rad mit der Masse $m=3{,}0\,\mathrm{kg}$ hat das Trägheitsmoment $I=0{,}12\,\mathrm{kg\,m^2}$ um seine Achse. Die Achse liegt waagerecht und ist an einem Ende aufgehängt, der Massenmittelpunkt hat den Abstand $r=0{,}20\,\mathrm{m}$ von der Aufhängung. Das Rad dreht mit $5{,}0\,\mathrm{Hz}$ um seine Achse.

    1.  Berechne die Kreisfrequenz $\omega$ der Eigenrotation, das Drehmoment $M$ und den Drehimpuls $L$.

    2.  Berechne die Präzessionskreisfrequenz $\omega_P$ und die Umlaufdauer der Präzession.

    3.  Ist die Bedingung $\omega_P\ll\omega$ erfüllt? Was passiert mit $\omega_P$, wenn die Drehfrequenz verdoppelt wird?

2.  **Stabilität eines Quaders.** Ein homogener Quader der Masse $m=1{,}0\,\mathrm{kg}$ hat die Kantenlängen $0{,}1\,\mathrm{m}$, $0{,}2\,\mathrm{m}$ und $0{,}3\,\mathrm{m}$. Für die Drehung um die Achse durch den Mittelpunkt parallel zu einer Kante der Länge $x$ gilt $I=m\,(y^2+z^2)/12$, wobei $y$ und $z$ die beiden anderen Kantenlängen sind.

    1.  Bestimme die drei Hauptträgheitsmomente $I_a\le I_b\le I_c$ und sage, um welche Achse die Drehung instabil ist.

    2.  Berechne $A$, $B$, $C$.

    3.  Der Quader dreht nahezu um die instabile Achse mit $\omega_b=10\,\mathrm{s^{-1}}$. Anfangs gelte $\omega_c(0)=0$ und eine kleine Störung $\omega_a(0)$. Berechne die Wachstumsrate $\lambda=\sqrt{AC}\,\omega_b$ und die Zeit, in der $\omega_a$ auf das Zehnfache von $\omega_a(0)$ wächst.

3.  **Stahldraht.** Ein Stahldraht ($E=210\,\mathrm{GPa}$) hat die Länge $L=2{,}0\,\mathrm{m}$ und den Durchmesser $d=1{,}0\,\mathrm{mm}$. Er wird mit $F=100\,\mathrm{N}$ belastet.

    1.  Berechne die Zugspannung $\sigma$ und die relative Dehnung $\varepsilon$.

    2.  Berechne die Verlängerung $\Delta L$.

    3.  Berechne mit $\mu=0{,}3$ die Änderung des Durchmessers.

4.  **Elastische Konstanten.** Für Stahl sei $E=210\,\mathrm{GPa}$ und $\mu=0{,}3$. Berechne den Schubmodul $G$, das Kompressionsmodul $K$ und die Kompressibilität $\kappa$.

5.  **Gummistab.** Ein Gummistab hat den Durchmesser $10\,\mathrm{mm}$ und wird um $2\,\%$ gedehnt. Die Poissonzahl sei $\mu=0{,}45$. Berechne die Änderung des Durchmessers und die relative Volumenänderung (exakt und mit der Näherung $(1-2\mu)\,\varepsilon$).

6.  **Schub.** Auf die Fläche $A=2{,}0\,\mathrm{cm^2}$ eines Stahlblocks wirkt tangential die Kraft $F=500\,\mathrm{N}$. Berechne die Schubspannung und den Scherwinkel (Schubmodul aus Aufgabe 4).

7.  **Verständnisfragen.**

    1.  Warum fällt das schnell drehende Fahrradrad nicht herunter, wenn man es an der Achse hält?

    2.  Warum gibt es bei einer idealen Kugel keine Präzession?

    3.  Warum ist die Drehung um die mittlere Hauptachse instabil, die um die anderen beiden aber stabil?

### 9.2 Lösungen

**Zu Aufgabe 1.**

1.  $\omega=2\pi\cdot5{,}0\,\mathrm{s^{-1}}=31{,}4\,\mathrm{s^{-1}}$. $M=m\,g\,r=3{,}0\cdot9{,}81\cdot0{,}20\,\mathrm{N\,m}=5{,}89\,\mathrm{N\,m}$. $L=I\omega=0{,}12\cdot31{,}4\,\mathrm{kg\,m^2/s}=3{,}77\,\mathrm{kg\,m^2/s}$.

2.  $\omega_P=M/L=5{,}89/3{,}77\,\mathrm{s^{-1}}=1{,}56\,\mathrm{s^{-1}}$. Die Umlaufdauer ist $T=2\pi/\omega_P=4{,}0\,\mathrm{s}$.

3.  $\omega_P/\omega=0{,}050$. Die Bedingung ist mit $5\,\%$ nur mäßig gut erfüllt. Die Formel ist hier brauchbar, aber nicht sehr genau. Verdoppelt man die Drehfrequenz, halbiert sich $\omega_P$ auf $0{,}78\,\mathrm{s^{-1}}$. Das Verhältnis sinkt auf ein Viertel, denn $\omega_P/\omega=M/(I\omega^2)$: Es wird $1{,}2\,\%$.

**Zu Aufgabe 2.**

1.  Achse parallel zur Kante $0{,}3\,\mathrm{m}$: $I=(0{,}1^2+0{,}2^2)/12=4{,}17\cdot10^{-3}\,\mathrm{kg\,m^2}$. Parallel zur Kante $0{,}2\,\mathrm{m}$: $I=(0{,}1^2+0{,}3^2)/12=8{,}33\cdot10^{-3}\,\mathrm{kg\,m^2}$. Parallel zur Kante $0{,}1\,\mathrm{m}$: $I=(0{,}2^2+0{,}3^2)/12=10{,}83\cdot10^{-3}\,\mathrm{kg\,m^2}$. Also $I_a=4{,}17$, $I_b=8{,}33$ und $I_c=10{,}83$ (jeweils in $10^{-3}\,\mathrm{kg\,m^2}$). Instabil ist die Drehung um die Achse mit dem mittleren Trägheitsmoment, hier die Achse parallel zur Kante von $0{,}2\,\mathrm{m}$.

2.  $A=(I_b-I_c)/I_a=-0{,}600$, $B=(I_a-I_c)/I_b=-0{,}800$, $C=(I_a-I_b)/I_c=-0{,}385$. Alle drei sind negativ, wie es sein muss.

3.  $AC=0{,}231$, $\sqrt{AC}=0{,}480$, also $\lambda=4{,}80\,\mathrm{s^{-1}}$. Mit $\omega_c(0)=0$ ist $\dot\omega_a(0)=0$, und die Lösung der linearisierten Gleichung ist $\omega_a(t)=\omega_a(0)\cosh(\lambda t)$. Das Zehnfache ist erreicht bei $t=\operatorname{arcosh}(10)/\lambda=2{,}993/4{,}80\,\mathrm{s}=0{,}62\,\mathrm{s}$. Die Näherung durch die reine Exponentialfunktion, $t=\ln10/\lambda=0{,}48\,\mathrm{s}$, ist erst für spätere Zeiten brauchbar. Die numerische Lösung der Eulerschen Gleichungen stimmt mit $\cosh(\lambda t)$ überein.

**Zu Aufgabe 3.**

1.  Querschnitt $A=\pi d^2/4=7{,}85\cdot10^{-7}\,\mathrm{m^2}$. $\sigma=F/A=127\,\mathrm{MPa}$. $\varepsilon=\sigma/E=6{,}06\cdot10^{-4}$.

2.  $\Delta L=\varepsilon L=1{,}21\,\mathrm{mm}$.

3.  $\Delta d=-\mu\,\varepsilon\,d=-0{,}3\cdot6{,}06\cdot10^{-4}\cdot1{,}0\,\mathrm{mm}=-1{,}8\cdot10^{-4}\,\mathrm{mm}=-0{,}18\,\mathrm{\mu m}$. Der Draht wird um $0{,}18\,\mathrm{\mu m}$ dünner.

**Zu Aufgabe 4.** $G=E/\bigl(2(1+\mu)\bigr)=80{,}8\,\mathrm{GPa}$. $K=E/\bigl(3(1-2\mu)\bigr)=175\,\mathrm{GPa}$. $\kappa=1/K=3(1-2\mu)/E=5{,}71\cdot10^{-12}\,\mathrm{Pa^{-1}}$.

**Zu Aufgabe 5.** $\Delta d=-\mu\,\varepsilon\,d=-0{,}45\cdot0{,}02\cdot10\,\mathrm{mm}=-0{,}09\,\mathrm{mm}$. Exakt: $\Delta V/V=(1+\varepsilon)(1-\mu\varepsilon)^2-1=1{,}72\cdot10^{-3}$. Näherung: $(1-2\mu)\varepsilon=2{,}0\cdot10^{-3}$. Die Näherung weicht hier um etwa $16\,\%$ ab, weil $(1-2\mu)$ klein ist und die Terme zweiter Ordnung dann wichtig werden. Für Gummi mit $\mu$ nahe $0{,}5$ ist die Volumenänderung nahezu null.

**Zu Aufgabe 6.** $\tau=F/A=500/(2{,}0\cdot10^{-4})\,\mathrm{Pa}=2{,}5\,\mathrm{MPa}$. $\alpha=\tau/G=2{,}5\cdot10^{6}/80{,}8\cdot10^{9}=3{,}1\cdot10^{-5}$ (im Bogenmaß).

**Zu Aufgabe 7.**

1.  Die Schwerkraft erzeugt ein Drehmoment $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$. Es ändert den Drehimpuls um $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$, und $\mathrm{d}\boldsymbol{L}$ steht senkrecht auf $\boldsymbol{L}$. Der Drehimpulsvektor wandert deshalb seitlich, und das Rad weicht senkrecht zur Fallrichtung aus (Präzession).

2.  Bei der Kugel gibt es zu jedem Kräftepaar ein symmetrisches Paar mit entgegengesetztem Drehmoment. Die Drehmomente heben sich auf, es bleibt kein Gesamtdrehmoment, und die Achse präzediert nicht. Erst der Äquatorwulst macht die Erde zum schweren Kreisel.

3.  $A$, $B$ und $C$ sind alle kleiner oder gleich null. Bei einer Störung um die kleinste oder größte Achse ergibt sich für die Störung die Gleichung $\ddot\omega+(\text{positive Zahl})\,\omega=0$, also eine Schwingung. Bei einer Störung um die mittlere Achse ergibt sich $\ddot\omega-(\text{positive Zahl})\,\omega=0$, also ein exponentielles Wachstum. Das Vorzeichen entscheidet also über stabil oder instabil (Abschnitt [4.5](#sec-fall2)).

<a id="chap-uebersicht"></a>

## 10 Übersicht: hervorgehobene Inhalte

Diese Übersicht sammelt alle Inhalte, die in der Vorlesung oder in meiner Mitschrift hervorgehoben wurden. Die Spalten zeigen, von wem die Hervorhebung stammt:

- **D**: Hervorhebung durch den Dozenten (Rahmen an der Tafel oder auf der Folie, ausdrückliche Aussage in der Aufnahme).

- **M**: Hervorhebung in meiner eigenen Mitschrift (Rahmen, Ellipse, Randnotiz).

Eigene didaktische Empfehlungen stehen nie in dieser Tabelle, sondern in den blauen Merkkästen.

| Inhalt | Gleichung | Hervorhebung | Kap. |
|:---|:---|:---|---:|
| Präzessionskreisfrequenz des schweren Kreisels | $\omega_P=\dfrac{M}{L}=\dfrac{M}{I\omega}$ (waagerechte Achse; geneigt $\frac{M}{I\omega\sin\alpha}=\frac{mgr}{I\omega}$), gültig für $\omega_P\ll\omega$ | **D:** gerahmte Formel auf Folie 77, Anführungszeichen und Klammer an der Tafel, ausdrücklich gesagte Bedingung <span class="zeit">[Aufn. 0:28]</span>. **M:** Randnotiz, Rahmen um die Bemerkung $\omega_P\ll\omega$. | [3](#chap-schwerer) |
| Hilfsgrößen für die Stabilität | $A=\frac{I_b-I_c}{I_a}$, $B=\frac{I_a-I_c}{I_b}$, $C=\frac{I_a-I_b}{I_c}$, alle $\le0$ | **D:** Rahmen an der Tafel. **M:** nicht übernommen (Aufgabe, aus dem Foto nachzutragen). | [4](#chap-stabilitaet) |
| Hookesches Gesetz | $\dfrac{F}{A}=\sigma=E\,\varepsilon=E\dfrac{\Delta L}{L}$, $F$ senkrecht zur Fläche | **D:** gerahmte Formel auf Folie 3, Hinweis zur senkrechten Kraft <span class="zeit">[Aufn. 1:19]</span> (Transkript teilweise verstümmelt). **M:** blauer Rahmen um $F/A$. | [7](#chap-festkoerper) |
| Kompressibilität | $\kappa=\dfrac1K=\dfrac3E(1-2\mu)$ | **M:** blauer Rahmen, Aufgabe „Definitionen vervollständigen“. Vom Dozenten nicht hervorgehoben. | [7](#chap-festkoerper) |
| Scherung | $\tau=\dfrac FA$, $G\alpha=\tau$, $F$ tangential | **M:** blaue Ellipse. **D:** Hinweis zur tangentialen Kraft <span class="zeit">[Aufn. 1:23]</span>. | [7](#chap-festkoerper) |
| Äquatorwulst und Präzession der Erde | keine (Satz) | **D:** ausdrückliche Aussage <span class="zeit">[Aufn. 1:10]</span>, Transkript teilweise verstümmelt. **M:** keine Markierung. | [6](#chap-erde) |
| Hinweise zur Klausur | 120 Minuten, eine „Wir wissen was“-Aufgabe, Termin 5. März | **D:** ausdrückliche Aussagen <span class="zeit">[Aufn. 1:26]</span> bis <span class="zeit">[Aufn. 1:27]</span>. Termin und Zahl der Aufgaben nicht gesichert. **M:** keine Notiz. | [8](#chap-klausur) |

### Inhalte ohne ausdrückliche Hervorhebung

- Die **Eulerschen Gleichungen** (Kapitel [1](#chap-rueckblick)) und das **Stabilitätsergebnis** (Kapitel [4](#chap-stabilitaet)) standen im Mittelpunkt der Stunde. Der Dozent hat sie aber nicht ausdrücklich als wichtig oder prüfungsrelevant bezeichnet. Sie stehen deshalb in blauen Merkkästen als eigene Empfehlung.

- Der Dozent sagte, die Definitionen von $E$, $\mu$ und $K$ „muss man schlucken, wie sie sind“ <span class="zeit">[Aufn. 1:22]</span>. Das ist eine Bemerkung zur Art der Größen und keine Hervorhebung.

### Wie sicher sind diese Angaben?

- Die Rahmen an Tafel und Folien stammen aus den Fotos. Die Markierungen meiner Mitschrift habe ich bei $300\,\mathrm{dpi}$ gelesen.

- Das Transkript ist besonders bei <span class="zeit">[Aufn. 1:19]</span>, <span class="zeit">[Aufn. 1:24]</span> und <span class="zeit">[Aufn. 1:26]</span> bis <span class="zeit">[Aufn. 1:30]</span> verstümmelt. Dort gebe ich nur sinngemäß wieder, was zu verstehen war.

- Die automatisch erzeugte Zusammenfassung zählt nicht als Quelle für Hervorhebungen.

- Meine blauen Arbeitsnotizen („bitte ergänzen“, „Bild einfügen“) sind Aufgaben und keine Hervorhebungen. Wo sie erledigt sind, steht in Abschnitt [1.3](#sec-arbeitsnotizen).

<a id="chap-anhang"></a>

## 11 Anhang

<a id="sec-fehlerliste"></a>

### 11.1 Fehler an der Tafel und im Transkript

| Stelle | Aussage | Richtig |
|:---|:---|:---|
| Tafel zur Präzession (Abschnitt [3.2](#sec-herleitung)) | „Wegen $\boldsymbol{M}\parallel\boldsymbol{L}$“, ebenso in der Aufnahme <span class="zeit">[Aufn. 0:23]</span> und in meiner Mitschrift | $\boldsymbol{M}\perp\boldsymbol{L}$, denn $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$ steht senkrecht auf $\boldsymbol{r}\parallel\boldsymbol{L}$. Die Folgerung $\mathrm{d}\boldsymbol{L}\parallel\boldsymbol{M}$ und die Formel bleiben richtig. |
| Aufnahme <span class="zeit">[Aufn. 1:07]</span> (Kapitel [6](#chap-erde)) | Neigung „einundzwanzig Grad“ (Transkript) | Die Folie nennt $23{,}5^\circ$. |
| Aufnahme <span class="zeit">[Aufn. 1:09]</span> (Kapitel [6](#chap-erde)) | Platonisches Jahr „5850 Jahre“ (Transkript) | Die Folie nennt $25\,850$ Jahre. |
| Aufnahme <span class="zeit">[Aufn. 0:16]</span> (Abschnitt [3](#chap-schwerer)) | Der kardanische Kreisel sei „kräftefrei und drehmomentfrei“ | Er ist drehmomentfrei um den Massenmittelpunkt. Die *resultierende* Kraft ist null, in diesem Sinn stimmt „kräftefrei“. Einzelne Kräfte (Schwerkraft, Lagerkräfte) wirken und heben sich auf. Das ist eine Präzisierung, kein Fehler. |
| Tafel und Aufnahme zu Fall 2 <span class="zeit">[Aufn. 0:47]</span> (Abschnitt [4.5](#sec-fall2)) | „Rasche Einstellung einer Drehung um die $a$-Achse“ | Gilt nur für den Anfang. Der ideale Körper schlägt periodisch um, der reale strebt gegen die Achse mit dem größten Trägheitsmoment. |
| Aufnahme <span class="zeit">[Aufn. 1:12]</span> (Kapitel [6](#chap-erde)) | Nutation mit einer Periode „unter einem Jahr“ | Der Hauptanteil hat rund $18{,}6$ Jahre Periode, daneben gibt es kürzere Anteile. |
| Tafel zur Stabilität <span class="zeit">[Aufn. 0:36]</span> (Abschnitt [4.3](#sec-hilfsgroessen)) | Der Dozent schrieb die Eulerschen Gleichungen zunächst mit falschen Indizes und Vorzeichen | Er korrigierte sich selbst, der Endstand der Tafel ist richtig. |

### 11.2 Offene Punkte

- Die Lesart der Randnotiz zu „nahezu gleich“ (Abschnitt [4.7](#sec-nahezu)) ist eine Deutung.

- Die genaue Erklärung der Endkonfiguration beim Kreisel unter Zwang (Abschnitt [5.2](#sec-zwang)) und der Ablauf des Plattformversuchs zum Kreiselkompass (Abschnitt [5.3](#sec-kompass)) sind nur teilweise belegt.

- Die Folien zu Querkontraktion, Kompression und Scherung habe ich nicht fotografiert. Die Definitionen dort stammen aus der Aufnahme und der Literatur (Abschnitt [7.6](#sec-definitionen)).

- Termin und Aufgabenzahl der Klausur sind nicht gesichert (Kapitel [8](#chap-klausur)).

- Das Video zum Versuch mit der Farbscheibe liegt nur lokal vor.

### 11.3 Nachrechnungen

Folgende Aussagen habe ich selbst nachgerechnet:

- Die Eulerschen Gleichungen für $\boldsymbol{M}=\boldsymbol{0}$ habe ich numerisch integriert (Trägheitsmomente $1$, $2$, $3$). Die Schwingungsfrequenz $\sqrt{BC}\,\omega_a$ in Fall 1 (numerisch $5{,}7735\,\mathrm{s^{-1}}$, Formel $5{,}7735\,\mathrm{s^{-1}}$), das Wachstum $\cosh(\sqrt{AC}\,\omega_b t)$ in Fall 2 und die Stabilität in Fall 3 stimmen. Drehimpuls und Energie bleiben erhalten.

- Die Präzessionsformel habe ich mit der exakten quadratischen Gleichung für gleichförmige Präzession verglichen (Abweichung $0{,}15\,\%$ bei $\omega_P/\omega_3\approx10^{-3}$).

- $K=E/(3(1-2\mu))$, $\kappa=3(1-2\mu)/E$ und $G=E/(2(1+\mu))$ habe ich symbolisch hergeleitet und die Zahlen der Aufgaben berechnet.

- Die Zahlen zur Erde (Abplattung $0{,}34\,\%$, $50{,}1''$ pro Jahr, $\omega_P/\omega\approx1{,}1\cdot10^{-7}$) habe ich aus den Angaben der Folie berechnet.

### 11.4 Quellen

- Folien des Dozenten zur Vorlesung Experimentalphysik 1, Wintersemester 2026/27, Folien 75 bis 78, 84, 86, 87, 90, 91 und Folien 2 und 3 von Kapitel 6 (eigene Fotos). Die Folien nennen als Quellen: W. Demtröder, Experimentalphysik 1 (Springer, 2013); A. Recknagel, Physik, Mechanik (VEB, 1980); F. Bader und F. Dorn, Physik (Band MS, Schroedel, 1983).

- Tafelbilder der Vorlesung (eigene Fotos).

- Eigene handschriftliche Mitschrift (GoodNotes).

- Tonaufnahme der Vorlesung mit automatischem Transkript (nicht im Repository). Die automatisch erzeugte Zusammenfassung wurde nicht als Quelle für Aussagen benutzt.

- Video der Technischen Universität Berlin zur Stabilität der Rotation eines momentenfreien Kreisels um die drei Hauptträgheitsachsen (in der Vorlesung gezeigt, Titel nach meinem Foto).

- J. G. Williams, Contributions to the Earth’s obliquity rate, precession, and nutation, The Astronomical Journal 108 (1994), 711 bis 724, Tabelle 3 (Beiträge erster Ordnung zur Präzession: Mond $34{,}457698''$ pro Jahr, Sonne $15{,}948870''$ pro Jahr) und Einleitung (Präzession retrograd, etwa $1/3$ Sonne und $2/3$ Mond). Selbst im Original gelesen.

- Spektrum Lexikon der Geowissenschaften, Stichwort „astronomische Nutation“ (Periode $18{,}6$ Jahre, Amplitude $9{,}2''$), abgerufen am 15. Dezember 2026.

- Zahlenwerte aus der Literatur: Elastizitätsmodul von Stahl $210\,\mathrm{GPa}$ und Poissonzahl $0{,}3$ (gängige Näherungswerte, nur in den Übungsaufgaben benutzt).

Die Folien und Tafelbilder gehören dem Dozenten beziehungsweise den genannten Autoren. Die Lizenz des Repositories gilt nicht für sie.

<a id="chap-weitere-uebungen"></a>

## 12 Weitere Übungen, Selbsttests, Wissensfragen und Rechenbeispiele

Dieses Kapitel sammelt eigene Aufgaben, Selbsttests, Wissensfragen und Rechenbeispiele zum Stoff der Stunde. Sie stammen nicht vom Dozenten und sind keine Aufgaben aus bewerteten Übungsblättern. Alle Zahlenwerte sind nachgerechnet. Die Kästen haben dieselben Farben wie im übrigen Text, die cyanfarbenen sind Selbsttests, die grünen Rechenbeispiele und Musterantworten.

### 12.1 Übungsaufgaben mit ausführlichen Musterlösungen

Die Aufgaben sind eigene Aufgaben zum Stoff dieser Stunde. Sie stammen nicht vom Dozenten, und es sind keine Aufgaben aus bewerteten Übungsblättern. Sie wiederholen nicht die Selbsttests und nicht die Rechenbeispiele aus dem Text. Alle Zahlenwerte habe ich mit einem Programm nachgerechnet. Der Elastizitätsmodul von Stahl ($210\,\mathrm{GPa}$), von Aluminium ($70\,\mathrm{GPa}$) und die Poissonzahl von Stahl ($0{,}3$) sind gängige Literaturwerte, die in der Vorlesung nicht genannt wurden. Versuche jede Aufgabe zuerst ohne die Lösung.

#### Aufgaben

1.  <a id="aufg-kreisel"></a>**Spielkreisel.** Ein Spielkreisel hat die Masse $m=0{,}050\,\mathrm{kg}$ und das Trägheitsmoment $I=2{,}0\cdot10^{-5}\,\mathrm{kg\,m^2}$ um seine Figurenachse. Sein Massenmittelpunkt liegt $r=0{,}030\,\mathrm{m}$ über der Spitze, auf der er steht. Er dreht mit $20\,\mathrm{Hz}$ um seine Figurenachse und steht schräg.

    1.  Berechne $\omega$, den Drehimpuls $L$ und die Präzessionskreisfrequenz $\omega_P$.

    2.  Wie groß ist die Umlaufdauer der Präzession? Wie ändert sie sich, wenn die Drehfrequenz auf $40\,\mathrm{Hz}$ steigt?

    3.  Prüfe die Bedingung $\omega_P\ll\omega$. Der Kreisel habe zusätzlich das Trägheitsmoment $I_1=3{,}0\cdot10^{-5}\,\mathrm{kg\,m^2}$ bezüglich einer Querachse durch den Aufhängepunkt und stehe unter $\vartheta=30^\circ$ zur Vertikalen. Vergleiche mit der exakten langsamen Lösung der Gleichung $I_1\cos\vartheta\,\omega_P^2-I\omega\,\omega_P+m g r=0$.

2.  **Stabilität eines Quaders.** Ein Quader der Masse $m=0{,}50\,\mathrm{kg}$ hat die Kanten $0{,}050\,\mathrm{m}$, $0{,}10\,\mathrm{m}$ und $0{,}25\,\mathrm{m}$. Für eine Achse parallel zu einer Kante gilt $I=m(y^2+z^2)/12$, mit $y$ und $z$ als Längen der beiden anderen Kanten.

    1.  Bestimme $I_a<I_b<I_c$ und die Hilfsgrößen $A$, $B$, $C$.

    2.  Der Quader dreht nahe der Achse mit dem *kleinsten* Trägheitsmoment mit $20\,\mathrm{s^{-1}}$. Berechne Kreisfrequenz und Schwingungsdauer der kleinen Störung.

    3.  Er dreht nun nahe der Achse mit dem *mittleren* Trägheitsmoment mit $\omega_b=20\,\mathrm{s^{-1}}$ und $\omega_c(0)=0$. Berechne die Wachstumsrate $\lambda$ und die Zeit, in der eine Störung auf das Zehnfache wächst.

3.  **Aluminiumstab.** Ein Aluminiumstab ($E=70\,\mathrm{GPa}$) hat die Länge $L=0{,}50\,\mathrm{m}$ und den Durchmesser $d=8{,}0\,\mathrm{mm}$. Er wird mit $F=2{,}0\,\mathrm{kN}$ gezogen.

    1.  Berechne $\sigma$, $\varepsilon$ und $\Delta L$.

    2.  Berechne die Federkonstante $k$ des Stabes.

4.  **Schub.** Ein Stahlblock ($E=210\,\mathrm{GPa}$, $\mu=0{,}3$) hat die Seitenfläche $5{,}0\,\mathrm{cm}\times5{,}0\,\mathrm{cm}$ und die Höhe $h=5{,}0\,\mathrm{cm}$. Auf die Deckfläche wirkt tangential die Kraft $1{,}0\,\mathrm{kN}$, die Grundfläche ist festgehalten.

    1.  Berechne die Schubspannung, den Schubmodul und den Scherwinkel.

    2.  Um welche Strecke verschiebt sich die Deckfläche gegen die Grundfläche?

5.  **Kompression.** Ein Stahlklotz wird allseitig mit dem Überdruck $100\,\mathrm{MPa}$ belastet (Daten wie in Aufgabe 4). Berechne die relative Volumenänderung.

6.  **Erde.** Um welchen Winkel ändert sich der Präzessionsazimut der Erdachse in $100$ Jahren, wenn die Periode $25\,850$ Jahre beträgt? Wie groß ist dann der räumliche Winkel zwischen der Achsenrichtung zu Beginn und nach $100$ Jahren (Neigung der Achse zum Pol der Ekliptik $23{,}5^\circ$)? Vergleiche den Azimutwinkel mit der Drehung der Erde in einer Sekunde.

7.  **Fehler finden.** Ein Mitstudent schreibt: „Weil $\boldsymbol{M}\parallel\boldsymbol{L}$ ist, ändert sich $\boldsymbol{L}$ nur im Betrag.“ Und: „Der Quader stellt sich nach dem Umkippen auf die Achse des kleinsten Trägheitsmoments ein.“ Und: „Der Kreiselkompass zeigt zum magnetischen Nordpol.“ Finde und korrigiere die Fehler.

#### Musterlösungen

**Zu Aufgabe 1.**

1.  Die Kreisfrequenz ist $\omega=2\pi\cdot20\,\mathrm{s^{-1}}=125{,}7\,\mathrm{s^{-1}}$. Der Drehimpuls ist $L=I\omega=2{,}0\cdot10^{-5}\cdot125{,}7\,\mathrm{kg\,m^2/s}=2{,}51\cdot10^{-3}\,\mathrm{kg\,m^2/s}$. Der Kreisel steht schräg, deshalb ist das Drehmoment $M=m g r\sin\alpha$ und $\left|\mathrm{d}\boldsymbol{L}\right|=L\sin\alpha\,\mathrm{d}\varphi$. Der Faktor $\sin\alpha$ kürzt sich, und es bleibt $\omega_P=m g r/(I\omega)=0{,}050\cdot9{,}81\cdot0{,}030/(2{,}51\cdot10^{-3})\,\mathrm{s^{-1}}=5{,}85\,\mathrm{s^{-1}}$.

2.  $T=2\pi/\omega_P=1{,}07\,\mathrm{s}$. Bei $40\,\mathrm{Hz}$ verdoppelt sich $\omega$, also halbiert sich $\omega_P$ auf $2{,}93\,\mathrm{s^{-1}}$, und die Umlaufdauer verdoppelt sich auf $2{,}15\,\mathrm{s}$.

3.  $\omega_P/\omega=5{,}85/125{,}7=0{,}047$, also $4{,}7\,\%$. Die Näherung ist noch brauchbar, aber nicht genau. Die exakte Gleichung ist $I_1\cos\vartheta\,\omega_P^2-I\omega\,\omega_P+m g r=0$ mit $I_1\cos30^\circ=2{,}60\cdot10^{-5}\,\mathrm{kg\,m^2}$, $I\omega=2{,}51\cdot10^{-3}\,\mathrm{kg\,m^2/s}$ und $m g r=1{,}47\cdot10^{-2}\,\mathrm{N\,m}$. Die kleine Lösung ist $6{,}26\,\mathrm{s^{-1}}$. Die Abweichung zur Näherung $5{,}85\,\mathrm{s^{-1}}$ beträgt $+7\,\%$. Das zeigt, dass $\omega_P/\omega\approx5\,\%$ nur eine grobe Genauigkeit liefert.

Hinweis: Für die schräge Lage ($\sin\alpha\neq0$) kürzt sich $\sin\alpha$ in $M=m g r\sin\alpha$ gegen $\left|\mathrm{d}\boldsymbol{L}\right|=L\sin\alpha\,\mathrm{d}\varphi$. Die Formel $\omega_P=m g r/(I\omega)$ ist also für jeden Neigungswinkel gleich.

**Zu Aufgabe 2.**

1.  Achse parallel zur $0{,}25$-Kante: $I=0{,}5\,(0{,}05^2+0{,}10^2)/12=5{,}21\cdot10^{-4}\,\mathrm{kg\,m^2}$. Achse parallel zur $0{,}10$-Kante: $I=0{,}5\,(0{,}05^2+0{,}25^2)/12=2{,}71\cdot10^{-3}\,\mathrm{kg\,m^2}$. Achse parallel zur $0{,}05$-Kante: $I=0{,}5\,(0{,}10^2+0{,}25^2)/12=3{,}02\cdot10^{-3}\,\mathrm{kg\,m^2}$. Also $I_a=5{,}21\cdot10^{-4}$, $I_b=2{,}71\cdot10^{-3}$, $I_c=3{,}02\cdot10^{-3}$ (alles in $\,\mathrm{kg\,m^2}$). Damit $A=(I_b-I_c)/I_a=-0{,}600$, $B=(I_a-I_c)/I_b=-0{,}923$, $C=(I_a-I_b)/I_c=-0{,}724$.

2.  Nahe der $a$-Achse ist $\ddot\omega_b+BC\,\omega_a^2\,\omega_b=0$. Die Kreisfrequenz ist $\sqrt{BC}\,\omega_a=\sqrt{0{,}668}\cdot20\,\mathrm{s^{-1}}=16{,}4\,\mathrm{s^{-1}}$. Die Schwingungsdauer ist $T=2\pi/16{,}4\,\mathrm{s}=0{,}384\,\mathrm{s}$. Ich habe das numerisch mit den vollständigen Eulerschen Gleichungen gegengeprüft: $T=0{,}384\,\mathrm{s}$.

3.  Nahe der $b$-Achse ist $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$. Es ist $AC=0{,}434$, $\sqrt{AC}=0{,}659$, also $\lambda=\sqrt{AC}\,\omega_b=13{,}2\,\mathrm{s^{-1}}$. Mit $\omega_c(0)=0$ ist $\dot\omega_a(0)=0$, also $\omega_a(t)=\omega_a(0)\cosh(\lambda t)$. Das Zehnfache ist erreicht bei $t=\operatorname{arcosh}(10)/\lambda=2{,}993/13{,}2\,\mathrm{s}=0{,}227\,\mathrm{s}$. Die numerische Lösung ergibt bei diesem Zeitpunkt den Faktor $10{,}0$.

**Zu Aufgabe 3.**

1.  Der Querschnitt ist $A=\pi d^2/4=5{,}03\cdot10^{-5}\,\mathrm{m^2}$. Die Spannung ist $\sigma=F/A=2000/5{,}03\cdot10^{-5}\,\mathrm{Pa}=39{,}8\,\mathrm{MPa}$. Die Dehnung ist $\varepsilon=\sigma/E=39{,}8\cdot10^{6}/70\cdot10^{9}=5{,}68\cdot10^{-4}$. Die Verlängerung ist $\Delta L=\varepsilon L=0{,}284\,\mathrm{mm}$.

2.  $k=EA/L=70\cdot10^9\cdot5{,}03\cdot10^{-5}/0{,}50\,\mathrm{N/m}=7{,}04\cdot10^{6}\,\mathrm{N/m}$. Probe: $F/k=2000/7{,}04\cdot10^6\,\mathrm{m}=0{,}284\,\mathrm{mm}$.

**Zu Aufgabe 4.**

1.  Fläche $A=0{,}050\cdot0{,}050\,\mathrm{m^2}=2{,}5\cdot10^{-3}\,\mathrm{m^2}$. Schubspannung $\tau=F/A=1000/2{,}5\cdot10^{-3}\,\mathrm{Pa}=0{,}40\,\mathrm{MPa}$. Schubmodul $G=E/\bigl(2(1+\mu)\bigr)=210/2{,}6\,\mathrm{GPa}=80{,}8\,\mathrm{GPa}$. Scherwinkel $\alpha=\tau/G=0{,}40\cdot10^6/80{,}8\cdot10^9=4{,}95\cdot10^{-6}$.

2.  Die Verschiebung der Deckfläche ist $\Delta x=\alpha\,h=4{,}95\cdot10^{-6}\cdot0{,}050\,\mathrm{m}=2{,}5\cdot10^{-7}\,\mathrm{m}=0{,}25\,\mathrm{\mu m}$ (kleine Winkel, $\tan\alpha\approx\alpha$).

**Zu Aufgabe 5.** Das Kompressionsmodul ist $K=E/\bigl(3(1-2\mu)\bigr)=210/1{,}2\,\mathrm{GPa}=175\,\mathrm{GPa}$. Aus $K=-p/(\Delta V/V)$ folgt $\Delta V/V=-p/K=-100\cdot10^6/175\cdot10^9=-5{,}7\cdot10^{-4}$. Das Volumen sinkt um $0{,}057\,\%$. Die Kompressibilität ist $\kappa=5{,}71\cdot10^{-12}\,\mathrm{Pa^{-1}}$, und $\kappa\,p=5{,}7\cdot10^{-4}$ bestätigt das Ergebnis.

**Zu Aufgabe 6.** Der Präzessionsazimut ändert sich in $100$ Jahren um $\Delta=360^\circ\cdot100/25\,850=1{,}39^\circ$. Das ist der Umlaufwinkel auf dem Präzessionskegel. Der räumliche Winkel $\gamma$ zwischen den beiden Achsenrichtungen ist kleiner, weil die Achse auf einem Kegel mit dem halben Öffnungswinkel $\varepsilon=23{,}5^\circ$ läuft. Für zwei Punkte auf dem Kegel gilt $\cos\gamma=\cos^2\varepsilon+\sin^2\varepsilon\,\cos\Delta$, also $\gamma=2\arcsin\bigl(\sin\varepsilon\,\sin(\Delta/2)\bigr)\approx\sin\varepsilon\cdot\Delta=0{,}399\cdot1{,}39^\circ=0{,}55^\circ$. In einer Sekunde dreht sich die Erde um $360^\circ/86\,164=4{,}18\cdot10^{-3}$ Grad, das sind $15{,}0''$. Der Azimut der Präzession in $100$ Jahren entspricht der Eigenrotation in etwa $5{,}5$ Minuten. Das zeigt noch einmal, dass $\omega_P\ll\omega$ ist.

**Zu Aufgabe 7.**

1.  „$\boldsymbol{M}\parallel\boldsymbol{L}$, $\boldsymbol{L}$ ändert nur den Betrag“ ist falsch. Es gilt $\boldsymbol{M}\perp\boldsymbol{L}$, und $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$ steht senkrecht auf $\boldsymbol{L}$. Der Betrag $L$ bleibt konstant, nur die Richtung ändert sich. Wäre $\boldsymbol{M}\parallel\boldsymbol{L}$, würde nur der Betrag wachsen, und es gäbe keine Präzession.

2.  Die Aussage ist falsch für einen idealen Körper. Die Drehung um die Achse mit dem mittleren Trägheitsmoment ist instabil, aber der Körper schlägt periodisch um und stellt sich nicht auf die $a$-Achse ein (Drehimpuls und Energie bleiben erhalten). Bei Energieverlust strebt die Drehung zur Achse mit dem *größten* Trägheitsmoment, nicht zur Achse mit dem kleinsten.

3.  Der Kreiselkompass zeigt nach *geographisch* Nord, nicht zum magnetischen Nordpol. Die Vorlesung idealisiert das als Richtung der Erdachse, genauer ist es die horizontale Nordrichtung (Meridian), außerhalb des Äquators nicht dieselbe Richtung wie die Erdachse.

<a id="sec-formeln"></a>

### 12.2 Selbsttests mit Musterantworten

**Typische Fehler**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Nenne eine Bewegung, die auch beim drehmomentfreien Kreisel auftritt, und eine, die nur beim schweren Kreisel auftritt. (b) In welche Richtung ändert sich $\boldsymbol{L}$, wenn ein Drehmoment $\boldsymbol{M}$ wirkt? (c) Wann sind $\boldsymbol{L}$ und $\boldsymbol{\omega}$ parallel?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die Nutation tritt auch beim drehmomentfreien Kreisel auf, die Präzession nur beim schweren Kreisel (mit Drehmoment). (b) In Richtung von $\boldsymbol{M}$, denn $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$. (c) Wenn die Drehachse eine Hauptträgheitsachse ist oder der Körper kugelsymmetrisch ist.

**Mathematisch: Warum bleibt $\boldsymbol{L}$ fest, und was nutiert?**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Warum bleibt die Drehimpulsachse beim kardanisch aufgehängten Kreisel im Raum fest? (b) Warum kann man die momentane Drehachse mit der Farbscheibe sichtbar machen? (c) In welchem Sinn ist „kräftefrei“ für den kardanischen Kreisel richtig, in welchem nicht?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Alle drei Achsen schneiden sich im Massenmittelpunkt, es gibt kein Drehmoment, also gilt $\mathrm{d}\boldsymbol{L}/\mathrm{d}t=\boldsymbol{0}$. (b) Nahe dem Durchstoßpunkt der momentanen Drehachse ist die Bahngeschwindigkeit $v=\omega r$ klein, dort verwischen die Farben nicht. (c) Richtig für die *resultierende* Kraft (null, der Massenmittelpunkt ruht). Nicht richtig im Sinn „keine einzelnen Kräfte“: Die Schwerkraft und die Lagerkräfte wirken und heben sich auf. Entscheidend ist, dass das resultierende Drehmoment um den Massenmittelpunkt verschwindet.

**Typische Fehler**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Wie lautet die Präzessionskreisfrequenz (für geneigte und waagerechte Achse), und was passiert, wenn man die Eigendrehzahl verdreifacht? (b) Warum ist $\boldsymbol{M}\perp\boldsymbol{L}$ und nicht $\boldsymbol{M}\parallel\boldsymbol{L}$? (c) Warum fällt das drehende Rad nicht?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) $\omega_P=M/(I\omega\sin\alpha)=mgr/(I\omega)$, für waagerechte Achse $M/(I\omega)$. Bei dreifacher Drehzahl wird $\omega_P$ auf ein Drittel kleiner. (b) $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$ steht senkrecht auf $\boldsymbol{r}$, und $\boldsymbol{L}$ zeigt entlang von $\boldsymbol{r}$. (c) Das Drehmoment ändert $\boldsymbol{L}$ nur seitlich, $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$ steht senkrecht auf $\boldsymbol{L}$. Die Achse wandert waagerecht im Kreis, statt nach unten zu kippen.

**Was passiert danach? Korrektur zur Tafel**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Welche der drei Hauptachsen ist instabil, und woran sieht man das in der Gleichung? (b) Warum sind $A$, $B$, $C$ alle kleiner oder gleich null? (c) Was bedeutet „nahezu gleich $b$-Achse“? (d) Stellt sich ein idealer Körper nach dem Umkippen auf die $a$-Achse ein?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die mittlere ($b$-Achse). Die Gleichung der Störung hat ein Minus, $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$, die Lösung ist eine Exponentialfunktion. Bei den anderen steht ein Plus, die Lösung ist eine Schwingung. (b) Weil $I_a<I_b<I_c$: In jedem Zähler wird von einem kleineren Trägheitsmoment ein größeres abgezogen, die Differenz ist negativ, und die Nenner sind positiv. (c) Die Komponente entlang der $b$-Achse ist groß, die beiden anderen sind klein gegen sie. (d) Nein. Der ideale Körper schlägt periodisch um. Nur bei Energieverlust strebt er gegen die $c$-Achse.

**Typische Fehler**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Was heißt „unter Zwang“? (b) Wohin zeigt die Kreiselachse eines Kreiselkompasses nach dem Einstellen? (c) Welche Komponente von $\boldsymbol{M}$ dreht den Kreisel, und um welche Achse?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Der Kreisel kann sich nur um die Achse $B$ drehen, deren Lage an die drehende Plattform gebunden ist. (b) Zur Drehachse der Plattform. Auf der Erde ist das in der idealisierten Darstellung der Vorlesung der geographische Norden (Erdachse), ein technischer Kompass zeigt die horizontale Nordrichtung (Meridian). (c) Die Komponente $\boldsymbol{M}_\parallel$ parallel zur $B$-Achse dreht den Kreisel um die $B$-Achse.

**Zahlen zum Prüfen**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Warum präzediert die Erdachse? (b) Würde sie auch bei einer idealen Kugel präzedieren? (c) Warum zeigt die Erdachse im Jahr $14\,850$ n. Chr. nicht mehr zum Polarstern?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die Sonne (und der Mond) üben auf den geneigten Äquatorwulst ein Drehmoment aus, die rotierende Erde weicht wie ein schwerer Kreisel senkrecht aus. (b) Nein, bei einer idealen Kugel heben sich die Drehmomente auf, es braucht den Äquatorwulst. (c) Weil die Erdachse einen Kegel beschreibt (Platonisches Jahr, $25\,850$ Jahre), zeigt sie nach rund der halben Periode (von 1950 bis 14 850 sind es $12\,900$ Jahre) in eine ganz andere Richtung.

**Typische Fehler**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Wie unterscheiden sich Zugspannung und Schubspannung? (b) Wie lautet $\kappa$ in $E$ und $\mu$? (c) Was passiert jenseits der Fließgrenze? (d) Warum wird ein Gummibärchen beim Dehnen dünner, und was misst die Poissonzahl?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die Zugspannung $\sigma=F_\perp/A$ hat eine Kraft senkrecht zur Fläche, die Schubspannung $\tau=F_\parallel/A$ eine tangentiale. (b) $\kappa=3(1-2\mu)/E$. (c) Die Verformung ist plastisch, der Körper geht nach Wegnahme der Kraft nicht mehr in die Ausgangsform zurück, und das Hookesche Gesetz gilt nicht mehr. (d) Bei einer Längsdehnung zieht sich der Körper quer zusammen (Querkontraktion). Die Poissonzahl $\mu=-(\Delta D/D)/(\Delta L/L)$ misst das Verhältnis der relativen Querkontraktion zur relativen Dehnung.

### 12.3 Rechenbeispiele und weitere Ergänzungen

**Typische Fehler**

> [!ACHTUNG] Vorsicht
> - „Der Kreisel fällt nicht, weil die Schwerkraft nicht wirkt.“ Falsch: Die Schwerkraft wirkt und erzeugt das Drehmoment. Es ändert aber $\boldsymbol{L}$ in eine seitliche Richtung, deshalb weicht der Kreisel seitlich aus.
>
> - Nutation und Präzession gleichsetzen. Die Nutation ist das Nicken um die *Drehimpulsachse* und braucht kein Drehmoment, die Präzession ist das Wandern der Figurenachse um die *Vertikale* und braucht ein Drehmoment.
>
> - $\boldsymbol{L}\parallel\boldsymbol{\omega}$ ohne Prüfung annehmen. Das gilt nur auf einer Hauptachse oder bei Kugelsymmetrie.

**Mathematisch: Warum bleibt $\boldsymbol{L}$ fest, und was nutiert?**

> [!VERTIEFUNG] Freiwillige Vertiefung: Die Nutationsfrequenz des symmetrischen Kreisels
> Für einen symmetrischen Kreisel gelte $I_a=I_b=I_1$ und $I_c=I_3$ (Figurenachse $c$), und es sei $\boldsymbol{M}=\boldsymbol{0}$. Die dritte Eulersche Gleichung sagt $\dot\omega_3=0$, also ist $\omega_3$ konstant. Die ersten beiden werden zu
>
> $$
> \dot\omega_1=-\lambda\,\omega_2,\qquad
>   \dot\omega_2=+\lambda\,\omega_1,\qquad
>   \lambda=\frac{I_3-I_1}{I_1}\,\omega_3.
> $$
>
> Die Komponenten $(\omega_1,\omega_2)$ drehen sich also im körperfesten System mit der Kreisfrequenz $\lambda$ im Kreis. Der Vektor $\boldsymbol{\omega}$ läuft auf einem Kegel um die Figurenachse. Im Raum läuft die Figurenachse auf einem Kegel um $\boldsymbol{L}$ mit der Kreisfrequenz $L/I_1$. Beide Aussagen sind Standardergebnisse (Herleitung über die Eulerwinkel), die in der Vorlesung am 9. Dezember mit dem Nutationskegel gezeigt, aber hier nicht neu hergeleitet wurden.

**Was passiert danach? Korrektur zur Tafel**

> [!VERTIEFUNG] Freiwillige Vertiefung: Warum die mittlere Achse? Eine Anschauung über Energie und Drehimpuls
> Im körperfesten System sind zwei Größen erhalten: der Betrag des Drehimpulses ($L_a^2+L_b^2+L_c^2=L^2$, eine Kugel) und die Energie ($\sum L_i^2/2I_i=E$, ein Ellipsoid). Jede Bewegung des Vektors $\boldsymbol{L}$ liegt auf der Schnittkurve von Kugel und Ellipsoid. Nahe der Achse mit dem kleinsten oder größten Trägheitsmoment sind diese Schnittkurven kleine geschlossene Kurven um die Achse: Die Drehung bleibt in der Nähe. Nahe der mittleren Achse kreuzen sich die Schnittkurven (ein Sattelpunkt), und kleine Abweichungen laufen weit weg. Das ist die geometrische Entsprechung der Vorzeichen $+$ und $-$ in den drei Gleichungen von [Abschnitt 4.2](#ref-euler-ausgang). Weil diese Schnittkurven die ganze nichtlineare Bewegung beschreiben, folgt die Stabilität der Drehung um die Achse mit kleinstem oder größtem Trägheitsmoment auch ohne Linearisierung, und die Instabilität der mittleren Achse ebenso. Ich habe diese Anschauung nicht in der Vorlesung gesehen und nicht als Skizze ausgearbeitet, sie ist Standardstoff der Mechanik.

**Was passiert danach? Korrektur zur Tafel**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): der Quader aus Aufgabe 2 in Kapitel 9
> Ein homogener Quader der Masse $m=1{,}0\,\mathrm{kg}$ hat die Kanten $0{,}1\,\mathrm{m}$, $0{,}2\,\mathrm{m}$, $0{,}3\,\mathrm{m}$. Für die Achse parallel zu einer Kante gilt $I=m(y^2+z^2)/12$ mit den Längen $y$ und $z$ der beiden anderen Kanten.
>
> - Achse parallel zur $0{,}3$-Kante: $I=(0{,}1^2+0{,}2^2)/12=4{,}17\cdot10^{-3}\,\mathrm{kg\,m^2}$. Das ist $I_a$.
>
> - Achse parallel zur $0{,}2$-Kante: $I=(0{,}1^2+0{,}3^2)/12=8{,}33\cdot10^{-3}\,\mathrm{kg\,m^2}$. Das ist $I_b$.
>
> - Achse parallel zur $0{,}1$-Kante: $I=(0{,}2^2+0{,}3^2)/12=10{,}83\cdot10^{-3}\,\mathrm{kg\,m^2}$. Das ist $I_c$.
>
> - $A=(I_b-I_c)/I_a=-0{,}600$, $B=(I_a-I_c)/I_b=-0{,}800$, $C=(I_a-I_b)/I_c=-0{,}385$.
>
> - Dreht der Quader nahe der $b$-Achse mit $\omega_b=10\,\mathrm{s^{-1}}$: $\lambda=\sqrt{AC}\,\omega_b=\sqrt{0{,}231}\cdot10\,\mathrm{s^{-1}}=4{,}80\,\mathrm{s^{-1}}$. Mit $\omega_c(0)=0$ ist $\omega_a(t)=\omega_a(0)\cosh(\lambda t)$. Das Zehnfache ist erreicht bei $t=\operatorname{arcosh}(10)/\lambda=0{,}62\,\mathrm{s}$.
>
> Instabil ist also die Drehung um die Achse parallel zur $0{,}2$-Kante, die Kante mit der mittleren Länge.

**Was passiert danach? Korrektur zur Tafel**

> [!ACHTUNG] Vorsicht
> - Die *mittlere Achse* ist die mit dem *mittleren Trägheitsmoment*, nicht notwendig die mit der mittleren Kantenlänge. Bei einem Quader fällt beides zusammen, bei anderen Körpern nicht unbedingt.
>
> - $A$, $B$, $C$ sind keine Achsen und keine Trägheitsmomente, sondern dimensionslose Zahlen.
>
> - Die Rechnung gilt für *kleine* Störungen. Wie die Bewegung danach weitergeht, sagt sie nicht.
>
> - Die Stabilität der Achsen mit kleinstem und größtem Trägheitsmoment gilt nicht nur in der Linearisierung, sondern auch für die vollständige nichtlineare Dynamik. Sie folgt aus den Erhaltungsgrößen (siehe die Vertiefung). Eine Schwingung heißt hier „stabil“, weil die Abweichung klein bleibt.

**Typische Fehler**

> [!ACHTUNG] Vorsicht
> - Ein Kreiselkompass zeigt *geographisch* Nord (die Meridianrichtung), nicht magnetisch Nord. Die Vorlesung idealisiert das als Richtung der Erdachse. Außerhalb des Äquators ist die horizontale Nordrichtung nicht dieselbe Richtung wie die Erdachse.
>
> - Der Zwang ist die feste Achse $B$, nicht die Schwerkraft.
>
> - Im betrachteten Plattformversuch kommt das Drehmoment aus der Lagerung (Zwangskraft), nicht aus der Schwerkraft. Ein technischer Kreiselkompass nutzt zusätzlich die Schwerkraft (siehe die Ergänzung).

**Jahreszeiten: Das Drehmoment ist nicht konstant**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Für eine *gleichförmige* Präzession braucht die einfache Formel ein konstantes oder geeignet gemitteltes wirksames Drehmoment. Für die Erde ist das ein über das Jahr (und die Mondbahn) gemitteltes Drehmoment. Bei der Mittelung muss die Geometrie berücksichtigt werden, zum Beispiel die Neigung der Erdachse gegen die Ekliptik. Das hat der Dozent nicht gesagt, es folgt aber aus seiner Bemerkung, dass das Drehmoment nicht konstant ist.

**Zahlen zum Prüfen**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Wie klein ist $\omega_P$ gegen $\omega$ bei der Erde?
> - Abplattung: $(12\,756-12\,713)/12\,756=0{,}34\,\%$.
>
> - $\omega_P=2\pi/(25\,850\,\mathrm{a})=7{,}70\cdot10^{-12}\,\mathrm{s^{-1}}$ (mit $1\,\mathrm{a}=365{,}25\,\mathrm{d}$).
>
> - Das sind $360^\circ/25\,850=0{,}0139^\circ$ pro Jahr oder $50{,}1''$ pro Jahr, in $100$ Jahren also $1{,}39^\circ$. Das ist die Änderung des Präzessionsazimuts (der Umlaufwinkel auf dem Kegel), nicht der räumliche Winkel zwischen den beiden Achsenrichtungen (siehe Aufgabe 6).
>
> - $\omega=2\pi/(86\,164\,\mathrm{s})=7{,}29\cdot10^{-5}\,\mathrm{s^{-1}}$ (Sterntag).
>
> - $\omega_P/\omega=1{,}1\cdot10^{-7}$. Die Bedingung $\omega_P\ll\omega$ ist für die Erde sehr gut erfüllt.

**Das Hookesche Gesetz**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Verbindung zum Federgesetz.** Aus $F=E\,A\,\Delta L/L$ folgt $F=k\,\Delta L$ mit der Federkonstanten $k=EA/L$. Ein dickerer ($A$ größer) oder kürzerer ($L$ kleiner) Stab ist also eine steifere Feder.

**Das Hookesche Gesetz**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): ein Stahldraht
> Ein Stahldraht ($E=210\,\mathrm{GPa}$, Literaturwert) mit $L=2{,}0\,\mathrm{m}$ und $d=1{,}0\,\mathrm{mm}$ wird mit $F=100\,\mathrm{N}$ belastet. Der Querschnitt ist $A=\pi d^2/4=7{,}85\cdot10^{-7}\,\mathrm{m^2}$. Die Spannung ist $\sigma=F/A=127\,\mathrm{MPa}$, die Dehnung $\varepsilon=\sigma/E=6{,}06\cdot10^{-4}$, die Verlängerung $\Delta L=\varepsilon L=1{,}21\,\mathrm{mm}$.

**Typische Fehler**

> [!ACHTUNG] Vorsicht
> - Bei der Zugspannung steht die Kraft *senkrecht* auf der Fläche, bei der Scherung *tangential*. Das ist der häufigste Verwechslungsfehler.
>
> - $\varepsilon$ und $\mu$ sind dimensionslos, $E$, $K$, $G$ und die Spannungen haben die Einheit $\mathrm{N/m^2}$, $\kappa$ hat $\mathrm{m^2/N}$.
>
> - Das Hookesche Gesetz gilt nur im Proportionalitätsbereich, nicht über die Fließgrenze hinaus.
>
> - Das Vorzeichen: $\mu$ ist für übliche Materialien positiv, obwohl in der Definition ein Minuszeichen steht.
>
> - Die Näherung $\Delta V/V=(1-2\mu)\varepsilon$ gilt nur für kleine Dehnungen, besonders bei $\mu$ nahe $0{,}5$ (Gummi) ist sie ungenau.

### 12.4 Weitere Abbildungen

**Anschaulich: Was macht ein Kreisel?**

<figure id="abb-dreibewegungen">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/zusatz-01.svg" alt="Die drei Bewegungen im Vergleich (eigene Skizze). Links die Eigenrotation, in der Mitte die Präzession um die Vertikale (durch ein äußeres Drehmoment)" loading="lazy" />

<figcaption>

Abbildung 12.1: Die drei Bewegungen im Vergleich (eigene Skizze). Links die Eigenrotation, in der Mitte die Präzession um die Vertikale (durch ein äußeres Drehmoment), rechts die Nutation um die raumfeste Drehimpulsachse (ohne Drehmoment möglich).

</figcaption>

</figure>

**Mathematisch: Herleitung der Präzessionsfrequenz**

<figure id="abb-schwererkreisel">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/zusatz-02.svg" alt="Der schwere Kreisel mit waagerechter Figurenachse (eigene Skizze, der Winkel ist stark vergrößert). Links: Hebelarm , Gewichtskraft und Drehimpuls . D" loading="lazy" />

<figcaption>

Abbildung 12.2: Der schwere Kreisel mit waagerechter Figurenachse (eigene Skizze, der Winkel ist stark vergrößert). Links: Hebelarm $\boldsymbol{r}$, Gewichtskraft $m\boldsymbol{g}$ und Drehimpuls $\boldsymbol{L}$. Das Drehmoment $\boldsymbol{M}$ steht senkrecht auf $\boldsymbol{r}$ und $m\boldsymbol{g}$, also auch senkrecht auf $\boldsymbol{L}$. Rechts von oben: Nach endlicher Zeit ist $\boldsymbol{L}'$ gegen $\boldsymbol{L}$ gedreht, die endliche Differenz $\Delta\boldsymbol{L}=\boldsymbol{L}'-\boldsymbol{L}$ (Sehne) steht nicht exakt senkrecht auf $\boldsymbol{L}$. Die infinitesimale Änderung $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$ ist tangential, steht senkrecht auf $\boldsymbol{L}$ und zeigt in Richtung von $\boldsymbol{M}$. Der Betrag von $\boldsymbol{L}$ bleibt gleich, nur die Richtung dreht sich.

</figcaption>

</figure>

**Der Kinderkreisel: Neigung ändert nichts**

<figure id="abb-projektion">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/zusatz-03.svg" alt="Der geneigte Kreisel (eigene Skizze): Die Figurenachse und schließen den Winkel mit der Vertikalen ein. läuft auf einem Kreis mit dem Radius , nicht ." loading="lazy" />

<figcaption>

Abbildung 12.3: Der geneigte Kreisel (eigene Skizze): Die Figurenachse und $\boldsymbol{L}$ schließen den Winkel $\alpha$ mit der Vertikalen ein. $\boldsymbol{L}$ läuft auf einem Kreis mit dem Radius $L\sin\alpha$, nicht $L$. Deshalb steht in $\left|\mathrm{d}\boldsymbol{L}\right|=L\sin\alpha\,\mathrm{d}\varphi$ der Faktor $\sin\alpha$, der sich gegen den Faktor in $M=mgr\sin\alpha$ kürzt (für $\sin\alpha\neq0$).

</figcaption>

</figure>

**Anschaulich: Die Frage und das Video**

<figure id="abb-stabilitaet">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/zusatz-04.svg" alt="Stabilität der drei Hauptachsen (eigene Skizze, schematisch). Links der Quader mit den Achsen. Mitte: Nahe der Achse mit kleinstem oder größtem Träghe" loading="lazy" />

<figcaption>

Abbildung 12.4: Stabilität der drei Hauptachsen (eigene Skizze, schematisch). Links der Quader mit den Achsen. Mitte: Nahe der Achse mit kleinstem oder größtem Trägheitsmoment schwingt die kleine Komponente der Winkelgeschwindigkeit. Rechts: Nahe der mittleren Achse wächst sie exponentiell, solange die Linearisierung gilt.

</figcaption>

</figure>

**Anschaulich: Ein Kreisel, der 25 850 Jahre für einen Umlauf braucht**

<figure id="abb-erdkegel">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/zusatz-05.svg" alt="Der Präzessionskegel der Erdachse (eigene Skizze, nicht maßstäblich). Die Erdachse ist um gegen den Pol der Ekliptik geneigt und läuft auf einem Kegel" loading="lazy" />

<figcaption>

Abbildung 12.5: Der Präzessionskegel der Erdachse (eigene Skizze, nicht maßstäblich). Die Erdachse ist um $23{,}5^\circ$ gegen den Pol der Ekliptik geneigt und läuft auf einem Kegel um ihn. Ursache ist das Drehmoment von Sonne und Mond auf den Äquatorwulst. Die Präzession ist rückläufig (retrograd), der Pfeil zeigt diesen Umlaufsinn von oben gesehen im Uhrzeigersinn.

</figcaption>

</figure>

**Das Hookesche Gesetz**

<figure id="abb-verformungen">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/zusatz-06.svg" alt="Zugspannung mit Querkontraktion, Scherung und Kompression (eigene Skizze, die Verformungen sind stark übertrieben). Bei der Zugspannung steht die Kraf" loading="lazy" />

<figcaption>

Abbildung 12.6: Zugspannung mit Querkontraktion, Scherung und Kompression (eigene Skizze, die Verformungen sind stark übertrieben). Bei der Zugspannung steht die Kraft senkrecht auf der Querschnittsfläche, bei der Scherung tangential zur Fläche.

</figcaption>

</figure>

**Der Proportionalitätsbereich und die Fließgrenze**

<figure id="abb-spannung-zusatz">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/zusatz-07.svg" alt="Schematische Skizze (eigene Zeichnung, nicht die Folie): Zugspannung gegen relative Dehnung." loading="lazy" />

<figcaption>

Abbildung 12.7: Schematische Skizze (eigene Zeichnung, nicht die Folie): Zugspannung gegen relative Dehnung.

</figcaption>

</figure>

### 12.5 Wissensfragen mit Antworten

| Frage | Antwort |
|:---|:---|
| Warum fällt das drehende Rad nicht? | $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t\perp\boldsymbol{L}$: $\boldsymbol{L}$ dreht seitlich weg, die Achse präzediert. |
| Wie ändert sich $\omega_P$ bei doppelter Drehzahl? | Sie halbiert sich ($\omega_P\propto1/\omega$). |
| Welche Achse ist instabil, warum? | Die mittlere: $\ddot\omega_a-AC\omega_b^2\omega_a=0$, Exponentialfunktion. |
| Was bedeutet „nahezu gleich $b$-Achse“? | $\omega_b$ groß, $\omega_a,\omega_c$ klein, Produkte vernachlässigt. |
| Wo steht der Kreiselkompass nach dem Einstellen? | Achse parallel zur Plattformachse (Erde: Nord, Meridian). |
| Warum präzediert die Erdachse? | Drehmoment von Sonne und Mond auf den geneigten Äquatorwulst. |
| Zugspannung gegen Schubspannung? | $\sigma=F_\perp/A$, $\tau=F_\parallel/A$. |
| Wie lautet $K$ in $E$ und $\mu$? | $K=E/\bigl(3(1-2\mu)\bigr)$, $\kappa=1/K$. |

> [!WICHTIG] Besonders wichtig
> **Klausur:** 120 Minuten, nicht 90. Es gibt immer *genau eine* „Wir wissen was“-Aufgabe (auswendig Gelerntes), sie soll man „auf jeden Fall machen“. Die übrigen Aufgaben liegen auf dem Niveau der Übungsaufgaben.
>
> **Herkunft der Hervorhebung:** D: ausdrückliche Aussagen in der Aufnahme <span class="zeit">[Aufn. 1:26]</span> bis <span class="zeit">[Aufn. 1:27]</span>.

> [!UNSICHER] Noch nicht sicher
> Termin (5. März 2027) und Zahl der Aufgaben sind *nicht gesichert* (Transkript verstümmelt). Der Dozent nannte keine Themen ausdrücklich „prüfungsrelevant“.
