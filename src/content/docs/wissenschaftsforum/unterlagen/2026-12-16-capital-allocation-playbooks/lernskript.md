---
title: "Lernskript zum Vortrag 16.12.2026"
description: "Der Stoff zum Lernen: Lernziele, Selbsttests, Übungsaufgaben mit Lösungen."
weight: 2
---

- **Thema:** Corporate Capital Allocation Playbooks and Firm Communication
- **Veranstaltung:** Wissenschaftsforum der TU Ilmenau
- **Dokument:** Lernskript (kompakte Lernfassung)
- **Vortrag vom:** 16. Dezember 2026
- **Gehalten von:** Jun.-Prof. Gerrit Köchling
- **Fachgebiet:** Finance
- **Semester:** Wintersemester 2026/27

*Zum Lernen und Verstehen, für Studierende der Technischen Physik*

## 1 So benutzt du dieses Lernskript

Dies ist die Lernfassung des Skripts zum Vortrag vom 16. Dezember 2026 (die *Langfassung*). Der Vortrag war englisch und gehörte zum Wissenschaftsforum, es gibt keine Prüfung dazu. Er stammt aus der Finanzwirtschaft und braucht kein Vorwissen. Das Lernskript soll dir helfen, die Ideen aktiv zu verstehen und zu unterscheiden, was der Vortrag *sagte*, was die Autoren *gemessen* haben, was eine *Deutung* ist und was *offen* bleibt. Jeder Abschnitt endet mit einem Selbsttest samt Muster, danach folgen Aufgaben, Lösungen und eine Zusammenfassung als Tabelle. Folien, Zeitstempel, Diskussion mit dem Publikum und die ausführlichen Einführungen in die Statistik stehen nur in der Langfassung.

**Farben.** Normaler Text: Inhalt des Vortrags. **Violett** „Besonders wichtig“: vom Referenten ausdrücklich hervorgehoben (Zeitstempel <span class="zeit">[Aufn. m:ss]</span> der Aufnahme). **Grün:** Ergänzungen und Rechenbeispiele. **Orange:** Unsicheres. **Rot:** typische Fehler. **Türkis:** Selbsttests. Ein Prüfungshinweis wurde nicht gegeben.

**Quellen.** Alle Zahlen stammen von den Folien. Das Transkript der Aufnahme ist an einigen Stellen fehlerhaft und wurde nur genutzt, wenn es zu den Folien passt. Die Arbeit selbst ist noch nicht öffentlich und nicht begutachtet. Die ursprünglichen Präsentationsdateien des Referenten lagen mir nicht vor, alle 36 Folien lagen vollständig als aus dem Video extrahierte Standbilder vor. Eigene statistische Ergänzungen sind als solche gekennzeichnet (grüne Kästen, „eigene Ergänzung“).

### Hervorhebungen im Überblick

Der Referent hob sechs Dinge ausdrücklich hervor. Eine eigene Mitschrift lag nicht vor, deshalb stammen alle vom Referenten (Herkunft D).

