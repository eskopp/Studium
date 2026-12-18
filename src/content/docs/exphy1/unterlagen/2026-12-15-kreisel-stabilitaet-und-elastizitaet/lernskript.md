---
title: "Lernskript zur Vorlesung 15.12.2026"
description: "Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen."
weight: 2
---

- **Thema:** Kreisel, Stabilität freier Drehachsen und Elastizität
- **Fach:** Experimentalphysik 1
- **Dokument:** Lernskript (Lernfassung)
- **Vorlesung vom:** 15. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

*Zum Lernen und für die Klausurvorbereitung, für Studierende der Technischen Physik*

## Wie du mit diesem Skript arbeitest

Das Lernskript soll dir helfen, den Stoff der Vorlesung zu *verstehen*, nicht nur zu wiederholen. Es erklärt jedes Thema in zwei Schritten: zuerst anschaulich mit den Versuchen aus der Vorlesung, danach mathematisch, mit allen Zwischenschritten. Es ist die Lernfassung zur ausführlichen Langfassung („Skript zur Vorlesung vom 15. Dezember 2026“). Es ist ohne die Langfassung lesbar. Die Fotos stammen aus ihr.

**Lernziele.** Nach dem Durcharbeiten kannst du

- Eigenrotation, Präzession und Nutation eines Kreisels sicher unterscheiden und jeweils sagen, wodurch sie entstehen,

- die Präzessionsfrequenz $\omega_P=M/(I\omega)$ herleiten und ihre Gültigkeitsgrenzen nennen,

- erklären, warum die Drehung um die Achse mit dem mittleren Trägheitsmoment instabil ist, die um die beiden anderen Hauptachsen aber stabil,

- den Kreisel unter Zwang und den Kreiselkompass erklären,

- die Präzession der Erdachse als Wirkung eines Drehmoments auf den Äquatorwulst deuten,

- das Hookesche Gesetz mit Querkontraktion, Kompression und Scherung anwenden und die elastischen Konstanten ineinander umrechnen.

**Die Kästen.** Jede Aussage gehört zu einer von mehreren Sorten, die man an der Farbe erkennt:

- **Normaler Text** erklärt den Stoff der Vorlesung. Zeitstempel wie <span class="zeit">[Aufn. 0:19]</span> verweisen auf die Tonaufnahme.

- **Violette Kästen** („Besonders wichtig“) enthalten Inhalte, die der Dozent oder meine Mitschrift ausdrücklich hervorgehoben haben. Unter jedem Kasten steht die Herkunft: **D** für den Dozenten (Rahmen an Tafel oder Folie, ausdrückliche Aussage), **M** für meine eigene Mitschrift (Rahmen, Ellipse, Randnotiz).

- **Blaue Kästen** enthalten Merksätze und eigene Lernempfehlungen. Eigene Empfehlungen sind nie violett, damit die echten Hervorhebungen nicht verwässert werden.

- **Grüne Kästen** sind eigene Ergänzungen, Rechenbeispiele und Musterantworten. Sie standen nicht in der Vorlesung.

- **Cyanfarbene Kästen** sind Selbsttests. Beantworte sie zuerst ohne Blick in den Text, die Musterantwort steht direkt darunter.

- **Rote Kästen** warnen vor typischen Fehlern, auch vor Fehlern, die an der Tafel standen.

- **Orange Kästen** („Noch nicht sicher“) kennzeichnen Aussagen, die ich nicht belegen kann.

**Korrekturen zur Vorlesung.** Einige Aussagen an der Tafel oder in der Aufnahme waren nicht korrekt (Präzession: $\boldsymbol{M}\perp\boldsymbol{L}$ statt $\boldsymbol{M}\parallel\boldsymbol{L}$, der kardanische Kreisel ist nicht kräftefrei, die mittlere Achse stellt sich nicht dauerhaft auf die $a$-Achse ein, die Nutationsperiode der Erde). Dieses Skript übernimmt die Korrekturen der Langfassung und zeigt sie immer zuerst als Vergleich: erst was gesagt wurde, dann was richtig ist.

## Übersicht: alle hervorgehobenen Inhalte

Die Tabelle fasst alle Hervorhebungen zusammen. **D**: Dozent, **M**: meine Mitschrift. Ein Inhalt, der nicht gesichert ist, trägt den Vermerk „nicht gesichert“.

