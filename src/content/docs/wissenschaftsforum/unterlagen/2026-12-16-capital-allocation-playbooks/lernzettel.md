---
title: "Lernzettel zum Vortrag 16.12.2026"
description: "Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler."
weight: 3
---

- **Thema:** Corporate Capital Allocation Playbooks and Firm Communication
- **Veranstaltung:** Wissenschaftsforum der TU Ilmenau
- **Dokument:** Lernzettel (Kurzfassung zum Wiederholen)
- **Vortrag vom:** 16. Dezember 2026
- **Gehalten von:** Jun.-Prof. Gerrit Köchling
- **Fachgebiet:** Finance
- **Semester:** Wintersemester 2026/27

**Legende.** Violett: vom Referenten ausdrücklich zum Merken hervorgehoben. Blau: Merksätze. Rot: typische Fehler. Orange: nicht gesichert. Der Vortrag war englisch und stammt aus der Finanzwirtschaft. **Es gibt keine Prüfung dazu und keinen Prüfungshinweis**, der Lernzettel dient dem Verstehen und Einordnen. Es gab Folien und keine Tafel, eine eigene Mitschrift lag nicht vor. Zahlen stammen von den Folien, das Transkript ist fehlerhaft. Herleitungen und Aufgaben stehen im Lernskript, Folien und Diskussion in der Langfassung zum Vortrag vom 16. Dezember 2026.

## 1. Begriffe

- **Kapitalallokation:** Wahl zwischen sechs Verwendungen von Geld: Anlagen und Maschinen (CapEx), Forschung (R&D), Übernahmen (M&A), Dividenden, Aktienrückkäufe, Schulden tilgen.

- **Playbook (Regelwerk):** Regeln, die vorher gesagt werden. Drei Teile: *Prinzipien* („wir bleiben flexibel“), *Prioritäten* („A vor B“), *Pläne* („wir erhöhen X“). Eine *Entscheidung* berichtet, was getan wurde, eine *Regel* sagt, was künftig getan wird.

- **Earnings Call:** öffentliche Telefonkonferenz zum Quartalsergebnis, etwa 7 700 Wörter, Vortrag (etwa 3 100) und Fragerunde (etwa 4 600). Daten: 202 589 Calls, 5 729 US-Unternehmen, 2002 bis 2021, etwa 1,5 Milliarden Wörter.

- **Index:** Zahl der Ja-Antworten auf 67 Ja-Nein-Fragen ($19+36+12$: Prinzipien, Prioritäten, Pläne; Wertebereich bis 67). **Ungeklärt:** Wie die Antworten aus Vortrag und Fragerunde (bis zu 134 je Call) und mehrere Calls zu einem Wert werden, geht aus den Quellen nicht hervor. 36 Prioritätsfragen $=6\cdot5+6$, 12 Planfragen $=6\cdot2$. Durchschnitt 3,4, mittlere Hälfte 1,75 bis 4,75, von etwa 2,5 (2002) auf 4,1 (2021).

- **Endogenität** (eigene Ergänzung, der Referent sagte verkürzt „die Entscheidung ist selbst gewählt“): Die erklärende Größe hängt mit dem Fehlerterm zusammen, $\mathrm{Cov}(X,\varepsilon)\ne0$, zum Beispiel durch einen gemeinsamen dritten Faktor, Rückwirkung oder Messfehler. Selbstwahl allein genügt nicht. **Exogen:** von außen, vom Unternehmen nicht beeinflusst.

> [!WICHTIG] Besonders wichtig
> Das Modell geht in **drei Schritten** vor: (1) passende Textstellen *zitieren*, (2) nur daraus begründen, (3) mit Ja oder Nein antworten. Jedes Ja lässt sich im Text nachprüfen. Regeln: nur das Management zählt, nur die Zukunft zählt, ohne Zitat kein Ja, im Zweifel Nein (jede Frage dreimal gestellt, ein Ja braucht zwei von drei).
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 25:23]</span>: „What is more important in our case is that we have this three-step reasoning process“. Folie 15: „Every yes in our data comes with such a quote, so we can check it in the transcript“.

## 2. Treffergüte (Formeln und Gültigkeit)

$$
\text{Trefferquote}=\frac{\mathrm{TP}+\mathrm{TN}}{N},\qquad
  \text{Precision}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FP}},\qquad
  \text{Recall}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FN}} .