| Inhalt | Herkunft | Abschnitt |
|:---|:---|:---|
| Dreistufiges Vorgehen des Modells (zitieren, begründen, antworten) | D, <span class="zeit">[Aufn. 25:23]</span>, Folie 15 | [3](#sec-messung) |
| Die Trefferquote von 99,7 % ist irreführend, Precision und Recall zählen | D, <span class="zeit">[Aufn. 23:08]</span> bis <span class="zeit">[Aufn. 23:36]</span>, Folie 17 | [4](#sec-guete) |
| Kontrollen für Chef und Aufsichtsgremium | D, <span class="zeit">[Aufn. 37:41]</span>, Folie 27 | [6](#sec-ergebnisse) |
| Strategie oder Kommunikation darüber: beides trennen | D, <span class="zeit">[Aufn. 45:08]</span> bis <span class="zeit">[Aufn. 45:27]</span> | [7](#sec-sicher) |
| Was die Ergebnisse nicht sagen und was sie sagen | D, <span class="zeit">[Aufn. 50:25]</span> bis <span class="zeit">[Aufn. 51:21]</span>, Folie 34 | [7](#sec-sicher) |
| Drei Dinge zum Mitnehmen | D, <span class="zeit">[Aufn. 51:25]</span> bis <span class="zeit">[Aufn. 52:54]</span>, Folie 35 | [7](#sec-sicher) |

## 2 Lernziele

Nach dem Durcharbeiten kannst du

1.  die sechs Verwendungen von Geld und den Begriff Kapitalallokation nennen und Entscheidung und Regel unterscheiden,

2.  erklären, wie die Autoren aus Telefonkonferenzen mit einem Sprachmodell einen Index gewinnen und warum Wörterzählen nicht reicht,

3.  Precision, Recall und Trefferquote berechnen und erklären, warum bei seltenen Ja-Antworten die Trefferquote irreführt,

4.  die vier Ergebnisse und die Größe der Effekte richtig lesen, auch den Unterschied zwischen Prozent und Prozentpunkten,

5.  sagen, warum die Ergebnisse Zusammenhänge und keine Ursachen sind, und beschreiben, was die Studie sagt und was nicht.

<a id="sec-messung"></a>

## 3 Regeln und Messung

### 3.1 Kapitalallokation und Playbook

**Definition.** Ein Unternehmen setzt jedes Jahr Geld ein, das es verdient, geliehen oder von Geldgebern bekommen hat. Es gibt sechs Verwendungen <span class="zeit">[Aufn. 4:59]</span>:

- in das Unternehmen investieren: *Anlagen und Maschinen* (CapEx), *Forschung* (R&D), *Übernahmen* (M&A),

- den Eigentümern zurückgeben: *Dividenden* und *Aktienrückkäufe*,

- die Kreditgeber bezahlen: *Schulden tilgen*.

Die Wahl zwischen diesen sechs heißt *Kapitalallokation* <span class="zeit">[Aufn. 6:15]</span>. Ein *Aktienrückkauf* verringert die Zahl der Aktien, jede verbleibende steht dann für einen größeren Anteil am Unternehmen.

<figure>

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie03-sechs-verwendungen.jpg" alt="Die sechs Verwendungen eines Euros (Folie 3). Standbild aus dem Video des Vortrags." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 1: Die sechs Verwendungen eines Euros (Folie 3). *Standbild aus dem Video des Vortrags.*

</figcaption>

</figure>

**Entscheidung und Regel.** Eine *Entscheidung* berichtet, was getan wurde („wir haben ein Werk gebaut“). Eine *Regel* sagt, was künftig unter welchen Umständen getan wird. Ein *Regelwerk* (Playbook) hat nach der Arbeit drei Teile <span class="zeit">[Aufn. 8:26]</span>:

- **Prinzipien:** allgemeine Leitlinien („wir bleiben flexibel“),

- **Prioritäten:** „A kommt vor B“,

- **Pläne:** „wir erhöhen X“.

**Die Idee der Studie.** Zwei Unternehmen treffen dieselben Entscheidungen, nur eines nennt auch die Regeln. Bei welchem lässt sich das Verhalten besser vorhersagen <span class="zeit">[Aufn. 9:00]</span>? Die Studie stellt vier Fragen: Tun sie, was sie sagen? Setzen sie ihr Geld besser ein? Verstehen Außenstehende sie besser? Kommen sie besser durch eine Krise <span class="zeit">[Aufn. 9:50]</span>?

> [!ACHTUNG] Vorsicht
> Gemessen wird, wie *ausdrücklich* ein Unternehmen seine Regeln nennt, nicht, ob die Regeln *gut* sind.

### 3.2 Die Daten und der Earnings Call

Ein *Earnings Call* ist eine öffentliche Telefonkonferenz, in der der Chef und der Finanzvorstand jedes Quartal über das Ergebnis berichten <span class="zeit">[Aufn. 12:41]</span>. Er dauert etwa eine Stunde, umfasst rund 7 700 Wörter und hat zwei Teile: den *Vortrag* (etwa 3 100 Wörter, eher vorbereitet) und die *Fragerunde* mit Analysten (etwa 4 600 Wörter, weniger vorbereitet) <span class="zeit">[Aufn. 13:19]</span>. Jedes Wort steht in einer Mitschrift. Die Daten <span class="zeit">[Aufn. 13:57]</span>: 202 589 Calls von 5 729 börsennotierten US-Unternehmen, 2002 bis 2021, rund 1,5 Milliarden Wörter. Das Lesen aller Calls von Hand würde etwa 50 Jahre dauern <span class="zeit">[Aufn. 14:23]</span>.

### 3.3 Warum nicht Wörter zählen?

Zählt man Wörter, sind „wir stellen Übernahmen vor Dividenden“ und „wir stellen Dividenden vor Übernahmen“ gleich, obwohl die Bedeutung entgegengesetzt ist. Außerdem werden Aussagen über die *Vergangenheit* mitgezählt, obwohl die Pläne gemeint sind, und Fragen von *Analysten*, obwohl nur das Management zählt <span class="zeit">[Aufn. 15:39]</span>. Ein Sprachmodell nimmt den ganzen Satz in den Blick.

### 3.4 Die 67 Fragen

Aus mehr als 300 von Hand gelesenen Calls entwickelten die Autoren **67 Ja-Nein-Fragen** <span class="zeit">[Aufn. 16:40]</span>:

$$
19\ (\text{Prinzipien})\;+\;36\ (\text{Prioritäten})\;+\;12\ (\text{Pläne})=67 .
$$

Die 36 Prioritätsfragen sind $6\cdot5=30$ geordnete Paare „A vor B“ und 6 Fragen „A ist Nummer eins“. Die 12 Planfragen sind „erhöhen“ und „senken“ je Verwendung, $6\cdot2$ <span class="zeit">[Aufn. 18:11]</span>. Jede Frage wird getrennt für Vortrag und Fragerunde beantwortet <span class="zeit">[Aufn. 18:55]</span>.

> [!WICHTIG] Besonders wichtig
> Das Modell geht in **drei Schritten** vor: (1) die passenden Textstellen *zitieren*, (2) *nur auf Grundlage dieser Stellen* begründen, (3) mit **Ja oder Nein** antworten. Jedes Ja kommt mit einem Zitat und lässt sich im Text nachprüfen.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 25:23]</span>: „What is more important in our case is that we have this three-step reasoning process“. Folie 15: „Every yes in our data comes with such a quote, so we can check it in the transcript“.

Dazu gelten Regeln für das Modell (Folie 13): nur das Management zählt, nur die Zukunft zählt, erst der Beleg und dann die Antwort (ohne Zitat kein Ja), im Zweifel Nein (jede Frage wird dreimal gestellt, ein Ja braucht zwei von drei).

> [!MERKE] Merke
> **Capital Allocation Index** eines Unternehmens: die Zahl der Ja-Antworten auf die 67 Fragen in einem typischen Call (Folie 18, Wertebereich bis 67). Wie die beiden Antworten je Frage aus Vortrag und Fragerunde (bis zu 134 je Call) und mehrere Calls eines Jahres zu *einem* Wert zusammengeführt werden, ist aus Folien, Vortrag und Transkript **nicht ersichtlich** (ungeklärt, keine Regel ergänzt). Mehr Ja heißt ausdrücklichere Regeln, nicht bessere. Durchschnitt 3,4, mittlere Hälfte der Unternehmen zwischen 1,75 und 4,75 <span class="zeit">[Aufn. 26:02]</span>. Der Index stieg von etwa 2,5 (2002) auf etwa 4,1 (2021).

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Nenne die sechs Verwendungen und unterscheide Entscheidung und Regel.
>
> 2.  Warum reicht Wörterzählen nicht? Nenne drei Gründe.
>
> 3.  Wie setzen sich die 67 Fragen zusammen, und wie läuft die Antwort des Modells ab?
>
> **Muster:** (1) Anlagen, Forschung, Übernahmen, Dividenden, Aktienrückkäufe, Schulden tilgen. Entscheidung: was getan wurde. Regel: was künftig unter welchen Umständen getan wird. (2) Gleiche Wörter bei entgegengesetzter Bedeutung, Vergangenheit statt Plan, Analysten statt Management. (3) $19+36+12$. Zitieren, begründen nur aus den Zitaten, Ja oder Nein, im Zweifel Nein.

<a id="sec-guete"></a>

## 4 Wie gut ist die Messung?

Dieser Abschnitt behandelt das Sprachmodell wie ein Messgerät. Das ist der Teil des Vortrags, der sich am meisten auf andere Wissenschaften übertragen lässt.

> [!MERKE] Merke
> **Übersetzung.** Das Modell ist ein *Detektor*, der in jedem Textabschnitt entscheidet: Signal (Ja) oder Untergrund (Nein). Die Menschen liefern die *Referenz*. *Recall* ist die Nachweiswahrscheinlichkeit (Effizienz), *Precision* die Reinheit der ausgewählten Ereignisse, falsch positive Antworten sind der Untergrund, der Anteil der Ja ist die *Prävalenz*.

### 4.1 Die Prüfung gegen Menschen

Bei 200 000 Calls kann man nicht alles prüfen. Die Autoren zogen 100 Calls zufällig, beantworteten alle Fragen von Hand (rund $100\cdot2\cdot67=13\,400$ Antworten) und ließen eine zweite Person gegenprüfen <span class="zeit">[Aufn. 22:10]</span>. Das Modell gab in **99,7 %** aller Fälle dieselbe Antwort <span class="zeit">[Aufn. 22:57]</span>.

**Definitionen.** Das Modell sagt Ja und die Menschen Ja: *richtig positiv* (TP). Modell Ja, Menschen Nein: *falsch positiv* (FP; kann eine Fehlinterpretation einer vorhandenen Textstelle oder ein vom Menschen übersehenes Ja sein, nicht zwingend eine erfundene Aussage). Modell Nein, Menschen Ja: *falsch negativ* (FN, übersehen). Modell Nein, Menschen Nein: *richtig negativ* (TN). Dann gilt

$$
\text{Trefferquote}=\frac{\mathrm{TP}+\mathrm{TN}}{N},\quad
  \text{Precision}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FP}},\quad
  \text{Recall}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FN}},\quad
  F_1=\frac{2\,\text{Precision}\cdot\text{Recall}}{\text{Precision}+\text{Recall}} .
$$

$N$ ist die Zahl aller Antworten. $F_1$ ist das harmonische Mittel von Precision und Recall. Es kam im Vortrag nicht vor und ist hier eine Ergänzung. *Gültigkeit:* Die Trefferquote sagt nur etwas, wenn Ja und Nein ähnlich häufig sind. Bei seltenen Ja ist sie irreführend: Ein Modell, das immer Nein sagt, hat die Trefferquote $1-p$ (Anteil $p$ der Ja), den Recall 0 und $F_1=0$.

> [!WICHTIG] Besonders wichtig
> Die Gesamttrefferquote von 99,7 % ist **irreführend**: Nur 3,5 % der Antworten sind Ja, ein Modell, das **immer Nein** sagt, hätte **96,5 %**. Deshalb prüft man die Ja-Antworten getrennt: Sagt das Modell Ja, sagen die Menschen mit **97 %** auch Ja (*Precision*). Sagen die Menschen Ja, sagt das Modell mit **95 %** auch Ja (*Recall*).
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 23:08]</span> bis <span class="zeit">[Aufn. 23:36]</span>: „a little bit intriguing“, „this overall classification rate is misleading“. Folie 17: „A model that always says no is right in 96.5% of cases, so we also check the yes answers“; die 96,5 % heißen dort „useless“.

<figure>

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie17-trefferquote.jpg" alt="Folie 17: Trefferquote eines Immer-Nein-Modells (96,5 %), Precision (97 %) und Recall (95 %). Standbild aus dem Video des Vortrags." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 2: Folie 17: Trefferquote eines Immer-Nein-Modells (96,5 %), Precision (97 %) und Recall (95 %). *Standbild aus dem Video des Vortrags.*

</figcaption>

</figure>

> [!ACHTUNG] Vorsicht
> Im Vortrag nannte der Referent nur die 95 % (den Recall). Die 97 % der Precision stehen nur auf der Folie. Precision fragt „wie viele der Modell-Ja stimmen“, Recall fragt „wie viele der echten Ja findet das Modell“. Beide nicht verwechseln.

