---
title: "Lernskript zum Vortrag 09.12.2026"
description: "Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen."
weight: 2
---

- **Thema:** Chiralitätsinduzierte Spinselektivität in supraleitenden Einzelmolekül-Kontakten
- **Veranstaltung:** Wissenschaftsforum der TU Ilmenau
- **Dokument:** Lernskript (kompakte Lernfassung)
- **Vortrag vom:** 9. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

*Zum Lernen und Verstehen, für Studierende der Technischen Physik*

## 1 So benutzt du dieses Lernskript

Dies ist die Lernfassung des Skripts zum Vortrag vom 9. Dezember 2026 (die *Langfassung*). Der Vortrag war englisch und gehörte zum Wissenschaftsforum, es gibt keine Prüfung dazu. Das Lernskript soll dir helfen, die Ideen aktiv zu verstehen und zu unterscheiden, was der Vortrag *sagte*, was *gemessen*, was *berechnet oder gedeutet* wurde und was *offen* ist. Jeder Abschnitt endet mit einem Selbsttest samt Muster, danach folgen Aufgaben, Lösungen und eine Zusammenfassung als Tabelle. Folien, Zeitstempel, Literaturangaben, Anekdoten (Schnecke, Neutrinos, Wu-Experiment) und das Publikumsgespräch stehen nur in der Langfassung.

**Farben.** Normaler Text: Inhalt des Vortrags. **Violett** „Besonders wichtig“: vom Referenten ausdrücklich zum Merken hervorgehoben (Zeitstempel <span class="zeit">[Aufn. h:mm]</span> der Aufnahme). **Grün:** Ergänzungen, Herleitungen, Rechenbeispiele. **Orange:** Unsicheres. **Rot:** typische Fehler. **Türkis:** Selbsttests. Ein Prüfungshinweis wurde nicht gegeben.