$$

TP richtig positiv, FP falsch positiv (kann eine Fehlinterpretation einer vorhandenen Textstelle oder ein übersehenes menschliches Ja sein), FN falsch negativ (übersehen), TN richtig negativ, $N$ alle Antworten. Eigene Analogie: Das Modell ist ein *Detektor*, Recall ist die Effizienz, Precision die Reinheit, FP der Untergrund. *Gültigkeit:* Bei seltenen Ja (Anteil $p$) ist die Trefferquote irreführend, ein Immer-Nein-Modell hat $1-p$ und den Recall 0. Weitere Ergänzungen (nicht aus dem Vortrag): $F_1=2PR/(P+R)\approx0{,}96$ (aus gerundeten Angaben rekonstruiert, keine Originaldaten), Cohens $\kappa=0{,}96$ steht auf der Folie und ist nachgerechnet. Mit Recall $r$ und Rate falsch positiver $f$ ist $\text{Precision}=rp/(rp+f(1-p))$, sie sinkt bei seltenen Ja (bei $p=0{,}5\,\%$ etwa $0{,}82$).

> [!WICHTIG] Besonders wichtig
> Die Trefferquote von **99,7 %** (Modell gegen Menschen, 100 Calls, 13 400 Antworten) ist **irreführend**: Ein Modell, das **immer Nein** sagt, hat **96,5 %** (nur 3,5 % sind Ja). Deshalb zählen **Precision 97 %** (Modell Ja, Menschen Ja) und **Recall 95 %** (Menschen Ja, Modell Ja).
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 23:08]</span> bis <span class="zeit">[Aufn. 23:36]</span>: „this overall classification rate is misleading“. Folie 17: 96,5 % heißen „useless“.

> [!ACHTUNG] Typische Fehler
> Der Referent nannte nur die 95 % (Recall), die 97 % stehen nur auf der Folie. Precision und Recall nicht verwechseln. Die Prüfung ist klein (etwa 469 Ja-Fälle, aus dem gerundeten Anteil 3,5 % rekonstruiert; etwa $\pm2$ Prozentpunkte nur unter der Annahme unabhängiger Fälle, die Antworten stammen aus 100 Calls und sind vermutlich korreliert; bei positiver Korrelation wäre die Unsicherheit größer, die Korrelationsstruktur ist unbekannt), nicht je Frage ausgewertet, und ob die 100 Calls auch zum Abstimmen dienten, ist offen. Im klassischen additiven Messfehlermodell würde zufälliges Rauschen Steigungen um $\lambda=\sigma_{X^*}^2/(\sigma_{X^*}^2+\sigma_u^2)$ dämpfen. Für binäre, womöglich korrelierte Klassifikationsfehler ist das nicht gesichert, eine Zahl dafür gibt es nicht. Systematische Fehler sind gefährlicher. Die Anonymisierung der Texte soll Look-ahead und Kontamination einschränken. Dass das „kein Problem“ sei, ist die Einschätzung des Referenten <span class="zeit">[Aufn. 1:04:56]</span>, nicht gesichert.

## 3. Die vier Ergebnisse

Vergleich von Index 1,75 (eher vage) mit 4,75 (eher ausdrücklich), **drei Punkte**. Regression (lineare Schätzung ist meine Rekonstruktion, die Folien nennen sie nicht ausdrücklich): Koeffizient $\beta$ je Indexpunkt, $t=\beta/\mathrm{SE}$, Faustregel $\lvert t\rvert>2$ deutlich. Effekt für $k$ Punkte $\approx k\cdot\beta$ (linear, im beobachteten Bereich). Kontrollvariablen halten Größen wie Größe und Verschuldung fest, feste Effekte ziehen Mittelwerte ab: „Branche mal Jahr“ vergleicht gleiche Branche und gleiches Jahr, der Unternehmens-Effekt vergleicht ein Unternehmen mit sich selbst (strenger). Geclusterte Standardfehler berücksichtigen, dass dasselbe Unternehmen mehrfach vorkommt (die Zeilen sind nicht unabhängig, $\mathrm{SE}\propto1/\sqrt{N}$ gilt nur für unabhängige Beobachtungen). **Signifikanz ist nicht Relevanz** (eigene Ergänzung): Ein großer Betrag von $t$ ist unter den Modellannahmen stärkere Evidenz gegen „wahrer Wert null“, er beweist weder das Modell noch eine Ursache und sagt nichts über die Größe. Drei Punkte sind etwa 1,3 Standardabweichungen des Index (SD 2,39).