### 4.2 Die Konfusionsmatrix

Aus den Zahlen der Folien folgt die vollständige Matrix (eigene Rechnung aus gerundeten Prozentangaben, keine Originaldaten): Von 13 400 Antworten sind $0{,}035\cdot13\,400=469$ Ja der Menschen. Recall 95 % gibt $\mathrm{TP}\approx446$ und $\mathrm{FN}\approx23$. Precision 97 % gibt $\mathrm{FP}\approx446\cdot0{,}03/0{,}97\approx14$. Dann ist $\mathrm{TN}\approx12\,917$.

<figure>

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/lernskript-01.svg" alt="Konfusionsmatrix der Validierung, rekonstruiert aus den Folien 16 und 17 (eigene Zeichnung, auf ganze Zahlen gerundet)." loading="lazy" />

<figcaption>

Abbildung 3: Konfusionsmatrix der Validierung, rekonstruiert aus den Folien 16 und 17 (eigene Zeichnung, auf ganze Zahlen gerundet).

</figcaption>

</figure>

Die Trefferquote ist $(446+12\,917)/13\,400=99{,}72\,\%$, das passt zu den 99,7 % der Folie. $F_1\approx0{,}96$. Die Folie nennt zusätzlich Cohens $\kappa=0{,}96$, die Übereinstimmung über den Zufall hinaus: $\kappa=(p_o-p_e)/(1-p_e)$ mit dem Anteil $p_o$ übereinstimmender Antworten und dem bei Unabhängigkeit erwarteten Anteil $p_e$. Hier ergibt die Rechnung $\kappa\approx0{,}958$.

### 4.3 Precision hängt von der Prävalenz ab

Mit dem Satz von Bayes gilt für Recall $r$, die Rate falsch positiver Antworten $f=\mathrm{FP}/(\mathrm{FP}+\mathrm{TN})\approx0{,}00107$ und den Anteil $p$ der Ja:

$$
\text{Precision}=\frac{r\,p}{r\,p+f\,(1-p)} .
$$

*Gültigkeit:* nur wenn $r$ und $f$ gleich bleiben. Für $p=3{,}5\,\%$ ergibt das $0{,}970$. Für eine Frage, die nur in $p=0{,}5\,\%$ der Antworten Ja ergibt, fiele die Precision bei gleichem Detektor auf etwa $0{,}82$. Seltene Fragen sind also anfälliger. Die Folien zeigen keine Werte je Frage.

### 4.4 Wie aussagekräftig ist die Prüfung?

- **Wenige Ja-Fälle:** Die 13 400 Antworten enthalten nur 469 Ja der Menschen. Die statistische Unsicherheit des Recalls ist etwa $\sqrt{0{,}95\cdot0{,}05/469}\approx0{,}010$, ein 95-Prozent-Intervall also etwa $\pm2$ Prozentpunkte (für die Precision ähnlich), *unter der Annahme unabhängiger Ja-Fälle*. Die Antworten stammen aus nur 100 Calls und sind innerhalb eines Calls und einer Frage vermutlich korreliert. Bei positiver Korrelation wäre die tatsächliche Unsicherheit größer, ohne Kenntnis der Korrelationsstruktur ist das aber nicht zwingend und nicht quantifizierbar. Auch die Zahl 469 ist aus dem gerundeten Anteil 3,5 % rekonstruiert (3,45 bis 3,55 % gäbe 462 bis 476).

- **Keine Auswertung je Frage:** Im Mittel gibt es nur $469/134\approx3{,}5$ Ja je Kombination aus Frage und Call-Teil. Ob einzelne Fragen schlechter abschneiden, wurde nicht gezeigt.

- **Die Referenz ist menschlich:** Auch Menschen irren, bei Abweichungen ist nicht immer klar, wer recht hat <span class="zeit">[Aufn. 24:09]</span>.

- **Trennung von Abstimmen und Prüfen:** Der Referent sagte, ein Modell müsse „fine-tuned“ werden <span class="zeit">[Aufn. 22:03]</span>. Ob die 100 Calls auch zum Abstimmen dienten, blieb offen. In der Physik entspricht das der Trennung von Trainings- und Testdaten.

### 4.5 Zufällige und systematische Fehler