**Hervorhebungen im Überblick.** Der Referent hob nur eine Sache ausdrücklich hervor: zwei Dinge zu den YSR-Zuständen, „die man sich merken soll“ (<span class="zeit">[Aufn. 23:21]</span>, Abschnitt [4.2](#sec-ysr)). Die einzige Formel des Vortrags ist die für den Parameter $\alpha$ <span class="zeit">[Aufn. 29:28]</span>. Es gab Folien und keine Tafel. Markierungen einer Mitschrift sind in der Langfassung nicht erfasst und hier nicht enthalten. Das Transkript der Aufnahme ist an einigen Stellen lückenhaft, die Messwerte stammen von den Folien.

## 2 Lernziele

Nach dem Durcharbeiten kannst du

1.  Chiralität, Enantiomere und racemische Gemische definieren,

2.  den CISS-Effekt mit der Spinpolarisation $P$ beschreiben und sagen, was daran geklärt und was offen ist,

3.  erklären, warum Zwei-Kontakt-Messungen mit Magnetisierungsumkehr mehrdeutig sind und wie das Experiment das umgeht,

4.  das Rastertunnelexperiment mit supraleitender Spitze, YSR-Zuständen und Cobaltocen beschreiben,

5.  den Parameter $\alpha$, die Messwerte und die Deutung der Gruppe einordnen.

## 3 Chiralität und der CISS-Effekt

### 3.1 Chiralität

**Definition.** Ein Objekt heißt *chiral*, wenn es sich nicht durch Drehen und Verschieben mit seinem Spiegelbild zur Deckung bringen lässt, wie eine linke und eine rechte Hand <span class="zeit">[Aufn. 2:38]</span>. Die beiden spiegelbildlichen Formen heißen *Enantiomere*. Ein *racemisches Gemisch* enthält beide zu gleichen Teilen und ist optisch inaktiv, weil sich die Drehungen der Polarisationsebene aufheben. Eine enantiomerenreine Probe dreht die Ebene <span class="zeit">[Aufn. 3:34]</span>. Pasteur löste so das Rätsel der Weinsäuresalze, indem er händige Kristalle mit der Pinzette trennte <span class="zeit">[Aufn. 4:25]</span>. *Homochiralität* heißt, dass nur eine Händigkeit vorkommt (zum Beispiel bei den Aminosäuren der Natur).

Der Vortrag nannte als Beispiele, dass Chiralität zählt: Geruch (Limonen: Zitrone und Orange <span class="zeit">[Aufn. 5:47]</span>), Paritätsverletzung der schwachen Wechselwirkung (Wu-Experiment) und die Helizität der Neutrinos <span class="zeit">[Aufn. 7:47]</span>.

> [!ACHTUNG] Vorsicht
> **Zwei Bedeutungen von „chiral“.** In der Chemie meint es die räumliche Form eines Moleküls. In der Teilchenphysik ist die *Chiralität* eine Eigenschaft des Feldes bei Lorentztransformationen. Die *Helizität* (Vorzeichen der Spinprojektion auf die Bewegungsrichtung) ist nur für masselose Teilchen fest. Neutrinos haben Masse, „nur linkshändig“ ist eine Vereinfachung: Die schwache Wechselwirkung koppelt an die linkshändige Chiralität.

### 3.2 Der CISS-Effekt

**Definition.** *Chiralitätsinduzierte Spinselektivität* (CISS, *chirality-induced spin selectivity*) ist die bevorzugte Übertragung einer Spinrichtung beim Elektronentransport durch ein chirales, insbesondere helikales Molekül. Für die beiden Enantiomere ist die bevorzugte Richtung entgegengesetzt <span class="zeit">[Aufn. 9:26]</span>. Als Maß dient die *Spinpolarisation*

$$
P=\frac{I_\uparrow-I_\downarrow}{I_\uparrow+I_\downarrow},\qquad -1\le P\le1 ,
$$

mit den Strömen $I_\uparrow$, $I_\downarrow$ der beiden Spinrichtungen. $\left|P\right|=1$ wäre vollständig, $P=0$ keine Polarisation. *Bevorzugt* heißt nicht *vollständig*.

Gefunden wurde der Effekt 1999 in einer Photoelektronenspektroskopie-Messung an dünnen Filmen aus helikalen Molekülen <span class="zeit">[Aufn. 9:33]</span>. Der Vortrag betonte, dass der **mikroskopische Ursprung nach 27 Jahren noch nicht geklärt** ist <span class="zeit">[Aufn. 10:37]</span>.

**Anschauliches Bild.** Läuft ein Elektron durch eine Schraube, wirkt sie wie eine Spule, der Strom erzeugt ein Magnetfeld, und der Spin passt bevorzugt dazu <span class="zeit">[Aufn. 11:17]</span>. Dahinter steckt die Spin-Bahn-Kopplung. Der Referent nannte das ein grobes Bild und „überhaupt nicht der endgültige Mechanismus“ <span class="zeit">[Aufn. 12:01]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Spin-Bahn-Kopplung hat die Form $H_\mathrm{SO}\propto(\nabla V\times\vec p)\cdot\vec\sigma$ ($V$ Potenzial, $\vec p$ Impuls, $\vec\sigma$ Paulimatrizen). Ohne Strom haben beide Spinrichtungen dieselbe Energie (*Kramers-Entartung*, bei ungerader Elektronenzahl und intakter Zeitumkehr). Ein Strom bricht die Zeitumkehrsymmetrie und kann die Entartung aufheben <span class="zeit">[Aufn. 12:38]</span>. Größenordnung: Für $B=0{,}3\,\mathrm T$ und $g=2$ ist die Aufspaltung $g\mu_\mathrm BB\approx35\,\mu\mathrm{eV}$, bei $5\,\mathrm K$ ist $k_\mathrm{B}T\approx431\,\mu\mathrm{eV}$, also zehnmal größer. Das Spulenbild liefert allein nur eine kleine Aufspaltung. Das berechnete Feld von etwa $0{,}3\,\mathrm T$ (Folie) ist eine Rechnung, keine Messung.

**Anwendung Sauerstoffreduktion.** Der Triplett-Grundzustand von $\mathrm O_2$ ($\alpha\alpha$, $\alpha\beta+\beta\alpha$, $\beta\beta$) ist entartet. Nähert sich $\mathrm O_2$ einem chiralen Molekül, wird die Entartung aufgehoben (Arbeit von 2022), die enthalpische und die entropische Barriere sinken, weil die Schicht nur die passenden Spins liefert <span class="zeit">[Aufn. 14:13]</span>. Mit einer achiralen Schicht gibt es das nicht. Die Angabe „einer von vier Fällen“ und „100 % Effizienz“ ist in der Aufnahme unklar.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist ein Racemat, und warum ist es optisch inaktiv?
>
> 2.  Definiere CISS und $P$. Was ist geklärt, was offen?
>
> **Muster:** (1) Gemisch beider Enantiomere zu gleichen Teilen, die Drehungen der Polarisationsebene heben sich auf. (2) Bevorzugte Spinrichtung beim Transport durch ein chirales Molekül, $P=(I_\uparrow-I_\downarrow)/(I_\uparrow+I_\downarrow)$. Der Effekt ist seit 1999 beobachtet, sein mikroskopischer Ursprung ist offen, das Spulenbild ist nur anschaulich.

## 4 Das Experiment

### 4.1 Das Problem der Zwei-Kontakt-Messung

Übliche Zwei-Kontakt-Messungen (*two-terminal junctions*) nutzen Moleküle auf einem ferromagnetischen Substrat und eine nichtmagnetische Spitze. Kehrt man die Magnetisierung um, vertauschen sich die Kennlinien der Enantiomere. Das wird als CISS gedeutet <span class="zeit">[Aufn. 17:35]</span>. Der Einwand <span class="zeit">[Aufn. 17:58]</span>: Die Moleküle haben auf der Elektrode ein *Kontaktpotential*, das vom Enantiomer abhängt und sich bei Umkehr der Magnetisierung ändert. Es ändert die Transportbarriere und damit den Widerstand <span class="zeit">[Aufn. 18:43]</span>.

> [!MERKE] Merke
> Eine Änderung der Kennlinie bei Umkehr der Magnetisierung ist kein eindeutiger Beweis für CISS, weil das Kontaktpotential CISS nachahmen kann. Die Motivation der Gruppe: CISS in einer Zwei-Kontakt-Anordnung messen, *ohne die Magnetisierung umzukehren* <span class="zeit">[Aufn. 19:12]</span>.

### 4.2 Rastertunnelspektroskopie mit supraleitender Spitze

Der Aufbau <span class="zeit">[Aufn. 19:28]</span>: Einkristall aus Blei (Pb(111)) als Probe, eine Blei-Spitze, beide supraleitend, und an der Spitze eine magnetische Verunreinigung (hier ein Molekül). Das ganze Experiment läuft im Ultrahochvakuum bei tiefer Temperatur (knapp unter $5\,\mathrm K$) <span class="zeit">[Aufn. 21:34]</span>.

**Tunnelspektroskopie.** Zwischen Spitze und Probe liegt die Spannung $V$, gemessen wird die Strom-Spannungs-Kennlinie, ihre Ableitung $\mathrm dI/\mathrm dV$ liefert unter Voraussetzungen die Zustandsdichte <span class="zeit">[Aufn. 20:49]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Bei konstanter Zustandsdichte der Spitze, kleiner Temperatur und energieunabhängigem Tunnelmatrixelement gilt $\mathrm dI/\mathrm dV\propto\rho_\mathrm s(eV)$. **Gültigkeit:** Hier sind Spitze und Probe supraleitend und die Spitze hat YSR-Zustände, ihre Zustandsdichte ist nicht konstant. Dann ist $\mathrm dI/\mathrm dV$ eine Faltung beider Zustandsdichten und gibt die Zustandsdichte der Probe nicht direkt wieder.

**Cooper-Paare und YSR-Zustände.** Ein *Cooper-Paar* ist ein gebundenes Elektronenpaar im Supraleiter. Die *BCS-Energielücke* $\Delta$ ist die kleinste Anregungsenergie, im Spektrum eines reinen Supraleiters gibt es zwischen $-\Delta$ und $+\Delta$ keine Zustände. Eine magnetische Verunreinigung koppelt mit der Austauschwechselwirkung $J$ an das Kondensat. Bei Spin $\tfrac12$ entsteht ein einzelnes Paar von *Yu-Shiba-Rusinov-Zuständen* (YSR) in der Lücke <span class="zeit">[Aufn. 22:41]</span>. Voraussetzung ist ein konventioneller $s$-Wellen-Supraleiter und ein einziger Streukanal (ein Orbital, isotrope Austauschkopplung). Bei mehreren Orbitalen, Anisotropie oder größerem Spin (Mangancluster) gibt es mehrere Paare.

> [!WICHTIG] Besonders wichtig
> <a id="sec-ysr"></a> (1) Es gibt ein **einzelnes Paar** gebundener Zustände innerhalb der Energielücke, sie treten wegen der Elektron-Loch-Symmetrie paarweise auf. (2) Diese Zustände sind **spinpolarisiert**. Das wird im Experiment gebraucht.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 23:21]</span>: „zwei Dinge, die man sich merken soll“. Die Aussagen stehen auf der Folie und wurden gesprochen <span class="zeit">[Aufn. 23:02]</span>, <span class="zeit">[Aufn. 23:30]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Für einen klassischen Spin ist $\varepsilon=\Delta\,\frac{1-\kappa^2}{1+\kappa^2}$ mit der Kopplung $\kappa\propto JS$ und der Zustandsdichte im Normalzustand (Konventionen für $\kappa$ uneinheitlich). Für $\kappa\to0$ liegt der Zustand an der Lückenkante $\varepsilon\to\Delta$, für $\kappa=1$ bei null.

**Idee.** Das Heptahelicen ($M$ und $P$, sieben Ringe, eine Windung <span class="zeit">[Aufn. 16:02]</span>) liegt zwischen Spitze und Probe. Bei positiver Spannung fließt der Strom von der Spitze zur Probe. Überträgt das $M$-Enantiomer bevorzugt Spin up, ist der Strom dort hoch. Bei negativer Spannung läuft der Strom umgekehrt und passt bevorzugt Spin down, für $P$ ist alles vertauscht <span class="zeit">[Aufn. 24:28]</span>. Aus den *Amplituden der YSR-Zustände* kann man ablesen, ob CISS wirkt <span class="zeit">[Aufn. 25:03]</span>. Hinzu kommen *thermische Repliken*: Bei endlicher Temperatur ist der YSR-Zustand etwas besetzt und tunnelt schon bei $eV=\Delta-\varepsilon$ statt $\Delta+\varepsilon$ <span class="zeit">[Aufn. 25:35]</span>.

**Spin-$\tfrac12$-Sonde.** Als Verunreinigung nimmt die Gruppe *Cobaltocen* (ein Kobaltatom zwischen zwei Kohlenstoff-Fünfringen <span class="zeit">[Aufn. 26:26]</span>) mit Spin-Dublett-Grundzustand. Dass es nach der Adsorption an der Spitze den Spin-Dublett-Zustand behält und ein einzelnes YSR-Paar liefert, hätten zwei andere Gruppen gezeigt <span class="zeit">[Aufn. 27:13]</span> (nicht von mir geprüft).

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum beweist die Kennlinienänderung bei Magnetisierungsumkehr nicht CISS?
>
> 2.  Welche zwei Eigenschaften der YSR-Zustände braucht das Experiment? Was ist $\Delta$?
>
> **Muster:** (1) Das Kontaktpotential der Moleküle hängt vom Enantiomer und von der Magnetisierung ab und ändert den Widerstand auch ohne CISS. (2) Ein einzelnes Paar in der Lücke, spinpolarisiert. $\Delta$ ist die BCS-Lücke, die kleinste Anregungsenergie des Supraleiters.

## 5 Messung, Deutung und offene Fragen

### 5.1 Der Parameter $\alpha$

Die einzige Formel des Vortrags <span class="zeit">[Aufn. 29:28]</span> zerlegt den Tunnelstrom in Spin-up- und Spin-down-Anteile (Spitze $t$ zur Probe $s$ und zurück):

$$
I=\tfrac12\Bigl[(1+\alpha)\,I^{\uparrow}_{t\to s}+(1-\alpha)\,I^{\downarrow}_{t\to s}-(1-\alpha)\,I^{\uparrow}_{s\to t}-(1+\alpha)\,I^{\downarrow}_{s\to t}\Bigr].
$$

$\alpha$ ist ein Anpassungsparameter des Modells, der die Spinpolarisation des Tunnelstroms beschreibt, aber nicht unmittelbar gemessen wird. Als idealisierte Grenzfälle gelten $\alpha=1$ ($M$ überträgt nur Spin up) und $\alpha=-1$ ($P$ nur Spin down), $\alpha=0$ keine Polarisation <span class="zeit">[Aufn. 29:35]</span>. Erwartet wurden die Grenzfälle nicht, nur Unterschiede. Die Kontrollmessung mit der Cobaltocen-Spitze über Pb(111) ergibt $\alpha=0$ <span class="zeit">[Aufn. 30:25]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Gültigkeit.** Wären die Ströme ohne Gewichtung gleich groß, wäre $\alpha$ genau $P$. Im allgemeinen Fall ist $\alpha$ ein Fitparameter, nicht unmittelbar eine gemessene Polarisation. Für $\alpha=1$ ist $I=I^\uparrow_{t\to s}-I^\downarrow_{s\to t}$ (das Bild von $M$), für $\alpha=-1$ ist $I=I^\downarrow_{t\to s}-I^\uparrow_{s\to t}$.

### 5.2 Ergebnisse

Das Heptahelicen ordnet sich auf Pb(111) in *enantiomerenreinen Domänen* an, die Natur trennt wie bei Pasteur <span class="zeit">[Aufn. 31:27]</span>. Welches Enantiomer vorliegt, liest man aus submolekular aufgelösten Bildern <span class="zeit">[Aufn. 32:07]</span>. Spektroskopie an der hellsten Stelle des Moleküls ergibt (Mittelwerte aus Histogrammen, von der Folie abgelesen):

|                |       $B=0$       |      $B\ne0$      |
|:---------------|:-------------------:|:-------------------:|
| $(M)$-\[7\]H | $0{,}09\pm0{,}05$ | $0{,}06\pm0{,}03$ |
| $(P)$-\[7\]H | $0{,}12\pm0{,}03$ | $0{,}17\pm0{,}05$ |

Bei $B=0$ ist $\alpha$ überraschend schon endlich und bei beiden Enantiomeren positiv und ähnlich groß <span class="zeit">[Aufn. 33:30]</span>. Im Magnetfeld wird $\alpha$ beim $M$ etwas kleiner, beim $P$ größer, der Referent nannte den Unterschied der Histogramme statistisch signifikant <span class="zeit">[Aufn. 34:39]</span> (nicht von mir überprüft). Dass $\alpha$ weit von $\pm1$ entfernt ist, erklärte der Referent mit schwer handhabbaren Kontakten und nur etwa zehn Spektren je Spitze <span class="zeit">[Aufn. 35:08]</span>.

> [!UNSICHER] Noch nicht sicher
> Die Folie nennt $\pm$, aber nicht, ob es Standardabweichungen oder Fehler des Mittelwerts sind. Signifikanz habe ich nicht nachgerechnet. Welche Veröffentlichung diese Daten enthält, ist unbekannt.

### 5.3 Deutung der Gruppe

Eine Rechnung eines Theoretikers zeigt: Fließt ein Strom durch ein helikales Molekül, sind beide Enden entgegengesetzt spinpolarisiert <span class="zeit">[Aufn. 36:56]</span>. Daraus baut die Gruppe das Modell <span class="zeit">[Aufn. 37:07]</span>: Die Spinpolarisation am Molekülende erzeugt über die magnetische Austauschwechselwirkung ein *inneres Feld*, das die Entartung des Cobaltocen-Dubletts aufhebt, diese Struktur wird den YSR-Zuständen aufgeprägt, und schon bei $B=0$ gibt es einen spinpolarisierten Strom, also $\alpha\ne0$. Ein äußeres Feld ist beim einen Enantiomer dem inneren entgegengerichtet ($\alpha$ sinkt) und beim anderen gleichgerichtet ($\alpha$ steigt) <span class="zeit">[Aufn. 39:06]</span>.

> [!MERKE] Merke
> Das ist die *Idee der Gruppe* („das ist unsere Idee“), nicht ein bestätigter Mechanismus <span class="zeit">[Aufn. 39:50]</span>. Messung (Tabelle) und Deutung (inneres Feld) sind zu trennen.

### 5.4 Offene Fragen

Die Schlussfolgerungen <span class="zeit">[Aufn. 40:28]</span>: neuer Zugang zu CISS ohne Magnetisierungsumkehr, CISS auf der Ebene eines einzelnen Enantiomers, zwei offene Fragen und mögliche Einsichten zur Onsager-Casimir-Reziprozität.

- **Braucht CISS Nichtgleichgewicht?** Die Gruppe misst bei sehr kleinen Spannungen um $1\,\mathrm{meV}$, nahe am Gleichgewicht <span class="zeit">[Aufn. 41:11]</span>. Das müsse man vielleicht überdenken <span class="zeit">[Aufn. 41:28]</span>.

- **Ist eine Gleichgewichts-Spinpolarisation in chiraler Materie erlaubt?** Der Referent sagte, die Onsager-Casimir-Relationen verböten CISS im linearen Transport <span class="zeit">[Aufn. 41:32]</span>.

> [!ACHTUNG] Vorsicht
> Das ist eine Kurzfassung. Nach der Literatur betrifft die Einschränkung vor allem Magnetwiderstände in Zwei-Kontakt-Messungen bei linearer Antwort und vollständiger Umkehr von Feld oder Magnetisierung. Sie schließt nicht grundsätzlich aus, dass ein chirales System einen spinpolarisierten Strom erzeugt. Was gilt, hängt von der Messanordnung ab (Zahl der Kontakte, magnetische Elektroden, Relaxation, linear oder nichtlinear). Die Frage ist umstritten. Auch „nahe am Gleichgewicht“ ist zu prüfen: $1\,\mathrm{mV}$ entspricht $1\,\mathrm{meV}\approx2{,}3\,k_\mathrm{B}T$ bei $5\,\mathrm K$.

Zum Jahn-Teller-Effekt beim Cobaltocen nach der Adsorption sagte der Referent „I don’t know“ <span class="zeit">[Aufn. 43:12]</span>.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was misst $\alpha$, und wie lauten die Erwartungen für $M$ und $P$?
>
> 2.  Was ist am Ergebnis bei $B=0$ überraschend, und wie erklärt es die Gruppe? Ist das gesichert?
>
> **Muster:** (1) Fitparameter für die Spinpolarisation des Tunnelstroms, nicht direkt gemessen. $\alpha=\pm1$ sind idealisierte Grenzfälle ($M$, $P$), erwartet waren nur Unterschiede. (2) $\alpha\ne0$ schon ohne Feld, bei beiden positiv. Erklärung: inneres Austauschfeld aus der Polarisation am Molekülende. Nicht bestätigt, nur Idee der Gruppe.

## 6 Rechenbeispiele

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Größenordnung der Spulenaufspaltung
> Für $B=0{,}3\,\mathrm T$, $g=2$ und $\mu_\mathrm B=57{,}9\,\mu\mathrm{eV}/\mathrm T$ ist $g\mu_\mathrm BB=2\cdot57{,}9\cdot0{,}3\,\mu\mathrm{eV}\approx35\,\mu\mathrm{eV}$. Bei $5\,\mathrm K$ ist $k_\mathrm{B}T=86{,}2\,\mu\mathrm{eV}/\mathrm K\cdot5\,\mathrm K=431\,\mu\mathrm{eV}$. Die Aufspaltung ist etwa zwölfmal kleiner als $k_\mathrm{B}T$.

## 7 Übungsaufgaben

Eigene Übungen. Zum Vortrag gab es keinen Prüfungshinweis.

1.  Ein Strom besteht aus $I_\uparrow=3\,\mathrm{nA}$ und $I_\downarrow=1\,\mathrm{nA}$. Berechne $P$.

2.  Das berechnete elektrische Feld der Folie ist $E=0{,}01$ in atomaren Einheiten ($1\ \mathrm{a.u.}=5{,}142\cdot10^{11}\,\mathrm{V/m}$). Rechne es in $\mathrm{V/nm}$ um und gib die Spannung über $1\,\mathrm{nm}$ an.

3.  Wie groß ist die thermische Besetzung eines YSR-Zustands bei $\varepsilon=1\,\mathrm{meV}$ und $5\,\mathrm K$ nach $1/(e^{\varepsilon/k_\mathrm BT}+1)$?

4.  Für $\kappa=0{,}5$ und $\kappa=1$: Wo liegt der YSR-Zustand relativ zu $\Delta$?

5.  Welche Spannungen gehören zur Hauptresonanz und zur thermischen Replik eines YSR-Zustands?

6.  Warum liegt $\alpha$ weit unter $1$? Nenne die Erklärung des Referenten.

## 8 Lösungen

1.  $P=(3-1)/(3+1)=0{,}5$.

2.  $0{,}01\cdot5{,}142\cdot10^{11}\,\mathrm{V/m}=5{,}14\cdot10^9\,\mathrm{V/m}=5{,}14\,\mathrm{V/nm}$. Über $1\,\mathrm{nm}$ also etwa $5\,\mathrm V$ (ein Volt über etwa $0{,}19\,\mathrm{nm}$).

3.  $k_\mathrm BT=0{,}431\,\mathrm{meV}$, $\varepsilon/k_\mathrm BT=2{,}32$, $1/(e^{2{,}32}+1)\approx0{,}089$, also etwa $9\,\%$.

4.  $\kappa=0{,}5$: $\varepsilon=\Delta\cdot0{,}75/1{,}25=0{,}6\,\Delta$. $\kappa=1$: $\varepsilon=0$, mitten in der Lücke. Für $\kappa\to0$ liegt er an der Kante $\varepsilon\to\Delta$.

5.  Hauptresonanz bei $eV=\Delta+\varepsilon$, thermische Replik bei $eV=\Delta-\varepsilon$ (kleinere Spannung).

6.  Die Kontakte sind schwer zu handhaben, die Moleküle liegen dicht, und es gibt nur etwa zehn Spektren je Spitze <span class="zeit">[Aufn. 35:08]</span>. Außerdem ist $\alpha$ ein Fitparameter und die Grenzfälle $\pm1$ sind idealisiert, erwartet waren nur Unterschiede.

## 9 Zusammenfassung

| Begriff | Definition oder Aussage | Einordnung |
|:---|:---|:---|
| Chiralität | nicht mit dem Spiegelbild deckungsgleich; Enantiomere; Racemat optisch inaktiv | Chemie: Form; Teilchenphysik: Feldeigenschaft |
| CISS | bevorzugte Spinrichtung durch chirales Molekül; $P=\frac{I_\uparrow-I_\downarrow}{I_\uparrow+I_\downarrow}$ | Effekt beobachtet (1999), Ursprung offen |
| Zwei-Kontakt-Problem | Magnetisierungsumkehr ändert Kontaktpotential und Widerstand | Kennlinienänderung kein Beweis für CISS |
| Supraleiter, YSR | Lücke $\Delta$; ein Paar spinpolarisierter Zustände bei $\pm\varepsilon$, $\varepsilon=\Delta\frac{1-\kappa^2}{1+\kappa^2}$ | violett: vom Referenten zum Merken genannt; ein Paar nur bei einem Streukanal im $s$-Wellen-Supraleiter |
| Spektroskopie | $\mathrm dI/\mathrm dV\propto\rho_\mathrm s$ bei konstanter Spitzenzustandsdichte | hier nicht direkt: Faltung; Replik bei $\Delta-\varepsilon$ |
| $\alpha$ | Fitparameter zur Spinpolarisation (nicht direkt gemessen), $\pm1$ idealisierte Grenzfälle | gemessen um $0{,}1$, $\alpha\ne0$ bei $B=0$; Signifikanz laut Referent |
| Deutung | inneres Austauschfeld aus Polarisation am Molekülende | Idee der Gruppe, nicht bestätigt |
| Offen | Nichtgleichgewicht? Gleichgewichts-Spinpolarisation erlaubt? | Onsager-Casimir nur im linearen Transport und anordnungsabhängig |

**Quellen.** Folien, Video und Aufnahme des Vortrags vom 9. Dezember 2026 und die Langfassung mit ihrem Quellenverzeichnis. Die Rechnungen habe ich nachgerechnet. Die Originalarbeiten habe ich nicht vollständig gelesen.
