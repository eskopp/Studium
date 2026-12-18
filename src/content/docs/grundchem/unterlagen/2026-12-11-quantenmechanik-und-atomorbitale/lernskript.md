---
title: "Lernskript zur Vorlesung 11.12.2026"
description: "Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen."
weight: 2
---

- **Thema:** Quantenmechanik, Atomorbitale und stehende Wellen
- **Fach:** Grundlagen der Chemie
- **Dokument:** Lernskript (kompakte Lernfassung)
- **Vorlesung vom:** 11. Dezember 2026
- **Gehalten von:** Prof. Scharff
- **Semester:** Wintersemester 2026/27

*Zum Lernen und für die Klausurvorbereitung, für Studierende der Technischen Physik*

## 1 So benutzt du dieses Lernskript

Dieses Lernskript ist die Lernfassung des Skripts zur Vorlesung vom 11. Dezember 2026 (die *Langfassung*). Es soll zum *aktiven* Lernen dienen: Jeder Abschnitt endet mit einem Selbsttest, die Zusammenfassung gibt die Definitionen und Formeln vollständig wieder, und die Aufgaben prüfen, ob du den Stoff anwenden kannst. Tafelbilder, Zeitstempel, ausführliche Rechnungen und offene Fragen stehen in der Langfassung.

**Vorgehen.** (1) Lies die Lernziele und die Prioritäten unten. (2) Beantworte den Selbsttest eines Abschnitts aus dem Kopf, bevor du ihn liest, und vergleiche danach. (3) Schreibe die Definitionen und Formeln der Zusammenfassung aus dem Gedächtnis auf und prüfe sie. (4) Löse die Aufgaben ohne Blick in die Lösungen.

**Farben und Herkunft.**

- **Normaler Text:** Inhalt der Vorlesung.

- **Violett** („Besonders wichtig“): vom Dozent oder von meiner Mitschrift hervorgehoben. Die Herkunftszeile nennt **D** (Dozent: Rahmen oder Kreuz an der Tafel, ausdrückliche Aussage, Zeitstempel <span class="zeit">[Aufn. h:mm]</span>) und **M** (meine Mitschrift, eigene Gewichtung, keine Aussage des Dozenten). D und M bleiben getrennt.

- **Orange** „Mögliche Hervorhebung“: Zuordnung nicht gesichert. Orange „Noch nicht sicher“: Unsicherheit im Inhalt.

- **Grau** „Freiwillige Vertiefung“: Stoff, den der Dozent ausdrücklich nicht verlangt hat. Er steht nur in der Langfassung, hier gibt es einen Verweis.

- **Grün:** Ergänzungen aus der Literatur, eigene Herleitungen und Rechenbeispiele. **Blau:** eigene Empfehlungen. **Rot:** typische Fehler. **Türkis:** Selbsttests.

- „Prüfungsrelevant“ oder „wissen“ steht nur dort, wo der Dozent es so gesagt hat.