| Frage | Ergebnis (Folien) | Sicherheit |
|:---|:---|:---|
| 1 Tun sie, was sie sagen? | Mehr Ausgaben für Anlagen angekündigt: $+1{,}4$ Euro je 100 Euro Vermögen (Median 2,50 Euro), im Mittel $+0{,}26$ Übernahmen je Jahr (eine mehr in vier Jahren) | für alle sechs Verwendungen bei „mehr“, bei „weniger“ schwächer |
| 2 Besser eingesetztes Geld? | $+0{,}80$ Euro Gewinn je 100 Euro Kapital ($3\cdot0{,}26$), $-15\,\%$ Abschreibungen bei Übernahmen | auch mit Unternehmens-Effekt |
| 3 Verstehen Außenstehende sie besser? | Analysten: $-8\,\%$ Uneinigkeit, $-16\,\%$ Prognosefehler. Kursreaktion auf Gewinnüberraschung 9 bis 14 % kleiner | Deutung „unsere Interpretation“ |
| 4 Besser durch die Krise? | Corona-Einbruch: hart getroffene ausdrückliche Unternehmen verloren weniger. Index vor der Krise gemessen | ein Ereignis, mäßige Stärke. Marktbewertung, nicht operative Marge (diese nicht besser) |

> [!WICHTIG] Besonders wichtig
> Die Analysten-Tabelle enthält **Kontrollen für Chef und Aufsichtsgremium** (Spalten 2 und 4), der Chef ist die Schlüsselperson, die in den Calls spricht. Die Ergebnisse bleiben ähnlich.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 37:41]</span>: „What is really important here is also this line where we say we control for CEO and board controls“. Folie 27: „8 CEO and board controls“.

> [!ACHTUNG] Typische Fehler
> **Prozentpunkte gegen Prozent:** 1,4 bedeutet 1,36 Prozentpunkte des Vermögens, gegenüber dem Median 2,5 % etwa $+54\,\%$. „Ein Viertel mehr Übernahmen“ heißt $+0{,}26$ Abschlüsse je Jahr, keine $+25\,\%$ (der Vortrag widerspricht sich dazu, nicht auflösbar). Analysten: Prognosefehler ist der Abstand der mittleren Prognose vom wahren Gewinn, Uneinigkeit die Streuung der Prognosen.

> [!UNSICHER] Noch nicht sicher
> *Nicht gesichert:* Der Referent nannte „I think the 14th“ (Samstag) für den Kurssturz mit Nasdaq „I think“ $-9\,\%$. Nach Presseberichten war es der 12. März 2020 ($-9{,}4\,\%$). Die Folie nennt 3. Februar bis 23. März. Eine um etwa 5 % höhere Bewertung steht nur auf Folie 30 und ist in einer Prüfung schwächer.

## 4. Wie sicher? Grenzen und Mitnahmen

**Gegenmaßnahmen** (Folie 32): Aussagen vor der Leistung messen, Unternehmen mit gleichem Ausgangspunkt vergleichen, dasselbe Unternehmen über die Zeit. Vier Zusatztests halten: nicht nur Pläne, nicht nur gesprächige Manager, ähnliche Chefs (Bewertung und ein Krisenergebnis schwächer), Strategie-Merkmal allein erklärt nichts mehr, wenn der Index dabei ist. **Differenz-in-Differenzen:** $\widehat\delta=(Y_{\mathrm{B,nach}}-Y_{\mathrm{B,vor}})-(Y_{\mathrm{K,nach}}-Y_{\mathrm{K,vor}})$, misst bei parallelen Trends und ohne Antizipation die Wirkung des ganzen Wechsels. Die Wirkung der Kommunikation allein braucht zusätzlich die Annahme, dass der Wechsel nur über die Kommunikation wirkt (parallele Trends reichen nicht). Idee der Autoren: Chefs im Ruhestand mit internem Nachfolger (etwa 400 Fälle). **Geplant und in Arbeit, keine Ergebnisse**, die Annahme „keine Strategieänderung, keine anderen direkten Wirkungen“ lässt sich nicht beweisen.