| Inhalt | Gleichung | Herkunft | Abschn. |
|:---|:---|:---|---:|
| Präzessionskreisfrequenz | $\omega_P=\dfrac{M}{L}=\dfrac{M}{I\omega}$ (waagerechte Achse; geneigt $\frac{M}{I\omega\sin\alpha}=\frac{mgr}{I\omega}$), gültig für $\omega_P\ll\omega$ | **D:** gerahmte Formel auf Folie 77, Anführungszeichen und Klammer an der Tafel, Bedingung ausdrücklich gesagt <span class="zeit">[Aufn. 0:28]</span>. **M:** Randnotiz, Rahmen um die Bemerkung. | [3](#sec-praezession) |
| Hilfsgrößen der Stabilitätsanalyse | $A=\frac{I_b-I_c}{I_a}$, $B=\frac{I_a-I_c}{I_b}$, $C=\frac{I_a-I_b}{I_c}$, alle $\le0$ | **D:** Rahmen an der Tafel. | [4](#sec-stabil) |
| Äquatorwulst und Präzession der Erde | keine | **D:** ausdrückliche Aussage <span class="zeit">[Aufn. 1:10]</span> (Transkript teilweise verstümmelt). | [6](#sec-erde) |
| Hookesches Gesetz | $\dfrac FA=\sigma=E\varepsilon$, $F$ senkrecht zur Fläche | **D:** gerahmte Formel auf Folie 3, Hinweis <span class="zeit">[Aufn. 1:19]</span>. **M:** blauer Rahmen um $F/A$. | [7.2](#sec-hooke) |
| Kompressibilität | $\kappa=\dfrac1K=\dfrac3E(1-2\mu)$ | **M:** blauer Rahmen. Vom Dozenten nicht hervorgehoben. | [7.5](#sec-kompression) |
| Scherung | $\tau=\dfrac FA$, $G\alpha=\tau$, $F$ tangential | **M:** blaue Ellipse. **D:** Hinweis zur tangentialen Kraft <span class="zeit">[Aufn. 1:23]</span>. | [7.6](#sec-scherung) |
| Klausurhinweise | 120 Minuten, eine „Wir wissen was“-Aufgabe, Termin 5. März | **D:** ausdrückliche Aussagen <span class="zeit">[Aufn. 1:26]</span> bis <span class="zeit">[Aufn. 1:27]</span>. Termin und Aufgabenzahl *nicht gesichert*. | [10](#sec-klausur) |

Nicht hervorgehoben, aber zentral: die Eulerschen Gleichungen und das Stabilitätsergebnis. Der Dozent hat sie nicht ausdrücklich als wichtig bezeichnet, deshalb stehen sie in blauen Kästen als eigene Empfehlung.

<a id="sec-grundbegriffe"></a>

## 1 Grundbegriffe: Drei Bewegungen, die man nicht verwechseln darf

### 1.1 Anschaulich: Was macht ein Kreisel?

Ein Kreisel ist ein starrer Körper, der schnell um eine Achse rotiert. In der Vorlesung gab es viele Kreisel: einen Spielkreisel auf der Spitze, ein Fahrrad-Vorderrad mit beschwerter Felge, einen kardanisch aufgehängten Edelstahlkreisel (blau gelagert) und eine Farbscheibe auf einer Achse (Abbildung [1](#abb-aufbau)).

<figure id="abb-aufbau">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/versuch_aufbau.jpg" alt="Der Versuchstisch: Aufbau mit Querstange (links), blauer kardanischer Kreisel, Fahrrad-Vorderrad, Drehscheibe. Eigene Aufnahme in der Vorlesung." style="width:95%" loading="lazy" />

<figcaption>

Abbildung 1: Der Versuchstisch: Aufbau mit Querstange (links), blauer kardanischer Kreisel, Fahrrad-Vorderrad, Drehscheibe. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

An ihnen sieht man *drei verschiedene Bewegungen*, die man leicht durcheinanderbringt. Der ganze Stoff dieser Stunde hängt davon ab, dass du sie sauber trennst.

| Bewegung | Was bewegt sich? | Wodurch entsteht sie? | Beispiel aus der Vorlesung |
|:---|:---|:---|:---|
| **Eigenrotation** (Spin) | Der Körper dreht sich um seine *Figurenachse* mit der Winkelgeschwindigkeit $\omega$. | Anwerfen. Sie liefert den Drehimpuls $L$. | Das angeworfene Fahrradrad, der drehende Kreisel. |
| **Präzession** | Die *Figurenachse* wandert langsam auf einem Kegel um die Vertikale (um die Richtung der Schwerkraft). Der Drehimpuls selbst ändert dauernd seine Richtung. | Im Sinn der Vorlesung ein *äußeres Drehmoment* $\boldsymbol{M}\neq\boldsymbol{0}$, zum Beispiel die Schwerkraft am Hebelarm. | Das Rad in der Schlinge, der Kinderkreisel, die Erdachse. |
| **Nutation** | Die *Figurenachse* nickt, sie läuft auf einem Kegel um die Drehimpulsachse. Der Drehimpuls bleibt dabei im Raum fest. | Ein Anstoß gegen die Achse, wenn die Anfangsdrehung nicht genau um die Figurenachse erfolgt. Es braucht *kein* Drehmoment. | Der Dozent stößt den Kreisel auf der Spitze an, die Farbscheibe. |

<figure id="abb-dreibewegungen">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/lernskript-01.svg" alt="Die drei Bewegungen im Vergleich (eigene Skizze). Links die Eigenrotation, in der Mitte die Präzession um die Vertikale (durch ein äußeres Drehmoment)" loading="lazy" />

<figcaption>

Abbildung 2: Die drei Bewegungen im Vergleich (eigene Skizze). Links die Eigenrotation, in der Mitte die Präzession um die Vertikale (durch ein äußeres Drehmoment), rechts die Nutation um die raumfeste Drehimpulsachse (ohne Drehmoment möglich).

</figcaption>

</figure>

> [!MERKE] Merke
> **Der Kernunterschied.** Im Sinn der Vorlesung braucht die Präzession ein äußeres Drehmoment, die Nutation nicht. Der drehmomentfreie Kreisel kann nutieren, aber nicht präzedieren. Der schwere Kreisel kann beides gleichzeitig, und das ist die „allgemeine Bewegung eines Kreisels“ <span class="zeit">[Aufn. 0:15]</span>. Die Eigenrotation ist die schnellste der drei Bewegungen, die Präzession ist langsam ($\omega_P\ll\omega$).
>
> **Begriffe in anderen Büchern.** Die Vorlesung nennt das Nicken der Figurenachse um die Drehimpulsachse des drehmomentfreien Kreisels *Nutation*. Manche Lehrbücher nennen dieselbe Bewegung „reguläre Präzession“. In diesem Skript gilt die Sprechweise der Vorlesung.

### 1.2 Die Begriffe

**Drehimpuls und Drehmoment.** Der Drehimpuls $\boldsymbol{L}$ misst, wie viel Drehung ein Körper hat. Das Drehmoment $\boldsymbol{M}=\boldsymbol{r}\times\boldsymbol{F}$ misst, wie stark eine Kraft $\boldsymbol{F}$ am Hebelarm $\boldsymbol{r}$ den Körper zu drehen versucht. Zwischen beiden besteht die Bewegungsgleichung der Drehung

$$
\frac{\mathrm{d}\boldsymbol{L}}{\mathrm{d}t}=\boldsymbol{M}.
$$

Sie sagt: Der Drehimpuls ändert sich *in Richtung des Drehmoments*. Das ist *nicht* die Richtung der Kraft, und genau das macht Kreisel überraschend.

**Drehmomentfrei** heißt $\boldsymbol{M}=\boldsymbol{0}$ um den Massenmittelpunkt. Dann ist $\boldsymbol{L}$ konstant nach Betrag und Richtung. **Schwerer Kreisel** heißt: Der Massenmittelpunkt liegt nicht im Aufhängepunkt, die Schwerkraft erzeugt ein Drehmoment.

**Symmetrischer Kreisel** heißt: Zwei Hauptträgheitsmomente sind gleich. Die dritte Achse ist die **Figurenachse**. **Hauptträgheitsachsen** $a$, $b$, $c$ sind die drei zueinander senkrechten Achsen, bei denen $\boldsymbol{L}$ und $\boldsymbol{\omega}$ parallel sind. Für die Stabilitätsanalyse (Abschnitt [4](#sec-stabil)) ordnen wir sie so, dass $I_a<I_b<I_c$ gilt, alle drei also verschieden sind. Beim symmetrischen Kreisel sind zwei Trägheitsmomente gleich.

**Trägheitstensor.** Dreht ein Körper um eine feste Achse, gilt für die Komponente des Drehimpulses *entlang dieser Achse* $L_{\mathrm{Achse}}=I_{\mathrm{Achse}}\,\omega$ mit einer Zahl $I_{\mathrm{Achse}}$. Der vollständige Drehimpulsvektor folgt dagegen aus dem Trägheitstensor $\mathbf{I}$ (einer Matrix): $\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}$. Dann sind $\boldsymbol{L}$ und $\boldsymbol{\omega}$ *im Allgemeinen nicht parallel* <span class="zeit">[Aufn. 0:01]</span>. Sie sind parallel, wenn die Drehachse eine Hauptträgheitsachse ist (oder bei Kugelsymmetrie). Dreht ein Körper um eine feste Achse, die keine Hauptachse ist, zeigt $\boldsymbol{L}$ nicht entlang der Achse. Das ist der Grund für das Wuchten von Rädern.

| Formelzeichen | Bedeutung | Einheit |
|:---|:---|:---|
| $\boldsymbol{L}$, $L$ | Drehimpuls, sein Betrag | $\mathrm{kg\,m^2/s}$ |
| $\boldsymbol{M}$, $M$ | Drehmoment, sein Betrag | $\mathrm{N\,m}$ |
| $\boldsymbol{\omega}$, $\omega$ | Winkelgeschwindigkeit der Eigenrotation, ihr Betrag | $\mathrm{s^{-1}}$ (rad/s) |
| $\omega_P$ | Kreisfrequenz der Präzession | $\mathrm{s^{-1}}$ |
| $I$ | Trägheitsmoment um eine Achse | $\mathrm{kg\,m^2}$ |
| $\mathbf{I}$ | Trägheitstensor | $\mathrm{kg\,m^2}$ |
| $I_a<I_b<I_c$ | Hauptträgheitsmomente | $\mathrm{kg\,m^2}$ |
| $m$, $g$ | Masse, Fallbeschleunigung ($9{,}81\,\mathrm{m/s^2}$) | $\mathrm{kg}$, $\mathrm{m/s^2}$ |
| $r$ | Abstand Massenmittelpunkt zu Aufhängepunkt | $\mathrm{m}$ |

### 1.3 Typische Fehler

> [!ACHTUNG] Vorsicht
> - „Der Kreisel fällt nicht, weil die Schwerkraft nicht wirkt.“ Falsch: Die Schwerkraft wirkt und erzeugt das Drehmoment. Es ändert aber $\boldsymbol{L}$ in eine seitliche Richtung, deshalb weicht der Kreisel seitlich aus.
>
> - Nutation und Präzession gleichsetzen. Die Nutation ist das Nicken um die *Drehimpulsachse* und braucht kein Drehmoment, die Präzession ist das Wandern der Figurenachse um die *Vertikale* und braucht ein Drehmoment.
>
> - $\boldsymbol{L}\parallel\boldsymbol{\omega}$ ohne Prüfung annehmen. Das gilt nur auf einer Hauptachse oder bei Kugelsymmetrie.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Nenne eine Bewegung, die auch beim drehmomentfreien Kreisel auftritt, und eine, die nur beim schweren Kreisel auftritt. (b) In welche Richtung ändert sich $\boldsymbol{L}$, wenn ein Drehmoment $\boldsymbol{M}$ wirkt? (c) Wann sind $\boldsymbol{L}$ und $\boldsymbol{\omega}$ parallel?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die Nutation tritt auch beim drehmomentfreien Kreisel auf, die Präzession nur beim schweren Kreisel (mit Drehmoment). (b) In Richtung von $\boldsymbol{M}$, denn $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$. (c) Wenn die Drehachse eine Hauptträgheitsachse ist oder der Körper kugelsymmetrisch ist.

<a id="sec-freier"></a>

## 2 Der drehmomentfreie symmetrische Kreisel

### 2.1 Anschaulich: Versuche

**Versuch 1: der Kreisel auf der Spitze.** Der Dozent zeigte einen symmetrischen Kreisel, dessen Massenmittelpunkt ungefähr in der Spitze liegt <span class="zeit">[Aufn. 0:05]</span>. Auf der Spitze gelagert ist er näherungsweise drehmomentfrei: Die Schwerkraft greift im Massenmittelpunkt an und hat deshalb keinen Hebelarm. Man kann den Kreisel anwerfen und dann schräg stellen, ohne dass er umkippt. Der Dozent stieß ihn an. Dann sieht man: Die Figurenachse kippt dauernd, sie „nickt“. Das ist die **Nutation** <span class="zeit">[Aufn. 0:06]</span>. Der Drehimpuls bleibt dabei nach Betrag und Richtung fest, obwohl die Figurenachse dauernd ihre Richtung ändert. (Die Spitze lag in einer Mulde, der Kreisel war nicht perfekt austariert, deshalb gelang der Versuch nur eingeschränkt.)

**Versuch 2: die momentane Drehachse sichtbar machen.** Auf der Folie 75 ist eine Farbscheibe in drei Sektoren geteilt (rot, weiß, schwarz). Sie sitzt am Kreisel (Abbildung [3](#abb-sichtbar)). Der Metallstab in der Mitte ist die Figurenachse <span class="zeit">[Aufn. 0:07]</span>. Dreht man den Kreisel an und stößt ihn an, dass er nutiert, passiert Folgendes:

- Weit weg von der Drehachse sind die Bahngeschwindigkeiten groß, die Farben verwischen zu einem Mischton.

- In der Nähe des Durchstoßpunktes der *momentanen Drehachse* ist die Bahngeschwindigkeit klein, deshalb sieht man dort die Farbsektoren <span class="zeit">[Aufn. 0:08]</span>.

- Dieser Durchstoßpunkt wandert auf der Scheibe. Er fällt nicht mit dem Punkt zusammen, an dem die Figurenachse durchstößt <span class="zeit">[Aufn. 0:09]</span>.

<figure id="abb-sichtbar">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_sichtbarmachung.jpg" alt="Folie 75 und das projizierte Bild der Farbscheibe. Die Farbsegmentierung ist nur dort zu erkennen, wo die momentane Drehachse durchstößt. Eigene Aufna" style="width:98%" loading="lazy" />

<figcaption>

Abbildung 3: Folie 75 und das projizierte Bild der Farbscheibe. Die Farbsegmentierung ist nur dort zu erkennen, wo die momentane Drehachse durchstößt. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

**Versuch 3: der kardanisch aufgehängte Kreisel.** Der blaue Edelstahlkreisel hat zwei Rahmenachsen und die Drehachse, und alle drei Achsen schneiden sich im Massenmittelpunkt. Egal, wie man den Rahmen kippt, bleibt die Drehimpulsachse im Raum fest <span class="zeit">[Aufn. 0:16]</span>. Er ist drehmomentfrei gelagert.

> [!MERKE] Merke
> Der Dozent nannte den kardanischen Kreisel „kräftefrei und drehmomentfrei“ <span class="zeit">[Aufn. 0:16]</span>. Die Unterscheidung ist wichtig: Die *resultierende* Kraft ist null (der Massenmittelpunkt ruht, sonst würde er beschleunigt), und in diesem Sinn ist „kräftefrei“ richtig. Einzelne Kräfte, nämlich die Schwerkraft und die Lagerkräfte, wirken aber weiter und heben sich auf. Für das Verhalten des Kreisels entscheidend ist das verschwindende resultierende Drehmoment um den Massenmittelpunkt.

### 2.2 Mathematisch: Warum bleibt $\boldsymbol{L}$ fest, und was nutiert?

**Schritt 1: Erhaltung des Drehimpulses.** Aus $\mathrm{d}\boldsymbol{L}/\mathrm{d}t=\boldsymbol{M}$ und $\boldsymbol{M}=\boldsymbol{0}$ folgt $\boldsymbol{L}=\text{const}$. Der Drehimpuls ist im Raum fest, nach Betrag und Richtung.

**Schritt 2: Was heißt dann Nutation?** Dreht der Körper genau um die Figurenachse, liegen Figurenachse, $\boldsymbol{\omega}$ und $\boldsymbol{L}$ in einer Richtung, und es nutiert nichts. Stößt man den Kreisel an, sind $\boldsymbol{\omega}$ und die Figurenachse nicht mehr parallel zu $\boldsymbol{L}$. Weil $\boldsymbol{L}$ raumfest ist, muss sich die Figurenachse bewegen: Sie läuft auf einem Kegel um die feste Drehimpulsachse. Dieser Kegel heißt **Nutationskegel**. Die momentane Drehachse läuft gleichzeitig auf einem zweiten Kegel (Rastpolkegel, siehe das Skript zur Vorlesung vom 9. Dezember).

**Schritt 3: Die Eulerschen Gleichungen.** Im Hauptachsensystem des Körpers lauten sie

$$
\begin{align*}
  I_a\,\dot\omega_a &= (I_b-I_c)\,\omega_b\,\omega_c + M_a,\\
  I_b\,\dot\omega_b &= (I_c-I_a)\,\omega_c\,\omega_a + M_b,\\
  I_c\,\dot\omega_c &= (I_a-I_b)\,\omega_a\,\omega_b + M_c.
\end{align*}
$$

In Kurzform: $\mathbf{I}\,\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}=\boldsymbol{M}$.

> [!MERKE] Merke (eigene Empfehlung)
> Die Eulerschen Gleichungen sind der Werkzeugkasten dieser Stunde <span class="zeit">[Aufn. 0:02]</span>. Der Dozent hat sie nicht ausdrücklich als wichtig bezeichnet, deshalb stehen sie in Blau. Er sagte, er habe sie nicht bewiesen, sie seien „vom Himmel gefallen“ <span class="zeit">[Aufn. 0:03]</span>.
>
> **Bezugssysteme.** Die linke Seite steht im *körperfesten* System $K$. Dort ist der Trägheitstensor zeitlich konstant, im Hauptachsensystem hat er nur Einträge auf der Diagonale. Ein äußeres Drehmoment ist dagegen meist im Laborsystem $L$ gegeben. Für eine Rechnung in Komponenten muss man $\boldsymbol{M}$ in das körperfeste System umrechnen. Die Gleichungen gelten nur, wenn alle Größen im selben System stehen. Der Dozent sagte, das sei „das Beste, was wir machen können“ <span class="zeit">[Aufn. 0:04]</span>.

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

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Warum bleibt die Drehimpulsachse beim kardanisch aufgehängten Kreisel im Raum fest? (b) Warum kann man die momentane Drehachse mit der Farbscheibe sichtbar machen? (c) In welchem Sinn ist „kräftefrei“ für den kardanischen Kreisel richtig, in welchem nicht?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Alle drei Achsen schneiden sich im Massenmittelpunkt, es gibt kein Drehmoment, also gilt $\mathrm{d}\boldsymbol{L}/\mathrm{d}t=\boldsymbol{0}$. (b) Nahe dem Durchstoßpunkt der momentanen Drehachse ist die Bahngeschwindigkeit $v=\omega r$ klein, dort verwischen die Farben nicht. (c) Richtig für die *resultierende* Kraft (null, der Massenmittelpunkt ruht). Nicht richtig im Sinn „keine einzelnen Kräfte“: Die Schwerkraft und die Lagerkräfte wirken und heben sich auf. Entscheidend ist, dass das resultierende Drehmoment um den Massenmittelpunkt verschwindet.

<a id="sec-praezession"></a>

## 3 Der schwere Kreisel und die Präzession

### 3.1 Anschaulich: Das Rad, das nicht fällt

Der Dozent empfahl, vor dem Verschrotten eines alten Fahrrads das Vorderrad auszubauen, die Felge zu beschweren und eine Achse durchzuführen, damit man das Rad an einer Seite halten kann <span class="zeit">[Aufn. 0:12]</span>. Dann:

1.  Hält man das *ruhende* Rad an der Achse und lässt los, fällt es herunter.

2.  Hält man das *schnell drehende* Rad an der Achse, fällt es nicht. Es „weicht senkrecht zum Herunterfallen aus“ <span class="zeit">[Aufn. 0:13]</span>.

3.  Er hängte das drehende Rad in eine Schlinge (Gegenprobe gegen den Verdacht, es klebe etwas an der Hand). Auch dann fällt es nicht <span class="zeit">[Aufn. 0:13]</span>.

Man nennt das einen **schweren Kreisel**, weil der Massenmittelpunkt nicht im Aufhängepunkt liegt (der Dozent sagte, er sei „weg von der Drehachse“) <span class="zeit">[Aufn. 0:14]</span>. Der Dozent bat darum, das Rad nach der Vorlesung selbst anzuwerfen und zu fühlen, wie stark man gegen die Richtungsänderung der Achse arbeitet <span class="zeit">[Aufn. 0:14]</span>.

Das Ausweichen hat einen einfachen Grund, den man in drei Sätzen sagen kann:

1.  Die Schwerkraft zieht am Rad, aber der Aufhängepunkt hält es. Zusammen ergibt das ein *Drehmoment* $\boldsymbol{M}$, das waagerecht und senkrecht zur Radachse steht.

2.  Ein Drehmoment ändert den Drehimpuls in *Richtung des Drehmoments*: $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$.

3.  $\boldsymbol{L}$ zeigt entlang der Radachse. Weil $\mathrm{d}\boldsymbol{L}$ waagerecht und senkrecht zu $\boldsymbol{L}$ ist, dreht sich $\boldsymbol{L}$ seitlich weg. Die Achse wandert waagerecht im Kreis. Das ist die **Präzession**.

Ein weiterer Versuch war der Kinderkreisel, der nicht im Massenmittelpunkt aufgehängt ist. Er zeigt beide Bewegungen zugleich, Nutation und Präzession <span class="zeit">[Aufn. 0:15]</span>.

### 3.2 Mathematisch: Herleitung der Präzessionsfrequenz

Der Kreisel sei symmetrisch und im Punkt $A$ aufgehängt (Folie 76, Abbildung [4](#abb-folie76)). $\boldsymbol{r}$ zeigt von $A$ zum Massenmittelpunkt, dort greift die Gewichtskraft $m\boldsymbol{g}$ an.

<figure id="abb-folie76">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_schwerer_kreisel.jpg" alt="Folie 76: Der schwere symmetrische Kreisel. steht senkrecht auf und , und zeigen entlang der Figurenachse. Eigene Aufnahme in der Vorlesung." style="width:75%" loading="lazy" />

<figcaption>

Abbildung 4: Folie 76: Der schwere symmetrische Kreisel. $\boldsymbol{M}$ steht senkrecht auf $\boldsymbol{r}$ und $m\boldsymbol{g}$, $\boldsymbol{L}$ und $\boldsymbol{\omega}$ zeigen entlang der Figurenachse. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

<figure id="abb-schwererkreisel">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/lernskript-02.svg" alt="Der schwere Kreisel mit waagerechter Figurenachse (eigene Skizze, der Winkel ist stark vergrößert). Links: Hebelarm , Gewichtskraft und Drehimpuls . D" loading="lazy" />

<figcaption>

Abbildung 5: Der schwere Kreisel mit waagerechter Figurenachse (eigene Skizze, der Winkel ist stark vergrößert). Links: Hebelarm $\boldsymbol{r}$, Gewichtskraft $m\boldsymbol{g}$ und Drehimpuls $\boldsymbol{L}$. Das Drehmoment $\boldsymbol{M}$ steht senkrecht auf $\boldsymbol{r}$ und $m\boldsymbol{g}$, also auch senkrecht auf $\boldsymbol{L}$. Rechts von oben: Nach endlicher Zeit ist $\boldsymbol{L}'$ gegen $\boldsymbol{L}$ gedreht, die endliche Differenz $\Delta\boldsymbol{L}=\boldsymbol{L}'-\boldsymbol{L}$ (Sehne) steht nicht exakt senkrecht auf $\boldsymbol{L}$. Die infinitesimale Änderung $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$ ist tangential, steht senkrecht auf $\boldsymbol{L}$ und zeigt in Richtung von $\boldsymbol{M}$. Der Betrag von $\boldsymbol{L}$ bleibt gleich, nur die Richtung dreht sich.

</figcaption>

</figure>

**Schritt 1: Das Drehmoment.** Es ist $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$, mit dem Betrag $M=m\,g\,r$, wenn die Figurenachse waagerecht liegt. $\boldsymbol{M}$ steht nach der Definition des Kreuzprodukts senkrecht auf $\boldsymbol{r}$ und $\boldsymbol{g}$.

**Schritt 2: Der Drehimpuls.** Der Dozent nimmt zunächst an, dass der Kreisel nur um die Figurenachse dreht, dass also $\boldsymbol{L}\parallel\boldsymbol{\omega}\parallel$ Figurenachse gilt und es keine Nutation gibt <span class="zeit">[Aufn. 0:21]</span>. Dann zeigt $\boldsymbol{L}$ entlang des Hebelarms $\boldsymbol{r}$.

> [!ACHTUNG] Vorsicht
> **Fehler an der Tafel.** An der Tafel steht „Wegen $\boldsymbol{M}\parallel\boldsymbol{L}$“, und der Dozent sagt es so <span class="zeit">[Aufn. 0:23]</span>. Das kann nicht stimmen: $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$ steht *senkrecht* auf $\boldsymbol{r}$, und $\boldsymbol{L}$ zeigt entlang von $\boldsymbol{r}$. Also ist $\boldsymbol{M}\perp\boldsymbol{L}$, und so ist es auch auf Folie 76 gezeichnet. Die Rechnung unten braucht nur $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$ und $\mathrm{d}\boldsymbol{L}\perp\boldsymbol{L}$, deshalb bleibt sie richtig.

**Schritt 3: Die Änderung des Drehimpulses.** Aus $\dot{\boldsymbol{L}}=\boldsymbol{M}$ folgt $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$. Die Änderung zeigt also in Richtung von $\boldsymbol{M}$, senkrecht zu $\boldsymbol{L}$ <span class="zeit">[Aufn. 0:24]</span>. Deshalb ändert sich $\boldsymbol{L}$ nur in der *Richtung*, nicht im Betrag.

**Schritt 4: Die Geometrie.** Auf Folie 77 sieht man das Dreieck aus $\boldsymbol{L}$, $\mathrm{d}\boldsymbol{L}$ und dem kleinen Winkel $\mathrm{d}\varphi$, um den sich $\boldsymbol{L}$ in der Zeit $\mathrm{d}t$ dreht (Abbildung [6](#abb-folie77)). Für kleine Winkel gilt: Die Länge von $\mathrm{d}\boldsymbol{L}$ ist Bogenlänge, also $\left|\mathrm{d}\boldsymbol{L}\right|=L\,\mathrm{d}\varphi$ <span class="zeit">[Aufn. 0:24]</span>.

<figure id="abb-folie77">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_praezessionsfrequenz.jpg" alt="Folie 77: Herleitung der Präzessionsfrequenz, mit dem gerahmten Ergebnis . Eigene Aufnahme in der Vorlesung." style="width:75%" loading="lazy" />

<figcaption>

Abbildung 6: Folie 77: Herleitung der Präzessionsfrequenz, mit dem gerahmten Ergebnis $\omega_P=\mathrm{d}\varphi/\mathrm{d}t=M/(I\omega)$. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

**Schritt 5: Gleichsetzen.** Man teilt durch $\mathrm{d}t$ und setzt $\left|\mathrm{d}\boldsymbol{L}/\mathrm{d}t\right|=M$ ein:

$$
\left|\frac{\mathrm{d}\boldsymbol{L}}{\mathrm{d}t}\right|=L\,\frac{\mathrm{d}\varphi}{\mathrm{d}t}=L\,\dot\varphi=M.
$$

Links steht der *Betrag der Ableitung des Vektors* $\boldsymbol{L}$. Der Betrag $L$ selbst ändert sich nicht. Dabei ist $\dot\varphi=\omega_P$ die Winkelgeschwindigkeit, mit der sich $\boldsymbol{L}$ dreht, also die Präzessionskreisfrequenz <span class="zeit">[Aufn. 0:25]</span>.

**Schritt 6: Mit $L=I\omega$.** $I$ ist das Trägheitsmoment um die Figurenachse, $\omega$ die Winkelgeschwindigkeit der Eigenrotation um sie:

> [!WICHTIG] Besonders wichtig
> **Präzessionskreisfrequenz des schweren symmetrischen Kreisels**
>
> $$
> \omega_P=\dot\varphi=\frac{M}{L}=\frac{M}{I\,\omega},
>   \qquad\text{gültig für }\omega_P\ll\omega.
> $$
>
> Dabei sind $M$ der Betrag des äußeren Drehmoments ($\mathrm{N\,m}$), $L=I\omega$ der Drehimpuls ($\mathrm{kg\,m^2/s}$), $I$ das Trägheitsmoment um die Figurenachse ($\mathrm{kg\,m^2}$) und $\omega$ die Kreisfrequenz der Eigenrotation ($\mathrm{s^{-1}}$). Wenn man das Drehmoment, das Trägheitsmoment und die Drehgeschwindigkeit kennt, kann man damit die Präzessionskreisfrequenz ausrechnen <span class="zeit">[Aufn. 0:26]</span>.
>
> **Geltungsbereich dieser Form:** Sie folgt unmittelbar für eine *waagerechte* Figurenachse, bei der $\boldsymbol{M}\perp\boldsymbol{L}$ und $\left|\mathrm{d}\boldsymbol{L}\right|=L\,\mathrm{d}\varphi$ gilt. Für eine geneigte Achse gilt $\omega_P=M/(I\omega\sin\alpha)=m g r/(I\omega)$, siehe den nächsten Abschnitt.
>
> **Herkunft der Hervorhebung:** D: gerahmte Formel auf Folie 77. An der Tafel steht das Ergebnis in Anführungszeichen als „Präzessionskreisfrequenz“, durch eine geschweifte Klammer mit dem Kinderkreisel verbunden. Die Gültigkeitsbedingung sagte der Dozent ausdrücklich <span class="zeit">[Aufn. 0:28]</span>. M: Randnotiz „Präzessionskreisfrequenz“ mit Klammer zum Kinderkreisel, Rahmen um die Bemerkung „Herleitung gültig für $\omega_P\ll\omega$“.

### 3.3 Der Kinderkreisel: Neigung ändert nichts

Schließt die Figurenachse mit der Vertikalen den Winkel $\alpha$ ein (Folie 78, Abbildung [7](#abb-folie78)), muss man *projizieren* <span class="zeit">[Aufn. 0:27]</span>:

$$
M=m\,g\,r\,\sin\alpha,\qquad \left|\mathrm{d}\boldsymbol{L}\right|=L\,\sin\alpha\;\mathrm{d}\varphi.
$$

$\boldsymbol{L}$ läuft jetzt auf einem Kreis mit dem Radius $L\sin\alpha$, nicht $L$. Aus $\left|\dot{\boldsymbol{L}}\right|=M$ folgt $L\sin\alpha\,\dot\varphi=m g r\sin\alpha$. Der Faktor $\sin\alpha$ kürzt sich:

$$
\omega_P=\frac{m\,g\,r}{I\,\omega}.
$$

$I$ ist das Trägheitsmoment um die Figurenachse. Die Präzessionsfrequenz hängt (in dieser Näherung der langsamen Präzession) *nicht* vom Neigungswinkel ab <span class="zeit">[Aufn. 0:28]</span>. Das gilt für $\sin\alpha\neq0$: Bei senkrechter Achse ($\alpha=0$) ist $M=0$, und es gibt keine Präzession, die Kürzung ist dort nicht zulässig. Allgemein gilt $\omega_P=M/(I\omega\sin\alpha)$, und für waagerechte Achse ($\alpha=90^\circ$) ist das $M/(I\omega)$. Die exakte Gleichung unten enthält $\cos\vartheta$ und zeigt eine kleine Winkelabhängigkeit.

<figure id="abb-folie78">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_kinderkreisel.jpg" alt="Folie 78: Präzession des Kinderkreisels. liegt auf einem Kreis mit dem Radius . Eigene Aufnahme in der Vorlesung." style="width:75%" loading="lazy" />

<figcaption>

Abbildung 7: Folie 78: Präzession des Kinderkreisels. $\mathrm{d}\boldsymbol{L}$ liegt auf einem Kreis mit dem Radius $\left|\boldsymbol{L}\right|\sin\alpha$. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

<figure id="abb-projektion">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/lernskript-03.svg" alt="Der geneigte Kreisel (eigene Skizze): Die Figurenachse und schließen den Winkel mit der Vertikalen ein. läuft auf einem Kreis mit dem Radius , nicht ." loading="lazy" />

<figcaption>

Abbildung 8: Der geneigte Kreisel (eigene Skizze): Die Figurenachse und $\boldsymbol{L}$ schließen den Winkel $\alpha$ mit der Vertikalen ein. $\boldsymbol{L}$ läuft auf einem Kreis mit dem Radius $L\sin\alpha$, nicht $L$. Deshalb steht in $\left|\mathrm{d}\boldsymbol{L}\right|=L\sin\alpha\,\mathrm{d}\varphi$ der Faktor $\sin\alpha$, der sich gegen den Faktor in $M=mgr\sin\alpha$ kürzt (für $\sin\alpha\neq0$).

</figcaption>

</figure>

### 3.4 Gültigkeit und Voraussetzungen

**Die Bedingung $\omega_P\ll\omega$.** Der Dozent sagte, die Rechnung gelte nur für Präzessionskreisfrequenzen, die sehr viel kleiner sind als die Kreisfrequenz der Drehung <span class="zeit">[Aufn. 0:28]</span>. Sonst müsste man die beiden Winkelgeschwindigkeiten als *Vektoren* zur Gesamtwinkelgeschwindigkeit $\boldsymbol{\omega}_P+\boldsymbol{\omega}_F$ addieren ($\omega_F$ gehört zur Eigenrotation um die Figurenachse), das ist komplizierter, und er hat es nicht behandelt <span class="zeit">[Aufn. 0:29]</span>. Die Voraussetzungen im Überblick:

- symmetrischer Kreisel mit festem Aufhängepunkt,

- schnelle Eigenrotation, sodass $\boldsymbol{L}\approx I\omega$ entlang der Figurenachse zeigt,

- $\omega_P\ll\omega$,

- $I$ ist das Trägheitsmoment um die *Figurenachse*.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wie gut ist die Formel?** Für gleichförmige Präzession mit der Figurenachse unter dem Winkel $\vartheta$ zur Vertikalen gilt exakt
>
> $$
> I_1\cos\vartheta\;\omega_P^{2}-I_3\,\omega_3\,\omega_P+m\,g\,r=0,
> $$
>
> mit $I_1$ als Trägheitsmoment um eine Querachse durch den *festen Aufhängepunkt*, $I_3$ um die Figurenachse und $\omega_3$ der Komponente von $\boldsymbol{\omega}$ entlang der Figurenachse. Für große $\omega_3$ ist die langsame Lösung $\approx m g r/(I_3\omega_3)$. Ich habe das mit $I_1=0{,}02\,\mathrm{kg\,m^2}$, $I_3=0{,}01\,\mathrm{kg\,m^2}$, $m=1\,\mathrm{kg}$, $r=0{,}1\,\mathrm{m}$, $\vartheta=40^\circ$, $\omega_3=2\pi\cdot50\,\mathrm{s^{-1}}$ nachgerechnet: exakt $0{,}3127\,\mathrm{s^{-1}}$, Näherung $0{,}3123\,\mathrm{s^{-1}}$, Abweichung $0{,}15\,\%$ bei $\omega_P/\omega\approx10^{-3}$. Bei $\omega_P/\omega\approx5\,\%$ ist die Abweichung dagegen schon einige Prozent groß (Aufgabe [1](#aufg-kreisel)).

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): das Fahrradrad aus der Vorlesung
> Ein Rad habe $m=3{,}0\,\mathrm{kg}$, $I=0{,}12\,\mathrm{kg\,m^2}$, und der Massenmittelpunkt liege $r=0{,}20\,\mathrm{m}$ von der Aufhängung entfernt. Es drehe mit $5{,}0\,\mathrm{Hz}$.
>
> - $\omega=2\pi\cdot5{,}0\,\mathrm{s^{-1}}=31{,}4\,\mathrm{s^{-1}}$,
>
> - $M=m g r=3{,}0\cdot9{,}81\cdot0{,}20\,\mathrm{N\,m}=5{,}89\,\mathrm{N\,m}$,
>
> - $L=I\omega=0{,}12\cdot31{,}4\,\mathrm{kg\,m^2/s}=3{,}77\,\mathrm{kg\,m^2/s}$,
>
> - $\omega_P=M/L=1{,}56\,\mathrm{s^{-1}}$, die Umlaufdauer ist $T=2\pi/\omega_P=4{,}0\,\mathrm{s}$.
>
> Das Verhältnis $\omega_P/\omega=0{,}050$ ist klein, die Näherung ist brauchbar. Aus $\omega_P=M/(I\omega)$ folgt: Dreht das Rad doppelt so schnell, halbiert sich $\omega_P$, und das Verhältnis $\omega_P/\omega=M/(I\omega^2)$ sinkt auf ein Viertel. Deshalb präzediert ein schnell drehendes Rad besonders „ruhig“.

### 3.5 Typische Fehler

> [!ACHTUNG] Vorsicht
> - $I$ ist das Trägheitsmoment um die *Figurenachse*, nicht um die Aufhängung.
>
> - Die Präzession wird mit *größerer* Drehzahl *langsamer*, nicht schneller.
>
> - In der Näherung der langsamen Präzession hängt $\omega_P=mgr/(I\omega)$ nicht vom Neigungswinkel $\alpha$ ab (für $\sin\alpha\neq0$), wohl aber das Drehmoment $M=m g r\sin\alpha$. Die Form $\omega_P=M/(I\omega)$ gilt nur für waagerechte Achse.
>
> - Links in der Herleitung steht $\left|\mathrm{d}\boldsymbol{L}/\mathrm{d}t\right|$, nicht $\mathrm{d}L/\mathrm{d}t$. Der Betrag $L$ bleibt konstant.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Wie lautet die Präzessionskreisfrequenz (für geneigte und waagerechte Achse), und was passiert, wenn man die Eigendrehzahl verdreifacht? (b) Warum ist $\boldsymbol{M}\perp\boldsymbol{L}$ und nicht $\boldsymbol{M}\parallel\boldsymbol{L}$? (c) Warum fällt das drehende Rad nicht?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) $\omega_P=M/(I\omega\sin\alpha)=mgr/(I\omega)$, für waagerechte Achse $M/(I\omega)$. Bei dreifacher Drehzahl wird $\omega_P$ auf ein Drittel kleiner. (b) $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$ steht senkrecht auf $\boldsymbol{r}$, und $\boldsymbol{L}$ zeigt entlang von $\boldsymbol{r}$. (c) Das Drehmoment ändert $\boldsymbol{L}$ nur seitlich, $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$ steht senkrecht auf $\boldsymbol{L}$. Die Achse wandert waagerecht im Kreis, statt nach unten zu kippen.

<a id="sec-stabil"></a>

## 4 Stabilität der drei Hauptträgheitsachsen

### 4.1 Anschaulich: Die Frage und das Video

Ein Körper rotiert drehmomentfrei um eine Achse, zum Beispiel ein Quader im Weltall. Man stört die Drehung ein klein wenig. Bleibt die Drehung nahe an der Ausgangsachse, nennt man sie **stabil**. Entfernt sie sich davon, ist sie **instabil**.

Der Dozent zeigte dazu ein Video einer Hochgeschwindigkeitsaufnahme: Ein Quader wird um seine drei Hauptachsen in Drehung versetzt <span class="zeit">[Aufn. 0:31]</span>. Das Ergebnis <span class="zeit">[Aufn. 0:33]</span>:

- Um die erste Achse bleibt die Drehung die ganze Zeit sauber um diese Achse.

- Um die dritte Achse ebenfalls.

- Um die Achse in der Mitte „wandert“ der Quader, die Drehachse bleibt nicht, wo sie war.

Die Folie 84 zeigt dasselbe (Abbildung [9](#abb-folie84)): links die Drehung um die mittlere Achse, die instabil ist, rechts der Zustand, in den der Körper übergeht.

<figure id="abb-folie84">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_instabile_achsen.jpg" alt="Folie 84: Instabile freie Achsen. Rotation um Achsen mit mittlerem Trägheitsmoment. Eigene Aufnahme in der Vorlesung." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 9: Folie 84: Instabile freie Achsen. Rotation um Achsen mit mittlerem Trägheitsmoment. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

Die Frage ist also: *Welche der drei Achsen ist stabil, und warum?* Das beantworten die Eulerschen Gleichungen.

<figure id="abb-stabilitaet">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/lernskript-04.svg" alt="Stabilität der drei Hauptachsen (eigene Skizze, schematisch). Links der Quader mit den Achsen. Mitte: Nahe der Achse mit kleinstem oder größtem Träghe" loading="lazy" />

<figcaption>

Abbildung 10: Stabilität der drei Hauptachsen (eigene Skizze, schematisch). Links der Quader mit den Achsen. Mitte: Nahe der Achse mit kleinstem oder größtem Trägheitsmoment schwingt die kleine Komponente der Winkelgeschwindigkeit. Rechts: Nahe der mittleren Achse wächst sie exponentiell, solange die Linearisierung gilt.

</figcaption>

</figure>

### 4.2 Mathematisch: Die Ausgangsgleichungen

Der Dozent stellt sich vor, man sei im Weltall, kaum Gravitation, und lasse den Körper los. Dann ist das äußere Drehmoment null, $\boldsymbol{M}=\boldsymbol{0}$ <span class="zeit">[Aufn. 0:34]</span>. Die Hauptachsen seien so sortiert, dass $I_a<I_b<I_c$ gilt, alle drei Trägheitsmomente also verschieden sind. (Sind zwei gleich, ist der Körper ein symmetrischer Kreisel, und die Unterscheidung „mittlere Achse“ entfällt.) Die Eulerschen Gleichungen im körperfesten Hauptachsensystem lauten dann

$$
\begin{align*}
  I_a\,\dot\omega_a &= (I_b-I_c)\,\omega_b\,\omega_c,\\
  I_b\,\dot\omega_b &= (I_c-I_a)\,\omega_c\,\omega_a,\\
  I_c\,\dot\omega_c &= (I_a-I_b)\,\omega_a\,\omega_b.
\end{align*}
$$

Das sind drei gekoppelte, nichtlineare Gleichungen für die drei Komponenten von $\boldsymbol{\omega}$. Man kann sie nicht einfach lösen. Der Trick ist, sie für *kleine Störungen* zu vereinfachen.

<a id="sec-hilfsgroessen-lern"></a>

#### Die Hilfsgrößen $A$, $B$, $C$

Der Dozent teilt jede Gleichung durch das Trägheitsmoment auf der linken Seite und führt Abkürzungen ein (Abbildung [11](#abb-hilfsgroessen)).

<figure id="abb-hilfsgroessen">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_hilfsgroessen.jpg" alt="Tafel mit den Abkürzungen , , im Rahmen. , , sind Zahlen, keine Achsen. Eigene Aufnahme in der Vorlesung." style="width:85%" loading="lazy" />

<figcaption>

Abbildung 11: Tafel mit den Abkürzungen $A$, $B$, $C$ im Rahmen. $A$, $B$, $C$ sind Zahlen, keine Achsen. *Eigene Aufnahme in der Vorlesung.*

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
> Dabei sind $I_a<I_b<I_c$ die Hauptträgheitsmomente ($\mathrm{kg\,m^2}$). $A$, $B$ und $C$ sind dimensionslos. Mit ihnen lauten die Eulerschen Gleichungen für $\boldsymbol{M}=\boldsymbol{0}$
>
> $$
> \dot\omega_a=A\,\omega_b\,\omega_c,\qquad
>   \dot\omega_b=-B\,\omega_a\,\omega_c,\qquad
>   \dot\omega_c=C\,\omega_a\,\omega_b.
> $$
>
>
> **Herkunft der Hervorhebung:** D: Die Definitionen stehen an der Tafel in einem Rahmen (Abbildung [11](#abb-hilfsgroessen)). M: Die Rahmen habe ich nicht übernommen, die Mitschrift enthält nur die Aufgabe, sie aus dem Foto zu ergänzen. Die Herkunft ist deshalb nur der Dozent.

**Warum alle drei $\le0$ sind.** Wegen $I_a<I_b<I_c$ ist $I_b-I_c<0$, $I_a-I_c<0$ und $I_a-I_b<0$. Nenner sind positiv. Also sind $A$, $B$, $C$ negativ. Daraus folgen die drei Produkte $AB\ge0$, $BC\ge0$ und $AC\ge0$. Genau diese Vorzeichen entscheiden über stabil oder instabil.

**Wie man die Gleichungen aus den Eulerschen bekommt (Beispiel für $\dot\omega_b$).** Aus $I_b\dot\omega_b=(I_c-I_a)\omega_c\omega_a$ folgt $\dot\omega_b=\dfrac{I_c-I_a}{I_b}\,\omega_a\omega_c=-\dfrac{I_a-I_c}{I_b}\,\omega_a\omega_c=-B\,\omega_a\omega_c$. Das Minuszeichen kommt daher, dass $B$ als $(I_a-I_c)/I_b$ definiert ist.

### 4.3 Was bedeutet „nahezu gleich“?

In jedem Fall betrachtet man eine Drehung, die *nahezu* um eine Hauptachse erfolgt. Das heißt: Die Komponente der Winkelgeschwindigkeit entlang dieser Achse ist groß, die beiden anderen Komponenten sind *klein* gegen sie. Zum Beispiel $\left|\omega_b\right|,\left|\omega_c\right|\ll\left|\omega_a\right|$ in Fall 1. Die kleinen Komponenten sind die *Störung*. Der Dozent schreibt dafür „$\omega_b,\omega_c\approx0$“.

Wichtig ist, was daraus folgt: Ein Produkt zweier kleiner Größen ist noch viel kleiner, zum Beispiel $\omega_b\omega_c\approx0$. Man darf es weglassen. Die Gleichungen werden dadurch *linear* und lösbar. Man fragt dann: Bleiben die Störungen klein (stabil) oder wachsen sie (instabil)?

<a id="sec-lern-fall1"></a>

### 4.4 Fall 1: Drehung nahe der $a$-Achse (kleinstes Trägheitsmoment)

**Schritt 1.** Es ist $\omega_b,\omega_c\approx0$. Dann ist $\dot\omega_a=A\omega_b\omega_c\approx0$, also $\omega_a\approx\text{const}$ <span class="zeit">[Aufn. 0:40]</span>. Die Hauptkomponente ändert sich nicht.

**Schritt 2.** Man leitet die zweite Gleichung nach der Zeit ab und setzt die dritte ein:

$$
\ddot\omega_b=-B\,\omega_a\,\dot\omega_c=-B\,\omega_a\,(C\,\omega_a\,\omega_b)=-B\,C\,\omega_a^{2}\,\omega_b.
$$

**Schritt 3.** Umgestellt:

$$
\ddot\omega_b+B\,C\,\omega_a^{2}\,\omega_b=0.
$$

Wegen $BC\ge0$ ist der Faktor vor $\omega_b$ positiv. Das ist die Gleichung einer *harmonischen Schwingung* <span class="zeit">[Aufn. 0:41]</span>.

**Schritt 4.** Ihre Lösung ist

$$
\omega_b(t)=\alpha\,\sin\!\bigl(\sqrt{BC}\;\omega_a\,t\bigr).
$$

Die Kreisfrequenz ist $\sqrt{BC}\,\left|\omega_a\right|$ (der Dozent nimmt $\omega_a>0$ an), und $\omega_b$ schwankt zwischen $+\alpha$ und $-\alpha$. Für $\omega_c$ gilt Entsprechendes. Die Störung bleibt klein: **stabil** <span class="zeit">[Aufn. 0:43]</span>. (Allgemein steht in der Lösung noch eine Phase, $\sin(\sqrt{BC}\,\omega_a t+\varphi)$.)

<figure id="abb-fall1">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_fall1.jpg" alt="Tafel zu Fall 1: , , „entsprechendes Ergebnis für “, „stabiles Verhalten“. Der Anfang der ersten Zeile ist am Bildrand abgeschnitten. Eigene Aufnahme " style="width:95%" loading="lazy" />

<figcaption>

Abbildung 12: Tafel zu Fall 1: $\omega_a=\text{const}$, $\omega_b(t)=\alpha\sin(\sqrt{BC}\,\omega_a t)$, „entsprechendes Ergebnis für $\omega_c$“, „stabiles Verhalten“. Der Anfang der ersten Zeile ist am Bildrand abgeschnitten. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

<a id="sec-lern-fall2"></a>

### 4.5 Fall 2: Drehung nahe der $b$-Achse (mittleres Trägheitsmoment)

**Schritt 1.** Jetzt gilt $\omega_a,\omega_c\approx0$ und $\omega_b\approx\text{const}$, denn $\dot\omega_b=-B\omega_a\omega_c\approx0$ <span class="zeit">[Aufn. 0:45]</span>.

**Schritt 2.** Man leitet die *erste* Gleichung ab und setzt die dritte ein:

$$
\ddot\omega_a=A\,\omega_b\,\dot\omega_c=A\,\omega_b\,(C\,\omega_a\,\omega_b)=A\,C\,\omega_b^{2}\,\omega_a.
$$

**Schritt 3.** Umgestellt:

$$
\ddot\omega_a-A\,C\,\omega_b^{2}\,\omega_a=0.
$$

Das ist der entscheidende Unterschied: Hier steht ein *Minus*. Der Dozent sagte: „Hier kommt ein Minus, vorhin stand ein Plus“ <span class="zeit">[Aufn. 0:46]</span>. Wegen $AC\ge0$ ist der Faktor $AC\,\omega_b^2$ positiv, und die Gleichung hat keine Schwingungslösung.

**Schritt 4.** Die Lösung ist eine Exponentialfunktion:

$$
\omega_a(t)=\alpha\,\exp\!\bigl(\sqrt{AC}\;\omega_b\,t\bigr).
$$

Die Störung wächst exponentiell, die Drehung um die $b$-Achse ist **instabil** <span class="zeit">[Aufn. 0:47]</span>. Die Wachstumsrate ist $\lambda=\sqrt{AC}\,\left|\omega_b\right|$ (der Dozent nimmt $\omega_b>0$ an). (Die vollständige Lösung ist $\alpha_1e^{\lambda t}+\alpha_2e^{-\lambda t}$. Beginnt man mit $\omega_c(0)=0$, ist $\omega_a(t)=\omega_a(0)\cosh(\lambda t)$. Der wachsende Anteil bestimmt nach kurzer Zeit das Verhalten.)

<figure id="abb-fall2">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_fall2.jpg" alt="Tafel zu Fall 2: mit „“ unter , . Eigene Aufnahme in der Vorlesung." style="width:95%" loading="lazy" />

<figcaption>

Abbildung 13: Tafel zu Fall 2: $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$ mit „$\geq 0$“ unter $AC\,\omega_b^2$, $\omega_a=\alpha\exp(\sqrt{AC}\,\omega_b t)$. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

### 4.6 Fall 3: Drehung nahe der $c$-Achse (größtes Trägheitsmoment)

Der Dozent sagte, man rechne ganz entsprechend wie in Fall 1 <span class="zeit">[Aufn. 0:48]</span>. Die Rechnung stand nicht an der Tafel. Hier ist sie:

**Schritt 1.** $\omega_a,\omega_b\approx0$, $\omega_c\approx\text{const}$, denn $\dot\omega_c=C\omega_a\omega_b\approx0$.

**Schritt 2.** Ableiten der ersten Gleichung und Einsetzen der zweiten:

$$
\ddot\omega_a=A\,\omega_c\,\dot\omega_b=A\,\omega_c\,(-B\,\omega_a\,\omega_c)=-A\,B\,\omega_c^{2}\,\omega_a.
$$

**Schritt 3.** Umgestellt: $\ddot\omega_a+A\,B\,\omega_c^{2}\,\omega_a=0$. Wegen $AB\ge0$ ist das eine harmonische Schwingung mit der Kreisfrequenz $\sqrt{AB}\,\left|\omega_c\right|$. Die Drehung um die $c$-Achse ist stabil.

### 4.7 Zusammenfassung und Merkregel

> [!MERKE] Merke (eigene Empfehlung)
> Das Stabilitätsergebnis der Vorlesung. Der Dozent hat es nicht ausdrücklich als wichtig oder prüfungsrelevant bezeichnet, deshalb steht es in Blau:
>
>
> | Drehung nahe der Achse mit | Gleichung der Störung | Vorzeichen | Verhalten |
> |:---|:--:|:--:|:--:|
> | $I_a$ (kleinstes) | $\ddot\omega_b+BC\,\omega_a^2\,\omega_b=0$ | $+$ | stabil (Schwingung) |
> | $I_b$ (mittleres) | $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$ | $-$ | **instabil** (Exponentialfunktion) |
> | $I_c$ (größtes) | $\ddot\omega_a+AB\,\omega_c^2\,\omega_a=0$ | $+$ | stabil (Schwingung) |
>
>
> **Merkregel:** Stabil ist die Drehung um die Achse mit dem kleinsten oder dem größten Trägheitsmoment. Instabil ist die um die Achse dazwischen.

### 4.8 Was passiert danach? Korrektur zur Tafel

An der Tafel steht zum Fall 2: „d. h. rasche Einstellung einer Drehung um die $a$-Achse“, und der Dozent sagte, der Körper neige dazu, in die Achse des kleinsten Trägheitsmoments hinüberzugehen <span class="zeit">[Aufn. 0:47]</span>. Die Rechnung zeigt aber nur, dass die kleine Störung *zunächst* exponentiell wächst. Was danach geschieht, steht nicht in der linearisierten Rechnung.

> [!ACHTUNG] Vorsicht
> **Korrektur.** Für einen idealen Körper ohne Reibung bleiben der Drehimpuls $\boldsymbol{L}$ und die Rotationsenergie erhalten. Die Drehung *stellt sich nicht dauerhaft auf die $a$-Achse ein*. Ich habe die Eulerschen Gleichungen mit $I_a=1$, $I_b=2$, $I_c=3$, $\omega_b=1\,\mathrm{s^{-1}}$ und $\omega_a(0)=10^{-3}\,\mathrm{s^{-1}}$ numerisch über $60\,\mathrm{s}$ integriert: Der Anteil $\omega_a^2/\omega^2$ wächst bis höchstens $0{,}75$ und fällt wieder auf $10^{-6}$ zurück. Das Vorzeichen von $\omega_b$ wechselt, der Körper schlägt periodisch um. Das ist das typische Verhalten für Anfangsbedingungen nahe der $b$-Achse, nicht das einzig mögliche: Exakt auf der $b$-Achse und ohne Störung bleibt die Drehung bestehen, und Anfangsbedingungen nahe der $a$- oder $c$-Achse geben nur kleine Schwingungen.
>
> Bei einem *realen* Körper mit Energieverlusten (Reibung, Verformung) ist es anders. Bei festem Betrag des Drehimpulses ist die Energie
>
> $$
> E=\frac{L_a^2}{2I_a}+\frac{L_b^2}{2I_b}+\frac{L_c^2}{2I_c}\;\ge\;\frac{L^2}{2I_c},
> $$
>
> und das Minimum gehört zur Drehung um die Achse mit dem *größten* Trägheitsmoment. Verliert der Körper bei *erhaltenem Gesamtdrehimpuls* Energie (innere Dissipation, kein äußeres Drehmoment), strebt die Drehung deshalb gegen die $c$-Achse und nicht gegen die $a$-Achse (eigene Herleitung).

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Zahlen zur Kontrolle.** Ich habe die Eulerschen Gleichungen für $M=0$ mit $I_a=1$, $I_b=2$, $I_c=3$ numerisch integriert. Daraus ergeben sich $A=B=-1$ und $C=-1/3$.
>
> - Fall 1 mit $\omega_a=10\,\mathrm{s^{-1}}$: Die gemessene Kreisfrequenz von $\omega_b$ ist $5{,}7735\,\mathrm{s^{-1}}$, die Formel $\sqrt{BC}\,\omega_a$ gibt $5{,}7735\,\mathrm{s^{-1}}$.
>
> - Fall 2 mit $\omega_b=10\,\mathrm{s^{-1}}$ und $\omega_a(0)=10^{-6}\,\mathrm{s^{-1}}$: Nach $1\,\mathrm{s}$ ist $\omega_a$ um den Faktor $160{,}83$ gewachsen. $\cosh(\sqrt{AC}\,\omega_b t)$ gibt ebenfalls $160{,}83$.
>
> - Fall 3: Die Störungen bleiben auf $10^{-3}\,\mathrm{s^{-1}}$ beschränkt.
>
> - Kontrolle der Erhaltungsgrößen: In der Rechnung im körperfesten System habe ich $L^2=L_a^2+L_b^2+L_c^2$ und die Rotationsenergie geprüft, beide sind auf 14 Stellen konstant. $L^2$ ist das Quadrat des Betrags und im Inertialsystem derselbe Wert. Den Vektor $\boldsymbol{L}$ im Inertialsystem habe ich nicht berechnet.
>
> In der Literatur heißt die Aussage über die instabile mittlere Achse auch *intermediate axis theorem* oder Dschanibekow-Effekt.

> [!VERTIEFUNG] Freiwillige Vertiefung: Warum die mittlere Achse? Eine Anschauung über Energie und Drehimpuls
> Im körperfesten System sind zwei Größen erhalten: der Betrag des Drehimpulses ($L_a^2+L_b^2+L_c^2=L^2$, eine Kugel) und die Energie ($\sum L_i^2/2I_i=E$, ein Ellipsoid). Jede Bewegung des Vektors $\boldsymbol{L}$ liegt auf der Schnittkurve von Kugel und Ellipsoid. Nahe der Achse mit dem kleinsten oder größten Trägheitsmoment sind diese Schnittkurven kleine geschlossene Kurven um die Achse: Die Drehung bleibt in der Nähe. Nahe der mittleren Achse kreuzen sich die Schnittkurven (ein Sattelpunkt), und kleine Abweichungen laufen weit weg. Das ist die geometrische Entsprechung der Vorzeichen $+$ und $-$ in den drei Gleichungen oben. Weil diese Schnittkurven die ganze nichtlineare Bewegung beschreiben, folgt die Stabilität der Drehung um die Achse mit kleinstem oder größtem Trägheitsmoment auch ohne Linearisierung, und die Instabilität der mittleren Achse ebenso. Ich habe diese Anschauung nicht in der Vorlesung gesehen und nicht als Skizze ausgearbeitet, sie ist Standardstoff der Mechanik.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): der Quader aus Aufgabe 2 der Langfassung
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

> [!ACHTUNG] Vorsicht
> - Die *mittlere Achse* ist die mit dem *mittleren Trägheitsmoment*, nicht notwendig die mit der mittleren Kantenlänge. Bei einem Quader fällt beides zusammen, bei anderen Körpern nicht unbedingt.
>
> - $A$, $B$, $C$ sind keine Achsen und keine Trägheitsmomente, sondern dimensionslose Zahlen.
>
> - Die Rechnung gilt für *kleine* Störungen. Wie die Bewegung danach weitergeht, sagt sie nicht.
>
> - Die Stabilität der Achsen mit kleinstem und größtem Trägheitsmoment gilt nicht nur in der Linearisierung, sondern auch für die vollständige nichtlineare Dynamik. Sie folgt aus den Erhaltungsgrößen (siehe die Vertiefung). Eine Schwingung heißt hier „stabil“, weil die Abweichung klein bleibt.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Welche der drei Hauptachsen ist instabil, und woran sieht man das in der Gleichung? (b) Warum sind $A$, $B$, $C$ alle kleiner oder gleich null? (c) Was bedeutet „nahezu gleich $b$-Achse“? (d) Stellt sich ein idealer Körper nach dem Umkippen auf die $a$-Achse ein?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die mittlere ($b$-Achse). Die Gleichung der Störung hat ein Minus, $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$, die Lösung ist eine Exponentialfunktion. Bei den anderen steht ein Plus, die Lösung ist eine Schwingung. (b) Weil $I_a<I_b<I_c$: In jedem Zähler wird von einem kleineren Trägheitsmoment ein größeres abgezogen, die Differenz ist negativ, und die Nenner sind positiv. (c) Die Komponente entlang der $b$-Achse ist groß, die beiden anderen sind klein gegen sie. (d) Nein. Der ideale Körper schlägt periodisch um. Nur bei Energieverlust strebt er gegen die $c$-Achse.

<a id="sec-zwang"></a>

## 5 Kreisel unter Zwang und Kreiselkompass

### 5.1 Anschaulich: Ein Kreisel, der sich nach Norden dreht

Bisher war die Achse des Kreisels frei. Jetzt *fesselt* man ihn: Der Kreisel kann sich um eine Achse $B$ drehen, aber diese Achse selbst ist an eine drehende Plattform gebunden, die um die Achse $C$ dreht (Folie 86, Abbildung [14](#abb-folie86)). Das ist der **Kreisel unter Zwang** oder **gefesselte Kreisel** <span class="zeit">[Aufn. 0:50]</span>. Der Dozent sagte, was der Kreisel nicht kann: die Achse $B$ verlassen <span class="zeit">[Aufn. 0:50]</span>.

<figure id="abb-folie86">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_kreisel_unter_zwang.jpg" alt="Ausschnitt aus Folie 86: Kreisel unter Zwang. Rechts: „Figurenachse steht senkrecht zur drehbaren Achse , die wiederum einen festen Winkel mit der Dre" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 14: Ausschnitt aus Folie 86: Kreisel unter Zwang. Rechts: „Figurenachse $A$ steht senkrecht zur drehbaren Achse $B$, die wiederum einen festen Winkel mit der Drehachse $C$ einschließt.“ *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

Die Beobachtung: Dreht sich die Plattform, stellt sich die Drehachse des Kreisels so ein, dass sie auf die Drehachse der Plattform zukommt. Erst dann hört diese Drehbewegung des Kreisels auf <span class="zeit">[Aufn. 0:51]</span>. Stellt man sich auf der Drehachse des Kreisels einen roten Punkt vor, zeigt der rote Punkt immer zur Drehachse der Plattform. Auf der Erde bedeutet das: Der rote Punkt zeigt zum geographischen Nordpol. Man hat einen Kompass gebaut, den **Kreiselkompass** <span class="zeit">[Aufn. 0:52]</span>.

### 5.2 Mathematisch: Warum dreht sich der Kreisel?

Die Tafelskizzen (Abbildung [15](#abb-aufsicht)) zeigen die Erklärung in zwei Ansichten.

<figure id="abb-aufsicht">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/tafel_aufsicht_seitenansicht.jpg" alt="Tafel: Aufsicht (oben) und Seitenansicht (unten). Oben: zeigt aus der Zeichenebene heraus, wird zu , . Unten: wird zerlegt in und , „ bewirkt die Dreh" style="width:95%" loading="lazy" />

<figcaption>

Abbildung 15: Tafel: Aufsicht (oben) und Seitenansicht (unten). Oben: $\boldsymbol{\omega}$ zeigt aus der Zeichenebene heraus, $\boldsymbol{L}$ wird zu $\boldsymbol{L}'$, $\Delta\boldsymbol{L}=\boldsymbol{L}'-\boldsymbol{L}\uparrow\uparrow\boldsymbol{M}$. Unten: $\boldsymbol{M}$ wird zerlegt in $\boldsymbol{M}_\parallel$ und $\boldsymbol{M}_\perp$, „$\boldsymbol{M}_\parallel$ bewirkt die Drehung um die $B$-Achse“. Rechts: Endkonfiguration, „$\boldsymbol{\omega}$, $\boldsymbol{L}$ und $B$-Achse komplanar“. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

**Schritt 1 (Aufsicht).** Man blickt von oben auf die Drehachse. Der Daumen der rechten Hand zeigt in Richtung des Drehimpulses $\boldsymbol{L}$ des rotierenden Kreisels <span class="zeit">[Aufn. 0:56]</span>. Weil der gefesselte Kreisel seine Drehimpulsachse dreht, entsteht ein neues $\boldsymbol{L}'$. Die Differenz $\Delta\boldsymbol{L}=\boldsymbol{L}'-\boldsymbol{L}$ zeigt, wenn sie klein genug ist, in Richtung des Drehmoments, das dafür nötig ist <span class="zeit">[Aufn. 0:57]</span>. Das ist wieder $\mathrm{d}\boldsymbol{L}=\boldsymbol{M}\,\mathrm{d}t$.

**Schritt 2 (Seitenansicht).** $C$ ist die Drehachse der Plattform ($\boldsymbol{\omega}$ zeigt entlang $C$), $B$ die Achse des gefesselten Kreisels <span class="zeit">[Aufn. 0:58]</span>. Das Drehmoment hat eine Komponente $\boldsymbol{M}_\parallel$ parallel zur $B$-Achse und eine $\boldsymbol{M}_\perp$ senkrecht dazu. Man zerlegt es mit einem Parallelogramm <span class="zeit">[Aufn. 0:59]</span>.

**Schritt 3 (Wirkung).** Nur $\boldsymbol{M}_\parallel$ kann den Kreisel um die $B$-Achse drehen, denn um die $B$-Achse ist er beweglich. $\boldsymbol{M}_\perp$ nimmt die Lagerung der Achse $B$ auf. Deshalb „bewirkt $\boldsymbol{M}_\parallel$ die Drehung um die $B$-Achse“ <span class="zeit">[Aufn. 1:00]</span>.

**Schritt 4 (Endlage).** Die Drehung hört auf, wenn $\boldsymbol{\omega}$, $\boldsymbol{L}$ und die $B$-Achse in einer Ebene liegen („komplanar“). Dann gibt es kein Drehmoment mehr, das ihn weiterdreht, und der Kreisel ist „eingestellt“ <span class="zeit">[Aufn. 1:01]</span>.

> [!UNSICHER] Noch nicht sicher
> Die Aufnahme ist bei <span class="zeit">[Aufn. 0:56]</span> bis <span class="zeit">[Aufn. 1:01]</span> stark verstümmelt. Die Achsenbezeichnungen und die Zuordnung der Pfeile habe ich aus dem Tafelfoto und der Folie 86 abgelesen. Dass $\boldsymbol{M}_\perp$ von der Lagerung der Achse $B$ aufgenommen wird (Schritt 3), ist meine Ergänzung nach dem üblichen Argument für Zwangsachsen und stand so nicht in der Aufnahme. Die Aussage „Endkonfiguration: $\boldsymbol{\omega}$, $\boldsymbol{L}$ und $B$-Achse komplanar“ steht an der Tafel. Warum das die Gleichgewichtslage ist, hat der Dozent nur knapp begründet. In der Literatur wird die Einstellung oft als „Tendenz zur gleichsinnigen Parallelstellung der Drehachsen“ beschrieben. Das habe ich nicht gegen ein Lehrbuch geprüft und deshalb nicht als Aussage der Vorlesung übernommen.

### 5.3 Der Kreiselkompass auf der rotierenden Erde

Folie 87 zeigt den Blick auf den Südpol und drei Stellungen $I$, $II$, $III$ eines Kreiselkompasses auf dem Äquator (Abbildung [16](#abb-folie87)) <span class="zeit">[Aufn. 1:01]</span>.

<figure id="abb-folie87">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_kreiselkompass.jpg" alt="Folie 87: Kreiselkompass auf der rotierenden Erde, Stellungen , , . Eigene Aufnahme in der Vorlesung." style="width:85%" loading="lazy" />

<figcaption>

Abbildung 16: Folie 87: Kreiselkompass auf der rotierenden Erde, Stellungen $I$, $II$, $III$. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

- **Stellung $I$:** Der Kreiselkompass ist kardanisch aufgehängt aufgebaut <span class="zeit">[Aufn. 1:02]</span>.

- **Stellung $II$:** Die Erde dreht sich, und mit ihr der Kompass. Diese Stellung „gibt es eigentlich gar nicht“, sie dient zum Verständnis: Bliebe die Drehimpulsachse im Raum konstant, wäre der Kompass nicht mehr drehmomentfrei aufgehängt. Es würde ein Drehmoment erzeugt <span class="zeit">[Aufn. 1:02]</span>. Es dreht die Achse, wie man mit der rechten Handregel sieht, in Richtung des geographischen Nordpols <span class="zeit">[Aufn. 1:03]</span>.

- **Stellung $III$:** Das ist die wahre Lage. Der Kompass hat sich zum Nordpol eingestellt <span class="zeit">[Aufn. 1:03]</span>.

Der Kreiselkompass ist also ein gefesselter Kreisel: fest um die Achse $B$, drehbar um diese Achse, und das Ganze auf der drehbaren Erde <span class="zeit">[Aufn. 1:03]</span>.

> [!UNSICHER] Noch nicht sicher
> Die Aufnahme zwischen <span class="zeit">[Aufn. 1:04]</span> und <span class="zeit">[Aufn. 1:07]</span> besteht überwiegend aus einzelnen Wörtern. Was genau auf der Plattform beobachtet wurde, kann ich daraus nicht rekonstruieren. Ich beschreibe es deshalb nicht.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Idealisierter Plattformversuch und technischer Kreiselkompass.** Der gefesselte Kreisel auf der drehenden Plattform ist eine Idealisierung: Seine Achse stellt sich auf die Drehachse der Plattform ein. Ein technischer Kreiselkompass auf der Erde ist komplizierter. Er benötigt eine geeignete Kopplung an die lokale Vertikale (also an die Schwerkraft) und eine Dämpfung. Ohne Dämpfung würde die Achse um die Nordrichtung *schwingen* und sich nicht einstellen. Er stellt sich außerdem in die *horizontale* Nordrichtung ein (Meridianrichtung). „Geographisch Nord“ meint diese Richtung. Außerhalb des Äquators ist sie nicht dieselbe wie die räumliche Richtung der Erdachse, die um den Breitengrad gegen die Horizontale geneigt ist. Die Vorlesung nannte keinen dieser Punkte, und ich habe sie nicht gegen ein Lehrbuch geprüft.

### 5.4 Typische Fehler

> [!ACHTUNG] Vorsicht
> - Ein Kreiselkompass zeigt *geographisch* Nord (die Meridianrichtung), nicht magnetisch Nord. Die Vorlesung idealisiert das als Richtung der Erdachse. Außerhalb des Äquators ist die horizontale Nordrichtung nicht dieselbe Richtung wie die Erdachse.
>
> - Der Zwang ist die feste Achse $B$, nicht die Schwerkraft.
>
> - Im betrachteten Plattformversuch kommt das Drehmoment aus der Lagerung (Zwangskraft), nicht aus der Schwerkraft. Ein technischer Kreiselkompass nutzt zusätzlich die Schwerkraft (siehe die Ergänzung).

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Was heißt „unter Zwang“? (b) Wohin zeigt die Kreiselachse eines Kreiselkompasses nach dem Einstellen? (c) Welche Komponente von $\boldsymbol{M}$ dreht den Kreisel, und um welche Achse?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Der Kreisel kann sich nur um die Achse $B$ drehen, deren Lage an die drehende Plattform gebunden ist. (b) Zur Drehachse der Plattform. Auf der Erde ist das in der idealisierten Darstellung der Vorlesung der geographische Norden (Erdachse), ein technischer Kompass zeigt die horizontale Nordrichtung (Meridian). (c) Die Komponente $\boldsymbol{M}_\parallel$ parallel zur $B$-Achse dreht den Kreisel um die $B$-Achse.

<a id="sec-erde"></a>

## 6 Die Erde als symmetrischer Kreisel

### 6.1 Anschaulich: Ein Kreisel, der 25 850 Jahre für einen Umlauf braucht

Die Erde dreht sich um ihre Achse, sie ist also ein Kreisel. Sie ist aber keine perfekte Kugel, sondern hat einen **Äquatorwulst** <span class="zeit">[Aufn. 1:07]</span>. Die Folie nennt (Abbildung [17](#abb-erde)): Poldurchmesser $12\,713\,\mathrm{km}$, Äquatordurchmesser $12\,756\,\mathrm{km}$, Winkel zwischen Erdachse und Ekliptik $66{,}5^\circ$ (die Skizze zeigt $23{,}5^\circ$ zwischen Äquator und Ekliptikebene), Präzession der Erdachse, Platonisches Jahr, $25\,850$ Jahre.

<figure id="abb-erde">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_erde.jpg" alt="Folie zu 5.5: Die Erde als symmetrischer Kreisel. Präzessionskegel, Äquatorwulst, Ekliptikebene und Zahlenangaben. Eigene Aufnahme in der Vorlesung." style="width:85%" loading="lazy" />

<figcaption>

Abbildung 17: Folie zu 5.5: Die Erde als symmetrischer Kreisel. Präzessionskegel, Äquatorwulst, Ekliptikebene und Zahlenangaben. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

Der Äquatorwulst ist gegen die Ekliptik geneigt. Die Sonne zieht stärker am sonnenzugewandten Teil des Wulstes als am abgewandten (Kräfte $F_Z>F_A$). Das erzeugt ein Drehmoment, das die Erdachse kippen will <span class="zeit">[Aufn. 1:08]</span>. Die Folie nennt „Richtung Mond bzw. Sonne“: Auch der *Mond* übt ein solches Drehmoment aus, und er liefert den größeren Anteil an der lunisolaren Präzession. Nach Williams (1994, Tabelle 3) tragen die Beiträge erster Ordnung $34{,}46''$ pro Jahr (Mond) und $15{,}95''$ pro Jahr (Sonne) bei, der Mond also etwa das $2{,}2$-fache der Sonne (etwa $68\,\%$ zu $32\,\%$). Weitere, kleinere Korrekturterme kommen hinzu. Williams nennt die Präzession insgesamt „retrograd“ (rückläufig) mit etwa $50''$ pro Jahr, „roughly 1/3 due to the Sun and 2/3 from the Moon“. Die Erde dreht sich, und ein gekippter Kreisel weicht senkrecht aus (Abschnitt [3](#sec-praezession)). Die Erdachse beschreibt also einen **Präzessionskegel**. Die Periode ist das Platonische Jahr, deshalb merkt man im Alltag nichts davon <span class="zeit">[Aufn. 1:09]</span>.

<figure id="abb-erdkegel">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/lernskript-05.svg" alt="Der Präzessionskegel der Erdachse (eigene Skizze, nicht maßstäblich). Die Erdachse ist um gegen den Pol der Ekliptik geneigt und läuft auf einem Kegel" loading="lazy" />

<figcaption>

Abbildung 18: Der Präzessionskegel der Erdachse (eigene Skizze, nicht maßstäblich). Die Erdachse ist um $23{,}5^\circ$ gegen den Pol der Ekliptik geneigt und läuft auf einem Kegel um ihn. Ursache ist das Drehmoment von Sonne und Mond auf den Äquatorwulst. Die Präzession ist rückläufig (retrograd), der Pfeil zeigt diesen Umlaufsinn von oben gesehen im Uhrzeigersinn.

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Äquatorwulst und Präzession**
>
> Die Präzession der Erdachse setzt voraus, dass die Erde einen **Äquatorwulst** hat. Bei einer idealen Kugelgestalt gibt es zu jedem Kräftepaar ein symmetrisch äquivalentes Paar mit entgegengesetztem Drehmoment. Die Drehmomente heben sich auf, und die Präzession würde nicht stattfinden.
>
> **Herkunft der Hervorhebung:** D: ausdrückliche Aussage <span class="zeit">[Aufn. 1:10]</span>, „Wichtig ist, dass die Erde wirklich einen Wulst hat“, danach die Begründung für die ideale Kugel <span class="zeit">[Aufn. 1:11]</span>. Das Transkript ist an dieser Stelle teilweise verstümmelt. M: keine Markierung in der Mitschrift.

> [!UNSICHER] Noch nicht sicher
> Das Transkript nennt als Platonisches Jahr „5850 Jahre“ und als Neigung „einundzwanzig Grad“. Das sind Erkennungsfehler: Die Folie sagt $25\,850$ Jahre und $23{,}5^\circ$.

### 6.2 Die Sternbilder

Weil die Erdachse einen Kegel beschreibt, zeigt sie zu verschiedenen Zeiten auf verschiedene Sterne. Die Folie 90 zeigt die Bahn der Erdachsenspitze als Kreis um den ekliptischen Pol mit den Jahren $-4500$, $1950$ (Polarstern), $8400$ und $14\,850$ n. Chr. (Sternbild Leier) <span class="zeit">[Aufn. 1:10]</span>. Der Dozent sagte, dass dann der Polarstern nicht mehr die Drehachse der Erde anzeigt <span class="zeit">[Aufn. 1:10]</span>.

### 6.3 Jahreszeiten: Das Drehmoment ist nicht konstant

Die Folie 91 (Abbildung [19](#abb-drehmoment)) zeigt: An den **Äquinoktialpunkten** (21. März, 23. September) ist das von der Sonne ausgeübte Drehmoment auf die Erdachse null. An den **Solstitialpunkten** (21. Juni, 22. Dezember) ist die Achse geneigt, und es gibt ein endliches Drehmoment <span class="zeit">[Aufn. 1:11]</span>. Das Drehmoment ist also während der Bewegung keine Konstante <span class="zeit">[Aufn. 1:12]</span>.

<figure id="abb-drehmoment">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_drehmoment_sonne.jpg" alt="Folie 91: Das von der Sonne bewirkte Drehmoment bleibt bei der Bewegung der Erde um die Sonne nicht konstant. Eigene Aufnahme in der Vorlesung." style="width:85%" loading="lazy" />

<figcaption>

Abbildung 19: Folie 91: Das von der Sonne bewirkte Drehmoment bleibt bei der Bewegung der Erde um die Sonne nicht konstant. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Für eine *gleichförmige* Präzession braucht die einfache Formel ein konstantes oder geeignet gemitteltes wirksames Drehmoment. Für die Erde ist das ein über das Jahr (und die Mondbahn) gemitteltes Drehmoment. Bei der Mittelung muss die Geometrie berücksichtigt werden, zum Beispiel die Neigung der Erdachse gegen die Ekliptik. Das hat der Dozent nicht gesagt, es folgt aber aus seiner Bemerkung, dass das Drehmoment nicht konstant ist.

### 6.4 Nutation der Erdachse

Die Erdachse macht neben der Präzession auch eine **Nutationsbewegung** <span class="zeit">[Aufn. 1:12]</span>. Der Dozent sagte, ihre Periode sei wesentlich kleiner, unter einem Jahr, und verglich es mit dem angestoßenen Kreisel <span class="zeit">[Aufn. 1:12]</span>. Weitere Planeten und der Mond sorgen für periodische Störungen <span class="zeit">[Aufn. 1:13]</span>.

> [!UNSICHER] Noch nicht sicher
> Die Aussage „unter einem Jahr“ passt nicht zur Literatur: Der wichtigste Anteil der Nutation der Erdachse hat rund $18{,}6$ Jahre Periode (durch die gegen die Erdbahn geneigte Mondbahn, Amplitude etwa $9{,}2''$ in der Schiefe). Daneben gibt es kürzerperiodische Anteile mit deutlich kleineren Amplituden (Spektrum Lexikon der Geowissenschaften, Stichwort Nutation; auch Williams 1994 nennt die $18{,}6$-jährige Nutation). Ob der Dozent die kurzen Anteile meinte oder sich verkürzt ausdrückte, lässt sich aus der Aufnahme nicht klären.

### 6.5 Zahlen zum Prüfen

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

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Warum präzediert die Erdachse? (b) Würde sie auch bei einer idealen Kugel präzedieren? (c) Warum zeigt die Erdachse im Jahr $14\,850$ n. Chr. nicht mehr zum Polarstern?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die Sonne (und der Mond) üben auf den geneigten Äquatorwulst ein Drehmoment aus, die rotierende Erde weicht wie ein schwerer Kreisel senkrecht aus. (b) Nein, bei einer idealen Kugel heben sich die Drehmomente auf, es braucht den Äquatorwulst. (c) Weil die Erdachse einen Kegel beschreibt (Platonisches Jahr, $25\,850$ Jahre), zeigt sie nach rund der halben Periode (von 1950 bis 14 850 sind es $12\,900$ Jahre) in eine ganz andere Richtung.

<a id="sec-elastizitaet"></a>

## 7 Festkörper und Elastizität

### 7.1 Anschaulich: Ein Festkörper ist ein Gitter aus Federn

Mit Kapitel 6 beginnt der Dozent das Thema Festkörper, Flüssigkeiten und Gase <span class="zeit">[Aufn. 1:13]</span>. Die meisten Festkörper sind kristallin: Die Atome sitzen an wohlbestimmten Orten und sind untereinander gebunden <span class="zeit">[Aufn. 1:15]</span>. Man stellt das gern durch Federn dar, die die Atome verbinden. Ihre Federkonstanten $k_1$, $k_2$, $k_3$ können in den drei Raumrichtungen verschieden sein (Abbildung [20](#abb-federmodell)).

<figure id="abb-federmodell">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_federmodell.jpg" alt="Folie 2 von Kapitel 6: Federmodell des Festkörpers. Eigene Aufnahme in der Vorlesung." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 20: Folie 2 von Kapitel 6: Federmodell des Festkörpers. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

Weil man über Federn schon viel gehört hat, denkt man sofort an das Hookesche Kraftgesetz. Man findet es am Festkörper wieder <span class="zeit">[Aufn. 1:16]</span>. Das ist die Grundidee dieses Abschnitts: Zieht man an einem Stab, dehnt er sich wie eine Feder.

<a id="sec-hooke"></a>

### 7.2 Das Hookesche Gesetz

**Versuch (Gedankenversuch).** Man spannt einen Stab am einen Ende ein und zieht am anderen mit der Kraft $F$. Die Länge ändert sich um $\Delta L$ <span class="zeit">[Aufn. 1:17]</span>. Folie 3 (Abbildung [21](#abb-hooke)) schreibt den Befund als $F=E\,A\,\Delta L/L$ mit $[E]=\mathrm{N/m^2}$.

<figure id="abb-hooke">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/folie_hooke.jpg" alt="Folie 3 von Kapitel 6: Hookesches Gesetz mit der Definition der relativen Dehnung und der gerahmten Formel . Eigene Aufnahme in der Vorlesung." style="width:75%" loading="lazy" />

<figcaption>

Abbildung 21: Folie 3 von Kapitel 6: Hookesches Gesetz mit der Definition der relativen Dehnung und der gerahmten Formel $\sigma=E\cdot\varepsilon$. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

**Definitionen.**

- **Relative Dehnung:** $\varepsilon=\Delta L/L$, dimensionslos.

- **Zugspannung:** $\sigma=F/A$ mit der Kraft $F$, die *senkrecht* auf die Querschnittsfläche $A$ wirkt, Einheit $\mathrm{N/m^2}$ <span class="zeit">[Aufn. 1:18]</span>.

- **Elastizitätsmodul** $E$: der Proportionalitätsfaktor, Einheit $\mathrm{N/m^2}$.

> [!WICHTIG] Besonders wichtig
> **Hookesches Gesetz für die Zugspannung**
>
> $$
> \frac{F}{A}=\sigma=E\cdot\varepsilon=E\,\frac{\Delta L}{L}.
> $$
>
> Dabei ist $F$ die Kraft, die *senkrecht* auf die Fläche $A$ wirkt ($\mathrm{N}$), $A$ die Querschnittsfläche ($\mathrm{m^2}$), $\sigma$ die Zugspannung ($\mathrm{N/m^2}$), $\varepsilon=\Delta L/L$ die relative Dehnung (dimensionslos) und $E$ der Elastizitätsmodul ($\mathrm{N/m^2}$). Das Gesetz gilt nur im Proportionalitätsbereich, für einachsige Spannung im linear-elastischen Bereich.
>
> **Herkunft der Hervorhebung:** D: gerahmte Formel $\sigma=E\cdot\varepsilon$ auf Folie 3 (Abbildung [21](#abb-hooke)). Ausdrücklicher Hinweis in der Aufnahme <span class="zeit">[Aufn. 1:19]</span>, dass man bei dem Quotienten aufpassen müsse, weil die Kraft senkrecht auf der Fläche steht und das bei der Scherung anders ist (Transkript an dieser Stelle teilweise verstümmelt). M: blauer Rahmen um den Quotienten $F/A$ mit Skizze der Fläche $A$ und der senkrechten Kraft $F$.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Verbindung zum Federgesetz.** Aus $F=E\,A\,\Delta L/L$ folgt $F=k\,\Delta L$ mit der Federkonstanten $k=EA/L$. Ein dickerer ($A$ größer) oder kürzerer ($L$ kleiner) Stab ist also eine steifere Feder.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): ein Stahldraht
> Ein Stahldraht ($E=210\,\mathrm{GPa}$, Literaturwert) mit $L=2{,}0\,\mathrm{m}$ und $d=1{,}0\,\mathrm{mm}$ wird mit $F=100\,\mathrm{N}$ belastet. Der Querschnitt ist $A=\pi d^2/4=7{,}85\cdot10^{-7}\,\mathrm{m^2}$. Die Spannung ist $\sigma=F/A=127\,\mathrm{MPa}$, die Dehnung $\varepsilon=\sigma/E=6{,}06\cdot10^{-4}$, die Verlängerung $\Delta L=\varepsilon L=1{,}21\,\mathrm{mm}$.

<figure id="abb-verformungen">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/lernskript-06.svg" alt="Zugspannung mit Querkontraktion, Scherung und Kompression (eigene Skizze, die Verformungen sind stark übertrieben). Bei der Zugspannung steht die Kraf" loading="lazy" />

<figcaption>

Abbildung 22: Zugspannung mit Querkontraktion, Scherung und Kompression (eigene Skizze, die Verformungen sind stark übertrieben). Bei der Zugspannung steht die Kraft senkrecht auf der Querschnittsfläche, bei der Scherung tangential zur Fläche.

</figcaption>

</figure>

### 7.3 Der Proportionalitätsbereich und die Fließgrenze

Das Hookesche Gesetz gilt nur begrenzt <span class="zeit">[Aufn. 1:19]</span>. Es gilt im **Proportionalitätsbereich**: Dort ergibt die Auftragung von $\sigma$ gegen $\varepsilon$ eine Gerade (Abbildung [23](#abb-spannung)), und die Steigung ist $E$. Verlässt man diesen Bereich, dehnt sich der Körper weiter, aber es geschehen Änderungen im Festkörper selbst. Man kommt zur **Fließgrenze** <span class="zeit">[Aufn. 1:20]</span>. Innerhalb des linearen Bereichs sind die Verformungen **elastisch** (der Körper geht in die Ausgangsform zurück), jenseits der Fließgrenze **plastisch** <span class="zeit">[Aufn. 1:20]</span>.

<figure id="abb-spannung">

<img src="/abbildungen/exphy1/2026-12-15-kreisel-stabilitaet-und-elastizitaet/lernskript-07.svg" alt="Schematische Skizze (eigene Zeichnung, nicht die Folie): Zugspannung gegen relative Dehnung." loading="lazy" />

<figcaption>

Abbildung 23: Schematische Skizze (eigene Zeichnung, nicht die Folie): Zugspannung gegen relative Dehnung.

</figcaption>

</figure>

**Drei Grenzen, die man unterscheiden muss.** Die Vorlesung sprach vom Proportionalitätsbereich und von der Fließgrenze <span class="zeit">[Aufn. 1:19]</span>. In der Werkstoffkunde unterscheidet man (Literaturwissen, nicht aus der Vorlesung):

- **Proportionalitätsgrenze:** Bis hier ist $\sigma$ proportional zu $\varepsilon$ (die Kurve ist eine Gerade).

- **Elastizitätsgrenze:** Bis hier geht die Verformung nach Wegnahme der Kraft vollständig zurück. Sie kann etwas über der Proportionalitätsgrenze liegen, denn auch eine leicht gekrümmte Kurve kann noch vollständig elastisch sein.

- **Fließgrenze:** Ab hier bleibt eine merkliche plastische Verformung zurück, das Material „fließt“.

Bei vielen Metallen liegen die drei Grenzen dicht beieinander, bei anderen Materialien deutlich getrennt.

### 7.4 Querkontraktion

Bei den üblichen Materialien geht eine Verlängerung mit einer **Querkontraktion** einher (der Dozent sagte „automatisch“, siehe unten die Ausnahme der auxetischen Materialien). Das sieht man gut an einem Gummibärchen: Zieht man es auseinander, wird es nicht nur länger, sondern auch dünner <span class="zeit">[Aufn. 1:21]</span>. Zur Längenänderung $\Delta L$ gehört eine Änderung $\Delta D$ der Dicke $D$.

Beides verknüpft man über die **Poissonzahl** $\mu$ (dimensionslos):

$$
\mu=-\frac{\Delta D/D}{\Delta L/L}.
$$

Das Minuszeichen sorgt dafür, dass $\mu$ für die üblichen Materialien positiv ist: Wird die Länge größer ($\Delta L/L>0$), nimmt die Dicke ab ($\Delta D/D<0$) <span class="zeit">[Aufn. 1:21]</span>. Es gibt auch Materialien mit negativer Poissonzahl (auxetische Materialien), die beim Dehnen dicker werden. Für einen stabilen isotropen linear-elastischen Körper mit endlichen positiven elastischen Moduln liegt $\mu$ zwischen $-1$ und $\tfrac12$ (Literaturwissen, nicht aus der Vorlesung).

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): der Stahldraht von eben
> Mit $\mu=0{,}3$ ist $\Delta d=-\mu\,\varepsilon\,d=-0{,}3\cdot6{,}06\cdot10^{-4}\cdot1{,}0\,\mathrm{mm}=-1{,}8\cdot10^{-4}\,\mathrm{mm}$. Der Draht wird um $0{,}18\,\mathrm{\mu m}$ dünner.

<a id="sec-kompression"></a>

### 7.5 Kompression

Das **Kompressionsmodul** $K$ ist der Druck, den man auf den Körper ausübt, geteilt durch die relative Volumenänderung <span class="zeit">[Aufn. 1:22]</span>:

$$
K=-\frac{\Delta p}{\Delta V/V}.
$$

$\Delta p$ ist die Druckänderung ($\mathrm{N/m^2}$), $\Delta V/V$ die relative Volumenänderung. Bei Druckerhöhung ist $\Delta V<0$, das Minuszeichen macht $K$ positiv. Die **Kompressibilität** $\kappa=1/K$ ist der Kehrwert <span class="zeit">[Aufn. 1:22]</span>.

> [!WICHTIG] Besonders wichtig
> **Kompressibilität**
>
> $$
> \kappa=\frac{1}{K}=\frac{3}{E}\,(1-2\mu).
> $$
>
> Dabei sind $K$ das Kompressionsmodul, $E$ der Elastizitätsmodul (beide in $\mathrm{N/m^2}$), $\mu$ die Poissonzahl und $\kappa$ die Kompressibilität ($\mathrm{m^2/N}$). Gültig für einen isotropen Körper und kleine Verformungen. Ich habe sie nachgerechnet, sie ist äquivalent zu $K=E/\bigl(3(1-2\mu)\bigr)$.
>
> **Herkunft der Hervorhebung:** M: blauer Rahmen um die Gleichung, daneben die Aufgabe „Bitte Definitionen vervollständigen“. Der Dozent nannte die Beziehungen zwischen den Größen <span class="zeit">[Aufn. 1:24]</span>, hob diese Gleichung aber nicht hervor. Die Herkunft ist also nur meine Mitschrift.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Herleitung von $K=E/(3(1-2\mu))$.** Für einen isotropen Körper gilt in jeder Richtung $\varepsilon_x=\bigl[\sigma_x-\mu(\sigma_y+\sigma_z)\bigr]/E$ und entsprechend für $y$ und $z$. Wirkt allseitig der Druck $p$, ist $\sigma_x=\sigma_y=\sigma_z=-p$, also $\varepsilon_x=\varepsilon_y=\varepsilon_z=-p\,(1-2\mu)/E$. Für kleine Dehnungen ist $\Delta V/V=3\varepsilon_x=-3p\,(1-2\mu)/E$. Damit wird $K=-p/(\Delta V/V)=E/\bigl(3(1-2\mu)\bigr)$ und $\kappa=3(1-2\mu)/E$. Daraus folgt auch, dass $\mu<\tfrac12$ sein muss, damit $K$ positiv ist.

<a id="sec-scherung"></a>

### 7.6 Scherung

Bei der Scherung bleibt die Kraft nicht senkrecht zur Fläche: Man definiert die **Schubspannung** $\tau=F/A$, wobei die Kraft $F$ *tangential* zur Fläche $A$ angreift <span class="zeit">[Aufn. 1:23]</span>. Das ist genau umgekehrt zur Zugspannung. Der **Schubmodul** $G$ ist durch $G=\tau/\alpha$ gegeben, wobei $\alpha$ der **Scherwinkel** ist, der Winkel, um den sich der Körper verformt <span class="zeit">[Aufn. 1:24]</span>.

> [!WICHTIG] Besonders wichtig
> **Scherung (Schubspannung und Schubmodul)**
>
> $$
> \tau=\frac{F}{A},\qquad G\,\alpha=\tau=\frac{F}{A}.
> $$
>
> Dabei ist $F$ die zur Fläche $A$ *tangentiale* Kraft ($\mathrm{N}$), $\tau$ die Schubspannung ($\mathrm{N/m^2}$), $\alpha$ der Scherwinkel (Bogenmaß, kleine Winkel), für linear-elastisches Material und $G$ der Schubmodul ($\mathrm{N/m^2}$).
>
> **Herkunft der Hervorhebung:** M: blaue Ellipse um den ganzen Abschnitt „c) Scherung $\tau$“, mit der Skizze der Fläche $A$ und der tangentialen Kraft $F$ und der Zeile „$G\alpha=\tau=F/A$“. D: ausdrücklicher Hinweis in der Aufnahme <span class="zeit">[Aufn. 1:23]</span>, dass die Kraft tangential zur Fläche angreifen muss.

> [!UNSICHER] Noch nicht sicher
> Der Dozent nannte einen Namen für $G$, den das Transkript nicht wiedergibt. In der Literatur heißt $G$ Schubmodul (auch Schermodul oder Torsionsmodul). Ich habe diesen Namen eingesetzt, kann aber nicht belegen, welchen der Dozent verwendete.

### 7.7 Die Beziehungen zwischen $E$, $G$, $K$ und $\mu$

Der Dozent sagte, zwischen diesen Größen gebe es Beziehungen, die man ableiten könne <span class="zeit">[Aufn. 1:24]</span>. Das geschah in dieser Stunde nicht. Für einen isotropen Körper und kleine Verformungen gilt

$$
G=\frac{E}{2\,(1+\mu)},\qquad K=\frac{E}{3\,(1-2\mu)}.
$$

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Herleitung von $G$.** Eine reine Scherung mit der Schubspannung $\tau$ ist gleichwertig zu zwei Hauptspannungen $+\tau$ und $-\tau$ in einer um $45^\circ$ gedrehten Richtung. Die Dehnung in der Richtung von $+\tau$ ist $\varepsilon_1=\bigl[\tau-\mu(-\tau)\bigr]/E=\tau\,(1+\mu)/E$. Der Scherwinkel ist doppelt so groß, $\alpha=2\varepsilon_1=2\tau\,(1+\mu)/E$. Daraus folgt $G=\tau/\alpha=E/\bigl(2(1+\mu)\bigr)$.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Stahl
> Mit $E=210\,\mathrm{GPa}$ und $\mu=0{,}3$: $G=210/(2\cdot1{,}3)\,\mathrm{GPa}=80{,}8\,\mathrm{GPa}$, $K=210/(3\cdot0{,}4)\,\mathrm{GPa}=175\,\mathrm{GPa}$, $\kappa=1/K=5{,}71\cdot10^{-12}\,\mathrm{Pa^{-1}}$.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Der Schubmodul spielt im Praktikum eine Rolle: Im Versuch M7 (Torsionsmodul) wird er an einem tordierten Draht bestimmt. Die Torsion eines Drahtes wollte der Dozent in der nächsten Stunde behandeln <span class="zeit">[Aufn. 1:25]</span>.

### 7.8 Typische Fehler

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

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> \(a\) Wie unterscheiden sich Zugspannung und Schubspannung? (b) Wie lautet $\kappa$ in $E$ und $\mu$? (c) Was passiert jenseits der Fließgrenze? (d) Warum wird ein Gummibärchen beim Dehnen dünner, und was misst die Poissonzahl?

> [!ERGAENZUNG] Musterantwort (eigene Ergänzung)
> \(a\) Die Zugspannung $\sigma=F_\perp/A$ hat eine Kraft senkrecht zur Fläche, die Schubspannung $\tau=F_\parallel/A$ eine tangentiale. (b) $\kappa=3(1-2\mu)/E$. (c) Die Verformung ist plastisch, der Körper geht nach Wegnahme der Kraft nicht mehr in die Ausgangsform zurück, und das Hookesche Gesetz gilt nicht mehr. (d) Bei einer Längsdehnung zieht sich der Körper quer zusammen (Querkontraktion). Die Poissonzahl $\mu=-(\Delta D/D)/(\Delta L/L)$ misst das Verhältnis der relativen Querkontraktion zur relativen Dehnung.

<a id="sec-aufgaben"></a>

## 8 Übungsaufgaben mit ausführlichen Musterlösungen

Die Aufgaben sind eigene Aufgaben zum Stoff dieser Stunde. Sie stammen nicht vom Dozenten, und es sind keine Aufgaben aus bewerteten Übungsblättern. Sie wiederholen nicht die Selbsttests und nicht die Rechenbeispiele aus dem Text. Alle Zahlenwerte habe ich mit einem Programm nachgerechnet. Der Elastizitätsmodul von Stahl ($210\,\mathrm{GPa}$), von Aluminium ($70\,\mathrm{GPa}$) und die Poissonzahl von Stahl ($0{,}3$) sind gängige Literaturwerte, die in der Vorlesung nicht genannt wurden. Versuche jede Aufgabe zuerst ohne die Lösung.

### 8.1 Aufgaben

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

### 8.2 Musterlösungen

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

## 9 Formelsammlung mit Gültigkeitsbedingungen

### 9.1 Kreisel und Drehbewegung

| Größe | Formel | Formelzeichen und Einheiten | Gültigkeit |
|:---|:---|:---|:---|
| Drehimpuls | $\boldsymbol{L}=\mathbf{I}\,\boldsymbol{\omega}$ | $L$ in $\mathrm{kg\,m^2/s}$, $\mathbf{I}$ in $\mathrm{kg\,m^2}$, $\omega$ in $\mathrm{s^{-1}}$ | Starrer Körper. $\boldsymbol{L}\parallel\boldsymbol{\omega}$ nur auf Hauptachsen. |
| Rotationsenergie | $W_{\mathrm{rot}}=\tfrac12\,\boldsymbol{\omega}^{T}\mathbf{I}\,\boldsymbol{\omega}$ | $W$ in $\mathrm{J}$ | Starrer Körper. |
| Bewegungsgleichung | $\dfrac{\mathrm{d}\boldsymbol{L}}{\mathrm{d}t}=\boldsymbol{M}$ | $M$ in $\mathrm{N\,m}$ | Inertialsystem, Drehmoment um denselben Punkt wie $\boldsymbol{L}$. |
| Drehmoment der Schwerkraft | $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$, $M=mgr\sin\alpha$ | $r$ in $\mathrm{m}$, $m$ in $\mathrm{kg}$ | $\alpha$: Winkel zwischen $\boldsymbol{r}$ und Vertikaler. |
| Eulersche Gleichungen | $\mathbf{I}\dot{\boldsymbol{\omega}}+\boldsymbol{\omega}\times\boldsymbol{L}=\boldsymbol{M}$ | wie oben | Alle Größen im *körperfesten* System, $\boldsymbol{M}$ dorthin umrechnen. Im Hauptachsensystem ist $\mathbf{I}$ diagonal. |
| **Präzessionskreisfrequenz** | $\omega_P=\dfrac{M}{L}=\dfrac{M}{I\omega}$ (waagerechte Achse). Geneigt: $\omega_P=\dfrac{M}{I\omega\sin\alpha}=\dfrac{mgr}{I\omega}$ | $\omega_P$, $\omega$ in $\mathrm{s^{-1}}$, $I$ Trägheitsmoment um die *Figurenachse* | Symmetrischer Kreisel, fester Aufhängepunkt, schnelle Eigenrotation $\omega_P\ll\omega$, $\sin\alpha\neq0$. In dieser Näherung unabhängig vom Neigungswinkel. |
| **Hilfsgrößen** | $A=\frac{I_b-I_c}{I_a}$, $B=\frac{I_a-I_c}{I_b}$, $C=\frac{I_a-I_b}{I_c}$ | dimensionslos, alle $\le0$ | $I_a<I_b<I_c$, alle verschieden. |
| Euler, $\boldsymbol{M}=\boldsymbol{0}$ | $\dot\omega_a=A\omega_b\omega_c$, $\dot\omega_b=-B\omega_a\omega_c$, $\dot\omega_c=C\omega_a\omega_b$ | $\omega$ in $\mathrm{s^{-1}}$ | Körperfestes Hauptachsensystem, drehmomentfrei. |
| Stabil, Fall 1 und 3 | $\ddot\omega+(\text{positiv})\,\omega=0$, Frequenz $\sqrt{BC}\,\left\vert \omega_a\right\vert $ bzw. $\sqrt{AB}\,\left\vert \omega_c\right\vert $ | $\omega_a$ bzw. $\omega_c$ in $\mathrm{s^{-1}}$ | Kleine Störungen nahe der Achse mit $I_a$ bzw. $I_c$. Stabil auch in der vollen nichtlinearen Dynamik. |
| **Instabil, Fall 2** | $\ddot\omega_a-AC\,\omega_b^2\,\omega_a=0$, $\lambda=\sqrt{AC}\,\left\vert \omega_b\right\vert $, mit $\omega_c(0)=0$: $\omega_a=\omega_a(0)\cosh\lambda t$ | $\lambda$ in $\mathrm{s^{-1}}$ | Nur anfangs (linearisiert). Idealer Körper schlägt typischerweise periodisch um. Realer Körper strebt bei erhaltenem $\boldsymbol{L}$ und Energieverlust zur Achse mit $I_c$. |

### 9.2 Elastizität

| Größe | Formel | Formelzeichen und Einheiten | Gültigkeit |
|:---|:---|:---|:---|
| Relative Dehnung | $\varepsilon=\Delta L/L$ | dimensionslos | Kleine Verformung. |
| **Hookesches Gesetz** | $\dfrac FA=\sigma=E\varepsilon$ | $\sigma$, $E$ in $\mathrm{N/m^2}$, $F$ in $\mathrm{N}$, $A$ in $\mathrm{m^2}$ | Einachsige Spannung, linear-elastischer Bereich (Proportionalitätsbereich), $F$ *senkrecht* zur Fläche. |
| Federkonstante des Stabes | $k=EA/L$ | $k$ in $\mathrm{N/m}$ | Wie oben. |
| Poissonzahl | $\mu=-\dfrac{\Delta D/D}{\Delta L/L}$ | dimensionslos | Stabil, isotrop, linear-elastisch: $-1<\mu<\tfrac12$. Üblich positiv, auxetisch negativ. |
| Kompressionsmodul | $K=-\dfrac{\Delta p}{\Delta V/V}$ | $K$ in $\mathrm{N/m^2}$ | Kleine Volumenänderung. |
| **Kompressibilität** | $\kappa=\dfrac1K=\dfrac{3(1-2\mu)}{E}$ | $\kappa$ in $\mathrm{m^2/N}$ | Isotrop, kleine Verformung. |
| **Scherung** | $\tau=\dfrac FA=G\alpha$ | $\tau$, $G$ in $\mathrm{N/m^2}$, $\alpha$ im Bogenmaß | $F$ *tangential* zur Fläche, kleine Winkel, linear-elastisch. |
| Beziehungen | $G=\dfrac{E}{2(1+\mu)}$, $K=\dfrac{E}{3(1-2\mu)}$ | wie oben | Isotrop, kleine Verformung. |

### 9.3 Erde

| Größe | Wert | Formelzeichen und Einheiten | Hinweis |
|:---|:---|:---|:---|
| Platonisches Jahr | $25\,850$ Jahre (Folie) | Präzessionsperiode | Präzession: Wulst und Drehmoment. |
| Präzessionsrate | $\omega_P=2\pi/T\approx7{,}7\cdot10^{-12}\,\mathrm{s^{-1}}$ | $T$ in Sekunden | $\omega_P/\omega\approx1{,}1\cdot10^{-7}$. |
| Nutation | Hauptanteil rund $18{,}6$ Jahre | Literatur | Die Vorlesung nannte „unter einem Jahr“. |

<a id="sec-klausur"></a>

## 10 Klausurhinweise und offene Punkte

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
> **Herkunft der Hervorhebung:** D: ausdrückliche Aussagen in der Aufnahme. Dauer <span class="zeit">[Aufn. 1:26]</span>, „Wir wissen was“-Aufgabe <span class="zeit">[Aufn. 1:26]</span> bis <span class="zeit">[Aufn. 1:27]</span>, Termin <span class="zeit">[Aufn. 1:27]</span>. M: keine Notiz in der Mitschrift. Die Aussagen sind nicht überall klar zu verstehen (siehe den orangen Kasten darunter).

> [!UNSICHER] Noch nicht sicher
> Bei <span class="zeit">[Aufn. 1:27]</span> lautet das Transkript „Fünfter, Dritter“ und „Anfang März“. Daraus folgt der 5. März, *nicht gesichert*, denn ich habe es nicht gegen eine schriftliche Ankündigung geprüft. Die Zahl der Aufgaben bezieht sich vermutlich auf die Probeklausur und ist für die echte Klausur *nicht gesichert*. Der Dozent hat in dieser Stunde keine Themen ausdrücklich als „prüfungsrelevant“ bezeichnet. Die Aussage zu den Beziehungen zwischen $E$, $G$, $K$ und $\mu$ (<span class="zeit">[Aufn. 1:25]</span>, vermutlich „in der Klausur nicht nötig“) ist im Transkript verstümmelt und *nicht gesichert*.

> [!MERKE] Merke (eigene Empfehlung)
> Wenn du auswendig lernen willst, was für eine „Wir wissen was“-Aufgabe in Frage kommt: die Definitionen aus der Formelsammlung (Präzessionsfrequenz, $A$, $B$, $C$, Hookesches Gesetz, Scherung), die Merkregel für die stabilen und instabilen Achsen und die Unterscheidung von Eigenrotation, Präzession und Nutation. Das ist meine Empfehlung, keine Aussage des Dozenten.

**Noch offene Punkte.** Die Folien zu Querkontraktion, Kompression und Scherung habe ich nicht fotografiert, die Definitionen dort stammen aus der Aufnahme und der Literatur. Die Erklärung der Endkonfiguration beim Kreisel unter Zwang und der Ablauf des Plattformversuchs sind nur teilweise belegt. Die Dämpfung beim Kreiselkompass und der Bezug zu M7 sind Literaturwissen und nicht gegen eine Quelle geprüft. Das Video zum Versuch mit der Farbscheibe liegt nur lokal vor.