Im *klassischen additiven Messfehlermodell* ($X=X^*+u$ mit zufälligem Rauschen $u$, unabhängig von $X^*$ und vom Ergebnis, Varianz $\sigma_u^2$) schwächt Rauschen Steigungen um den Faktor $\lambda=\sigma_{X^*}^2/(\sigma_{X^*}^2+\sigma_u^2)\le1$ (*Dämpfung*). Das ist *keine Aussage über diese Studie*: Binäre Klassifikationsfehler passen nicht ohne Weiteres in dieses Modell, weil falsch negative Antworten nur bei einem wahren Ja und falsch positive nur bei einem wahren Nein auftreten können, die Fehler können innerhalb eines Calls korreliert sein, und wie die Antworten zum Index zusammengeführt werden, ist unbekannt (siehe Abschnitt [3](#sec-messung)). Die Langfassung zeigt dazu nur eine hypothetische Modellrechnung. Gefährlicher sind *systematische* Fehler, die mit Länge, Stil oder Branche des Calls zusammenhängen, denn die können Zusammenhänge erzeugen oder verändern. Die Autoren kontrollieren dafür die Länge des Calls und den Fog-Index (Folie 25) und nannten Robustheitstests mit etwa 50 weiteren Variablen <span class="zeit">[Aufn. 48:48]</span>. Eine Auswertung der Modellfehler nach Branche oder Zeitraum wurde nicht gezeigt.

### 4.6 Look-ahead und Kontamination

Ein Einwand ist, dass das Modell mit Texten bis heute trainiert wurde und die Zukunft kennt <span class="zeit">[Aufn. 24:39]</span>. *Look-ahead* heißt, das Wissen über spätere Ereignisse fließt in die Antwort ein, *Kontamination*, dass der Text selbst im Training war. Beides wäre vor allem bei Prognosen ein Problem. Die Autoren ließen Namen, Produkte und Orte durch Platzhalter ersetzen und verlangen, dass jede Antwort mit Zitaten aus dem vorgelegten Text begründet wird. Nach dem Referenten änderte die Anonymisierung die Zahlen nicht, und es sei eine Einordnung von Text, keine Prognose <span class="zeit">[Aufn. 1:04:56]</span>. Er räumte ein, dass das Modell die Firma trotzdem erkennen könnte <span class="zeit">[Aufn. 1:03:48]</span>.

> [!UNSICHER] Noch nicht sicher
> *Nicht gesichert:* Dass das Problem „keines“ ist, ist die Einschätzung des Referenten („100 % sure“), den Test habe ich nicht gesehen. Weitere Tests wie Modelle mit früherem Trainingsende oder Calls nach dem Trainingsende sind eigene Überlegungen und nicht Teil der Arbeit.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum hat ein Immer-Nein-Modell hier 96,5 % Treffer, und warum ist das nutzlos?
>
> 2.  Definiere Precision, Recall und $F_1$. Welche der beiden Zahlen 97 % und 95 % ist welche?
>
> 3.  Warum fällt die Precision bei selteneren Ja-Fällen, obwohl der Detektor gleich bleibt?
>
> 4.  Nenne drei Gründe, warum die Prüfung mit 13 400 Antworten weniger aussagt, als die Zahl vermuten lässt.
>
> **Muster:** (1) Nur 3,5 % der Antworten sind Ja, es irrt nur bei diesen, findet aber kein einziges Ja (Recall 0). (2) Precision $=\mathrm{TP}/(\mathrm{TP}+\mathrm{FP})$ ist 97 %, Recall $=\mathrm{TP}/(\mathrm{TP}+\mathrm{FN})$ ist 95 %. (3) Bei gleicher Untergrundrate $f$ wird der Anteil der falsch positiven an allen Modell-Ja größer, wenn es weniger echte Ja gibt. (4) Nur 469 Ja-Fälle, keine Auswertung je Frage, abhängige Antworten innerhalb eines Calls, unklare Trennung von Abstimmen und Prüfen, menschliche Referenz nicht fehlerfrei.

<a id="sec-regression"></a>

## 5 Regressionen lesen

Alle Ergebnistabellen des Vortrags sind *Regressionen*. Wer einen Geradenfit mit Fehlerbalken kennt, kann sie lesen.

**Das Modell** (meine Rekonstruktion: Die Folien nennen Kontrollen, feste Effekte, bereinigtes $R^{2}$ und nach Unternehmen gruppierte Standardfehler, aber nicht ausdrücklich eine lineare Schätzung nach kleinsten Quadraten). Für Unternehmen $i$ im Jahr $t$ wird

$$
y_{i,t+1}=\beta\,\mathrm{Index}_{i,t}+\gamma^{\top}\mathbf{x}_{i,t}+\mu_{g(i),t}+\varepsilon_{i,t+1}
$$

angepasst. $y$ ist die Ergebnisgröße im *Folgejahr*, $\mathbf{x}$ die Kontrollvariablen (hier der Wert von $y$ im selben Jahr und 15 weitere Größen), $\mu_{g(i),t}$ ein fester Wert je Branche und Jahr und $\varepsilon$ der Rest. Die Koeffizienten minimieren $\sum\varepsilon^{2}$ (kleinste Quadrate). Der Koeffizient $\beta$ ist die Steigung „bei sonst gleichen Bedingungen“: Man zieht aus $y$ und aus dem Index den Teil ab, den die Kontrollen erklären, und fittet eine Gerade durch die Reste (Satz von Frisch, Waugh und Lovell). Das entspricht einer partiellen Korrelation.

**Standardfehler und $t$-Wert.** In der einfachsten Form ist

$$
\mathrm{SE}(\hat\beta)=\frac{\sigma_\varepsilon}{\sqrt{N}\,\sigma_{\tilde X}},\qquad t=\frac{\hat\beta}{\mathrm{SE}(\hat\beta)} .
$$

$\sigma_\varepsilon$ ist die Streuung der Reste, $\sigma_{\tilde X}$ die des bereinigten Index, $N$ die Zahl der Beobachtungen. Der $t$-Wert ist ein Verhältnis von Signal zu Rauschen. *Gültigkeit:* unabhängige Beobachtungen und bei großem $N$ näherungsweise normalverteilte Schätzer. Die Sterne der Folien: $^{***}$ (1 %, etwa $\lvert t\rvert>2{,}58$), $^{**}$ (5 %, $>1{,}96$), $^{*}$ (10 %, $>1{,}65$).

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Aus Tabelle 2 (Folie 23)
> Koeffizient $0{,}0136$, $t=17{,}54$, also $\mathrm{SE}=0{,}0136/17{,}54=0{,}00078$ bei $N=42\,672$. Die Bedeutung: 1,36 Euro mehr Ausgaben je 100 Euro Vermögen. Das ist auf dem 1-Prozent-Niveau deutlich, weil $t\gg2{,}58$.

**Feste Effekte heißen Mittelwerte abziehen.** „Branche mal Jahr“ zieht den Mittelwert aller Unternehmen derselben Branche im selben Jahr ab. Der *Unternehmens-Effekt* zieht den Mittelwert über die eigenen Jahre des Unternehmens ab, es wird also jedes Unternehmen nur mit sich selbst verglichen. Beispiel: Unternehmen A hat die Indexwerte $1,2,3$ und das Ergebnis $4,4,4$, Unternehmen B die Indexwerte $5,6,7$ und das Ergebnis $8,8,8$. Alle sechs Punkte zusammen ergeben die Steigung $24/28\approx0{,}86$. Mit Unternehmens-Effekt sind die bereinigten Ergebnisse alle null, die Steigung ist $0$. Der scheinbare Zusammenhang kam nur vom Unterschied zwischen den Unternehmen. Bleibt ein Zusammenhang mit Unternehmens-Effekt bestehen, ist er nicht durch feste Eigenschaften erklärbar. Bei der Gewinnfrage (Tabelle 4) bleibt er bestehen: ROIC $0{,}0026$ ohne und $0{,}0034$ mit Unternehmens-Effekt.

**Geclusterte Standardfehler.** Beobachtungen desselben Unternehmens hängen zusammen. Rechnete man, als wären alle unabhängig, wäre der Standardfehler zu klein und $|t|$ zu groß. Maßgeblich ist dann eher die Zahl der Unternehmen als die Zahl der Zeilen. Die Folien nennen Standardfehler „nach Unternehmen gruppiert“. Für den *Mittelwert* einer Größe aus $m$ Beobachtungen je Unternehmen mit gleicher Korrelation $\rho$ wächst die Varianz um den Designeffekt $D=1+(m-1)\rho$ (Beispiel: $m=8$, $\rho=0{,}4$: $D=3{,}8$, der $t$-Wert eines Mittelwerts sinkt um $\sqrt{3{,}8}\approx1{,}95$). *Gültigkeit:* Mittelwertschätzung, gleich große Gruppen, gleiche Korrelation. Das ist **keine allgemeine Korrekturformel für Regressionskoeffizienten**, dort hängt der Faktor auch von der Korrelation des Regressors innerhalb des Unternehmens ab. Das Beispiel zeigt nur die Idee. Unabhängigkeit der Unternehmen untereinander ist eine Annahme, die in einer Krise wie Corona verletzt sein kann.

### 5.1 Statistische Signifikanz und wirtschaftliche Relevanz

Ein großer Betrag von $t$ ist unter den Modellannahmen stärkere Evidenz gegen die Nullhypothese „wahrer Koeffizient null“. Er sagt nicht, wie groß der Effekt ist, und beweist weder die Richtigkeit des Modells noch eine Ursache. Bei *unabhängigen* Beobachtungen gilt $\mathrm{SE}\propto1/\sqrt{N}$, dann werden bei vielen Beobachtungen auch winzige Effekte signifikant: Eine Korrelation von $r=0{,}02$ ergibt bei $N=42\,672$ schon $t\approx4{,}1$, bei $N=100$ nur $t\approx0{,}2$. Bei geclusterten Paneldaten zählen die Zeilen eines Unternehmens nicht als unabhängig. Man braucht die *Effektgröße*.

Die Folien vergleichen drei Indexpunkte. Nach Folie 19 ist die Standardabweichung des Index 2,39, drei Punkte sind also etwa 1,3 Standardabweichungen.

| Größe | Effekt für 3 Punkte | Vergleichsgröße | relativ |
|:---|:---|:---|:---|
| Gewinn je 100 Euro (ROIC, Tab. 4) | $3\cdot0{,}26=0{,}78$ Euro | 7,50 Euro | $+10{,}4\,\%$ |
| Prognosefehler (Tab. 5) | $-0{,}021$ | typisch $0{,}125$ | $-16{,}8\,\%$ |
| Uneinigkeit (Tab. 5) | $-0{,}0072$ | typisch $0{,}083$ | $-8{,}7\,\%$ |
| Kursreaktion (Tab. 6) |  | Reaktion bei vagen Unternehmen | $-9$ bis $-14\,\%$ |

Die typischen Werte sind aus den Koeffizienten und den Prozentangaben der Folie zurückgerechnet. Ob ein Effekt „groß“ ist, ist eine fachliche Bewertung, kein Rechenergebnis. Das bereinigte $R^{2}$ der Tabellen ist hoch (0,36 bis 0,86), weil der Wert des Ergebnisses im selben Jahr als Kontrolle eingeht. Den Zuwachs von $R^{2}$ durch den Index zeigen die Folien nicht.

> [!ACHTUNG] Vorsicht
> **Prozent und Prozentpunkte:** „1,4“ ist 1,36 *Prozentpunkte* des Vermögens, etwa $+54\,\%$ gegenüber dem Median 2,5 %. „Ein Viertel mehr Übernahmen“ heißt im Mittel $+0{,}26$ Abschlüsse je Jahr (eine mehr in vier Jahren), keine $+25\,\%$. Der Referent sagte später „zehn Übernahmen im Jahr, ein Viertel mehr“ <span class="zeit">[Aufn. 29:11]</span>, das passt nicht dazu und ist nicht auflösbar. „9 bis 14 % kleinere Reaktion“ heißt 9 bis 14 % der Reaktion, nicht Prozentpunkte.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was bedeutet $\beta$ in der Regression, und was die $t$-Statistik?
>
> 2.  Warum ist der Test mit Unternehmens-Effekt strenger?
>
> 3.  Warum kann ein großer $t$-Wert zu einem kleinen Effekt gehören?
>
> **Muster:** (1) Änderung des Ergebnisses je Indexpunkt bei sonst gleichen Kontrollen. $t=\hat\beta/\mathrm{SE}$, Verhältnis von Signal zu Rauschen, großer Betrag heißt stärkere Evidenz gegen „wahrer Wert null“. (2) Feste Eigenschaften des Unternehmens fallen heraus, nur die Änderung innerhalb des Unternehmens zählt. (3) Bei unabhängigen Beobachtungen gilt $\mathrm{SE}\propto1/\sqrt{N}$: Bei sehr vielen Beobachtungen ist das Rauschen klein, auch ein winziger Effekt hebt sich ab. Die Größe sagt $\hat\beta$, der Betrag von $t$ nur, wie gut sich der Koeffizient mit null verträgt.

<a id="sec-ergebnisse"></a>

## 6 Die vier Ergebnisse

Die Folien vergleichen ein eher vages Unternehmen (Index 1,75) mit einem eher ausdrücklichen (Index 4,75), also **drei Indexpunkte**. Die Tabellen der Studie sind *Regressionen*: Sie schätzen, wie sich ein Ergebnis im Mittel ändert, wenn der Index um einen Punkt steigt, bei sonst gleichen *Kontrollvariablen* (Größe, Alter, Verschuldung und weitere).

**Lesehilfe** (Abschnitt [5](#sec-regression)). Der Koeffizient $\beta$ ist die geschätzte Änderung je Indexpunkt, $t=\beta/\mathrm{SE}$ zeigt, wie gut sich der Koeffizient unter den Modellannahmen mit „wahrer Wert null“ verträgt (großer Betrag: stärkere Evidenz dagegen). Für $k$ Indexpunkte ist die Änderung etwa $k\cdot\beta$, gültig für eine lineare Regression und nur im Bereich der beobachteten Werte.

| Frage | Ergebnis (Folien) | Kern |
|:---|:---|:---|
| 1 Tun sie, was sie sagen? <span class="zeit">[Aufn. 28:16]</span> | Wer mehr Ausgaben für Anlagen ankündigt, gibt im Folgejahr $+1{,}4$ Euro je 100 Euro Vermögen mehr aus (Median 2,50 Euro). Im Mittel $+0{,}26$ Übernahmen je Jahr (eine mehr in vier Jahren) | Gilt für alle sechs Verwendungen bei Ankündigung von „mehr“, bei „weniger“ schwächer (klar für zwei) |
| 2 Besser eingesetztes Geld? <span class="zeit">[Aufn. 32:30]</span> | $+0{,}80$ Euro Gewinn je 100 Euro Kapital (7,50 nach etwa 8,30), $-15\,\%$ Abschreibungen bei Übernahmen | Alle sechs Spalten positiv, auch mit Vergleich jedes Unternehmens mit sich selbst |
| 3 Verstehen Außenstehende sie besser? <span class="zeit">[Aufn. 34:43]</span> | Analysten $-8\,\%$ Uneinigkeit, $-16\,\%$ Prognosefehler. Kursreaktion auf eine Gewinnüberraschung 9 bis 14 % kleiner | Index in den vier Quartalen vor der Prognose gemessen |
| 4 Besser durch die Krise? <span class="zeit">[Aufn. 39:59]</span> | Corona-Einbruch: hart getroffene ausdrückliche Unternehmen verloren weniger | Index vor der Krise gemessen (letzte vier Calls 2019). Ein einzelnes Ereignis, mäßige statistische Stärke |

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Wie die 0,80 Euro entstehen
> Der Koeffizient des Index für die Kapitalrendite ist 0,0026 je Punkt, also 0,26 Euro je 100 Euro Kapital. Für drei Punkte sind das $3\cdot0{,}26=0{,}78$ Euro, die Folie rundet auf 0,80. Zum typischen Gewinn von 7,50 Euro kommen $0{,}78$, also etwa 8,28 Euro.

**Fixe Effekte.** „Branche mal Jahr“ vergleicht nur Unternehmen derselben Branche im selben Jahr. Ein *Unternehmens-Effekt* vergleicht jedes Unternehmen nur mit sich selbst über die Zeit. Das ist strenger, weil feste Eigenschaften des Unternehmens den Zusammenhang nicht erklären können. Bei Frage 2 bleiben die Ergebnisse auch mit Unternehmens-Effekt bestehen <span class="zeit">[Aufn. 34:30]</span>.

**Analysten.** Der *Prognosefehler* ist der Abstand der mittleren Prognose vom wahren Gewinn, die *Uneinigkeit* die Streuung der Prognosen <span class="zeit">[Aufn. 35:54]</span>. Die *Gewinnüberraschung* ist der Unterschied zwischen gemeldetem Gewinn und Erwartung. Wer die Regeln eines Unternehmens kennt, lernt aus der Überraschung weniger, deshalb ist die Kursreaktion kleiner. Das ist die *Deutung der Autoren*, nicht bewiesen <span class="zeit">[Aufn. 39:39]</span>.

> [!WICHTIG] Besonders wichtig
> Die Analysten-Tabelle enthält **Kontrollen für den Chef und das Aufsichtsgremium** (Spalten 2 und 4). Mit diesen Kontrollen bleiben die Ergebnisse ähnlich wie ohne sie.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 37:41]</span>: „What is really important here is also this line where we say we control for CEO and board controls“. Der Chef sei die Schlüsselperson, die darüber spricht <span class="zeit">[Aufn. 37:54]</span>. Folie 27: Zeile „8 CEO and board controls“.

> [!UNSICHER] Noch nicht sicher
> *Nicht gesichert:* Der Referent nannte als Datum des Börsenabsturzes „I think the 14th“ und sagte „I think“, der Nasdaq habe an diesem Tag etwa 9 % verloren <span class="zeit">[Aufn. 41:30]</span>. Der 14. März 2020 war ein Samstag. Nach Presseberichten verlor der Nasdaq Composite am 12. März 2020 etwa 9,4 %. Die Folie 29 nennt als Absturz den Zeitraum 3. Februar bis 23. März. Auf der Folie 30 steht außerdem eine um etwa 5 % höhere Bewertung, die im Vortrag nicht genannt wurde und in einer Prüfung schwächer ist.

### 6.1 Krise: Marktbewertung gegen tatsächliche Leistung

Das Ergebnis zu Frage 4 ist das unsicherste (Folie 29: ein Ereignis, mäßige statistische Stärke, über alle Unternehmen kein klarer Unterschied). Man muss zwei Dinge trennen.

- **Gezeigt:** Hart getroffene Unternehmen mit höherem Index vor der Krise hatten seit dem 1. Januar 2020 eine höhere Rendite, aber nur dort, wo Geschäft oder Barmittel getroffen waren, nicht bei Betroffenheit über Nachfrage, Beschäftigte, Ausgangssperren oder Lieferketten. Die Bewertung war etwa 5 % höher (Folie 30, in einer Prüfung schwächer). Die *operative Marge* war *nicht* besser <span class="zeit">[Aufn. 57:03]</span>.

- **Deutung der Autoren:** Der Markt glaubte, diese Unternehmen setzen ihr Geld bei Knappheit besser ein <span class="zeit">[Aufn. 57:22]</span>.

- **Eigene Erläuterung:** Eine Kursrendite misst die Erwartung, die Marge das realisierte Ergebnis. Der Befund betrifft die *Wahrnehmung des Marktes*. Ob die Erwartung eintrat, zeigen die Folien nicht. Bei einem einzigen Schock, der alle trifft, sind die Unternehmen nicht unabhängig, die große Zahl täuscht eine größere Aussagekraft vor.

- **Offen:** Finanzkrise (wird noch angesehen), Abweichung von angekündigten Prioritäten nach der Krise (nicht untersucht), Einfluss der Starrheit von Regeln.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was bedeuten Koeffizient und $t$-Statistik?
>
> 2.  Warum ist die Aussage „1,4 % mehr Ausgaben“ problematisch?
>
> 3.  Warum ist der Vergleich desselben Unternehmens über die Zeit strenger?
>
> 4.  Welches Ergebnis ist am unsichersten, und warum?
>
> **Muster:** (1) Änderung des Ergebnisses je Indexpunkt, und wie gut sie sich mit null verträgt ($t=\beta/\mathrm{SE}$, großer Betrag: stärkere Evidenz gegen null, kein Beweis für Modell oder Ursache). (2) Es sind 1,36 Prozentpunkte des Vermögens, etwa $+54\,\%$ gegenüber dem Typischen. (3) Feste Eigenschaften des Unternehmens (zum Beispiel gutes Management) erklären dann nichts. (4) Die Krise (Frage 4), weil es nur ein Ereignis mit mäßiger statistischer Stärke ist.

<a id="sec-sicher"></a>

## 7 Wie sicher ist das?

**Zusammenhang ist keine Ursache.** Die Studie zeigt *Korrelationen* <span class="zeit">[Aufn. 43:13]</span>. Der Referent nannte das Problem *Endogenität*: Jedes Unternehmen entscheidet selbst, ob es seine Regeln nennt <span class="zeit">[Aufn. 43:19]</span>. Das ist verkürzt. Formal heißt eine erklärende Größe $X$ *endogen*, wenn sie mit dem Fehlerterm zusammenhängt, $\mathrm{Cov}(X,\varepsilon)\ne0$ (eigene Ergänzung). Die Selbstwahl allein genügt nicht, sie wird erst zum Problem, wenn die Wahl mit unbeobachteten Einflüssen auf das Ergebnis zusammenhängt. Ursachen sind ausgelassene Einflüsse, Rückwirkung und Messfehler. Ein dritter Faktor, zum Beispiel gutes Management, könnte beides erklären, die Ausdrücklichkeit und die bessere Leistung <span class="zeit">[Aufn. 43:38]</span>. Dagegen helfen drei Maßnahmen (Folie 32) <span class="zeit">[Aufn. 44:08]</span>:

1.  **Aussagen zuerst:** Die Aussage wird vor der Leistung gemessen.

2.  **Gleicher Ausgangspunkt:** Es werden Unternehmen verglichen, die heute gleich gut dastehen (Fragen 1 und 2).

3.  **Dasselbe Unternehmen über die Zeit:** Unternehmens-Effekt.

Das schließt weitgehend aus, dass manche Unternehmen *immer* besser sind. Es schließt *nicht* aus, dass ein Unternehmen sich ändert (neue Strategie, neuer Chef) und dann auch anders spricht.

> [!WICHTIG] Besonders wichtig
> Das **Entscheidende**: Treibt die *Strategie* die bessere Leistung, oder die *Kommunikation über die Strategie*? Man bräuchte etwas, das die Kommunikation ändert, ohne die Strategie zu ändern.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 45:08]</span> bis <span class="zeit">[Aufn. 45:27]</span>: „This is the tying thing that would make this a very good paper if we could disentangle these two things“.

**Die Idee der Autoren (geplant, nicht abgeschlossen).** Der Wechsel des Chefs ändert oft auch die Strategie. Ein plötzlicher Tod wäre exogen, aber dann folgt meist ein Außenstehender. Geht dagegen ein Chef in den *Ruhestand*, weil das Unternehmen gut dastand, und folgt ein *Insider*, sollte sich die Strategie wenig ändern, die Kommunikation aber schon <span class="zeit">[Aufn. 46:36]</span>. In der Stichprobe gibt es etwa 400 solche Rücktritte <span class="zeit">[Aufn. 59:19]</span>. Die Autoren versuchen dazu eine *Differenz-in-Differenzen*-Analyse („we tried to run“, „we are working on it“ <span class="zeit">[Aufn. 47:09]</span>, <span class="zeit">[Aufn. 50:19]</span>). Der Referent nannte sie selbst weit hergeholt <span class="zeit">[Aufn. 47:43]</span>. **Es gibt keine Ergebnisse**, sie darf nicht als Beleg gelesen werden.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Differenz-in-Differenzen.** Man vergleicht eine *Behandlungsgruppe* (hier: Unternehmen mit internem Nachfolger) und eine *Kontrollgruppe* vor und nach dem Ereignis:
>
> $$
> \widehat{\delta}=\bigl(Y_{\text{Beh.},\text{nach}}-Y_{\text{Beh.},\text{vor}}\bigr)-\bigl(Y_{\text{Kon.},\text{nach}}-Y_{\text{Kon.},\text{vor}}\bigr).
> $$
>
> $Y$ ist die untersuchte Größe, zum Beispiel der Prognosefehler. *Gültigkeit:* Zwei Fragen sind zu trennen. Die Wirkung des *Wechsels als Paket* ist nur dann identifiziert, wenn beide Gruppen ohne Wechsel dieselbe Entwicklung genommen hätten (parallele Trends) und es keine Antizipation gibt. Die Wirkung der *Kommunikation allein* ist damit **nicht** identifiziert: Man müsste zusätzlich annehmen, dass der Wechsel nur über die Kommunikation wirkt, also keine Strategieänderung und keine anderen direkten Wirkungen hat.

<figure>

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/lernskript-02.svg" alt="Differenz-in-Differenzen mit erfundenen Zahlen (eigene Zeichnung). Die graue Linie zeigt, was ohne das Ereignis passiert wäre. Der Effekt ist der Abst" loading="lazy" />

<figcaption>

Abbildung 4: Differenz-in-Differenzen mit erfundenen Zahlen (eigene Zeichnung). Die graue Linie zeigt, was ohne das Ereignis passiert wäre. Der Effekt ist der Abstand der Behandlungsgruppe von dieser Linie nach dem Ereignis.

</figcaption>

</figure>

**Vier Zusatztests** (Folie 33, <span class="zeit">[Aufn. 47:49]</span>): (1) „Es sind nur die Pläne“: Index ohne die 12 Planfragen, Ergebnisse bleiben. (2) „Manche Manager reden mehr“: Vergleich gleich langer und gleich komplizierter Calls, Ergebnisse bleiben. (3) „Es hängt davon ab, wer das Unternehmen führt“: Vergleich ähnlicher Chefs und Gremien, Ergebnisse bleiben, Bewertung und ein Krisenergebnis sind schwächer. (4) „Es reicht, eine Strategie zu nennen“: Mit dem Index zusammen ist das Strategie-Merkmal nicht mehr signifikant <span class="zeit">[Aufn. 50:03]</span>.

> [!WICHTIG] Besonders wichtig
> **Die Ergebnisse sagen *nicht*:** (1) dass das Nennen von Regeln ein Unternehmen besser macht (beides tritt zusammen auf, nicht was was verursacht), (2) dass die genannten Regeln gute Regeln sind (der Index zählt nur, wie ausdrücklich sie genannt werden), (3) dass andere Unternehmen keine Regeln haben (man sieht nur, was in den Calls börsennotierter US-Unternehmen von 2002 bis 2021 gesagt wird).
>
> **Sie sagen:** *Die genannten Regeln eines Unternehmens enthalten Information, die seine Entscheidungen und seine Zahlen, in der Vergangenheit und in der Zukunft, nicht erklären.* Sie sagen etwas darüber, was das Unternehmen tun wird und wie es abschneiden wird.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 50:25]</span> bis <span class="zeit">[Aufn. 51:21]</span>, mit der Überschrift der Folie 34 „What our results do not say, and what they do say“ (drei rote Kreuze, ein grüner Kasten).

> [!WICHTIG] Besonders wichtig
> **(1) Genannte Regeln sind nützliche Information:** Sie helfen vorherzusagen, was ein Unternehmen tun wird und wie es abschneidet. **(2) Sprachmodelle können messen, was Texte sagen:** Das Modell muss den Text zitieren, die Antworten werden von Hand geprüft. **(3) Andere stehen vor derselben Wahl:** Universitäten, Städte und Haushalte müssen auch entscheiden, wohin ihr Geld geht.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 51:25]</span> bis <span class="zeit">[Aufn. 52:54]</span>, mit der Überschrift der Folie 35 „Three things to take away from this talk“.