> [!WICHTIG] Besonders wichtig
> Das **Entscheidende:** Treibt die *Strategie* die bessere Leistung oder die *Kommunikation über die Strategie*? Man bräuchte etwas, das die Kommunikation ändert, ohne die Strategie zu ändern.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 45:08]</span> bis <span class="zeit">[Aufn. 45:27]</span>: „This is the tying thing that would make this a very good paper if we could disentangle these two things“.

> [!WICHTIG] Besonders wichtig
> **Nicht:** (1) Dass das Nennen von Regeln ein Unternehmen besser macht (nur Zusammenhang). (2) Dass die genannten Regeln gute Regeln sind (der Index zählt nur die Ausdrücklichkeit). (3) Dass andere Unternehmen keine Regeln haben (man sieht nur, was in den Calls börsennotierter US-Unternehmen 2002 bis 2021 gesagt wird). **Sie sagen:** Die genannten Regeln enthalten Information, die Entscheidungen und Zahlen allein nicht erklären.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 50:25]</span> bis <span class="zeit">[Aufn. 51:21]</span>, Folie 34 „What our results do not say, and what they do say“ (drei rote Kreuze, ein grüner Kasten).

> [!WICHTIG] Besonders wichtig
> (1) Genannte Regeln sind **nützliche Information**. (2) Sprachmodelle können **messen, was Texte sagen** (zitieren, von Hand prüfen). (3) **Andere stehen vor derselben Wahl:** Universitäten, Städte, Haushalte.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 51:25]</span> bis <span class="zeit">[Aufn. 52:54]</span>, Folie 35 „Three things to take away from this talk“.

**Offene Probleme:** Kausalität, Zahl für die Strategie fehlt, Prüfung klein und nicht je Frage, Kontaminationstest nur berichtet, Krise ein Ereignis, nur börsennotierte US-Unternehmen. Das Arbeitspapier ist unveröffentlicht und nicht begutachtet, die Ergebnisse sind vorläufig. Die ursprünglichen Präsentationsdateien lagen nicht vor, die 36 Folien lagen vollständig als Standbilder aus dem Video vor.

## 5. Wissensfragen

| Frage | Antwort |
|:---|:---|
| Nenne die sechs Verwendungen. | Anlagen, Forschung, Übernahmen, Dividenden, Aktienrückkäufe, Schulden tilgen. |
| Entscheidung gegen Regel? | Entscheidung: was getan wurde. Regel: was künftig unter welchen Umständen getan wird (Prinzip, Priorität, Plan). |
| Wie setzen sich die 67 Fragen zusammen? | $19+36+12$. $36=6\cdot5+6$, $12=6\cdot2$. |
| Warum ist 99,7 % Trefferquote nicht aussagekräftig? | Ein Immer-Nein-Modell hat 96,5 %, weil nur 3,5 % Ja sind. Precision (97 %) und Recall (95 %) zählen. |
| Was misst der Index nicht? | Nicht, ob die Regeln gut sind, nur wie ausdrücklich sie genannt werden. |
| Was sagt ein großer Betrag von $t$? | Stärkere Evidenz gegen „wahrer Wert null“ unter den Modellannahmen, nicht die Größe des Effekts, nicht Kausalität. Die Größe steht im Koeffizienten. |
| Marktbewertung gegen Leistung in der Krise? | Höhere Bewertung, aber nicht bessere operative Marge: Erwartung, nicht bewiesene Leistung. |
| Wie viele Euro Gewinn bringen drei Indexpunkte je 100 Euro? | $3\cdot0{,}26=0{,}78$, etwa $+0{,}80$ Euro (7,50 nach etwa 8,30). |
| Warum Zusammenhang, nicht Ursache? | Endogenität, $\mathrm{Cov}(X,\varepsilon)\ne0$: zum Beispiel ein dritter Faktor (gutes Management), der beides erklärt. Ruhestandswechsel zu Insidern sind eine Idee dagegen, noch offen. |
| Was sagen die Ergebnisse und was nicht? | Sagen: Regeln enthalten zusätzliche Information. Nicht: Regeln wirken, sind gut, fehlen bei anderen. |