Mehrere Aussagen der Tafel waren mathematisch nicht korrekt und wurden in meine Mitschrift übernommen. Sie stehen mit der Korrektur in den Abschnitten [5.1](#sec-produkt), [5.2](#sec-qzahlen) und [7](#sec-knoten).

## 2 Lernziele und Prioritäten

Nach dem Durcharbeiten kannst du

1.  den Welle-Teilchen-Dualismus erklären und die de-Broglie-Wellenlänge berechnen,

2.  die dreidimensionale Schrödinger-Gleichung aufschreiben und jede Größe darin erklären,

3.  $\left|\psi\right|^2$ als Aufenthaltswahrscheinlichkeitsdichte deuten und begründen, warum man Orbitale mit einer Kontur (zum Beispiel $97\,\%$) zeichnet,

4.  den Produktansatz $\psi=R\cdot Y$ erklären und sagen, was Radialteil und Winkelteil festlegen,

5.  die Quantenzahlen $n$, $l$, $m$ mit Wertebereichen und physikalischer Bedeutung angeben und Orbitale abzählen,

6.  s-, p- und d-Orbitale in Form und Vorzeichen beschreiben und erklären, was das Vorzeichen eines Lappens bedeutet,

7.  die Knotenflächen eines Orbitals zählen (radial $n-l-1$, Winkel $l$, gesamt $n-1$).

**Alle Hervorhebungen und Aussagen zum Lernen im Überblick.** **D** sind Aussagen des Dozenten (Zeitstempel der Aufnahme), **M** meine Mitschrift. Als „wissen“ oder Prüfungsfrage gilt nur, was der Dozent so gesagt hat.

| Thema | D: Dozent | M: Mitschrift |
|:---|:---|:---|
| Welle-Teilchen-Dualismus | roter Rahmen; <span class="zeit">[Aufn. 0:26]</span> „muss man natürlich wissen“ | rot, Kreuz im Kreis |
| Schrödinger-Gleichung (3D) | <span class="zeit">[Aufn. 0:29]</span> „unbedingt auswendig wissen“ | abgeschrieben, nicht markiert |
| Bornsche Deutung | roter Rahmen; <span class="zeit">[Aufn. 0:37]</span> „ganz wichtig für uns Chemiker“ (keine Prüfungsaussage) | roter Rahmen, Kreuz, „Wichtig“ |
| Quantenzahlen | <span class="zeit">[Aufn. 0:47]</span> „müssten Sie schon auch wissen“ | Kreuz im Kreis, $m=-1,0,+1$ gelb |
| Vorzeichen der Lappen | <span class="zeit">[Aufn. 1:12]</span> als **Prüfungsfrage** genannt | „Prüfungsfrage: Warum $-$ und $+$?“ |
| Zahl der Knotenflächen | Rahmen und rotes Kreuz im Kreis (Foto <span class="zeit">[Aufn. 1:21]</span>); <span class="zeit">[Aufn. 1:03]</span> „sehr, sehr wichtig“; die Tafelformeln waren falsch | roter Rahmen, Kreuz, später „Falsch“ |
| Welche Winkelfunktionen | <span class="zeit">[Aufn. 0:48]</span> *nicht* verlangt, nur dass sie trigonometrisch sind | ohne Kreuz |
| Ausrechnen von $3d_{z^2}$ | <span class="zeit">[Aufn. 1:02]</span> *nicht* verlangt | Vermerk mit Smiley |
| f-Orbitale | <span class="zeit">[Aufn. 0:01]</span> nur „zum Anschauen“ | „f-Orbital nicht“ (nur M) |
| Punktdichte gleich Wahrscheinlichkeit | **nicht gesichert:** <span class="zeit">[Aufn. 1:09]</span> „rotes Kreuzchen“, „muss man wissen“; ob das zur Punktdichte gehört, ist nicht belegt | nur Arbeitsvermerk |

Das Transkript ist bei <span class="zeit">[Aufn. 1:09]</span>, <span class="zeit">[Aufn. 1:12]</span> und <span class="zeit">[Aufn. 1:23]</span> lückenhaft.

## 3 Wellen, Dualismus und die Schrödinger-Gleichung

### 3.1 Welle-Teilchen-Dualismus

**Definition.** Ein Objekt zeigt einen *Welle-Teilchen-Dualismus*, wenn es sich in manchen Versuchen wie ein Teilchen und in anderen wie eine Welle verhält. Das Elektron ist dafür das klassische Beispiel. Auch Licht zeigt beide Seiten (Teilchenseite: photoelektrischer Effekt).

> [!WICHTIG] Besonders wichtig
> **Das Elektron zeigt einen Welle-Teilchen-Dualismus.** Es ist „weder das eine noch das andere“, sondern hat Eigenschaften, die denen eines Teilchens ähneln, und andere, die denen einer Welle ähneln <span class="zeit">[Aufn. 0:27]</span>. Eine griffige Erklärung gibt es im Moment nicht.
>
> **Herkunft der Hervorhebung:** **D:** roter Rahmen an der Tafel; <span class="zeit">[Aufn. 0:26]</span> „Das Elektron ist ein klassisches Beispiel dafür, dass wir hier Welle-Teilchen-Dualismus vorfinden. Ganz wichtig, das muss man natürlich wissen.“ **M:** „Welle-Teilchen-Dualismus“ in Rot mit Kreuz im Kreis.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Gleichung hinter dem Dualismus ist die de-Broglie-Beziehung
>
> $$
> \lambda=\frac hp,\qquad \lambda\approx\frac h{m\,v}\quad(v\ll c).
> \tag{1}
> $$
>
> Dabei ist $\lambda$ die Wellenlänge in $\mathrm m$, $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$ das Plancksche Wirkungsquantum, $p$ der Impuls in $\mathrm{kg\,m/s}$, $m$ die Masse und $v$ die Geschwindigkeit. Die Näherung $p=m\,v$ gilt nur weit unter der Lichtgeschwindigkeit $c$. Für das Elektron im Wasserstoffatom ($v\approx2{,}19\cdot10^6\,\mathrm{m/s}$, etwa $1\,\%$ von $c$) ist sie erlaubt: $\lambda\approx0{,}332\,\mathrm{nm}$.

<a id="sec-stehend"></a>

### 3.2 Stehende Welle und Quantelung

Der Dozent verband den Dualismus mit der Bohrschen Bahn <span class="zeit">[Aufn. 0:15]</span>: Passt ein *ganzzahliges Vielfaches* der Wellenlänge auf den Umfang der Bahn, „läuft die Welle in sich selbst hinein“. Bei viereinhalb Wellenlängen klappt das nicht. Die Bohrschen Bahnen sind also nur deshalb „gestuft“, weil nur dann eine stehende Welle möglich ist <span class="zeit">[Aufn. 0:23]</span>. Die Quantelung ergibt sich „aus der Existenz oder Nichtexistenz einer stehenden Welle“ <span class="zeit">[Aufn. 0:24]</span>.

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/lernskript-01.svg" alt="Eigene Zeichnung zur Folie. Die graue Linie ist die Bahn, die farbige die Welle. Rechts springt sie nach einem Umlauf." loading="lazy" />

<figcaption>

Abbildung 1: Eigene Zeichnung zur Folie. Die graue Linie ist die Bahn, die farbige die Welle. Rechts springt sie nach einem Umlauf.

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Aus $2\pi r=n\lambda$ und $\lambda=h/(m\,v)$ folgt $m\,v\,r=n\hbar$ mit $\hbar=h/2\pi$ und $n=1,2,3,\dots$, die Bohrsche Drehimpulsbedingung. **Gültigkeit:** Das ist die Aussage des Bohrschen Modells mit festen Kreisbahnen. Die Quantenmechanik des Atoms ist anders: Der Betrag des Bahndrehimpulses ist $\sqrt{l(l+1)}\,\hbar$ mit $l\le n-1$, im Grundzustand ist er null und nicht $\hbar$. Das Bild der stehenden Welle auf der Kreisbahn erklärt das Prinzip der Quantelung, nicht die genauen Werte.
>
> **Gültigkeit der Quantelung.** Im behandelten Wasserstoffproblem sind die *gebundenen* Zustände ($E<0$) gequantelt, weil die Randbedingungen (stetig, endlich, im Unendlichen verschwindend) nur bestimmte Energien zulassen. Für $E>0$ (nicht gebundenes Elektron) gibt es Lösungen für jede Energie. Das ist eine Aussage über dieses Problem und keine allgemeine Regel.

**Exkurs Kundtsches Rohr.** Der Dozent zeigte die stehende Welle am Schall <span class="zeit">[Aufn. 0:16]</span>. Es veranschaulicht nur, dass Randbedingungen eine stehende Welle erzwingen. Details und Rechnung stehen in der Langfassung (Kapitel „Wellen“).

### 3.3 Die dreidimensionale Schrödinger-Gleichung

> [!WICHTIG] Besonders wichtig
> **Dreidimensionale Schrödinger-Gleichung (Schreibweise der Tafel):**
>
> <a id="gl-sg"></a>
>
> $$
> \frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}+\frac{\partial^2\psi}{\partial z^2}
>   +\frac{8\pi^2 m}{h^2}\,(E-V)\,\psi=0
>
> \tag{2}
> $$
>
>
> - $x,\,y,\,z$: Raumkoordinaten (in $\mathrm m$), $\psi$: Wellenfunktion,
>
> - $h$: Plancksche Konstante, $m$: Teilchenmasse (hier die Elektronenmasse),
>
> - $E$: Gesamtenergie, $V$: potenzielle Energie (beide in $\mathrm J$).
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 0:29]</span> „Das muss man jetzt unbedingt auswendig wissen, würde ich mal sagen.“ An der Tafel ohne Rahmen und Kreuz. **M:** abgeschrieben, Vermerk „Tafelbild, dankbar“, nicht als wichtig markiert.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Mit $\hbar=h/2\pi$ und dem Laplace-Operator $\nabla^2$ lautet sie $\nabla^2\psi+\frac{2m}{\hbar^2}(E-V)\psi=0$, als Eigenwertgleichung mit dem Hamilton-Operator $\hat H=-\frac{\hbar^2}{2m}\nabla^2+V$:
>
> $$
> \hat H\,\psi=E\,\psi .
> $$
>
> Das ist die *stationäre* (zeitunabhängige) Schrödinger-Gleichung für ein Teilchen weit unter der Lichtgeschwindigkeit in einem zeitunabhängigen Potenzial. Physikalisch zulässig sind nur Lösungen, die überall stetig und endlich sind und sich normieren lassen. Im Wasserstoffatom ist $V(r)=-e^2/(4\pi\varepsilon_0 r)$. Für gebundene Zustände ($E<0$) bleiben dadurch nur $E_n=-13{,}6\,\mathrm{eV}/n^2$ übrig, wie im Bohrschen Modell. Für $E>0$ gibt es Lösungen für jede Energie.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was besagt der Dualismus, und welche Gleichung verbindet beide Seiten? Schreibe die Schrödinger-Gleichung mit allen Größen auf. *Antwort: oben.*
>
> 2.  Für welche Zustände ist im Wasserstoffproblem die Energie gequantelt, und warum?
>
> **Muster:** (1) Das Elektron verhält sich je nach Versuch wie Teilchen oder Welle, verbunden durch $\lambda=h/p$; Gleichung [(2)](#gl-sg) mit $x,y,z$ in m, $\psi$ in $\mathrm m^{-3/2}$, $h$ in J s, $m$ in kg, $E$, $V$ in J. (2) Gebundene Zustände ($E<0$), weil nur dafür endliche, normierbare Lösungen existieren und das nur bei $E_n$ gelingt.

## 4 Wellenfunktion und Aufenthaltswahrscheinlichkeit

<a id="sec-born"></a>

### 4.1 Die Bornsche Deutung

> [!WICHTIG] Besonders wichtig
> **Tafel:** Hat die Wellenfunktion eines Teilchens an der Stelle $\mathbf r$ den Wert $\psi$, so ist die Wahrscheinlichkeit, das Teilchen im kleinen Volumen $\mathrm{d}\tau=\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z$ anzutreffen, proportional zu $\left|\psi\right|^2\,\mathrm{d}\tau$:
>
> <a id="gl-born"></a>
>
> $$
> \mathrm{d}P\;\propto\;\left|\psi(\mathbf r)\right|^2\,\mathrm{d}\tau .
>
> \tag{3}
> $$
>
> $\left|\psi\right|^2$ sagt etwas über die *Aufenthaltswahrscheinlichkeit* des Elektrons <span class="zeit">[Aufn. 0:35]</span>. Je größer $\left|\psi\right|^2$, desto wahrscheinlicher ist das Elektron dort. Weil man den Betrag quadriert, ist das Ergebnis nie negativ <span class="zeit">[Aufn. 0:37]</span>.
>
> **Herkunft der Hervorhebung:** **D:** roter Rahmen an der Tafel, kein Kreuz im Foto; <span class="zeit">[Aufn. 0:37]</span> „ganz wichtige Geschichte für uns Chemiker auf jeden Fall“. **M:** roter Rahmen, Kreuz im Kreis, „Wichtig“ in Rot.

**Vier Begriffe, sauber getrennt** (Ergänzung):

| Größe | Zeichen | Einheit | Bedeutung |
|:---|:---|:---|:---|
| Wellenfunktion | $\psi(\mathbf r)$ | $\mathrm m^{-3/2}$ | Lösung der Schrödinger-Gleichung, kann negativ sein, selbst keine Wahrscheinlichkeit |
| Dichte | $\left\vert \psi\right\vert ^2$ | $\mathrm m^{-3}$ | Wahrscheinlichkeit je Volumen, nie negativ |
| Wahrscheinlichkeit | $P=\int_V\left\vert \psi\right\vert ^2\mathrm{d}\tau$ | ohne | Zahl zwischen 0 und 1 |
| Radiale Verteilung | $D(r)=r^2R(r)^2$ | $\mathrm m^{-1}$ | Wahrscheinlichkeit je Abstand $r$, über alle Richtungen summiert |

Ein gebundenes Elektron ist irgendwo, deshalb fordert man die *Normierung* $\int\left|\psi\right|^2\mathrm{d}\tau=1$ über den ganzen Raum. Sie ist nur für gebundene Zustände möglich, die im Unendlichen genügend schnell abfallen. Streuzustände ($E>0$, ebene Wellen) sind nicht auf $1$ normierbar. Dann gilt in Gleichung [(3)](#gl-born) ein Gleichheitszeichen.

> [!ACHTUNG] Vorsicht
> Der Dozent sagte, die Funktion werde „nie null“ <span class="zeit">[Aufn. 0:36]</span>. Das gilt für große Abstände: $\psi$ wird dort beliebig klein, aber nicht null. Auf den *Knotenflächen* (Abschnitt [7](#sec-knoten)) ist $\psi$ genau null.

<a id="sec-kontur"></a>

### 4.2 Punktwolke, Kontur und die Grenze der Anschauung

Die Punktwolke eines s-Orbitals zeigt *ein* Elektron und keinen Schwarm <span class="zeit">[Aufn. 0:49]</span>. Jeder Punkt ist ein möglicher Aufenthaltsort. In Kernnähe liegen die Punkte dichter, nach außen werden es weniger.

> [!UNSICHER] Mögliche Hervorhebung (nicht gesichert)
> **Aussage:** Die Punktdichte im Bild entspricht der Aufenthaltswahrscheinlichkeit. Viele Punkte dicht beieinander bedeuten einen Bereich, in dem das Elektron mit großer Wahrscheinlichkeit ist.
>
> **Was gesichert ist:** **D:** Der Dozent sagte bei <span class="zeit">[Aufn. 1:09]</span> bis <span class="zeit">[Aufn. 1:10]</span> sinngemäß „ich mach hier mal so ein rotes Kreuzchen dran. Das ist auch eine ganz fundamentale Geschichte, die man wissen muss.“ **Was nicht gesichert ist:** ob das Kreuz und der Satz zur Punktdichte gehören. Die Aussage wurde nur gesprochen und stand nicht an der Tafel, das Transkript ist verstümmelt, und welcher Kasten das Kreuz trug, lässt sich im Foto nicht belegen (Langfassung, Abschnitt zur 97-Prozent-Kontur). **M:** keine Hervorhebung, nur der Arbeitsvermerk „bei 100 % verliert man die Kontur“.
>
> Die Aussage selbst ist fachlich richtig und gehört zum Verständnis von Orbitalbildern. Sie gilt aber nicht als gesicherter Hinweis des Dozenten, dass man sie wissen muss.

**Warum eine Kontur nur mit Prozentangabe?** Der Dozent <span class="zeit">[Aufn. 0:49]</span>: Um ein Orbital mit einer Kontur zu beschreiben, beschränkt man sich auf einen Prozentsatz der Aufenthaltswahrscheinlichkeit, zum Beispiel $97\,\%$. „Wenn Sie 100 % haben, haben Sie keine Kontur“, denn das Orbital reicht unendlich weit.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Beispiel 1s-Orbital.** Es gilt $\psi_{1s}=\dfrac{\mathrm{e}^{-r/a_0}}{\sqrt{\pi a_0^3}}$ mit dem Bohrschen Radius $a_0=0{,}0529\,\mathrm{nm}$. Die Dichte $\left|\psi\right|^2$ ist am Kern am größten. Die Wahrscheinlichkeit für eine dünne Kugelschale der Dicke $\mathrm{d}r$ im Abstand $r$ ist $D(r)\,\mathrm{d}r$ mit
>
> $$
> D(r)=4\pi r^2\left|\psi_{1s}\right|^2=\frac{4r^2}{a_0^3}\,\mathrm{e}^{-2r/a_0}.
> \tag{4}
> $$
>
> Sie hat ihr Maximum nicht am Kern (dort ist das Volumen der Schale null), sondern bei $r=a_0$. Für die Wahrscheinlichkeit, das Elektron innerhalb einer Kugel mit Radius $R$ zu finden, gilt
>
> <a id="gl-p97"></a>
>
> $$
> P(r<R)=1-\mathrm{e}^{-2R/a_0}\Bigl(1+\tfrac{2R}{a_0}+\tfrac{2R^2}{a_0^2}\Bigr)\;<\;1\quad\text{für jedes endliche }R.
>
> \tag{5}
> $$
>
> Erst für $R\to\infty$ wird $P=1$. Zahlen: $90\,\%$ bei $R=2{,}66\,a_0$, $97\,\%$ bei $3{,}49\,a_0$ ($=0{,}185\,\mathrm{nm}$), $99\,\%$ bei $4{,}20\,a_0$. Die Wahl des Prozentsatzes ist Konvention, die Größe der Zeichnung hängt von ihr ab, die Form nicht.

> [!ACHTUNG] Vorsicht
> **Die Mücke an der Straßenlaterne** ist ein Bild für „wo ist mehr Dichte“, mehr nicht. Der Dozent warnte sofort selbst davor <span class="zeit">[Aufn. 1:10]</span>: Das klassische Bild passe nicht, man wisse nur die Aufenthaltswahrscheinlichkeit durch $\left|\psi\right|^2$, nicht die Bewegung des Elektrons. Eine Mücke hat zu jedem Zeitpunkt einen Ort. Das Elektron hat im Orbital keinen scharfen Ort, den wir nur nicht kennen.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was bedeuten $\psi$, $\left|\psi\right|^2$ und $\left|\psi\right|^2\mathrm{d}\tau$? Welche Einheit hat jede Größe?
>
> 2.  Warum gibt es keine Kontur, die $100\,\%$ der Aufenthaltswahrscheinlichkeit umschließt?
>
> 3.  Wo liegt beim 1s-Orbital das Maximum von $\left|\psi\right|^2$ und wo das von $D(r)$? Warum unterscheiden sie sich?
>
> **Muster:** (1) $\psi$: Wellenfunktion ($\mathrm m^{-3/2}$, kann negativ sein); $\left|\psi\right|^2$: Dichte ($\mathrm m^{-3}$); $\left|\psi\right|^2\mathrm{d}\tau$: Wahrscheinlichkeit im Volumen, dimensionslos. (2) $P(r<R)<1$ für jedes endliche $R$, eine 100-Prozent-Kontur läge im Unendlichen. (3) $\left|\psi\right|^2$ am Kern, $D(r)$ bei $a_0$, weil das Volumen der Schale mit $r^2$ wächst und am Kern null ist.

## 5 Produktansatz und Quantenzahlen

<a id="sec-produkt"></a>

### 5.1 Radialteil und Winkelteil

Die Lösung der Schrödinger-Gleichung für das Elektron im Atom zerfällt in einen Teil, der nur vom Abstand $r$ zum Kern abhängt, und einen Teil, der nur von den Richtungswinkeln $\theta$ und $\varphi$ abhängt. Man schreibt sie als *Produkt*:

<a id="gl-produkt"></a>

$$
\psi_{n\,l\,m}(r,\theta,\varphi)=R_{n\,l}(r)\cdot Y_l^m(\theta,\varphi),\qquad Y_l^m=\Theta_l^m(\theta)\cdot\Phi_m(\varphi).
  
\tag{6}
$$

- Der **Radialteil** $R_{nl}(r)$ legt fest, wie sich $\psi$ mit dem Abstand vom Kern ändert, also die *Größe* des Orbitals (gehört zur Hauptquantenzahl $n$) <span class="zeit">[Aufn. 0:07]</span>.

- Der **Winkelteil** $Y_l^m$ legt fest, wie sich $\psi$ mit der Richtung ändert, also die *Form* und die Ausrichtung. Er besteht aus trigonometrischen Funktionen.

> [!ACHTUNG] Vorsicht
> **Zwei Abweichungen an der Tafel.** Die Zeilen „$R(r)=$ Abstand des Elektrons vom Kernmittelpunkt“ und „$\Theta(\theta)-\Phi(\varphi)=$ winkelabhängiger Anteil“ sind in dieser Form nicht korrekt. (1) Der Abstand ist die Koordinate $r$. $R(r)$ ist eine *Funktion* von $r$, die Radialfunktion. (2) Zwischen $\Theta$ und $\Phi$ gehört ein *Produkt*, kein Minus. Nur beim Produkt trennen sich die Variablen in der Schrödinger-Gleichung in drei gewöhnliche Gleichungen. Was an der Tafel gemeint war, ist nicht geklärt (Langfassung).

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

<a id="sec-qzahlen"></a>

### 5.2 Die drei Quantenzahlen

> [!WICHTIG] Besonders wichtig
> | $n$ | $l$ |      $m$      | $n$ | $l$ |           $m$           |
> |:-----:|:-----:|:---------------:|:-----:|:-----:|:-------------------------:|
> |   1   |   0   |        0        |   3   |   0   |             0             |
> |   2   |   0   |        0        |   3   |   1   |      $-1,\,0,\,+1$      |
> |   2   |   1   | $-1,\,0,\,+1$ |   3   |   2   | $-2,\,-1,\,0,\,+1,\,+2$ |
>
>
> $n$ = **Hauptquantenzahl** (Größe), $l$ = **Nebenquantenzahl** (Orbitalsymmetrie, Form), $m$ = **Magnetquantenzahl** (Orbitalausrichtung).
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 0:47]</span> „Diese Quantenzahlen-Geschichte, die müssten Sie schon auch wissen. Ja, das ist schon eine wichtige Geschichte.“ Tabelle an der Tafel ohne Rahmen und Kreuz. **M:** schwarzes Kreuz im Kreis an der Tabelle, in der Zeile $n=2$, $l=1$ die Werte $-1,0,+1$ gelb.

**Regeln für die erlaubten Werte.**

<a id="gl-regeln"></a>

$$
n=1,2,3,\dots\qquad l=0,1,\dots,n-1\qquad m=-l,\,-l+1,\dots,\,l .
  
\tag{7}
$$

Zu jedem $l$ gehören $2l+1$ Werte von $m$, also $2l+1$ Orbitale. Zu jedem $n$ gehören $\sum_{l=0}^{n-1}(2l+1)=n^2$ Orbitale. Die Buchstaben s, p, d, f stehen für $l=0,1,2,3$, und der Orbitalname setzt sich aus $n$ und dem Buchstaben zusammen ($3d$: $n=3$, $l=2$).

| Unterschale                |  s  |  p  |  d  |  f  |
|:---------------------------|:---:|:---:|:---:|:---:|
| $l$                      |  0  |  1  |  2  |  3  |
| Zahl der Orbitale $2l+1$ |  1  |  3  |  5  |  7  |
| tritt auf ab $n=$        |  1  |  2  |  3  |  4  |

**Was die Quantenzahlen physikalisch bedeuten.**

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
>     \tag{8}
>   $$
>
>   Dabei ist $\hbar=h/2\pi=1{,}055\cdot10^{-34}\,\mathrm{J\,s}$. Das Orbital $Y_l^m\propto\mathrm{e}^{\mathrm{i}m\varphi}$ ist eine Eigenfunktion von $\hat L_z=-\mathrm{i}\hbar\,\partial/\partial\varphi$ mit dem Eigenwert $m\hbar$. Für $l=1$ gibt es drei erlaubte Einstellungen der $z$-Komponente: $-\hbar$, $0$, $+\hbar$. Der Name „Magnetquantenzahl“ kommt daher, dass ein Magnetfeld in $z$-Richtung die Energie der Zustände je nach $m$ verschiebt (Zeeman-Effekt). Ohne Magnetfeld haben alle $m$ eines $l$ dieselbe Energie, deshalb ist die Ausrichtung der Orbitale im Raum zunächst willkürlich.
>
> **Gültigkeit:** $L_z=m\hbar$ hat nur bei den komplexen $Y_l^m$ einen scharfen Wert. Die reellen Orbitale $p_x$, $p_y$, $d_{xy}$ und andere sind Mischungen aus $+m$ und $-m$. Bei ihnen ist $\left|\mathbf L\right|$ weiterhin bestimmt, aber $L_z$ nicht. Alle reellen Orbitale mit $m=0$ haben dagegen ein scharfes $L_z=0$: das s-Orbital, $p_z$ und $d_{z^2}$.

**Spin.** Die Spinquantenzahl („die vierte“) folgt nicht aus den anderen, sondern wurde beobachtet <span class="zeit">[Aufn. 0:40]</span>. Sie hat die Werte $m_s=\pm\tfrac12$. Nach dem Pauli-Prinzip passen deshalb höchstens zwei Elektronen mit entgegengesetztem Spin in ein Orbital, in eine Schale $2n^2$ Elektronen (2, 8, 18, …).

> [!ACHTUNG] Vorsicht
> An der Tafel stand hinter $n$ der Zusatz „Anzahl der Knotenflächen“. Das stimmt nicht: Die *Gesamtzahl* der Knotenflächen ist $n-1$ (Abschnitt [7](#sec-knoten)). Außerdem gilt „ein Wert von $m$, ein Orbital“ nur für die *Zahl* der Orbitale, nicht für die Benennung nach den Achsen (siehe oben).

> [!MERKE] Merke
> **Eigene Empfehlung.** Rechne beim Üben zuerst die Zahl der Orbitale aus den Regeln [(7)](#gl-regeln). Die Zuordnung zu den Formen (drei p-Hanteln, fünf d-Orbitale) merkst du dir danach über die Anschauung.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was legen $n$, $l$ und $m$ jeweils physikalisch fest? Warum hat $p_x$ keinen scharfen Wert von $L_z$, aber einen von $\left|\mathbf L\right|$?
>
> 2.  Was ist an den Tafelzeilen „$R(r)=$ Abstand“ und „$\Theta-\Phi$“ falsch?
>
> **Muster:** (1) $n$: Energie und Größe; $l$: Betrag $\sqrt{l(l+1)}\hbar$ und Form; $m$: $L_z=m\hbar$. $p_x$ ist Mischung aus $m=\pm1$, hat also kein scharfes $L_z$, gehört aber zu $l=1$ und hat daher $\left|\mathbf L\right|=\sqrt2\hbar$. (2) $R(r)$ ist eine Funktion und kein Abstand, zwischen $\Theta$ und $\Phi$ steht ein Produkt.

## 6 Die Formen der Orbitale

<a id="sec-winkel"></a>

### 6.1 Winkelfunktionen

Der Winkelteil $Y$ besteht aus trigonometrischen Funktionen von $\theta$ und $\varphi$. Der Dozent machte dazu „eine kleine Tabelle“ für p- und d-Orbitale <span class="zeit">[Aufn. 0:08]</span>.

> [!WICHTIG] Besonders wichtig
> **Wissen: die Winkelanteile der Orbitale sind trigonometrische Funktionen. Nicht wissen: welche.**
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 0:48]</span> „Vielleicht wäre es gut zu wissen, dass es trigonometrische Funktionen sind, aber welche, das müssen Sie nicht auswendig wissen, zumindest nicht in meiner Prüfung.“ Das ist keine Hervorhebung der Funktionen, sondern die Aussage, dass man sie *nicht* lernen muss. **M:** abgeschrieben, mit Klammer, ohne Kreuz.

> [!VERTIEFUNG] Freiwillige Vertiefung: Tafel der Winkelfunktionen
> Die Tabelle der Winkelfunktionen mit Maßstabsfaktor $N$ und die Nachprüfung stehen in der Langfassung (Kapitel „Die Formen der Atomorbitale“). Sie ist laut Dozent nicht zu lernen.

### 6.2 Form, Ausrichtung und Vorzeichen

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/lernskript-02.svg" alt="Eigene Zeichnung: Polarplot einiger Winkelfunktionen. Der Abstand vom Ursprung ist der Betrag der Winkelfunktion, die Farbe ihr Vorzeichen (rot , blau" loading="lazy" />

<figcaption>

Abbildung 2: Eigene Zeichnung: Polarplot einiger Winkelfunktionen. Der Abstand vom Ursprung ist der Betrag der Winkelfunktion, die Farbe ihr Vorzeichen (rot $+$, blau $-$). Das ist die Winkelfunktion allein und keine Wahrscheinlichkeitskontur.

</figcaption>

</figure>

- **s:** kugelsymmetrisch, ein Orbital <span class="zeit">[Aufn. 0:01]</span>.

- **p:** drei Hanteln mit je zwei Lappen entlang $x$, $y$ und $z$, senkrecht zueinander. Die beiden Lappen sind durch eine Knotenebene getrennt und haben entgegengesetztes Vorzeichen.

- **d:** fünf Orbitale. Vier ($d_{xy}$, $d_{xz}$, $d_{yz}$, $d_{x^2-y^2}$) haben vier Lappen mit abwechselndem Vorzeichen und sind nur gegeneinander gedreht. $d_{z^2}$ hat zwei Keulen auf der $z$-Achse und einen Ring in der $xy$-Ebene.

- **f:** sieben Orbitale mit noch komplexerer Form, die mit $l$ weiter zunimmt <span class="zeit">[Aufn. 0:04]</span>.

> [!ACHTUNG] Vorsicht
> Der Dozent sagte, die Form sei „überall dieselbe“, nur die Ausrichtung im Raum unterscheide sich <span class="zeit">[Aufn. 0:45]</span>. Das gilt für die vier Kleeblatt-Orbitale, *nicht* für $d_{z^2}$. Es lässt sich nicht durch Drehen aus den anderen vier gewinnen.

> [!WICHTIG] Besonders wichtig
> **Die f-Orbitale sind für diese Vorlesung nicht wichtig.** Das ist meine Einordnung, kein Ausschluss durch den Dozent.
>
> **Herkunft der Hervorhebung:** **M** (nur Mitschrift): Vermerk „f-Orbital nicht“, nach meiner Angabe: nicht wichtig. **D:** <span class="zeit">[Aufn. 0:01]</span> nur „zum Anschauen“; eine Aussage zur Prüfung steht im Transkript nicht.

<a id="sec-vorzeichen"></a>

### 6.3 Das Vorzeichen der Lappen

> [!WICHTIG] Besonders wichtig
> **Prüfungsfrage:** Warum haben die Orbitallappen unterschiedliche Vorzeichen?\
> **Antwort:** Es ist nicht die elektrische Ladung, sondern **das Vorzeichen der Wellenfunktion** $\psi$.
>
> **Herkunft der Hervorhebung:** **D:** nannte die Frage ausdrücklich als Prüfungsfrage <span class="zeit">[Aufn. 1:12]</span> (Transkript verstümmelt; klar sind „Ein Lappen ist negativ, ein Lappen ist positiv, Wellenfunktion. Nicht etwa Ladung“, „immer wieder eine Prüfung“, „es ist nur das Vorzeichen der Wellenfunktion. Das ist etwas, was man einfach wissen muss“). **M:** „Prüfungsfrage: Warum $-$ und $+$? Nicht Ladung, sondern Vorzeichen der Wellenfunktion.“

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Ausführlich.** Für die reellen Orbitale ist $\psi=R(r)\,Y(\theta,\varphi)$ eine reelle Funktion mit positiven und negativen Werten. Beim $p_z$-Orbital ist $\psi\propto R(r)\cos\theta$: oben ($\theta<90^\circ$) positiv, unten negativ, und auf der Ebene $\theta=90^\circ$ gleich null. Eine stetige Funktion muss beim Wechsel von $+$ nach $-$ durch null gehen. So entstehen die Knotenflächen. Das Elektron hat in beiden Lappen dieselbe Ladung. Die Dichte $\left|\psi\right|^2\ge0$ ist in beiden Lappen eines p-Orbitals gleich groß, ein negatives $\psi$ bedeutet also keine negative Wahrscheinlichkeit. Nur das *relative* Vorzeichen zweier Teile ist physikalisch bedeutsam: Bei der Überlagerung addiert man die $\psi$, und es gilt $\left|\psi_A+\psi_B\right|^2=\left|\psi_A\right|^2+\left|\psi_B\right|^2+2\psi_A\psi_B$. Gleiche Vorzeichen verstärken (bindend), entgegengesetzte löschen aus (antibindend). Deshalb ist das Vorzeichen für die Molekülorbitale der nächsten Vorlesung wichtig <span class="zeit">[Aufn. 1:25]</span>.

<a id="sec-dz2"></a>

### 6.4 Vom Winkelanteil zur Orbitalgestalt am Beispiel $3d_{z^2}$

Verstehen sollst du, *wie* aus Produktansatz und trigonometrischer Funktion eine Gestalt entsteht <span class="zeit">[Aufn. 1:02]</span>: Zu jedem Winkel $\theta$ berechnet man den Wert der Winkelfunktion, trägt ihn als Strahllänge $\left|f\right|$ auf und merkt sich das Vorzeichen. Weil $f$ bei $d_{z^2}$ nicht von $\varphi$ abhängt, entsteht der Körper durch Drehen um die $z$-Achse: zwei Keulen ($+$) und ein Ring ($-$), getrennt durch zwei Kegelflächen.

> [!WICHTIG] Besonders wichtig
> **Das Ausrechnen der Wertetabelle und das Zeichnen des Orbitals daraus ist nicht Prüfungsstoff.** Der Maßstabsfaktor ist egal, „man kann genauso gut 2 nehmen“ <span class="zeit">[Aufn. 1:03]</span>.
>
> **Herkunft der Hervorhebung:** **D:** <span class="zeit">[Aufn. 1:02]</span> „Außerdem wird niemand verlangen, dass Sie es ausrechnen“ (Transkript lückenhaft), „Aber ich werde es eh nie machen.“ **M:** Vermerk mit Smiley neben der Wertetabelle, sinngemäß: kommt nicht in der Prüfung dran.

> [!VERTIEFUNG] Freiwillige Vertiefung: Rechnung zu $3d_{z^2}$
> Zum Verständnis genügt: $f(\theta)\propto3\cos^2\theta-1$ ist bei $\theta=0^\circ$ positiv (Keulen), bei $90^\circ$ negativ (Ring) und null bei $\cos\theta=\pm1/\sqrt3$, also $54{,}74^\circ$ und $125{,}26^\circ$ (zwei Kegel). Wertetabelle, Polardiagramm und Nachrechnung stehen in der Langfassung (Kapitel „Konstruktion des $3d_{z^2}$-Orbitals“).

> [!ACHTUNG] Vorsicht
> Der Polarplot einer Winkelfunktion ist *keine* 97-Prozent-Kontur. Er zeigt nur die Richtungsabhängigkeit. Die Dichte $\left|\psi\right|^2=R^2\left|Y\right|^2$ enthält auch den Radialteil und das Quadrat. Der Polarplot gibt Winkel, Nullstellen und Vorzeichen richtig wieder, nicht die Größe.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Welche Formen haben s-, p- und d-Orbitale? Welches d-Orbital fällt heraus?
>
> 2.  Beantworte die Prüfungsfrage zum Vorzeichen der Lappen in zwei Sätzen.
>
> **Muster:** (1) s Kugel, p Hantel mit Knotenebene, d vier Lappen mit wechselndem Vorzeichen, $d_{z^2}$ Keulen und Ring. (2) Es ist das Vorzeichen der Wellenfunktion, nicht die Ladung. Das relative Vorzeichen entscheidet bei Überlagerung über bindend oder antibindend.

<a id="sec-knoten"></a>

## 7 Knotenflächen

Der Dozent nannte die Knotenflächen „eine Geschichte, die sehr, sehr wichtig ist“ <span class="zeit">[Aufn. 1:03]</span>.

**Definition.** Eine *Knotenfläche* ist eine Fläche im Raum, auf der die Wellenfunktion null ist, $\psi=0$. Dort ist auch $\left|\psi\right|^2=0$, das Elektron wird dort mit Wahrscheinlichkeit null angetroffen. Auf beiden Seiten einer Knotenfläche hat $\psi$ entgegengesetztes Vorzeichen. Im Bild der stehenden Welle (Kundtsches Rohr) ist das der Schwingungsknoten: links und rechts davon ist Bewegung, am Knoten selbst nicht <span class="zeit">[Aufn. 1:09]</span>.

Es gibt zwei Arten, die man „ganz deutlich unterscheiden“ muss <span class="zeit">[Aufn. 1:15]</span>: **innere, gebogene** (kugelförmige) und **ebene**. In der Fachsprache heißen sie *radiale Knoten* (Kugelschalen um den Kern, Nullstellen von $R_{nl}$) und *Winkelknoten* (Flächen durch den Kern, Nullstellen von $Y_l^m$).

<figure>

<img src="/abbildungen/grundchem/2026-12-11-quantenmechanik-und-atomorbitale/tafel_knoten.jpg" alt="Das Tafelbild der beiden Knotenformeln (Aufn. [Aufn. 1:21]). Oben: „Anzahl innerer (gebogener) Knotenflächen pro Orbitallappen “, unten: „Anzahl der e" style="width:62%" loading="lazy" />

<figcaption>

Abbildung 3: Das Tafelbild der beiden Knotenformeln (Aufn. <span class="zeit">[Aufn. 1:21]</span>). Oben: „Anzahl innerer (gebogener) Knotenflächen pro Orbitallappen $\widehat=n-1$“, unten: „Anzahl der ebenen Knotenflächen $\widehat=l$“. An beiden Rahmen steht oben links ein rotes Kreuz im Kreis. *Eigene Aufnahme in der Vorlesung.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Original der Tafel, *falsch* in dieser Form:** (1) Zahl der inneren (gebogenen) Knotenflächen $=n-1$. (2) Zahl der ebenen Knotenflächen $=l$.
>
> **Korrekt für wasserstoffartige Atomorbitale in der reellen Darstellung:**
>
> <a id="gl-knoten"></a>
>
> $$
> \underbrace{n-l-1}_{\text{radiale (kugelförmige) Knoten}}\;+\;\underbrace{l}_{\text{Winkelknoten}}\;=\;\underbrace{n-1}_{\text{Knoten insgesamt}}
>
> \tag{9}
> $$
>
>
> - Die Zahl der radialen Knoten ist $n-l-1$. Die Tafelformel $n-1$ stimmt dafür nur bei s-Orbitalen ($l=0$).
>
> - Die Zahl der Winkelknoten ist $l$ (für die reellen Orbitale, siehe die Ergänzung unten). Sie sind *nicht immer eben*: $d_{z^2}$ hat zwei Kegelflächen bei $54{,}74^\circ$ und $125{,}26^\circ$.
>
> - $n-1$ ist die *Gesamtzahl*, nicht die der inneren Knoten.
>
> **Herkunft der Hervorhebung:** **D:** beide Aussagen an der Tafel mit Rahmen und rotem Kreuz im Kreis (Foto oben); <span class="zeit">[Aufn. 1:03]</span> „eine Geschichte, die sehr, sehr wichtig ist“; <span class="zeit">[Aufn. 1:15]</span> „Das muss man ganz deutlich unterscheiden: diese inneren Knoten und die ebenen Knoten“. Der Dozent bemerkte selbst, dass die Formeln nicht stimmen, und korrigierte sich <span class="zeit">[Aufn. 1:20]</span> bis <span class="zeit">[Aufn. 1:24]</span>; was danach an der Tafel stand, ist nicht dokumentiert. **M:** beide Aussagen mit rotem Rahmen und Kreuz im Kreis, später „Falsch“ und „wahrsch.: $n-l-1$“.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Radiale Knoten.** Der Radialteil ist $R_{nl}\propto r^l\,\mathrm{e}^{-r/(na_0)}\cdot(\text{Polynom vom Grad }n-l-1)$. Das Polynom hat $n-l-1$ Nullstellen, jede ist eine Kugelfläche. Der Faktor $r^l$ ist nur bei $r=0$ null und die Exponentialfunktion nie.
>
> **Winkelknoten: reelle und komplexe Orbitale.** Die Aussage „$l$ Winkelknoten“ gilt für die *reellen* Orbitale (die der Tafel). Dort ist $\Phi\propto\cos(m\varphi)$ oder $\sin(m\varphi)$ mit $\left|m\right|$ Ebenen durch die $z$-Achse. Dazu kommen $l-\left|m\right|$ Kegel um die $z$-Achse, deren Öffnungswinkel die Nullstellen von $\Theta_l^{\left|m\right|}(\theta)$ sind (ein Kegel mit $\theta=90^\circ$ ist die $xy$-Ebene). Zusammen sind es $\left|m\right|+(l-\left|m\right|)=l$.
>
> Die *komplexen* Kugelflächenfunktionen $Y_l^m\propto\Theta_l^{\left|m\right|}(\theta)\,\mathrm{e}^{\mathrm{i}m\varphi}$ verhalten sich anders: Es ist $\left|\mathrm{e}^{\mathrm{i}m\varphi}\right|=1$, also verschwindet $\left|Y_l^m\right|^2$ nur auf den $l-\left|m\right|$ Kegeln (und für $m\neq0$ auf der $z$-Achse). Die $\left|m\right|$ Knotenebenen gibt es dort nur im Real- und im Imaginärteil von $\psi$, nicht in der Dichte. Die Zahl $l$ zählt also die Knoten der reellen Orbitale oder der Real- und Imaginärteile, nicht die Nullstellen der Dichte eines komplexen $Y_l^m$.

| Orbital | $n$ | $l$ | radial $n-l-1$ | Winkel $l$ | gesamt $n-1$ |
|:---|:--:|:--:|:--:|:--:|:---|
| 1s | 1 | 0 | 0 | 0 | 0 |
| 2s | 2 | 0 | 1 (Kugel $r=2\,a_0$) | 0 | 1 |
| 2p | 2 | 1 | 0 | 1 (Ebene) | 1 |
| 3s | 3 | 0 | 2 ($r=1{,}90$ und $7{,}10\,a_0$) | 0 | 2 |
| 3p | 3 | 1 | 1 ($r=6\,a_0$) | 1 (Ebene) | 2 |
| 3d | 3 | 2 | 0 | 2 (Ebenen, bei $d_{z^2}$ Kegel) | 2 |

Die Zahlen gelten für die reellen Orbitale. Die Radien gelten für Wasserstoff in Einheiten des Bohrschen Radius $a_0$. An $2p$ und $3d$ sieht man, dass die Tafelformel $n-1$ für radiale Knoten falsch ist: Sie gäbe für $2p$ einen und für $3d$ zwei radiale Knoten, in Wahrheit sind es keine. Der Dozent sagte selbst, $d$-Orbitale hätten „keine inneren Knotenflächen“ <span class="zeit">[Aufn. 1:19]</span>.

> [!MERKE] Merke
> **Eigene Empfehlung.** Merke zuerst die Gesamtzahl $n-1$. Sie teilt sich in $l$ Winkelknoten und $n-l-1$ radiale Knoten. Prüfe jede Knotenaussage an $1s$, $2p$ und $3d$ gegen.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist eine Knotenfläche? Welche Knotenzahlen hat $4d$, und warum gilt $l$ Winkelknoten nur für reelle Orbitale?
>
> **Muster:** Fläche mit $\psi=0$, $\psi$ wechselt das Vorzeichen. $4d$: radial $1$, Winkel $2$, gesamt $3$. Bei komplexen $Y_l^m$ hat die Dichte nur die Kegel, die Ebenen gibt es nur im Real- und Imaginärteil.

## 8 Typische Fehler

1.  $\psi$ ist keine Wahrscheinlichkeit. Die Dichte ist $\left|\psi\right|^2$, erst das Integral über ein Volumen ist eine Wahrscheinlichkeit.

2.  Das Vorzeichen eines Lappens ist das Vorzeichen von $\psi$, keine Ladung.

3.  Das Maximum von $D(r)$ ist nicht der Ort der größten Dichte: Beim 1s-Orbital liegt $\left|\psi\right|^2$ am Kern am größten, $D(r)$ bei $r=a_0$.

4.  Es gibt keine 100-Prozent-Kontur, und der Polarplot einer Winkelfunktion ist keine Kontur.

5.  $R(r)$ ist kein Abstand, zwischen $\Theta$ und $\Phi$ steht ein Produkt.

6.  $n$ ist nicht die Zahl der Knotenflächen: gesamt $n-1$, radial $n-l-1$, Winkel $l$ (reelle Orbitale).

7.  Nicht alle d-Orbitale haben dieselbe Form, und $p_x$, $p_y$ haben kein scharfes $L_z$.

8.  Die Quantelung der Energie gilt im Wasserstoffproblem für gebundene Zustände, nicht für $E>0$.

## 9 Rechenbeispiele

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): de-Broglie-Wellenlänge eines beschleunigten Elektrons
> Ein Elektron wird aus der Ruhe mit $U=100\,\mathrm V$ beschleunigt. Aus $e\,U=\tfrac12m\,v^2$ folgt $p=\sqrt{2\,m\,e\,U}$ und
>
> $$
> \lambda=\frac{h}{\sqrt{2\,m\,e\,U}}=\frac{6{,}626\cdot10^{-34}}{\sqrt{2\cdot9{,}109\cdot10^{-31}\cdot1{,}602\cdot10^{-19}\cdot100}}\,\mathrm m\approx0{,}123\,\mathrm{nm}.
> $$
>
> Gültigkeit: $v\approx5{,}9\cdot10^6\,\mathrm{m/s}$ ist nur etwa $2\,\%$ von $c$, die Näherung $p=m\,v$ ist erlaubt. Die Wellenlänge liegt in der Größe von Atomabständen.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Wahrscheinlichkeit im 1s-Orbital
> Für $R=a_0$ gibt Gleichung [(5)](#gl-p97) $P(r<a_0)=1-\mathrm{e}^{-2}(1+2+2)=1-5\,\mathrm{e}^{-2}\approx0{,}323$. Das Elektron ist mit etwa $32\,\%$ innerhalb der ersten Bohrschen Bahn und mit $68\,\%$ außerhalb.

## 10 Übungsaufgaben

Eigene Übungen. Sie sagen nichts darüber, was geprüft wird. A1 übt die vom Dozent genannten Quantenzahlen. Zuerst ohne Blick in die Lösungen rechnen.

1.  Welche Tripel $(n,l,m)$ sind erlaubt? (a) $(2,2,0)$, (b) $(3,1,-2)$, (c) $(4,3,-3)$, (d) $(1,0,0)$. Wie viele Orbitale und Elektronen hat die Schale $n=3$?

2.  Gib für $5p$ und für $3d_{z^2}$ die radialen Knoten, Winkelknoten und die Gesamtzahl an.

3.  Ein Elektron hat $v=2{,}19\cdot10^6\,\mathrm{m/s}$. Berechne $\lambda$ und vergleiche sie mit dem Umfang $2\pi a_0$ ($a_0=0{,}0529\,\mathrm{nm}$).

4.  Wie groß ist die Wahrscheinlichkeit, das 1s-Elektron bei $r<3\,a_0$ zu finden?

5.  Welche Werte von $L_z$ sind für ein $3d$-Elektron erlaubt (größter Wert in $\mathrm{J\,s}$)? Wie groß ist $\left|\mathbf L\right|$?

6.  Bei $E=-3{,}4\,\mathrm{eV}$ und bei $E=+3{,}4\,\mathrm{eV}$ im Feld eines Protons: Wann ist die Energie im behandelten Wasserstoffproblem gequantelt?

## 11 Lösungen

1.  (a) Nein, $l=2>n-1=1$. (b) Nein, $\left|m\right|=2>l=1$. (c) Ja ($4f$). (d) Ja ($1s$). Schale $n=3$: $1+3+5=9=n^2$ Orbitale, $2n^2=18$ Elektronen.

2.  $5p$: radial $5-1-1=3$, Winkel $1$, gesamt $4$. $3d_{z^2}$: radial $0$, Winkel $2$ (zwei Kegel), gesamt $2$.

3.  $\lambda=h/(m\,v)\approx3{,}32\cdot10^{-10}\,\mathrm m=0{,}332\,\mathrm{nm}$. Umfang $2\pi\cdot0{,}0529\,\mathrm{nm}=0{,}332\,\mathrm{nm}$: genau eine Wellenlänge passt auf die Bahn ($n=1$, Bohrsches Modell).

4.  $P=1-\mathrm{e}^{-6}(1+6+18)=1-25\,\mathrm{e}^{-6}\approx0{,}938$, also etwa $94\,\%$.

5.  $m=-2,\dots,+2$, also $L_z=-2\hbar,\dots,+2\hbar$, der größte ist $2\hbar=2{,}11\cdot10^{-34}\,\mathrm{J\,s}$. $\left|\mathbf L\right|=\sqrt6\,\hbar\approx2{,}45\,\hbar$ ist größer als $2\hbar$.

6.  Bei $-3{,}4\,\mathrm{eV}$ (gebunden): erlaubt sind nur $E_n=-13{,}6\,\mathrm{eV}/n^2$, hier $n=2$. Bei $+3{,}4\,\mathrm{eV}$ ist das Elektron nicht gebunden, es gibt Lösungen für jede Energie.

<a id="sec-zusammenfassung"></a>

## 12 Zusammenfassung

Schreibe zuerst aus dem Kopf auf, was zu jedem Stichwort gehört, und vergleiche dann.

| Begriff | Definition oder Formel | Größen und Gültigkeit |
|:---|:---|:---|
| Dualismus | Ein Objekt verhält sich je nach Versuch wie Teilchen oder Welle; $\lambda=h/p\approx h/(m\,v)$ | $h=6{,}626\cdot10^{-34}\,\mathrm{J\,s}$; Näherung für $v\ll c$ |
| Schrödinger-Gleichung (Tafel) | $\partial_x^2\psi+\partial_y^2\psi+\partial_z^2\psi+\dfrac{8\pi^2m}{h^2}(E-V)\psi=0$, gleichwertig $\hat H\psi=E\psi$ | stationär, nichtrelativistisch; im Wasserstoffproblem sind die gebundenen Zustände ($E<0$) gequantelt, $E_n=-13{,}6\,\mathrm{eV}/n^2$ |
| Wellenfunktion, Dichte | $\psi$ in $\mathrm m^{-3/2}$; $\mathrm{d}P=\left\vert \psi\right\vert ^2\mathrm{d}\tau$ dimensionslos; Dichte $\left\vert \psi\right\vert ^2$ in $\mathrm m^{-3}$ | $\psi$ kann negativ sein, $\left\vert \psi\right\vert ^2\ge0$; $\int\left\vert \psi\right\vert ^2\mathrm{d}\tau=1$ nur für gebundene Zustände, Streuzustände ($E>0$) sind nicht so normierbar |
| Kontur | Fläche mit festem Anteil der Wahrscheinlichkeit, z. B. $97\,\%$ | 1s: $P(r<R)=1-\mathrm{e}^{-2R/a_0}(1+\frac{2R}{a_0}+\frac{2R^2}{a_0^2})<1$; $97\,\%$ bei $3{,}49\,a_0$, $a_0=0{,}0529\,\mathrm{nm}$ |
| Produktansatz | $\psi_{nlm}=R_{nl}(r)\,Y_l^m(\theta,\varphi)$ | $R$: Größe; $Y=\Theta\cdot\Phi$: Form; Zentralpotenzial |
| Quantenzahlen | $n=1,2,\dots$; $l=0,\dots,n-1$; $m=-l,\dots,l$ | $2l+1$ Orbitale je $l$, $n^2$ je $n$; $m_s=\pm\frac12$ |
| Drehimpuls | $\left\vert \mathbf L\right\vert =\sqrt{l(l+1)}\,\hbar$; $L_z=m\hbar$ | $\left\vert \mathbf L\right\vert $ für alle Orbitale zu $l$, auch reelle; $L_z=m\hbar$ scharf bei komplexen $Y_l^m$ und bei allen reellen Orbitalen mit $m=0$ (s, $p_z$, $d_{z^2}$), nicht bei $p_x$, $p_y$ |
| Knotenfläche | $\psi=0$, Vorzeichenwechsel; radial $n-l-1$, Winkel $l$, gesamt $n-1$ | Knotenzahlen für reelle wasserstoffartige Orbitale; Winkelknoten sind Ebenen oder Kegel |
| Vorzeichen eines Lappens | Vorzeichen von $\psi$, nicht Ladung | relatives Vorzeichen: bindend (gleich) oder antibindend (entgegengesetzt) |

**Quellen.** Fotos, Mitschrift und Aufnahme der Vorlesung vom 11. Dezember 2026 und die Langfassung mit ihrem Quellenverzeichnis. Die Rechnungen dieses Lernskripts habe ich nachgerechnet.