> [!UNSICHER] Noch nicht sicher
> *Nicht gesichert:* Ob eine Regel *festlegt* (Starrheit) oder nur *angekündigt* wird, trennt die Studie nicht. Auf die Frage, ob feste Regeln in der Krise schaden müssten, antwortete der Referent, gemessen werde nur die Ausdrücklichkeit. Auf der *operativen Marge* waren die ausdrücklicheren Unternehmen *nicht* besser, nur in der Bewertung durch den Markt <span class="zeit">[Aufn. 57:03]</span>.

**Offene Probleme.** (1) Kausalität: Die Idee mit Ruhestandswechseln ist geplant und hat Schwächen (Wechsel werden lange vorher geplant, die Auswahl ist nicht zufällig, auch ein Insider kann die Strategie ändern). (2) Es gibt keine anerkannte Zahl für die Strategie <span class="zeit">[Aufn. 1:01:09]</span>. (3) Die Prüfung des Modells ist klein, nicht je Frage ausgewertet, und das Ergebnis des Tests gegen Kontamination wurde nur berichtet (Abschnitt [4](#sec-guete)). (4) Die Krise ist ein einzelnes Ereignis. (5) Die Daten umfassen nur börsennotierte US-Unternehmen mit Calls, 2002 bis 2021. Offenlegung kann Wettbewerbsnachteile haben, Unternehmen im Wettbewerb sagen weniger <span class="zeit">[Aufn. 1:07:47]</span>. Das Arbeitspapier ist unveröffentlicht und nicht begutachtet, Ergebnisse sind vorläufig. Der Datensatz soll erst später online gestellt werden.

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist Endogenität? Nenne ein Beispiel.
>
> 2.  Warum helfen Ruhestandswechsel zu internen Nachfolgern?
>
> 3.  Was sagen die Ergebnisse *nicht*?
>
> **Muster:** (1) Die erklärende Größe hängt mit dem Fehlerterm zusammen, $\mathrm{Cov}(X,\varepsilon)\ne0$, zum Beispiel weil ein dritter Faktor beides erklärt (gutes Management macht klare Regeln und gute Leistung). Selbstwahl allein genügt nicht. (2) Die Strategie ändert sich dann vermutlich wenig, die Kommunikation schon. Das ist eine Annahme und kein Beweis. Parallele Trends allein isolieren die Wirkung der Kommunikation nicht, es braucht zusätzlich, dass der Wechsel nur über die Kommunikation wirkt. (3) Kein Beweis, dass Regeln wirken, keine Aussage über gute Regeln, keine Aussage über Unternehmen ohne genannte Regeln.

## 8 Aufgaben

1.  Entscheide, ob es eine Entscheidung oder eine Regel ist, und bei Regeln, ob Prinzip, Priorität oder Plan: (a) „Letztes Jahr haben wir drei Firmen gekauft.“ (b) „Wir halten unsere Schulden niedrig genug, um flexibel zu bleiben.“ (c) „Zuerst das eigene Geschäft, dann Zukäufe.“ (d) „Wir werden die Forschungsausgaben erhöhen.“

2.  Ein Unternehmen hätte nur fünf Verwendungen. Wie viele Fragen zu Prioritäten und zu Plänen entstünden?

3.  Beantworte nach den Regeln des Modells mit Ja oder Nein: „Stellt das Management Forschung vor Dividenden?“ (a) Chef: „Forschung hat Vorrang, danach kommt die Dividende.“ (b) Chef: „Wir haben im letzten Jahr mehr in Dividenden als in Forschung gesteckt.“ (c) Ein Analyst fragt, ob Forschung vor Dividenden steht, der Chef weicht aus.

4.  Von 20 000 Antworten sind 2 % Ja der Menschen. Ein Modell hat Recall 90 % und Precision 80 %. Berechne TP, FN, FP, die Trefferquote und die Trefferquote eines Immer-Nein-Modells.

5.  Der Koeffizient des Index für die Forschungsausgaben ist 0,0090 (Anteil am Vermögen), das typische Unternehmen gibt 4 % des Vermögens aus. Um wie viele Prozentpunkte und um wie viel Prozent steigen die Ausgaben je Indexpunkt?

6.  Ein Koeffizient ist $-0{,}0064$ mit $t=-4{,}24$. Berechne den Standardfehler. Ist das Ergebnis auf dem 1-Prozent-Niveau deutlich (Schwelle $\lvert t\rvert\approx2{,}58$, bei großen Stichproben)?

7.  Der Koeffizient für die Kapitalrendite ist 0,0030 je Indexpunkt. Welche Änderung ergibt sich bei einem Sprung des Index von 2,0 auf 5,0, und warum ist das nur eine Schätzung im beobachteten Bereich?

8.  Prognosefehler bei Unternehmen mit internem Nachfolger vor/nach dem Wechsel: 0,30/0,22. Bei Vergleichsunternehmen ohne Wechsel: 0,30/0,28. Berechne den Differenz-in-Differenzen-Effekt und nenne die nötige Annahme.

9.  Welche Aussagen sind durch den Vortrag gedeckt? (a) Wer Regeln nennt, wird dadurch besser. (b) Genannte Regeln enthalten Information über künftiges Verhalten, die Entscheidungen und Zahlen nicht erklären. (c) Unternehmen mit niedrigem Index haben keine Regeln. (d) Der Index misst nicht, ob eine Regel gut ist.

10. Von 50 000 Antworten sind 1 % Ja der Menschen. Ein Modell hat Recall 80 % und erzeugt bei 0,5 % der Nein-Antworten ein falsches Ja. Berechne TP, FN, FP, Precision, $F_1$ und die Trefferquote.

11. Der Recall 80 % wurde an 120 Ja-Fällen gemessen. Berechne die Standardabweichung $\sqrt{x(1-x)/n}$ und ein ungefähres 95-Prozent-Intervall ($\pm1{,}96$ Standardabweichungen). Welche Annahme steckt darin?

12. Angenommen (hypothetisch, klassisches additives Messfehlermodell), der wahre Index hat die Varianz 4 und das Rauschen die Varianz 1. Berechne die Dämpfung $\lambda$ und die gemessene Steigung, wenn die wahre $0{,}5$ ist.

13. Unternehmen A hat die Indexwerte $1,2,3$ und die Ergebnisse $2,3,4$, Unternehmen B die Indexwerte $4,5,6$ und die Ergebnisse $6,7,8$. Berechne die Steigung (a) aller sechs Punkte, (b) mit Unternehmens-Effekt. Wie lesen Sie den Unterschied?

14. Der Koeffizient für die Kapitalrendite mit Unternehmens-Effekt ist 0,0034 je Indexpunkt, die Standardabweichung des Index 2,39. Wie groß ist der Effekt je Standardabweichung (Euro je 100 Euro Kapital), und wie viel sind es für drei Punkte?

15. Beurteile: (a) „Die Marktbewertung stieg, also verdienten die Unternehmen in der Krise mehr.“ (b) „Die Marge war nicht besser, also war die höhere Bewertung ein Irrtum.“ (c) „Es gibt einen einzigen Schock, also sind etwa 5 000 Unternehmen 5 000 unabhängige Beobachtungen.“

### Lösungen

1.  (a) Entscheidung. (b) Regel, Prinzip. (c) Regel, Priorität. (d) Regel, Plan.

2.  Prioritäten: $5\cdot4+5=25$. Pläne: $5\cdot2=10$.

3.  (a) Ja: Rangfolge, auf die Zukunft gerichtet. (b) Nein: Vergangenheit, sagt zudem das Gegenteil. (c) Nein: Es gibt keine Aussage des Managements, nur eine Frage.

4.  Ja: $0{,}02\cdot20\,000=400$. TP $=0{,}9\cdot400=360$, FN $=40$. Precision 80 %: $\mathrm{FP}=360\cdot0{,}2/0{,}8=90$. Fehler $130$, Trefferquote $1-130/20\,000=99{,}35\,\%$. Immer-Nein-Modell: $1-0{,}02=98\,\%$. Der Abstand zwischen 99,35 und 98 % ist klein, obwohl das Modell viele Ja findet.

5.  0,0090 sind 0,9 Prozentpunkte des Vermögens. Relativ: $0{,}9/4=22{,}5\,\%$.

6.  $\mathrm{SE}=0{,}0064/4{,}24\approx0{,}0015$. $\lvert t\rvert=4{,}24>2{,}58$: auf dem 1-Prozent-Niveau deutlich.

7.  $3{,}0\cdot0{,}0030=0{,}009$, also 0,9 Euro je 100 Euro Kapital. Die Regression wurde nur im Bereich der beobachteten Indexwerte geschätzt und ist linear. Darüber hinaus gibt es keine Aussage.

8.  $\widehat{\delta}=(0{,}22-0{,}30)-(0{,}28-0{,}30)=-0{,}08+0{,}02=-0{,}06$. Annahme: Ohne Wechsel hätten beide Gruppen dieselbe Entwicklung genommen (parallele Trends), und es gab keine Antizipation. Dann misst $\widehat\delta$ die Wirkung des ganzen Wechsels. Für die Wirkung der Kommunikation allein braucht man zusätzlich die Annahme, dass der Wechsel nur über die Kommunikation wirkt.

9.  Gedeckt sind (b) und (d). (a) ist eine Ursachenaussage, (c) eine Aussage über Unternehmen ohne genannte Regeln, beide sagt die Studie ausdrücklich nicht.

10. Ja: $0{,}01\cdot50\,000=500$. $\mathrm{TP}=0{,}8\cdot500=400$, $\mathrm{FN}=100$. Nein: $49\,500$, $\mathrm{FP}=0{,}005\cdot49\,500\approx248$. Precision $400/648\approx0{,}62$, Recall $0{,}8$, $F_1=2\cdot0{,}62\cdot0{,}8/(1{,}42)\approx0{,}70$. Trefferquote $1-(100+248)/50\,000\approx99{,}3\,\%$. Die Trefferquote klingt sehr gut, aber nur etwa 62 % der Modell-Ja stimmen.

11. $\sqrt{0{,}8\cdot0{,}2/120}\approx0{,}0365$, das Intervall ist $80\,\%\pm7{,}2$ Prozentpunkte. Annahme: unabhängige Ja-Fälle und näherungsweise normalverteilter Anteil. Bei wenigen Fällen ist die Unsicherheit größer, bei abhängigen Fällen kann sie größer sein.

12. $\lambda=4/(4+1)=0{,}8$, gemessen $0{,}5\cdot0{,}8=0{,}4$. Zufälliges Rauschen schwächt die Steigung ab.

13. (a) $\sum(x-\bar x)(y-\bar y)=22$, $\sum(x-\bar x)^{2}=17{,}5$, Steigung $\approx1{,}26$. (b) Mit Unternehmens-Effekt ist in beiden Unternehmen $\tilde x=-1,0,1$ und $\tilde y=-1,0,1$, die Steigung ist $1$. Der Zusammenhang besteht auch innerhalb der Unternehmen, der gemeinsame Wert 1,26 ist zu groß, weil B auch ein höheres Niveau hat.

14. $0{,}0034\cdot2{,}39\approx0{,}0081$, also etwa 0,81 Euro je 100 Euro Kapital je Standardabweichung. Für drei Punkte $3\cdot0{,}0034=0{,}0102$, also etwa 1,02 Euro.

15. (a) Nein: Die Bewertung misst Erwartungen, die Marge das realisierte Ergebnis. (b) Nein: Eine Erwartung kann sich später erfüllen, die Folien zeigen es nicht. Der Befund betrifft die Wahrnehmung des Marktes. (c) Nein: Bei einem Schock, der alle trifft, sind die Unternehmen nicht unabhängig, die große Zahl täuscht Aussagekraft vor.

## 9 Zusammenfassung

| Begriff oder Formel | Größen | Gültigkeit |
|:---|:---|:---|
| Kapitalallokation: Wahl zwischen sechs Verwendungen | Anlagen, Forschung, Übernahmen, Dividenden, Rückkäufe, Schulden tilgen | Jedes Unternehmen, jedes Jahr |
| Playbook: Prinzipien, Prioritäten, Pläne | Regeln, die vorher gesagt werden | Entscheidung (was getan wurde) ist keine Regel |
| Index $=$ Zahl der Ja auf 67 Fragen, $19+36+12$ | Ja-Nein-Fragen, je Call und Teil | Misst Ausdrücklichkeit, nicht Qualität; nur US-Unternehmen 2002 bis 2021 |
| Modell: zitieren, begründen, antworten | Quelle, Begründung, Ja oder Nein | Nur Management, nur Zukunft, im Zweifel Nein |
| $\text{Precision}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FP}}$, $\text{Recall}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FN}}$ | TP, FP, FN richtig positiv, falsch positiv, falsch negativ | Bei seltenen Ja ist die Trefferquote irreführend (Immer-Nein: $1-p$) |
| $t=\beta/\mathrm{SE}$; Effekt für $k$ Punkte $\approx k\cdot\beta$ | $\beta$ Koeffizient je Indexpunkt, SE Standardfehler | Lineare Regression, nur im beobachteten Bereich; Zusammenhang, nicht Ursache |
| Prozentpunkt gegen Prozent | 1,36 Prozentpunkte gegenüber 2,5 % typisch: $+54\,\%$ | Bezugsgröße immer nennen |
| Vier Ergebnisse (3 Punkte: 1,75 nach 4,75) | $+0{,}80$ Euro je 100 Euro; $-15\,\%$ Abschreibungen; $-8\,\%$ Uneinigkeit, $-16\,\%$ Prognosefehler; $9$ bis $14\,\%$ kleinere Kursreaktion | Krise (Frage 4): ein Ereignis, mäßige statistische Stärke; operative Marge nicht besser |
| $F_1=\frac{2PR}{P+R}$; $\text{Precision}=\frac{rp}{rp+f(1-p)}$ | $P$ Precision, $R$ Recall, $r$ Recall, $f$ Rate falsch positiver, $p$ Prävalenz | $F_1$ hier $0{,}96$ (eigene Ergänzung); Bayes-Formel nur bei gleichem $r$ und $f$ |
| Dämpfung (hypothetisch) $\lambda=\frac{\sigma_{X^*}^2}{\sigma_{X^*}^2+\sigma_u^2}$ | wahre und Rauschvarianz des Index | Nur im klassischen additiven Fehlermodell, für binäre Klassifikationsfehler nicht gesichert; systematische Fehler können in jede Richtung verzerren |
| Fester Effekt: Mittelwert abziehen | Branche mal Jahr; Unternehmen über die Zeit | Unternehmens-Effekt ist strenger, schließt zeitlich veränderliche Einflüsse nicht aus |
| Designeffekt $D=1+(m-1)\rho$ | $m$ Beobachtungen je Unternehmen, Korrelation $\rho$ | Nur Mittelwertschätzung, gleich große Gruppen, gleiche Korrelation; keine allgemeine Korrektur für Regressionen |
| Effektgröße gegen $t$-Wert | $\mathrm{SE}\propto1/\sqrt{N}$ (bei Unabhängigkeit) | Großes $\vert t\vert $: stärkere Evidenz gegen null unter den Modellannahmen, nicht Größe, nicht Ursache; 3 Punkte $\approx1{,}3$ SD des Index |
| Differenz-in-Differenzen $\widehat\delta$ | Behandlung, Kontrolle, vor, nach | Parallele Trends, keine Antizipation: Wirkung des Wechsels. Kommunikation allein braucht zusätzlich „Wechsel wirkt nur über Kommunikation“ |
| Was die Studie sagt und nicht sagt | Ergebnisse, Folie 34 | Sagt: Regeln enthalten zusätzliche Information. Sagt nicht: Regeln wirken, sind gut, fehlen bei anderen |

Die Langfassung zum Vortrag vom 16. Dezember 2026 enthält Folien, Zeitstempel, die Diskussion mit dem Publikum, ein Glossar und das Quellenverzeichnis.
