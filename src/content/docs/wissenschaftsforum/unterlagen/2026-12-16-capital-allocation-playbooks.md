---
title: "Vortrag 16.12.2026: Corporate Capital Allocation Playbooks and Firm Communication"
description: "Was Unternehmen öffentlich über ihre Regeln zum Einsatz von Geld sagen und was das über ihr späteres Verhalten verrät, ausgewertet mit einem Sprachmodell an rund 200\\,000 Telefonkonferenzen. Der Vortrag war auf Englisch."
weight: 2
datum: 2026-12-16
---

- **Thema:** Corporate Capital Allocation Playbooks and Firm Communication
- **Veranstaltung:** Wissenschaftsforum der TU Ilmenau
- **Vortrag vom:** 16. Dezember 2026
- **Gehalten von:** Jun.-Prof. Gerrit Köchling
- **Fachgebiet:** Finance
- **Semester:** Wintersemester 2026/27

*Zum Nacharbeiten, für Studierende der Technischen Physik*

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.


## Zusammenfassung

Das Skript arbeitet einen Vortrag im Wissenschaftsforum vom 16. Dezember 2026 nach. Der Vortrag gehört zu keinem Modul. Er stellte eine Forschungsarbeit aus der Finanzwirtschaft vor und wurde auf Englisch gehalten. Die Frage lautet: Was sagen Unternehmen öffentlich über ihre Regeln, wie sie Geld einsetzen, und was verrät das über ihr späteres Verhalten und ihren Erfolg? Gemessen wurde das mit einem Sprachmodell, das rund 200 000 Telefonkonferenzen von Unternehmen auswertete. Das Skript folgt dem Gang des Vortrags, erklärt die Begriffe aus der Finanzwirtschaft und der Statistik in einfachen Worten, prüft die Messung und die Regressionen mit den Methoden, die man aus der Physik kennt (Messunsicherheit, Fehlerfortpflanzung, Untergrund, Kontrollmessung), und schließt mit Übungsaufgaben und Lösungen ab. Grundlage sind die Folien, die im Video des Vortrags zu sehen sind, und die Tonaufnahme mit automatischem Transkript. Das Forschungsprojekt ist noch unveröffentlicht und nicht begutachtet. Ergebnisse sind deshalb als vorläufig zu lesen, geplante Analysen sind als geplant gekennzeichnet. Wo die Aufnahme unklar ist oder eine Aussage nicht geprüft werden konnte, steht das im Text.

## Hinweise zur Benutzung

**Woher stammen die Aussagen?** Jede Aussage gehört zu einer von drei Sorten, die man am Aussehen erkennt:

- **Normaler Text** gibt den Inhalt des Vortrags wieder. Wo möglich, steht dahinter ein Zeitstempel <span class="zeit">[Aufn. 12:41]</span> auf der Tonaufnahme.

- **Grüne Kästen** sind eigene Ergänzungen aus der Literatur oder eigene Rechnungen. Sie standen nicht im Vortrag und sind zum Verstehen und zum Prüfen gedacht.

- **Orange Kästen** („Noch nicht sicher“) enthalten Unsicheres. Hier war die Aufnahme nicht zu verstehen, oder ich konnte eine Aussage nicht prüfen.

Blaue Kästen enthalten Merksätze, rote Kästen Warnungen vor typischen Fehlern. **Violette Kästen** („Besonders wichtig“) enthalten, was der Referent selbst ausdrücklich hervorhob. Darunter steht, woher die Hervorhebung stammt. Es gibt keine Prüfung zu diesem Vortrag, deshalb steht nirgends ein Prüfungshinweis. Eine eigene Mitschrift lag mir nicht vor, daher stammen alle Hervorhebungen vom Referenten.

**Zeitangaben.** Die Aufnahme begann um 16:59 Uhr, der Referent sprach ab etwa Minute 2:43. Ein Stempel <span class="zeit">[Aufn. 12:41]</span> bedeutet 12 Minuten und 41 Sekunden nach Beginn. Ab einer Stunde steht <span class="zeit">[Aufn. 1:05:12]</span>.

**Sprache.** Der Vortrag war englisch, die Fragen aus dem Publikum teils deutsch. Zitate sind sinngemäß ins Deutsche übertragen. Englische Fachbegriffe stehen in Klammern, wenn man sie in der Literatur braucht.

**Abbildungen.** Die Abbildungen sind Standbilder von Folien aus dem Video des Vortrags, zugeschnitten und ohne Personen. Die Folien gehören dem Referenten und den Autoren der Arbeit. Der Folienbereich im Video ist klein, deshalb sind die Bilder nicht sehr scharf. Die Beschriftungen und Zahlen auf den Bildern stammen von den Folien.

**Personen.** Der Vortrag „Corporate Capital Allocation Playbooks and Firm Communication“ stammt von Jun.-Prof. Gerrit Köchling (Fachgebiet Finance, TU Ilmenau). Im Text steht er als Köchling oder als der Referent. Die Arbeit entstand mit vier weiteren Autorinnen und Autoren, die auf der ersten Folie genannt sind. Sie heißen im Text „die Autoren“. Fragen aus dem Publikum und Äußerungen des Moderators sind ohne Namen wiedergegeben.

**Eigene Kapitel.** Die Kapitel [4](#chap-fehleranalyse) und [5](#chap-statistik) sind eigene Erläuterungen für Leserinnen und Leser ohne wirtschaftswissenschaftliche Vorkenntnisse. Sie enthalten Herleitungen, Rechenbeispiele und Abbildungen, die nicht im Vortrag vorkamen, und sind darum *insgesamt* als grüne Ergänzung zu lesen. Was die Autoren selbst getan haben und was nur denkbar ist, steht jeweils dabei.

**Reihenfolge der Quellen.** Zahlen, Tabellen und Ergebnisse stammen aus den Folien. Bei unklaren Aussagen habe ich die Tonaufnahme gegengehört. Das Transkript dient für Erläuterungen und die Diskussion, die automatische Zusammenfassung nur zur Orientierung. Die ursprünglichen Präsentationsdateien des Referenten lagen mir nicht vor. Alle 36 Folien lagen vollständig als aus dem Video extrahierte Standbilder vor.

**Quellen.** Das Quellenverzeichnis am Ende nennt Folien, Aufnahme und die auf den Folien zitierten Arbeiten. Zwei Quellen sind fehleranfällig: das automatische Transkript und die automatisch erzeugte Zusammenfassung. Das Transkript verwechselt Zahlen und Namen und enthält Lücken. Zahlen daraus habe ich nur übernommen, wenn sie mit den Folien übereinstimmen. Die Arbeit selbst war bei der Erstellung noch nicht öffentlich, ihr Inhalt ist hier nur aus den Folien und dem Vortrag bekannt.

<a id="chap-frage"></a>

## 1 Die Frage: Wohin mit dem Geld?

### 1.1 Ein Gedankenexperiment

Der Moderator eröffnete das letzte Wissenschaftsforum des Jahres und begrüßte den Referenten <span class="zeit">[Aufn. 1:54]</span>. Gerrit Köchling sprach auf Englisch, falls Zuhörende online keine Deutschsprachigen seien <span class="zeit">[Aufn. 2:43]</span>. Das Projekt entstand gemeinsam mit vier weiteren Autoren von den Universitäten Bielefeld, Hongkong und Aarhus, die Namen stehen auf der Titelfolie. Für Köchling war es erst die zweite Präsentation. Die erste richtete sich an Fachleute, diese ist für ein allgemeines Publikum gedacht <span class="zeit">[Aufn. 3:05]</span>.

Der Einstieg ist ein Gedankenexperiment <span class="zeit">[Aufn. 3:33]</span>: Das eigene Institut bekommt unerwartet 100 000 , ohne Bedingungen. Was macht man damit? Man kann neue Laborgeräte kaufen, ein neues Forschungsprojekt starten, alte Schulden bezahlen oder das Geld für schlechte Zeiten zurücklegen. Dasselbe gilt im Privatleben, wenn man 10 000 gewinnt <span class="zeit">[Aufn. 3:48]</span>.

Die zweite, wichtigere Frage lautet: Entscheidet man von Fall zu Fall, oder hat man *Regeln*? Es gibt Leute, die das Geld für ein Fahrrad ausgeben. Andere sagen vorher ausdrücklich: Erst bezahle ich die Miete, dann kommt dies, und dies hat Vorrang vor jenem <span class="zeit">[Aufn. 4:14]</span>. Solche Regeln sind für Außenstehende nützlich. Wenn man dem Partner schon vorher gesagt hat, was einem wichtig ist, kann der Partner vorhersagen, was man mit dem Geld tun wird <span class="zeit">[Aufn. 4:40]</span>.

### 1.2 Sechs Wege, einen Euro zu verwenden

Ein Unternehmen steht jedes Jahr vor derselben Entscheidung. Es hat Geld, weil es Einnahmen aus seinen Produkten erzielt, Geld von der Bank leiht oder neues Kapital von Geldgebern einsammelt <span class="zeit">[Aufn. 5:22]</span>. Es gibt sechs Möglichkeiten, dieses Geld einzusetzen (Abbildung [1.1](#abb-sechs-verwendungen)) <span class="zeit">[Aufn. 4:59]</span>:

1.  **In Anlagen und Maschinen investieren** (*capital expenditure*, CapEx). Diese Zahlen stehen in der Bilanz <span class="zeit">[Aufn. 5:04]</span>.

2.  **In Forschung und Entwicklung investieren** (*research and development*, R&D) <span class="zeit">[Aufn. 5:11]</span>.

3.  **Andere Unternehmen kaufen** (*mergers and acquisitions*, M&A) <span class="zeit">[Aufn. 5:15]</span>.

4.  **Dividenden zahlen:** Geld an die Eigentümer des Unternehmens, die Aktionäre, auszahlen <span class="zeit">[Aufn. 5:48]</span>.

5.  **Eigene Aktien zurückkaufen** (*buybacks*). Auch das gibt Geld an die Eigentümer zurück, denn wer Aktien hält, dessen Anteil und Wert steigt, wenn weniger Aktien im Umlauf sind <span class="zeit">[Aufn. 5:55]</span>.

6.  **Schulden tilgen.** Hat ein Unternehmen zum Beispiel 60 % Schulden und 40 % Eigenkapital und möchte ein Verhältnis von 50 zu 50, zahlt es 10 % zurück <span class="zeit">[Aufn. 6:04]</span>.

<figure id="abb-sechs-verwendungen">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie03-sechs-verwendungen.jpg" alt="Folie 3: sechs Verwendungen eines Euros. Die Folie gruppiert sie in „in das Unternehmen investieren“, „den Eigentümern zurückgeben“ und „die Kreditgeb" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 1.1: Folie 3: sechs Verwendungen eines Euros. Die Folie gruppiert sie in „in das Unternehmen investieren“, „den Eigentümern zurückgeben“ und „die Kreditgeber bezahlen“. *Standbild aus dem Video des Vortrags, Aufn. 4:52.*

</figcaption>

</figure>

Die Wahl zwischen diesen sechs Möglichkeiten heißt *Kapitalallokation* (*capital allocation*) <span class="zeit">[Aufn. 6:15]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Einige Begriffe.** *Eigenkapital* ist das Geld, das die Eigentümer in das Unternehmen gesteckt haben oder das im Unternehmen verblieben ist. *Fremdkapital* (Schulden) ist geliehenes Geld, das zurückgezahlt werden muss. Der Anteil der Schulden am Gesamtkapital heißt *Verschuldungsgrad* (*leverage*). Eine *Dividende* ist ein Teil des Gewinns, den das Unternehmen je Aktie an die Aktionäre zahlt. Ein *Aktienrückkauf* verringert die Zahl der Aktien. Jede verbleibende Aktie steht dann für einen größeren Anteil am Unternehmen. Beide Wege geben Geld an die Eigentümer zurück, sie unterscheiden sich in der Form und in der Steuer, das war aber nicht Thema des Vortrags.

### 1.3 Warum die Forschung wenig über Regeln weiß

Köchling zitierte Warren Buffett <span class="zeit">[Aufn. 6:32]</span>: Kapitalallokation sei, wenn nicht die wichtigste Aufgabe des Chefs, so doch eine von zwei oder drei wichtigsten Aufgaben bei etwa 80 bis 90 % aller Unternehmen. Die Folie nennt dafür das Jahr 1994 und gibt keine genauere Quelle an.

Über die Verwendung von Geld gibt es viel Forschung. Die Forschung hat aber meist *einzelne Entscheidungen* betrachtet, nachdem das Geld ausgegeben war <span class="zeit">[Aufn. 7:40]</span>. In Datenbanken sieht man, dass ein Unternehmen in der Vergangenheit in Forschung investiert hat oder wie viele Übernahmen es gemacht hat. Man weiß dagegen wenig über die *Regeln* dahinter <span class="zeit">[Aufn. 6:52]</span>: Hat ein Unternehmen früher gesagt, dass es zuerst in Anlagen investiert, mit dem Rest die Aktionäre bezahlt und danach Schulden zurückzahlt <span class="zeit">[Aufn. 7:09]</span>? Diese Regeln nennt der Vortrag *Playbooks*, das Wort kommt aus dem Sport <span class="zeit">[Aufn. 7:59]</span>.

### 1.4 Das Playbook

Ein Beispiel für ein Playbook <span class="zeit">[Aufn. 8:04]</span>: Erstens investieren wir in unser eigenes Geschäft und entwickeln bessere Produkte. Zweitens kaufen wir kleine Unternehmen mit besonderem Wissen zu, wenn der Preis stimmt. Drittens zahlen wir an die Aktionäre aus, was übrig bleibt. Immer gilt: Wir halten die Schulden niedrig genug, um flexibel zu bleiben (Abbildung [1.2](#abb-rahmen)).

<figure id="abb-rahmen">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie05-rahmen.jpg" alt="Folie 5: Einzelentscheidungen („letztes Jahr bauten wir ein neues Werk“) gegenüber einem Regelwerk. Ein Regelwerk hat drei Teile: Prinzipien, Prioritä" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 1.2: Folie 5: Einzelentscheidungen („letztes Jahr bauten wir ein neues Werk“) gegenüber einem Regelwerk. Ein Regelwerk hat drei Teile: Prinzipien, Prioritäten und Pläne. *Standbild aus dem Video des Vortrags, Aufn. 7:36.*

</figcaption>

</figure>

Ein Regelwerk (*framework*) hat nach der Arbeit drei Teile <span class="zeit">[Aufn. 8:26]</span>:

- **Prinzipien** (*principles*): allgemeine Leitlinien wie „wir bleiben flexibel“ oder „wir denken langfristig“.

- **Prioritäten** (*priorities*): „A kommt vor B“, zum Beispiel Investitionen in das Geschäft vor Zahlungen an die Aktionäre.

- **Pläne** (*plans*): „wir erhöhen X“, zum Beispiel die Ausgaben für Anlagen.

Das sind die drei Teile, die die Arbeit als Playbook oder Regelwerk festlegt <span class="zeit">[Aufn. 8:47]</span>. Das legt fest, was die Studie vergleicht.

> [!MERKE] Merke
> **Entscheidung und Regel unterscheiden.** Eine *Entscheidung* berichtet, was getan wurde („wir haben ein Werk gebaut“). Eine *Regel* sagt voraus, was in Zukunft unter welchen Umständen getan wird („zuerst das eigene Geschäft, dann Zukäufe, was übrig bleibt, geht an die Aktionäre“). Die Studie misst, wie *ausdrücklich* ein Unternehmen Regeln nennt, nicht, ob die Regeln gut sind.

### 1.5 Zwei Unternehmen, vier Fragen

Der Vergleich der Studie <span class="zeit">[Aufn. 9:00]</span>: Zwei Unternehmen A und B bauen in diesem Jahr beide ein Werk und zahlen beide eine Dividende. Unternehmen A nennt nur diese Entscheidungen. Unternehmen B nennt die Entscheidungen *und* die Regeln dahinter, also warum es das tut, was es vorzieht und unter welchen Umständen. Im nächsten Jahr sinken die Umsätze. Für welches Unternehmen lässt sich besser vorhersagen, was es tun wird (Abbildung [1.3](#abb-zwei-firmen))?

<figure id="abb-zwei-firmen">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie06-zwei-firmen.jpg" alt="Folie 6: zwei Unternehmen treffen dieselben Entscheidungen, nur eines nennt die Regeln. Frage: Bei welchem lässt sich das Verhalten besser vorhersagen" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 1.3: Folie 6: zwei Unternehmen treffen dieselben Entscheidungen, nur eines nennt die Regeln. Frage: Bei welchem lässt sich das Verhalten besser vorhersagen? *Standbild aus dem Video des Vortrags, Aufn. 8:50.*

</figcaption>

</figure>

In der Finanzwirtschaft interessiert immer die Zukunft, denn der Wert eines Unternehmens ist die Summe seiner künftigen Zahlungsströme, abgezinst auf heute <span class="zeit">[Aufn. 9:22]</span>. Deshalb fragt die Studie, ob das Nennen von Regeln einen Vorteil bringt. Sie stellt vier Fragen <span class="zeit">[Aufn. 9:50]</span> (Abbildung [1.4](#abb-vier-fragen)):

1.  **Tun sie, was sie sagen?** Jeder kann etwas sagen, es könnte leeres Gerede sein <span class="zeit">[Aufn. 10:22]</span>. Die Studie prüft, ob das Unternehmen im nächsten Jahr wirklich so handelt.

2.  **Setzen sie ihr Geld besser ein?** Es gibt Forschung, nach der Teams besser arbeiten, die wissen, was sie unter welchen Umständen tun sollen <span class="zeit">[Aufn. 10:32]</span>. Gemessen werden der Gewinn je investiertem Euro und das Geld, das bei Übernahmen verloren geht.

3.  **Verstehen Außenstehende sie besser?** Analysten, die zum Beispiel zehn Unternehmen beobachten, sagen den Gewinn des nächsten Quartals voraus <span class="zeit">[Aufn. 11:06]</span>. Außerdem betrachtet die Studie den Aktienkurs.

4.  **Kommen sie besser durch eine Krise?** Als Krise dient der Corona-Einbruch Anfang 2020 <span class="zeit">[Aufn. 11:38]</span>. Er war ein großer, nicht vorhersehbarer Schock für die Versorgung mit Geld: Geld war teuer, die Einnahmen sanken, Bargeld wurde sehr wertvoll <span class="zeit">[Aufn. 11:56]</span>.

<figure id="abb-vier-fragen">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie07-vier-fragen.jpg" alt="Folie 7: die vier Fragen der Studie. Darunter der Hinweis, dass es keine Datenbank solcher Regeln gibt und die Autoren sie zuerst selbst messen musste" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 1.4: Folie 7: die vier Fragen der Studie. Darunter der Hinweis, dass es keine Datenbank solcher Regeln gibt und die Autoren sie zuerst selbst messen mussten. *Standbild aus dem Video des Vortrags, Aufn. 9:50.*

</figcaption>

</figure>

Dafür gibt es keine fertige Datenbank. Die Autoren mussten die Regeln der Unternehmen deshalb zuerst selbst messen. Wie, behandelt das nächste Kapitel.

> [!ACHTUNG] Vorsicht
> **Ausdrücklichkeit ist nicht Qualität.** Die Studie vergleicht, wie ausdrücklich Unternehmen ihre Regeln nennen. Sie sagt nichts darüber, ob eine Regel *gut* ist, und nicht, ob ein Unternehmen ohne ausgesprochene Regeln gar keine hat (Abschnitt [6.4](#sec-grenzen)).

<a id="chap-messung"></a>

## 2 Die Messung: Regeln aus Telefonkonferenzen lesen

Die Studie ist eine *Archivstudie* <span class="zeit">[Aufn. 12:25]</span>: Sie wertet vorhandene Texte aus und führt kein Experiment durch. Die Texte sind Mitschriften von Telefonkonferenzen, und ausgewertet werden sie mit einem großen Sprachmodell (*large language model*, LLM). Genutzt wurden nach Köchling viele verschiedene Modelle <span class="zeit">[Aufn. 12:34]</span>, die Folie zum Vorgehen nennt GPT-5-nano.

### 2.1 Der Earnings Call

Vier Mal im Jahr, in jedem Quartal, berichten der Vorstandsvorsitzende (CEO) und der Finanzvorstand (CFO) eines börsennotierten Unternehmens in einer öffentlichen Telefonkonferenz über das vergangene Quartal <span class="zeit">[Aufn. 12:41]</span>. Das ist der *Earnings Call*. Sie sagen, wie das Unternehmen abgeschnitten hat, was es getan hat und möglicherweise, was es plant <span class="zeit">[Aufn. 12:52]</span>. Der Call dauert etwa eine Stunde und umfasst rund 7 700 Wörter <span class="zeit">[Aufn. 13:00]</span>. Jedes Wort wird in einer Mitschrift (*transcript*) festgehalten <span class="zeit">[Aufn. 13:10]</span>. Ein Call hat zwei Teile (Abbildung [2.1](#abb-earnings-call)):

1.  Der **Vortrag** des Managements, etwa 3 100 Wörter <span class="zeit">[Aufn. 13:19]</span>. Er ist eher vorbereitet, denn Unternehmen wollen sich gut darstellen <span class="zeit">[Aufn. 13:30]</span>.

2.  Die **Fragerunde** (*questions and answers*), etwa 4 600 Wörter. Analysten fragen, das Management antwortet. Dieser Teil ist weniger vorbereitet, auch wenn sich die Unternehmen auf mögliche Fragen einstellen <span class="zeit">[Aufn. 13:38]</span>.

<figure id="abb-earnings-call">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie09-earnings-call.jpg" alt="Folie 9: der Earnings Call. Rechts die beiden Teile mit den ungefähren Wortzahlen (3 100 und 4 600). Standbild aus dem Video des Vortrags, Aufn. 12:38" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.1: Folie 9: der Earnings Call. Rechts die beiden Teile mit den ungefähren Wortzahlen (3 100 und 4 600). *Standbild aus dem Video des Vortrags, Aufn. 12:38.*

</figcaption>

</figure>

Die Studie nutzt Earnings Calls, weil das Management dort jedes Quartal seine Pläne erklärt und Analysten Fragen dazu stellen können.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> Zusammen ergeben die beiden Teile die 7 700 Wörter: $3\,100+4\,600=7\,700$. Ein *Analyst* ist ein Fachmann bei einer Bank oder einem Beratungshaus, der Unternehmen beobachtet und ihren künftigen Gewinn schätzt. Die Folie nennt die Zahlen „etwa“, im Vortrag nannte Köchling nur den ersten Teil mit rund 3 100 Wörtern.

### 2.2 Die Daten

Die Autoren haben rund 200 000 solcher Calls aus 20 Jahren, von 2002 bis 2021 <span class="zeit">[Aufn. 13:57]</span>. Die Folie 10 nennt genaue Zahlen:

- 202 589 Earnings Calls,

- 5 729 börsennotierte US-Unternehmen,

- 20 Jahre (2002 bis 2021),

- etwa 1,5 Milliarden gesprochene Wörter.

Die Unternehmen decken mehr als 95 %, nach der Aufnahme fast 99 % der Börsenwerte (Marktkapitalisierung) der US-Unternehmen ab <span class="zeit">[Aufn. 14:05]</span>. Dazu die Rechenschätzung der Folie: 1,5 Milliarden Wörter entsprächen etwa 50 Jahren Vollzeit-Lesen für eine Person.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Nachrechnung der 50 Jahre.** Die Fußnote der Folie nennt als Annahmen 7 700 Wörter je Call, 250 gelesene Wörter pro Minute und 40 Stunden pro Woche. Die Zahl der Wörter ist $7\,700\cdot202\,589\approx1{,}56\cdot10^{9}$. Bei 250 Wörtern pro Minute sind das $1{,}56\cdot10^{9}/250\approx6{,}2\cdot10^{6}$ Minuten, also etwa $104\,000$ Stunden. Bei 40 Stunden je Woche und 52 Wochen im Jahr sind das $104\,000/(40\cdot52)\approx50$ Jahre. Die Folie stimmt damit.

Das ist nach Köchling der Grund, warum die Studie erst jetzt möglich ist <span class="zeit">[Aufn. 14:23]</span>. Auch einfache Fragen konnte man vorher nicht beantworten. Man hätte Hilfskräfte alle Texte lesen und einordnen lassen müssen, ob ein Unternehmen Dividenden vor Übernahmen stellt. Das hätte etwa 50 Jahre gedauert. Die Alternative ist die Textanalyse mit Wörterlisten.

### 2.3 Warum Wörter zählen nicht reicht

Mit *Wörterbüchern* kann man zum Beispiel messen, wie positiv ein Text ist: Man zählt positive Wörter, und je mehr es sind, desto positiver ist der Text im Durchschnitt <span class="zeit">[Aufn. 15:09]</span>. Für *Prioritäten* ist das schwer <span class="zeit">[Aufn. 15:18]</span>. Aus dem Satz „wir stellen Übernahmen vor Dividenden“ kann man die Wörter „Übernahmen“ und „Dividenden“ zählen und erfährt, wie viel darüber gesprochen wird. Man erfährt nicht, ob das Unternehmen Übernahmen *vor* Dividenden stellt <span class="zeit">[Aufn. 15:27]</span>.

Dazu kommen drei Probleme <span class="zeit">[Aufn. 15:39]</span>:

- Man würde viel verpassen, weil es viele Formulierungen gibt. Meist sagt ein Manager es nicht so ausdrücklich wie in diesem Satz <span class="zeit">[Aufn. 15:45]</span>.

- Meist wird über die *Vergangenheit* gesprochen, über das letzte Quartal und das letzte Jahr. Die Studie will die *Zukunftspläne* wissen <span class="zeit">[Aufn. 15:54]</span>.

- Eine Frage kann vom Analysten stammen. Mit Wörterbüchern würde man sie mitzählen, ein Sprachmodell kann unterscheiden, ob das Management oder der Analyst spricht <span class="zeit">[Aufn. 16:25]</span>.

Die Folie (Abbildung [2.2](#abb-stichwoerter)) zeigt es an zwei Sätzen mit denselben Wörtern und entgegengesetzter Bedeutung: „Wir stellen Übernahmen vor Dividenden“ und „Wir stellen Dividenden vor Übernahmen“. Die Wortzählung ist für beide gleich. Dazu kommen „Wir haben im letzten Quartal Schulden getilgt“ (Vergangenheit) und „Werden Sie die Dividende erhöhen?“ (Frage eines Analysten).

<figure id="abb-stichwoerter">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie11-stichwoerter.jpg" alt="Folie 11: Stichwörter zählen reicht nicht. Dieselben Wörter können das Gegenteil bedeuten, und ein Satz kann die Vergangenheit oder eine Analystenfrag" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.2: Folie 11: Stichwörter zählen reicht nicht. Dieselben Wörter können das Gegenteil bedeuten, und ein Satz kann die Vergangenheit oder eine Analystenfrage sein. *Standbild aus dem Video des Vortrags, Aufn. 15:00.*

</figcaption>

</figure>

### 2.4 Die 67 Fragen

Wie kamen die Autoren zu den Fragen? Eine Mitautorin, die inzwischen promoviert, las selbst mehr als 300 Calls <span class="zeit">[Aufn. 16:40]</span>. Die Calls stammen aus einer geschichteten Stichprobe. Das Lesen diente nicht dazu, Calls einzuordnen, sondern um herauszufinden, worüber gesprochen wird, und daraus die Fragen zu entwickeln <span class="zeit">[Aufn. 16:56]</span>.

Es entstanden Ja-Nein-Fragen in drei Gruppen (Abbildung [2.3](#abb-fragen)):

- **19 allgemeine Fragen** (Prinzipien), zum Beispiel: Verpflichtet sich das Management, finanziell flexibel zu bleiben? Nennt es ein Ziel für seine Schulden, etwa 50 % Schulden und 50 % Eigenkapital <span class="zeit">[Aufn. 17:05]</span>?

- **36 Fragen zu Prioritäten** (nach Köchling die interessanteste Gruppe <span class="zeit">[Aufn. 17:37]</span>): Stellt das Management Übernahmen vor Dividenden? Ist eine Verwendung die Nummer eins <span class="zeit">[Aufn. 17:43]</span>?

- **12 Fragen zu Plänen:** Wird die Firma ihre Ausgaben für Forschung erhöhen? Wird sie ihre Dividende senken <span class="zeit">[Aufn. 18:11]</span>?

Das sind $19+36+12=67$ Fragen. Im Vortrag nannte Köchling zeitweise 69 <span class="zeit">[Aufn. 19:05]</span> und verbesserte sich später auf 67 <span class="zeit">[Aufn. 22:20]</span>. Die Folien nennen durchgehend 67.

<figure id="abb-fragen">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie12-fragen.jpg" alt="Folie 12: 67 Ja-Nein-Fragen, aufgeteilt in 19 zu allgemeinen Prinzipien, 36 zu Prioritäten und 12 zu Plänen. Jede Frage wird getrennt für den Vortrag " style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.3: Folie 12: 67 Ja-Nein-Fragen, aufgeteilt in 19 zu allgemeinen Prinzipien, 36 zu Prioritäten und 12 zu Plänen. Jede Frage wird getrennt für den Vortrag und für die Fragerunde beantwortet. *Standbild aus dem Video des Vortrags, Aufn. 16:36.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Warum 36 Prioritätsfragen?** Bei sechs Verwendungen gibt es $6\cdot5=30$ geordnete Paare „A vor B“, denn A kann mit jeder der fünf anderen Verwendungen verglichen werden. Dazu kommen die sechs Fragen „ist A die Nummer eins“: $30+6=36$. Das passt zur Folie („Is one use its number-one priority?“) und zur Erklärung im Vortrag <span class="zeit">[Aufn. 17:52]</span>. Die 12 Planfragen sind „erhöhen“ und „senken“ für jede der sechs Verwendungen: $6\cdot2=12$.

Alle Fragen führen am Ende zu einer Antwort mit Ja oder Nein. Sie sagen nicht, *wie gut* die Regel ist <span class="zeit">[Aufn. 18:27]</span>. Das hängt vom Unternehmen ab, einen „optimalen Maßstab“ zum Vergleichen gibt es nicht. Gemessen wird nur, wie viel das Unternehmen ausdrücklich über seine künftigen Pläne sagt <span class="zeit">[Aufn. 18:46]</span>.

<a id="sec-modell"></a>

### 2.5 So arbeitet das Sprachmodell

Jeder Call hat zwei Teile, Vortrag und Fragerunde, und jeder Teil geht einzeln durch das Modell <span class="zeit">[Aufn. 18:55]</span>. Das sind $2\cdot202\,589=405\,178$ Call-Teile, die Köchling „400 000“ nennt, und für jeden Teil werden die Fragen gestellt. Man kann nicht alle Fragen auf einmal stellen, sondern muss sie nacheinander fragen <span class="zeit">[Aufn. 19:05]</span>. Fasst man sie zusammen, etwa alle zu Übernahmen, neigen Sprachmodelle dazu, mindestens ein „Ja“ zu geben, als dürfe nicht alles „Nein“ sein <span class="zeit">[Aufn. 19:20]</span>. Das haben die Autoren viel getestet.

Das Modell geht in drei Schritten vor <span class="zeit">[Aufn. 19:52]</span> (Abbildung [2.4](#abb-regeln)):

1.  Es sucht aus dem Call alle Absätze heraus, die irgendwie zu dieser Frage gehören <span class="zeit">[Aufn. 19:52]</span>, und *zitiert* sie.

2.  Es begründet *nur auf Grundlage dieser Absätze*, ob die Antwort Ja oder Nein ist <span class="zeit">[Aufn. 20:02]</span>.

3.  Es gibt die Antwort Ja oder Nein <span class="zeit">[Aufn. 20:07]</span>.

Dazu kommen Regeln im Auftrag an das Modell <span class="zeit">[Aufn. 20:16]</span>. Die Folie nennt vier (Abbildung [2.4](#abb-regeln)):

1.  **Nur das Management:** Was Analysten sagen oder fragen, zählt nicht.

2.  **Nur die Zukunft:** „Wir haben Schulden getilgt“ betrifft die Vergangenheit und zählt nicht.

3.  **Erst der Beleg:** Zitat, Erklärung, dann Antwort. Ohne Zitat gibt es kein Ja.

4.  **Im Zweifel Nein:** Widersprüche zählen als Nein. Jede Frage wird dreimal gestellt, ein Ja braucht zwei von drei.

Der Vorteil: Für jedes Ja gibt es die Textstellen, die man nachlesen kann <span class="zeit">[Aufn. 20:22]</span>.

<figure id="abb-regeln">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie13-regeln.jpg" alt="Folie 13: Ein Sprachmodell beantwortet jede Frage zu einem Teil eines Calls und muss strenge Regeln einhalten: nur das Management, nur die Zukunft, er" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.4: Folie 13: Ein Sprachmodell beantwortet jede Frage zu einem Teil eines Calls und muss strenge Regeln einhalten: nur das Management, nur die Zukunft, erst der Beleg, im Zweifel Nein. *Standbild aus dem Video des Vortrags, Aufn. 18:52.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> Die Antwort des Sprachmodells beruht auf einem **dreistufigen Vorgehen**: (1) die passenden Textstellen zitieren, (2) nur auf Grundlage dieser Stellen begründen, (3) mit Ja oder Nein antworten. Jedes Ja der Daten kommt mit einem Zitat und lässt sich im Text nachprüfen. Das ist nach dem Referenten wichtiger als der Test mit anonymisierten Texten (Abschnitt [2.6.1](#sec-lookahead)), denn die Antwort beruht nur auf dem Text, der dem Modell gegeben wird.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 25:23]</span>: „What is more important in our case is that we have this three-step reasoning process“. Danach <span class="zeit">[Aufn. 25:30]</span>: Das Modell nennt die Zitate, und die Entscheidung beruht allein auf ihnen. Die Folie 15 (<span class="zeit">[Aufn. 21:12]</span>) zeigt dazu den Satz „Every yes in our data comes with such a quote, so we can check it in the transcript“.

#### Ein Beispiel

Der Vortrag zeigt ein Beispiel <span class="zeit">[Aufn. 20:36]</span>, das das Publikum selbst beantworten sollte: Stellt dieser Vorstandsvorsitzende Übernahmen vor Dividenden? Er leitet einen Luftfahrtzulieferer und sagt, sinngemäß <span class="zeit">[Aufn. 20:47]</span>:

> *Erstens gehen wir weiter dem Neugeschäft bei A320neo und MAX nach, das hat Vorrang. Zweitens ist unsere Priorität, Übernahmen zu prüfen und kleine Zukäufe zu finden, die unsere Technik verbessern. Und dann schauen wir auf ein Gleichgewicht, Geld über Aktienrückkäufe und Dividenden an die Aktionäre zurückzugeben, wie wir es dieses Jahr begonnen haben.*

Das Modell hat das Ergebnis so abgelegt (Abbildung [2.5](#abb-beispiel)): Rangfolge (1) Neugeschäft, (2) Übernahmen, (3) Aktienrückkäufe und Dividenden. Antwort: **Ja** <span class="zeit">[Aufn. 21:44]</span>. Die Antwort kommt mit einer Begründung, und man kann sie von Hand prüfen <span class="zeit">[Aufn. 21:54]</span>.

<figure id="abb-beispiel">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie15-beispiel.jpg" alt="Folie 15: Das Modell zitiert die Sätze, aus denen es die Rangfolge Neugeschäft, Übernahmen, Rückkäufe und Dividenden herleitet. Endantwort: Ja. Standb" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.5: Folie 15: Das Modell zitiert die Sätze, aus denen es die Rangfolge Neugeschäft, Übernahmen, Rückkäufe und Dividenden herleitet. Endantwort: Ja. *Standbild aus dem Video des Vortrags, Aufn. 21:12.*

</figcaption>

</figure>

<a id="sec-validierung"></a>

### 2.6 Wie gut ist das Modell?

Bei 200 000 Calls kann man nicht jede Antwort kontrollieren, deshalb wird das Modell an einer Stichprobe geprüft <span class="zeit">[Aufn. 21:59]</span>. Köchling sagte dazu, ein Modell müsse immer „fine-tuned“ werden (feinabgestimmt) <span class="zeit">[Aufn. 22:03]</span>. Ob die 100 Calls dabei auch zum Abstimmen der Fragen und Anweisungen dienten und nicht nur zum Prüfen, sagte er nicht. Das ist wichtig, denn eine Prüfung an den Daten, an denen man abgestimmt hat, überschätzt die Güte (in der Physik: Trennung von Trainings- und Testdaten, oder eine „blinde“ Analyse). Der Referent sprach außerdem davon, dass die Stichprobe für viele Robustheitstests benutzt wurde <span class="zeit">[Aufn. 24:31]</span>. Die Autoren zogen 100 Calls zufällig, aus kleinen und großen Unternehmen, aus verschiedenen Branchen und Quartalen <span class="zeit">[Aufn. 22:10]</span>. Die Mitautorin beantwortete alle Fragen von Hand: $67\cdot2$ Fragen je Call (für beide Teile) bei 100 Calls ergeben rund 13 400 Antworten <span class="zeit">[Aufn. 22:20]</span>. Das war viel Arbeit. Dann kam eine zweite Person hinzu, denn eine reicht nach dem Stand der Technik nicht <span class="zeit">[Aufn. 22:47]</span>.

**Ergebnis:** Das Modell gibt in 99,7 % aller Fälle dieselbe Antwort wie die Menschen <span class="zeit">[Aufn. 22:57]</span>.

> [!WICHTIG] Besonders wichtig
> Die Gesamttrefferquote von 99,7 % ist **irreführend**. Ein Modell, das **immer Nein** sagt, hätte **96,5 %** Treffer, weil nur 3,5 % aller Antworten Ja sind. Deshalb prüft man die Ja-Antworten getrennt: Wenn das Modell Ja sagt, sagen die Menschen mit **97 %** auch Ja (*Precision*). Wenn die Menschen Ja sagen, sagt das Modell mit **95 %** auch Ja (*Recall*).
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 23:08]</span> bis <span class="zeit">[Aufn. 23:36]</span>: „a little bit intriguing“, „this overall classification rate is misleading“. Die Folie 17 (<span class="zeit">[Aufn. 23:06]</span>) trägt die Überschrift „A model that always says no is right in 96.5% of cases, so we also check the yes answers“ und bezeichnet die 96,5 % als „useless“.

> [!ACHTUNG] Vorsicht
> **Im Vortrag fehlt eine der beiden Zahlen.** Der Referent sprach nur von 95 % („when we say yes, the model also said yes“) <span class="zeit">[Aufn. 24:09]</span>. Das ist der Recall. Die 97 % der Precision stehen nur auf der Folie: 97 % „When the model says yes, we say yes too“, 95 % „When we say yes, the model says yes too“. Das Transkript ist an dieser Stelle verworren, die Zuordnung folgt der Folie. Man darf die beiden Zahlen nicht verwechseln.

<figure id="abb-trefferquote">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie17-trefferquote.jpg" alt="Folie 17: Ein Modell, das immer Nein sagt, hat 96,5 % Treffer und ist nutzlos. Deshalb zählt man zusätzlich: Precision 97 % und Recall 95 %. Ein Beisp" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.6: Folie 17: Ein Modell, das immer Nein sagt, hat 96,5 % Treffer und ist nutzlos. Deshalb zählt man zusätzlich: Precision 97 % und Recall 95 %. Ein Beispiel aus der Medizin und aus der Betrugserkennung folgt auf der Folie. *Standbild aus dem Video des Vortrags, Aufn. 23:06.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Die Zahlen passen zusammen.** Alle folgenden Zahlen sind aus gerundeten Angaben der Folien rekonstruiert (3,5 %, 95 %, 97 %, 99,7 %, „etwa“ 13 400) und keine Originaldaten. Von 13 400 Antworten sind 3,5 %, also etwa 469, Ja-Antworten der Menschen (bei Rundung zwischen 3,45 und 3,55 % wären es 462 bis 476). Mit Recall 95 % erkennt das Modell $0{,}95\cdot469\approx446$ davon (richtig positiv, TP) und übersieht etwa 23 (falsch negativ, FN). Mit Precision 97 % gilt $\mathrm{TP}/(\mathrm{TP}+\mathrm{FP})=0{,}97$, also $\mathrm{FP}\approx446\cdot0{,}03/0{,}97\approx14$ falsch positive Ja. Zusammen sind das $14+23=37$ Fehler bei 13 400 Antworten: $1-37/13\,400\approx99{,}72\,\%$. Das passt zu den 99,7 % der Folie. Die Fußnote der Folie nennt zusätzlich eine Übereinstimmung „über den Zufall hinaus“ (Cohens $\kappa$) von 0,96. Mit den hier berechneten Zahlen erhält man $\kappa\approx0{,}958$, das passt ebenfalls.
>
> **Definitionen.** Das Modell sagt „Ja“, die Menschen „Ja“: *richtig positiv*. Das Modell „Ja“, die Menschen „Nein“: *falsch positiv* (Modell Ja, Mensch Nein; das kann eine Fehlinterpretation einer vorhandenen Textstelle sein oder ein vom Menschen übersehenes Ja, nicht zwingend eine erfundene Aussage). Das Modell „Nein“, die Menschen „Ja“: *falsch negativ* (übersehen). $\text{Precision}=\mathrm{TP}/(\mathrm{TP}+\mathrm{FP})$ und $\text{Recall}=\mathrm{TP}/(\mathrm{TP}+\mathrm{FN})$. Ein Modell, das immer „Nein“ sagt, hat Recall 0 und die Trefferquote $1-\text{Anteil der Ja-Antworten}$.

Die Autoren sahen sich auch an, wo Modell und Mensch unterschiedlich antworteten. Es ist nicht immer eindeutig, deshalb bleibt ein Fehler <span class="zeit">[Aufn. 24:09]</span>. Außerdem ließen sie die Auswertung mit anderen Sprachmodellen wiederholen und verglichen die Ergebnisse <span class="zeit">[Aufn. 24:27]</span>. Mit der Stichprobe führten sie viele Robustheitstests durch <span class="zeit">[Aufn. 24:31]</span>. Wie groß die Übereinstimmung mit den anderen Sprachmodellen war, ist in der Aufnahme nicht verständlich (der Satz lässt sich nur als „in many cases“ deuten). Eine Zahl dazu gibt es nicht. Was diese Zahlen aussagen und was nicht, bespricht Kapitel [4](#chap-fehleranalyse).

<a id="sec-lookahead"></a>

#### 2.6.1 Kennt das Modell die Zukunft?

Ein Einwand ist, dass Sprachmodelle die Zukunft kennen, weil sie mit Texten bis heute trainiert wurden <span class="zeit">[Aufn. 24:39]</span>. Das wäre bei Prognosen ein Problem, etwa wenn ein Modell den Aktienkurs des nächsten Jahres vorhersagen soll, denn das Modell hat ihn schon gelesen <span class="zeit">[Aufn. 24:51]</span>. Köchling sieht das bei dieser Arbeit nicht als Problem. Die Autoren haben zwei Dinge getan <span class="zeit">[Aufn. 25:07]</span>:

- Sie ließen die Texte *anonymisieren*: Jeder Name wird durch „Person 1“, „Person 2“, „Produkt 1“, „Ort 1“ und so weiter ersetzt, alles, was etwas identifizieren könnte <span class="zeit">[Aufn. 1:03:28]</span>. Die Zahlen änderten sich dadurch nicht. Köchling räumt ein, dass ein Sprachmodell die Firma trotzdem erkennen könnte, weil es die Calls aus dem Netz kennt <span class="zeit">[Aufn. 25:07]</span>.

- Wichtiger ist das dreistufige Vorgehen mit Zitaten: Die Antwort beruht nur auf den Zitaten aus dem vorgelegten Text <span class="zeit">[Aufn. 25:35]</span>.

Die Aufgabe ist eine *Einordnung* von vorhandenem Text und keine Vorhersage <span class="zeit">[Aufn. 1:04:56]</span>.

> [!UNSICHER] Noch nicht sicher
> Dass die Zahlen sich bei der Anonymisierung „überhaupt nicht“ ändern, ist die Aussage des Referenten. Ich habe den zugehörigen Test nicht gesehen. Auf den Vorschlag eines Zuhörers, dem Modell den Zugriff auf Online-Informationen zu verbieten, antwortete er, genau das erreiche die Zitatregel <span class="zeit">[Aufn. 1:04:01]</span>. Ob das Modell wirklich nur den vorgelegten Text benutzt, lässt sich von außen nicht beweisen. Es lässt sich nur an den Zitaten nachprüfen.

<a id="sec-index"></a>

### 2.7 Das Ergebnis: ein Index je Unternehmen

Für jedes Unternehmen zählen die Autoren die Ja-Antworten zusammen. Das Ergebnis heißt *Capital Allocation Index* (Abbildung [2.7](#abb-index)) <span class="zeit">[Aufn. 25:48]</span>: wie viele der 67 Fragen in einem typischen Call des Unternehmens in diesem Jahr mit Ja beantwortet werden. Die Zahl wird je Unternehmen und Quartal berechnet und lässt sich zu Jahren zusammenfassen <span class="zeit">[Aufn. 26:29]</span>.

> [!UNSICHER] Noch nicht sicher
> **Aggregationsregel ungeklärt.** Jede der 67 Fragen wird getrennt für den Vortrag und für die Fragerunde beantwortet (Folie 12), es gibt also bis zu $2\cdot67=134$ Antworten je Call. Die Folie 18 gibt als Wertebereich „bis 67“ an. Wie die beiden Antworten einer Frage zu *einem* Wert zusammengeführt werden (zum Beispiel Ja, wenn mindestens ein Teil Ja ergibt, oder Mittelung), und wie aus mehreren Calls eines Jahres ein Wert wird, geht aus Folien, Vortrag und Transkript nicht hervor. Ich habe keine Regel ergänzt.

- Das durchschnittliche Unternehmen hat **3,4** Ja-Antworten <span class="zeit">[Aufn. 25:57]</span>.

- Die mittlere Hälfte der Unternehmen liegt zwischen **1,75** und **4,75** <span class="zeit">[Aufn. 26:02]</span>. Wer rechts davon liegt (oberes Viertel), ist verhältnismäßig ausdrücklich, wer links liegt, eher vage. Es gibt auch Unternehmen, die gar nichts dazu sagen <span class="zeit">[Aufn. 26:08]</span>.

- Die Differenz der Vergleiche in der Arbeit ist **drei Punkte**: von „eher vage“ (1,75) zu „eher ausdrücklich“ (4,75).

<figure id="abb-index">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie18-index.jpg" alt="Folie 18: der Index zählt, wie viele der 67 Fragen mit Ja beantwortet werden. Durchschnitt 3,4, mittlere Hälfte zwischen 1,75 und 4,75. Rechts zwei ge" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.7: Folie 18: der Index zählt, wie viele der 67 Fragen mit Ja beantwortet werden. Durchschnitt 3,4, mittlere Hälfte zwischen 1,75 und 4,75. Rechts zwei gelbe Hinweise, was der Index nicht aussagt. *Standbild aus dem Video des Vortrags, Aufn. 25:44.*

</figcaption>

</figure>

Die Folie nennt zwei Hinweise: Der Index sagt nicht, ob die Regeln *gut* sind, er zählt nur, was ausgesprochen wird. Und es ist egal, welche Verwendung zuerst kommt: „Rückkäufe zuerst“ und „Anlagen zuerst“ zählen gleich.

**Entwicklung über die Zeit.** Fasst man die Unternehmen pro Jahr zusammen, wurde das durchschnittliche Unternehmen über die Zeit ausdrücklicher <span class="zeit">[Aufn. 26:45]</span> (Abbildung [2.8](#abb-verlauf)). Der Index stieg von etwa 2,5 im Jahr 2002 auf etwa 4,1 im Jahr 2021. Die Fußnote der Folie nennt für den Index über alle Jahre den Mittelwert 3,41 und die Standardabweichung 2,39. Drei Indexpunkte sind also etwa 1,3 Standardabweichungen. Der größte Teil des Anstiegs lag vor 2015, seitdem ist der Wert ungefähr stabil. Die Kurve ist nach den Angaben der Folie aus Abbildung 2 der Arbeit nachgezeichnet (digitalisiert) und in Indexpunkte umgerechnet.

<figure id="abb-verlauf">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie19-verlauf.jpg" alt="Folie 19: Der Index im Durchschnitt aller Unternehmen stieg von etwa 2,5 (2002) auf etwa 4,1 (2021). Der Durchschnitt über alle Jahre ist 3,4. Standbi" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 2.8: Folie 19: Der Index im Durchschnitt aller Unternehmen stieg von etwa 2,5 (2002) auf etwa 4,1 (2021). Der Durchschnitt über alle Jahre ist 3,4. *Standbild aus dem Video des Vortrags, Aufn. 26:24.*

</figcaption>

</figure>

**Unterschiede zwischen Branchen.** Der Index hat Teilindizes, zum Beispiel einen für Forschungsprioritäten <span class="zeit">[Aufn. 27:06]</span>. Der Referent sprach dabei von „12 Fragen“ zur Forschung. Das passt nicht ohne Weiteres zur Aufteilung der Fragen (für die Forschung gibt es $5+1=6$ Prioritätsfragen und 2 Planfragen), die Zahl ist daher nicht gesichert. Man erwartet ihn dort am höchsten, wo Forschung wichtig ist. Das Ergebnis bestätigt es (Abbildung [2.9](#abb-branchen)): „Forschung zuerst“ sagen am häufigsten Gesundheit und Pharma ($2{,}1\times$ des Durchschnitts), „Anlagen und Maschinen zuerst“ Chemie ($2{,}7\times$) und Energie ($2{,}3\times$), also Branchen mit großen Anlagen <span class="zeit">[Aufn. 27:37]</span>. Versorger und Finanzunternehmen setzen Forschung selten an die erste Stelle. Das ergibt Sinn <span class="zeit">[Aufn. 27:53]</span>. Es ist ein Plausibilitätstest (die Muster sind so, wie man sie erwartet) und noch kein Beweis, dass der Index genau die Ausdrücklichkeit der Regeln misst. Die Fußnote der Folie nennt als Bezug den Durchschnitt aller Unternehmen (0,008 für Forschung, 0,030 für Anlagen) und Branchengruppen nach Fama und French ohne die Gruppe „Other“. Die Grafik ist aus Abbildung 3 der Arbeit nachgezeichnet.

<figure id="abb-branchen">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie20-branchen.jpg" alt="Folie 20: „Forschung zuerst“ ist in der Pharmaindustrie am häufigsten, „Anlagen zuerst“ in Chemie und Energie. Die Balken zeigen das Vielfache des Dur" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.9: Folie 20: „Forschung zuerst“ ist in der Pharmaindustrie am häufigsten, „Anlagen zuerst“ in Chemie und Energie. Die Balken zeigen das Vielfache des Durchschnitts aller Unternehmen (=1). *Standbild aus dem Video des Vortrags, Aufn. 26:54.*

</figcaption>

</figure>

> [!MERKE] Merke
> **Der Index in einem Satz:** Er zählt für ein Unternehmen, wie viele von 67 Ja-Nein-Fragen zu Prinzipien, Prioritäten und Plänen sich aus seinen Telefonkonferenzen mit einem Zitat belegen lassen. Mehr Ja heißt: ausdrücklichere Regeln, nicht bessere.

<a id="chap-antworten"></a>

## 3 Vier Antworten

Mit dem Index lassen sich die vier Fragen aus Kapitel [1](#chap-frage) beantworten. Dieses Kapitel folgt dem Vortrag. Die Folien nennen die Ergebnisse für einen Vergleich, den sie „drei Indexpunkte“ nennen: von einem eher vagen Unternehmen (Index 1,75) zu einem eher ausdrücklichen (Index 4,75).

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **So liest man die Tabellen.** Alle Tabellen des Vortrags sind *Regressionen*. Eine Regression schätzt, wie stark sich eine Größe (das *Ergebnis*, zum Beispiel die Ausgaben im nächsten Jahr) im Durchschnitt ändert, wenn sich eine andere (die *erklärende Größe*, zum Beispiel der Index) um eins erhöht, und zwar bei sonst gleichen *Kontrollvariablen*. Wichtige Begriffe:
>
> - **Koeffizient:** die geschätzte Änderung des Ergebnisses je Einheit der erklärenden Größe, die obere Zahl in einem Feld.
>
> - **$t$-Statistik** (in Klammern): Koeffizient geteilt durch seinen Standardfehler. Je größer ihr Betrag, desto schlechter verträgt sich der Koeffizient unter den Annahmen des Modells mit der Annahme, dass der wahre Wert null ist. Als Faustregel gilt $\lvert t\rvert>2$ als deutlich. Die Sterne zeigen die Stufe: $^{***}$ für 1 %, $^{**}$ für 5 %, $^{*}$ für 10 % (die Wahrscheinlichkeit, bei wahrem Koeffizienten null ein mindestens so extremes Ergebnis zu erhalten). Ein großer Betrag von $t$ beweist weder, dass das Modell richtig ist, noch eine Ursache.
>
> - **Kontrollvariablen** („15 controls“): Größen wie Größe, Alter und Verschuldung der Unternehmen. Sie werden festgehalten, damit man Gleiches mit Gleichem vergleicht (*apples with apples*) <span class="zeit">[Aufn. 28:48]</span>.
>
> - **Fixe Effekte:** „Branche mal Jahr“ vergleicht nur Unternehmen derselben Branche im selben Jahr, ein „Unternehmens-Effekt“ (*firm fixed effect*) vergleicht jedes Unternehmen nur mit sich selbst in anderen Jahren.
>
> - **Standardfehler gruppiert nach Unternehmen** (*clustered*): berücksichtigt, dass dasselbe Unternehmen über die Jahre mehrfach vorkommt.
>
> - **Bestimmtheitsmaß** $R^2$ (*adjusted*): welcher Anteil der Schwankung des Ergebnisses durch alle Größen im Modell erklärt wird.
>
> Das ist eine allgemeine Einführung und stand nicht im Vortrag. Köchling erklärte nur, dass die Tabelle viele Kontrollen enthält und dass die $t$-Statistik hier sehr groß ist <span class="zeit">[Aufn. 30:35]</span>.

<a id="sec-frage1"></a>

### 3.1 Frage 1: Tun sie, was sie sagen?

**Antwort: Ja, im Durchschnitt.** Wer sagt, mehr in Anlagen und Maschinen zu investieren, tut das im Folgejahr <span class="zeit">[Aufn. 28:19]</span> (Abbildung [3.1](#abb-ergebnis-1)):

- Aussage „Wir investieren mehr in Anlagen und Maschinen“: im nächsten Jahr **1,4 Euro mehr je 100 Euro Vermögen** für Anlagen. Das typische Unternehmen (Median) gibt 2,50 Euro im Jahr aus.

- Aussage „Wir kaufen mehr Unternehmen“: im Mittel **eine Viertel-Übernahme mehr je Jahr** (Koeffizient $0{,}26$ Abschlüsse), also **eine mehr in vier Jahren** <span class="zeit">[Aufn. 28:39]</span>. Das durchschnittliche Unternehmen kauft seltener als einmal in zwei Jahren, relativ sind es also mehr als $+50\,\%$.

<figure id="abb-ergebnis-1">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie22-ergebnis-1.jpg" alt="Folie 22: Frage 1. Angekündigte Erhöhungen sind für alle sechs Verwendungen bestätigt, genannte Prioritäten für fünf von sechs, angekündigte Kürzungen" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 3.1: Folie 22: Frage 1. Angekündigte Erhöhungen sind für alle sechs Verwendungen bestätigt, genannte Prioritäten für fünf von sechs, angekündigte Kürzungen sind schwächer bestätigt (klar für zwei von sechs). *Standbild aus dem Video des Vortrags, Aufn. 28:16.*

</figcaption>

</figure>

> [!ACHTUNG] Vorsicht
> **„1,4 %“ ist nicht dasselbe wie 1,4 Prozentpunkte.** Im Vortrag klang es wie „1,4 % mehr Ausgaben“ <span class="zeit">[Aufn. 28:19]</span>, und die automatische Zusammenfassung übernahm das. Die Folie und die Tabelle zeigen etwas anderes: Der Koeffizient 0,0136 bedeutet 1,36 Euro mehr *je 100 Euro Vermögen*, also 1,36 Prozentpunkte des Vermögens. Verglichen mit den typischen 2,50 Euro ($2{,}5\,\%$ des Vermögens) ist das ein Anstieg um etwa $1{,}36/2{,}5\approx54\,\%$. Die Prozentangabe ist also je nach Bezugsgröße sehr verschieden.

Köchling stellte klar, dass es keine Rohzahlen sind <span class="zeit">[Aufn. 28:48]</span>. Die Zahlen vergleichen Unternehmen derselben Branche, derselben Größe, mit gleicher Verschuldung und mit demselben Stand heute. Im Vortrag klang das zweimal verschieden (siehe den orangen Kasten in Abschnitt [5.4](#sec-relevanz)), die Folie 22 und die Tabelle 2 stützen die Lesart „$+0{,}26$ Abschlüsse je Jahr“ <span class="zeit">[Aufn. 29:11]</span>.

#### 3.1.1 Die Tabelle in der Arbeit

Eine Folie zeigt die Tabelle 2 der Arbeit (Abbildung [3.2](#abb-tabelle-2)) <span class="zeit">[Aufn. 29:22]</span>. Die erste Zeile gilt für Unternehmen, die sagen „wir geben mehr aus“, die zweite für die, die sagen „wir geben weniger aus“. Die Spalten sind die sechs Verwendungen. Darunter stehen 15 Kontrollvariablen, „Branche mal Jahr“ und die Zahl der Beobachtungen <span class="zeit">[Aufn. 29:43]</span>. Der Referent nannte als Kontrollen Größe, Alter, Verschuldung, Rendite (*return on assets*), Branche mal Jahr und „Governance“-Größen wie Alter und Geschlecht des Chefs sowie ob er zugleich Vorsitzender des Aufsichtsgremiums ist <span class="zeit">[Aufn. 29:51]</span>. Gemeint ist: alles, was sowohl die Neigung beeinflussen könnte, „wir geben mehr aus“ zu sagen, als auch die Ausgaben selbst <span class="zeit">[Aufn. 30:10]</span>.

<figure id="abb-tabelle-2">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie23-tabelle-2.jpg" alt="Folie 23: Tabelle 2 der Arbeit. Zeile 1: Wer „mehr Ausgaben“ ankündigt, gibt im Folgejahr mehr aus, für alle sechs Verwendungen (alle drei Sterne). Be" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 3.2: Folie 23: Tabelle 2 der Arbeit. Zeile 1: Wer „mehr Ausgaben“ ankündigt, gibt im Folgejahr mehr aus, für alle sechs Verwendungen (alle drei Sterne). Bei der Verschuldung ist das Vorzeichen negativ, weil weniger Schulden die erwartete Richtung sind. *Standbild aus dem Video des Vortrags, Aufn. 29:20.*

</figcaption>

</figure>

Die Lesart nach Köchling <span class="zeit">[Aufn. 30:21]</span>:

- Das Feld „0,0136“ in der ersten Spalte ist die 1,4 aus der Folie 22: 1,36 Euro mehr je 100 Euro Vermögen. Die $t$-Statistik ist mit 17,54 sehr groß. Der Referent verwies darauf, dass mit nach Unternehmen gruppierten Standardfehlern gerechnet wird und dass es sehr unwahrscheinlich sei, dass das Zufall ist <span class="zeit">[Aufn. 30:35]</span>.

- Wer sagt, mehr in Anlagen zu investieren, gibt auch mehr für Forschung, Übernahmen, Dividenden und Rückkäufe aus. Bei der Verschuldung bedeutet die Aussage, mehr Schulden zu tilgen. Erwartet wird deshalb eine *sinkende* Verschuldung, das Vorzeichen ist negativ, „wie erwartet“ <span class="zeit">[Aufn. 31:07]</span>.

- Bei „wir geben weniger aus“ ist es umgekehrt. Es funktioniert klar für zwei Verwendungen (Anlagen und Forschung) <span class="zeit">[Aufn. 31:14]</span>. Bei den Dividenden steht nur ein Stern, bei den anderen ist der Effekt schwächer. Bei den Übernahmen zeigt der Koeffizient in die falsche Richtung (0,0131 bei $t=0{,}15$, also nicht von null zu unterscheiden). Das ist nach Köchling „in the wrong direction“, aber trotzdem überzeugend genug, dass man misst, was man messen will <span class="zeit">[Aufn. 31:19]</span>.

Die Autoren machen mehr als diese Tabelle <span class="zeit">[Aufn. 31:44]</span>. Wer zum Beispiel Dividenden an die erste Stelle setzt, muss nicht nur mit dem Vermögen verglichen werden, sondern auch mit den Aktienrückkäufen, der zweiten Möglichkeit, Geld an die Eigentümer zu geben. Das Modell, in das alle Verwendungen zugleich eingehen, zeigt, dass nur die jeweils passende Priorität wirkt <span class="zeit">[Aufn. 31:52]</span>. Daraus folgt: Der Index misst nach Köchling wirklich, was in den Daten zu sehen ist.

> [!UNSICHER] Noch nicht sicher
> Der Referent erwähnte im Anschluss eine ganz andere Frage <span class="zeit">[Aufn. 32:01]</span>: Werden Unternehmen, die etwas sagen und nicht tun, später vom Markt bestraft? Das ist nach seinen Worten ein anderes Papier und nicht Teil dieser Studie. Dazu liegt keine Aussage vor. Die Zeile des Transkripts dazu ist unklar.

### 3.2 Frage 2: Setzen sie ihr Geld besser ein?

**Antwort: Ja.** Ausdrücklichere Unternehmen verdienen mehr je investiertem Euro und verlieren weniger bei Übernahmen (Abbildung [3.3](#abb-ergebnis-2)).

Die Autoren führen dieselben Regressionen mit anderen Ergebnisgrößen durch <span class="zeit">[Aufn. 32:34]</span>: Das *operative Ergebnis* (Gewinn aus dem Geschäft) und die Rendite auf das eingesetzte Kapital, zum Beispiel die *Gesamtkapitalrendite* (*return on assets*): wie viel Ertrag man mit einem investierten Euro erzielt <span class="zeit">[Aufn. 32:43]</span>. Als Vergleich nannte Köchling die Eigenkapitalrendite (*return on equity*) eines breit gestreuten Aktienindex von etwa 10 % im Jahr <span class="zeit">[Aufn. 32:52]</span>. Beim Unternehmen kommt der Gewinn aus den verkauften Produkten <span class="zeit">[Aufn. 33:09]</span>.

Die Folie vergleicht zwei Unternehmen, die heute gleich profitabel sind, eines eher vage (Index 1,75), eines eher ausdrücklich (4,75):

- **Gewinn je 100 Euro Kapital im Folgejahr:** 7,50 Euro beim eher vagen, etwa 8,30 Euro beim ausdrücklichen Unternehmen. Der Unterschied ist **+0,80 Euro** und damit etwa ein Zehntel von dem, was das typische Unternehmen verdient <span class="zeit">[Aufn. 33:14]</span>.

- **Geld, das bei Übernahmen verloren geht:** **$-15\,\%$**, gemessen an Abschreibungen auf gekaufte Unternehmen <span class="zeit">[Aufn. 33:28]</span>. Eine Abschreibung bedeutet meist, dass das Unternehmen zu viel gezahlt hat.

<figure id="abb-ergebnis-2">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie24-ergebnis-2.jpg" alt="Folie 24: Frage 2. Gewinn je 100 Euro Kapital: etwa 7,50 Euro beim eher vagen und etwa 8,30 Euro beim eher ausdrücklichen Unternehmen. Abschreibungen " style="width:85%" loading="lazy" />

<figcaption>

Abbildung 3.3: Folie 24: Frage 2. Gewinn je 100 Euro Kapital: etwa 7,50 Euro beim eher vagen und etwa 8,30 Euro beim eher ausdrücklichen Unternehmen. Abschreibungen auf Übernahmen sind um 15 % niedriger. Der Balken ist nach der Fußnote eine Veranschaulichung. *Standbild aus dem Video des Vortrags, Aufn. 31:58.*

</figcaption>

</figure>

Der Effekt bei den Übernahmen kommt von den Unternehmen, die sagen, *wo Übernahmen in ihrer Rangfolge stehen* <span class="zeit">[Aufn. 33:51]</span>. Auch das lässt sich zeigen, wenn man den Index in seine sechs Prioritäten aufteilt. Köchling sagte dazu, zugespitzt entspreche das, was hier gemessen wird, „internen Leitlinien, die besser funktionieren“ <span class="zeit">[Aufn. 34:05]</span>.

Die zugehörige Tabelle (Tabelle 4 der Arbeit, Folie 25) zeigt die Gesamtkapitalrendite (ROIC), die Rendite auf das Gesamtvermögen (ROA) und die Eigenkapitalrendite (ROE) <span class="zeit">[Aufn. 34:19]</span>. Die Koeffizienten des Index sind in allen sechs Spalten positiv und haben drei Sterne. Spalten 1, 3 und 5 vergleichen Unternehmen derselben Branche und desselben Jahres. In den Spalten 2, 4 und 6 enthält die Regression zusätzlich einen Unternehmens-Effekt, jedes Unternehmen wird also mit sich selbst verglichen. Nach Köchling ist das ein deutlich strengerer Test und das Ergebnis ist stärker <span class="zeit">[Aufn. 34:30]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Wie die 0,80 Euro entstehen.** Der Koeffizient für den ROIC (Spalte 1) ist 0,0026 *je Indexpunkt*, also 0,26 Euro je 100 Euro Kapital. Für drei Punkte (1,75 nach 4,75) ist das $3\cdot0{,}26=0{,}78$ Euro. Die Folie rundet auf 0,80 Euro. Zum typischen Gewinn von 7,50 Euro je 100 Euro kommen also etwa 0,78 Euro, das sind 8,28 Euro. Die Folie zeigt “etwa 8,30”.

### 3.3 Frage 3: Verstehen Außenstehende sie besser?

**Antwort: Ja, auf zwei Arten.** Es geht um Kommunikation <span class="zeit">[Aufn. 34:43]</span>. Als Außenstehende betrachtet die Studie Analysten und den Aktienmarkt.

<a id="sec-analysten"></a>

#### 3.3.1 Analysten

Ein Analyst sagt den Gewinn des nächsten Quartals voraus. Wenn der Gewinn gemeldet wird, kennt man den wahren Wert und kann ansehen, was zuvor vorhergesagt wurde <span class="zeit">[Aufn. 35:01]</span>. Die Studie vergleicht Unternehmen nach dem, wie ausdrücklich sie in den vier Quartalen *vor* der Prognose über ihre Verwendung des Geldes gesprochen haben <span class="zeit">[Aufn. 35:20]</span>. Für ausdrücklichere Unternehmen waren die Analysten präziser <span class="zeit">[Aufn. 35:31]</span>.

Die Grafik der Folie (Abbildung [3.4](#abb-analysten)) zeigt zwei Größen, die oft verwendet werden, um die Informationslage eines Unternehmens zu beschreiben <span class="zeit">[Aufn. 36:12]</span>. Der schwarze Punkt in der Mitte ist der gemeldete Gewinn, die gelben Punkte sind die Prognosen der Analysten <span class="zeit">[Aufn. 35:39]</span>:

- Der **Prognosefehler** (rote Linie) ist der Abstand der Mitte der Prognosen vom wahren Gewinn <span class="zeit">[Aufn. 35:54]</span>.

- Die **Uneinigkeit** (gestrichelter Kreis) zeigt, wie weit die Prognosen auseinanderliegen. Sind sich die Analysten einig oder haben sie ganz verschiedene Schätzungen <span class="zeit">[Aufn. 36:01]</span>?

Ergebnis für drei Indexpunkte <span class="zeit">[Aufn. 36:19]</span>: Die Analysten sind sich bis zu **8 %** weniger uneins, und die Prognosen sind **16 %** genauer.

<figure id="abb-analysten">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie26-analysten.jpg" alt="Folie 26: Frage 3. Links die Prognosen von Analysten (gelb), der gemeldete Gewinn (schwarz), Prognosefehler (rot) und Uneinigkeit (gestrichelt). Recht" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 3.4: Folie 26: Frage 3. Links die Prognosen von Analysten (gelb), der gemeldete Gewinn (schwarz), Prognosefehler (rot) und Uneinigkeit (gestrichelt). Rechts die Ergebnisse: 8 % weniger Uneinigkeit, 16 % weniger Prognosefehler. *Standbild aus dem Video des Vortrags, Aufn. 34:40.*

</figcaption>

</figure>

Die zugehörige Tabelle (Tabelle 5, Folie 27) misst den Index in den vier Quartalen $[t-4,t-1]$ vor der Prognose <span class="zeit">[Aufn. 36:42]</span>. Der Index endet vor der Prognose, und der Gewinn wird erst danach gemeldet. Betrachtet wird die jeweils letzte Prognose in den 90 Tagen vor der Gewinnmeldung <span class="zeit">[Aufn. 36:57]</span>. Als Kontrollen dienen 19 Größen zu Unternehmen und Quartal, dazu Größen zum Chef und zum Aufsichtsgremium sowie Unternehmens- und Zeit-Effekte <span class="zeit">[Aufn. 37:09]</span>. Die Koeffizienten sind in allen vier Spalten negativ: weniger Uneinigkeit in den Spalten 1 und 2, kleinerer Fehler in den Spalten 3 und 4.

> [!WICHTIG] Besonders wichtig
> Die Analysten-Tabelle enthält **Kontrollen für den Chef und das Aufsichtsgremium** (Spalten 2 und 4). Der Chef ist die Schlüsselperson, die in den Calls spricht. Mit diesen Kontrollen bleiben die Ergebnisse ähnlich wie ohne sie.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 37:41]</span>: „What is really important here is also this line where we say we control for CEO and board controls“. Der Referent begründete es mit der Rolle des Chefs: Er sei die Schlüsselperson, die darüber spricht <span class="zeit">[Aufn. 37:54]</span>. Die Folie 27 enthält die Zeile „8 CEO and board controls“.

> [!UNSICHER] Noch nicht sicher
> Welche Größen genau zu den „8 CEO and board controls“ gehören, ist aus dem Vortrag nur teilweise zu entnehmen. Die Folie zur Robustheit (Folie 33) nennt als Beispiele Alter, Amtszeit, Vergütung und Struktur des Gremiums (*board structure*) des Chefs. Eine vollständige Liste liegt mir nicht vor.

#### 3.3.2 Der Aktienmarkt

Zwischen *Gewinnüberraschungen* (*earnings surprises*) und der Reaktion des Aktienkurses am selben Tag besteht meist ein starker Zusammenhang <span class="zeit">[Aufn. 38:17]</span>. Wenn alle Analysten einen bestimmten Gewinn je Aktie erwarten, das Unternehmen sie aber übertrifft, springt der Kurs an diesem Tag, weil der Kurs immer das einpreist, was man im Moment weiß. Das ist neue Information <span class="zeit">[Aufn. 38:25]</span>. Der Sprung ist meist umso größer, je weiter die Erwartung übertroffen wurde. Das ist die Gewinnüberraschung <span class="zeit">[Aufn. 39:00]</span>.

Die Studie prüft, ob die Reaktion kleiner ist, wenn das Unternehmen vorher mehr über seine Pläne gesagt hat <span class="zeit">[Aufn. 39:04]</span>. Die Reaktion beginnt, so Köchling, meist mit einer Übertreibung und geht dann zurück <span class="zeit">[Aufn. 39:21]</span>. Ergebnis: Sie ist **9 bis 14 % kleiner** (Abbildung [3.5](#abb-kursreaktion)) <span class="zeit">[Aufn. 39:30]</span>.

<figure id="abb-kursreaktion">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie28-kursreaktion.jpg" alt="Folie 28: Beide Unternehmen übertreffen die Erwartung der Analysten um denselben Betrag. Der Aktienkurs des ausdrücklicheren Unternehmens springt 9 bi" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 3.5: Folie 28: Beide Unternehmen übertreffen die Erwartung der Analysten um denselben Betrag. Der Aktienkurs des ausdrücklicheren Unternehmens springt 9 bis 14 % weniger. Die Folie nennt als Deutung eine Theorie von Kim und Verrecchia (1991). Das Schaubild ist laut Fußnote nur ein Schema. *Standbild aus dem Video des Vortrags, Aufn. 38:00.*

</figcaption>

</figure>

Die Deutung des Referenten <span class="zeit">[Aufn. 39:39]</span>: Wer die Regeln eines Unternehmens kennt, lernt aus der Gewinnüberraschung weniger, denn die Überraschung zeigt, dass das Unternehmen sein Geld gut eingesetzt hat, und wer schon vorher viel über die Regeln wusste, hatte das teilweise erwartet. Auf Nachfrage aus dem Publikum sagte Köchling, die Überraschung wirke in beide Richtungen, auch bei verfehlten Erwartungen <span class="zeit">[Aufn. 53:41]</span>.

> [!UNSICHER] Noch nicht sicher
> Der Satz des Transkripts zu den Investoren, die „schon aus dem Markt ausgestiegen“ seien <span class="zeit">[Aufn. 39:50]</span>, ist unverständlich und wurde nicht übernommen. Die Folie nennt die Deutung ausdrücklich als „unsere Interpretation“.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Gewinnüberraschung.** Sie ist der Unterschied zwischen dem gemeldeten Gewinn je Aktie und der mittleren Erwartung der Analysten. Positive Überraschung: Das Unternehmen übertrifft die Erwartung. Negative Überraschung: Es verfehlt sie. Die Kursreaktion ist die Rendite am Tag der Meldung und am Tag danach, nachdem man die Bewegung des Gesamtmarkts abgezogen hat (Fußnote der Folie). Die Theorie, auf die die Folie verweist, besagt: Je besser informiert Investoren vorher sind, desto weniger bewegt eine Meldung den Kurs.

### 3.4 Frage 4: Kommen sie besser durch eine Krise?

Die vierte Frage betrachtet einen äußeren Schock: Corona traf praktisch alle Unternehmen <span class="zeit">[Aufn. 39:59]</span>. Es war ein von außen kommender (*exogener*) Schock für das Kapital: Geld von der Bank wurde schwerer zu bekommen, alles hatte mehr Risiko, die Zinsen stiegen, und auch die Einnahmen brachen ein <span class="zeit">[Aufn. 40:17]</span>. Dann ist der Wert von Bargeld hoch. Ein Unternehmen, das sein Geld gut zwischen konkurrierenden Verwendungen einsetzt, hat in einer solchen Zeit einen Vorteil, den der Markt bewertet <span class="zeit">[Aufn. 40:28]</span>.

Die Studie vergleicht ausdrücklichere mit weniger ausdrücklichen Unternehmen. Gemessen wird der Index *vor* der Krise, in den letzten vier Calls des Jahres 2019 <span class="zeit">[Aufn. 40:54]</span>. Corona war *exogen*: Niemand konnte es vorhersehen, die ersten Fälle gab es 2020 <span class="zeit">[Aufn. 41:07]</span>. Der große Kurseinbruch war Anfang März 2020 <span class="zeit">[Aufn. 41:23]</span>.

> [!UNSICHER] Noch nicht sicher
> Köchling nannte „I think the fourteenth“ und sagte, an diesem Tag habe der Nasdaq „I think“ etwa 9 % verloren <span class="zeit">[Aufn. 41:30]</span>. Er war sich also selbst nicht sicher. Der 14. März 2020 war ein Samstag. Der Nasdaq Composite verlor nach Presseberichten am **12. März 2020** etwa 9,4 % (Dow Jones etwa 10 %) und am 16. März etwa 12,3 %. Es ist wahrscheinlich der 12. März gemeint. Die Folie 29 nennt als „Börsenabsturz“ den Zeitraum **3. Februar bis 23. März 2020** und verweist auf eine Arbeit von Fahlenbrach, Rageth und Stulz (2021). Die Aussage „9 % sind 10 % der Marktkapitalisierung der amerikanischen Technikunternehmen“ ist mir nicht verständlich.

Das Ergebnis (Abbildung [3.6](#abb-covid)) <span class="zeit">[Aufn. 41:43]</span>: Unternehmen, die sehr hart getroffen wurden und trotzdem ausdrücklich über ihre Verwendung des Geldes gesprochen hatten, erzielten höhere Renditen als die, bei denen das nicht der Fall war <span class="zeit">[Aufn. 42:00]</span>.

<figure id="abb-covid">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie29-covid.jpg" alt="Folie 29: Zusätzliche Rendite ausdrücklicherer Unternehmen je nach Betroffenheit, seit dem 1. Januar 2020. Der gelbe Bereich ist der Börsenabsturz (3." style="width:90%" loading="lazy" />

<figcaption>

Abbildung 3.6: Folie 29: Zusätzliche Rendite ausdrücklicherer Unternehmen je nach Betroffenheit, seit dem 1. Januar 2020. Der gelbe Bereich ist der Börsenabsturz (3. Februar bis 23. März). Rechts: Der Effekt zeigt sich bei Unternehmen, deren Geschäft oder Barmittel getroffen wurden, nicht bei solchen, die über Nachfrage, Beschäftigte, Ausgangssperren oder Lieferketten getroffen wurden. Gestrichelt: 90 %-Unsicherheitsbereich. *Standbild aus dem Video des Vortrags, Aufn. 39:56.*

</figcaption>

</figure>

Die Folie schränkt selbst ein: Es ist ein einzelnes Ereignis, die statistische Stärke ist mäßig, und über alle Unternehmen hinweg gibt es keinen klaren Unterschied. Der Effekt zeigt sich dort, wo *Geschäft oder Barmittel* getroffen waren, und nicht dort, wo Nachfrage, Beschäftigte, Ausgangssperren oder Lieferketten getroffen waren. Die Messung der Betroffenheit stammt nach der Folie aus anderen Arbeiten (Li, Liu, Mai und Zhang, 2021). Köchling sagte, es gebe Arbeiten dazu, wie stark ein Unternehmen vom Corona-Schock betroffen war, und das nutze die Studie <span class="zeit">[Aufn. 42:28]</span>. Man schaut zusätzlich auf die Finanzkrise, die eher ein Schock für die Finanzierung als für das Geld insgesamt war. Deshalb wurde zunächst Corona gewählt <span class="zeit">[Aufn. 42:28]</span>.

<a id="sec-covid-bewertung"></a>

#### 3.4.1 Marktbewertung gegen tatsächliche Leistung

Die Frage 4 zeigt, wie unterschiedlich Aussagen im selben Vortrag zu bewerten sind. Die folgende Tabelle trennt, was gezeigt wurde, wie es gedeutet wird und was offen ist:

|  |  |
|:---|:---|
| **Gezeigt** (Folien, Vortrag) | Hart getroffene Unternehmen mit höherem Index vor der Krise hatten seit dem 1. Januar 2020 eine höhere kumulative Zusatzrendite (Folie 29, Schätzung mit 90 %-Unsicherheitsband). Der Effekt zeigt sich bei Betroffenheit von Geschäft oder Barmitteln, nicht bei Betroffenheit über Nachfrage, Beschäftigte, Ausgangssperren oder Lieferketten, und nicht über alle Unternehmen gemittelt. Die operative Marge war *nicht* besser <span class="zeit">[Aufn. 57:03]</span>. Die Bewertung war etwa 5 % höher (Folie 30), in einer Prüfung schwächer. |
| **Deutung der Autoren** | Der Markt bewertete diese Unternehmen höher, weil er glaubte, sie könnten ihr Geld bei Knappheit besser einsetzen <span class="zeit">[Aufn. 57:22]</span>. Er bestrafte sie nicht dafür, zu festgelegt zu sein <span class="zeit">[Aufn. 56:43]</span>. |
| **Eigene Erläuterung** | Eine Kursrendite misst die *Erwartung* der Anleger, die operative Marge ein *realisiertes* Ergebnis. Dass die Marge nicht besser war, widerspricht der Deutung nicht automatisch: In den wenigen Wochen des Einbruchs kann sich eine bessere Kapitalverwendung noch nicht in der Marge zeigen. Es stützt die Aussage „besser durch die Krise“ im Sinne tatsächlicher Leistung aber auch nicht. Der Befund ist ein Befund über die *Wahrnehmung des Marktes*. |
| **Offen** | Ob die höhere Bewertung später durch bessere Ergebnisse bestätigt wurde. Wie zuverlässig das Betroffenheitsmaß ist, das aus anderen Arbeiten stammt. Wie sicher der Befund ist, wenn es nur *ein* Ereignis gibt, bei dem alle Unternehmen gleichzeitig betroffen sind (die Folie nennt die statistische Stärke „mäßig“). Was in der Finanzkrise gilt, die die Autoren erst ansehen, <span class="zeit">[Aufn. 42:28]</span>. Ob Unternehmen, die ihre Prioritäten nach der Krise änderten, anders abschneiden <span class="zeit">[Aufn. 57:36]</span>. |

> [!ACHTUNG] Vorsicht
> **Ein Ereignis ist keine Stichprobe.** Bei einem einzigen Schock, der alle trifft, sind die Unternehmen nicht unabhängig. Die große Zahl von Unternehmen täuscht daher eine größere Aussagekraft vor, als der Befund hat. Das ist der Grund, warum die Folien das Ergebnis zur Krise als „weniger sicher“ bezeichnen.

### 3.5 Zusammenfassung der vier Antworten

<figure id="abb-zusammenfassung">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie30-zusammenfassung.jpg" alt="Folie 30: Die Antwort auf alle vier Fragen ist Ja, das Ergebnis zur Krise ist weniger sicher. Rechts steht, was die Studie jeweils findet. Standbild a" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 3.7: Folie 30: Die Antwort auf alle vier Fragen ist Ja, das Ergebnis zur Krise ist weniger sicher. Rechts steht, was die Studie jeweils findet. *Standbild aus dem Video des Vortrags, Aufn. 42:08.*

</figcaption>

</figure>

Köchling fasste zusammen <span class="zeit">[Aufn. 42:13]</span>:

| Frage | Antwort | Was die Folie dazu nennt |
|:---|:---|:---|
| 1 Tun sie, was sie sagen? | Ja, im Durchschnitt | angekündigte Erhöhungen werden gefolgt von höheren Ausgaben, für alle sechs Verwendungen |
| 2 Setzen sie ihr Geld besser ein? | Ja | $+0{,}80$ Euro Gewinn je 100 Euro Kapital, $-15\,\%$ Abschreibungen bei Übernahmen |
| 3 Verstehen Außenstehende sie besser? | Ja | $-8\,\%$ Uneinigkeit, $-16\,\%$ Prognosefehler, $9$ bis $14\,\%$ kleinere Kursreaktion |
| 4 Kommen sie besser durch eine Krise? | Ja, beim Corona-Einbruch | kleinere Verluste, wo Geschäft oder Barmittel getroffen waren |

Die Folie 30 nennt außerdem eine *Bewertung*: Solche Unternehmen werden auch etwa 5 % höher bewertet, „aber dieses Ergebnis ist in einer unserer Prüfungen schwächer“. Das wurde im Vortrag nicht ausgesprochen.

> [!MERKE] Merke
> Die vier Fragen haben vier Ja als Antwort, aber nicht gleich sicher. Fragen 1 bis 3 stützen sich auf viele Beobachtungen (rund 39 000 bis 43 000 Unternehmensjahre oder 46 000 bis 64 000 Unternehmensquartale in den Tabellen). Frage 4 beruht auf einem einzigen Ereignis und hat nach der Folie nur „mäßige statistische Stärke“.

<a id="chap-fehleranalyse"></a>

## 4 Die Messung kritisch betrachtet

Dieses Kapitel ist eine **eigene Erläuterung**. Der Vortrag selbst gab für die Prüfung des Sprachmodells nur wenige Zahlen (Abschnitt [2.6](#sec-validierung)). Hier wird gezeigt, wie man solche Zahlen als Physikerin oder Physiker liest: als Messung mit Effizienz, Untergrund und Messunsicherheit. Alle Rechnungen gehen von den Zahlen der Folien aus. Was die Autoren darüber hinaus getestet haben, ist nicht bekannt, weil die Arbeit noch nicht öffentlich ist. Das steht jeweils dabei.

> [!MERKE] Merke
> **Übersetzung in die Sprache der Messtechnik.** Das Sprachmodell ist ein *Detektor*, der in jedem Textabschnitt entscheidet: Signal (Ja) oder Untergrund (Nein). Die Menschen liefern die *Referenz*. *Recall* ist die Nachweiswahrscheinlichkeit (Effizienz), *Precision* die Reinheit der ausgewählten Ereignisse, *falsch positive* Antworten sind der Untergrund. Der Anteil der Ja-Antworten ist die *Prävalenz*.

### 4.1 Die Konfusionsmatrix

Die Konfusionsmatrix zählt, wie Modell und Mensch zusammenpassen. Aus den Zahlen der Folien (13 400 Antworten, 3,5 % Ja der Menschen, Recall 95 %, Precision 97 %) folgt sie vollständig:

|  | Modell: Ja | Modell: Nein | Summe |
|:---|:--:|:--:|:--:|
| Mensch: Ja | $\mathrm{TP}\approx446$ | $\mathrm{FN}\approx23$ | $469$ |
| Mensch: Nein | $\mathrm{FP}\approx14$ | $\mathrm{TN}\approx12\,917$ | $12\,931$ |
| Summe | $460$ | $12\,940$ | $13\,400$ |

<figure id="abb-konfusion">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/skript-01.svg" alt="Konfusionsmatrix der Validierung, rekonstruiert aus den Zahlen der Folien 16 und 17 (eigene Rechnung aus gerundeten Prozentangaben, auf ganze Zahlen g" loading="lazy" />

<figcaption>

Abbildung 4.1: Konfusionsmatrix der Validierung, rekonstruiert aus den Zahlen der Folien 16 und 17 (eigene Rechnung aus gerundeten Prozentangaben, auf ganze Zahlen gerundet, keine Originaldaten). Precision liest man in der Spalte „Modell: Ja“, Recall in der Zeile „Mensch: Ja“.

</figcaption>

</figure>

**Kennzahlen.** Mit $N=13\,400$:

$$
\begin{align*}
  \text{Trefferquote (accuracy)} &= \frac{\mathrm{TP}+\mathrm{TN}}{N}\approx\frac{446+12\,917}{13\,400}=99{,}72\,\%,\\
  \text{Precision} &= \frac{446}{446+14}\approx97\,\%,\qquad
  \text{Recall}=\frac{446}{446+23}\approx95\,\%,\\
  F_1 &= \frac{2\,\text{Precision}\cdot\text{Recall}}{\text{Precision}+\text{Recall}}\approx0{,}96 .
\end{align*}
$$

Der $F_1$-Wert ist das harmonische Mittel aus Precision und Recall. Er kam im Vortrag **nicht** vor, die Folien nennen stattdessen die Übereinstimmung über den Zufall hinaus (Cohens $\kappa=0{,}96$). Beide Werte liegen hier zufällig bei 0,96.

**Warum die Trefferquote täuscht.** Ein Modell, das immer Nein sagt, hat $\mathrm{TP}=0$ und $\mathrm{FP}=0$. Seine Trefferquote ist $\mathrm{TN}/N=1-p=96{,}5\,\%$ mit dem Anteil $p=3{,}5\,\%$ der Ja-Antworten, sein Recall ist 0. Das *Klassenungleichgewicht* (wenige Ja, viele Nein) macht die Trefferquote also fast wertlos. $F_1$ ist für dieses Immer-Nein-Modell 0.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Cohens $\kappa$ als „Übereinstimmung über den Zufall hinaus“.** Sei $p_o$ der Anteil übereinstimmender Antworten und $p_e$ der Anteil, den man bei zwei *unabhängigen* Bewertern mit denselben Ja-Häufigkeiten erwarten würde. Dann ist
>
> $$
> \kappa=\frac{p_o-p_e}{1-p_e}.
> $$
>
> Hier ist $p_o=0{,}9972$. Der Mensch sagt in $p=0{,}035$ der Fälle Ja, das Modell in $460/13\,400=0{,}0343$. Zufällige Übereinstimmung: $p_e=0{,}035\cdot0{,}0343+0{,}965\cdot0{,}9657\approx0{,}9331$. Also $\kappa=(0{,}9972-0{,}9331)/(1-0{,}9331)\approx0{,}958$. *Gültigkeit:* $\kappa=1$ heißt vollständige Übereinstimmung, $\kappa=0$ nur zufällige. Die Folie sagt nicht, zwischen welchen Bewertern $\kappa$ gemessen wurde. Ich habe es für Modell gegen Mensch nachgerechnet, es passt.

### 4.2 Precision hängt von der Prävalenz ab

Die Precision ist die bedingte Wahrscheinlichkeit $P(\text{Mensch Ja}\mid\text{Modell Ja})$. Mit dem Satz von Bayes gilt, wenn Recall $r$ und die Rate falsch positiver Antworten $f=\mathrm{FP}/(\mathrm{FP}+\mathrm{TN})$ gegeben sind:

$$
\text{Precision}=\frac{r\,p}{r\,p+f\,(1-p)} .
$$

Hier ist $r=0{,}95$ und $f=14/12\,931\approx0{,}00107$. Für $p=0{,}035$ ergibt das $0{,}03325/(0{,}03325+0{,}00103)\approx0{,}970$, also die 97 % der Folie. *Gültigkeit:* Die Formel gilt, wenn Recall und $f$ in beiden Fällen dieselben sind, nur die Prävalenz ändert sich.

Das hat eine Folge: Für eine Frage, die nur in $p=0{,}5\,\%$ der Antworten mit Ja zu beantworten ist, wäre die Precision bei gleichem Detektor nur noch

$$
\frac{0{,}95\cdot0{,}005}{0{,}95\cdot0{,}005+0{,}00107\cdot0{,}995}\approx0{,}82 .
$$

Seltene Fragen sind also anfälliger für falsch positive Antworten. Die Folien geben keine Werte je Frage an, sondern nur den Durchschnitt über alle.

### 4.3 Wie aussagekräftig sind die 13 400 Antworten?

**Wie viele unabhängige Beobachtungen?** Die 13 400 Antworten kommen aus nur 100 Calls und 134 Kombinationen aus Frage und Call-Teil ($67\cdot2$). Entscheidend für die Genauigkeit von Recall und Precision ist die Zahl der *Ja-Fälle*: Es sind nur $469$ Ja der Menschen und $460$ Ja des Modells, im Mittel $469/134\approx3{,}5$ je Kombination aus Frage und Call-Teil.

**Statistische Unsicherheit unter Unabhängigkeitsannahme.** Behandelt man die Ja-Fälle als unabhängige Ziehungen, ist die Standardabweichung eines Anteils $x$ aus $n$ Fällen $\sqrt{x(1-x)/n}$. Das gibt für den Recall $\sqrt{0{,}95\cdot0{,}05/469}\approx0{,}010$ und für die Precision $\sqrt{0{,}97\cdot0{,}03/459}\approx0{,}008$. Ein 95-Prozent-Intervall nach Wilson ist unter derselben Annahme etwa $92{,}6\,\%$ bis $96{,}6\,\%$ für den Recall und $95{,}0\,\%$ bis $98{,}2\,\%$ für die Precision. Die beiden Zahlen der Folie sind also nur auf etwa zwei Prozentpunkte genau.

> [!ACHTUNG] Vorsicht
> Diese Intervalle gelten **nur unter der Unabhängigkeitsannahme**. Die Antworten innerhalb desselben Calls sind vermutlich nicht unabhängig, ein langer oder unklar formulierter Call kann mehrere Fehler zugleich erzeugen. Bei positiver Korrelation innerhalb der Calls wäre die tatsächliche Unsicherheit größer. Ohne Kenntnis der Korrelationsstruktur ist das nicht zwingend und nicht quantifizierbar. Außerdem kann man aus 3,5 Ja-Fällen je Frage nichts über einzelne Fragen sagen. Ob manche Fragen deutlich schlechter abschneiden als der Durchschnitt, zeigen die Folien nicht.

**Die Referenz ist nicht fehlerfrei.** Auch die Menschen können sich irren. Eine Mitautorin beantwortete alle Fragen von Hand, eine zweite Person wurde zur Kontrolle eingesetzt <span class="zeit">[Aufn. 22:47]</span>. Wo Modell und Mensch verschieden antworten, ist nicht immer klar, wer recht hat <span class="zeit">[Aufn. 24:09]</span>. Die Zahlen messen deshalb die Übereinstimmung mit einer menschlichen Referenz, nicht die Genauigkeit gegen eine unbekannte Wahrheit. Ob die zweite Person unabhängig und ohne Kenntnis der ersten Antworten urteilte, geht aus dem Vortrag nicht hervor.

**Was gemessen wird.** Das Modell wird an der Frage gemessen, ob *eine bestimmte Textstelle die Aussage trägt*. Ob „ausdrückliche Regeln“ dadurch gut abgebildet werden, ist eine andere Frage (*Konstruktvalidität*). Dafür gibt es indirekte Hinweise, die die Autoren zeigten: Die Branchenmuster passen zur Erwartung (Abbildung [2.9](#abb-branchen)), und die Ankündigungen sagen spätere Ausgaben voraus (Abschnitt [3.1](#sec-frage1)). Das ist plausibel, aber noch kein Beweis, dass der Index genau die Ausdrücklichkeit misst.

> [!UNSICHER] Noch nicht sicher
> Nicht gesichert ist, wie die 100 Calls gezogen wurden („zufällig, aus kleinen und großen Unternehmen, verschiedenen Branchen und Quartalen“ <span class="zeit">[Aufn. 22:10]</span>), ob die Stichprobe geschichtet war und wie viele Ja je Call-Teil vorkamen. Der Satz zur Übereinstimmung mit anderen Sprachmodellen <span class="zeit">[Aufn. 24:27]</span> ist in Transkript und Tonaufnahme unvollständig, eine Zahl gibt es dazu nicht. Auch ob die 100 Calls zum Abstimmen der Fragen und Anweisungen benutzt wurden (Abschnitt [2.6](#sec-validierung)), ist offen.

### 4.4 Systematische Fehler und ihre Wirkung auf die Regressionen

Im *klassischen additiven Messfehlermodell* macht zufälliges Rauschen Zusammenhänge schwächer. Sei $X^{*}$ der wahre Index und $X=X^{*}+u$ der gemessene, mit Rauschen $u$ der Varianz $\sigma_u^{2}$, das von $X^{*}$ und von $y$ unabhängig ist. Dann schätzt eine lineare Regression statt der wahren Steigung $\beta$ den Wert

$$
\hat\beta=\lambda\,\beta,\qquad
  \lambda=\frac{\sigma_{X^{*}}^{2}}{\sigma_{X^{*}}^{2}+\sigma_u^{2}}\le1 .
$$

Das ist die *Dämpfung* (*attenuation*): $\lambda$ heißt Reliabilität. *Herleitung:* $\mathrm{Cov}(X,y)=\beta\,\mathrm{Var}(X^{*})$, denn $u$ ist unabhängig von $y$, und $\mathrm{Var}(X)=\mathrm{Var}(X^{*})+\sigma_u^{2}$. Die Steigung ist der Quotient.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Hypothetische Modellrechnung, kein Ergebnis der Studie.** Angenommen, die Fehler des Modells sind unabhängig voneinander und für alle Fragen gleich, und der Index ist die Summe von 67 Antworten (die Aggregationsregel ist nicht bekannt, Abschnitt [2.7](#sec-index)). Dann gibt es je Call-Teil im Mittel etwa $67\cdot0{,}965\cdot0{,}00107\approx0{,}07$ falsch positive und $67\cdot0{,}035\cdot0{,}05\approx0{,}12$ falsch negative Antworten, zusammen etwa $0{,}19$. Die Varianz dieses Rauschens ist von derselben Größe, $\sigma_u^{2}\approx0{,}19$. Die Folie 19 nennt für den Index eine Standardabweichung von 2,39, also $\sigma^{2}\approx5{,}7$. Diese *beobachtete* Varianz verwende ich hier näherungsweise als die der wahren Indexwerte, obwohl sie das Rauschen schon enthält und unbekannt ist, für welche Einheit (Unternehmensquartal oder Unternehmensjahr) sie gilt. Damit wäre $\lambda\approx5{,}7/(5{,}7+0{,}19)\approx0{,}97$: Unter diesen Annahmen schwächt das Rauschen die Steigung um etwa 3 %. *Gültigkeit:* Das klassische Modell passt auf *binäre* Klassifikationsfehler nicht ohne Weiteres. Ein falsch negatives Ja kann nur auftreten, wo ein Ja vorliegt, ein falsch positives nur, wo keines vorliegt. Das Rauschen $u$ hängt dann vom wahren Wert $X^{*}$ ab, und die Formel für $\lambda$ gilt nicht. Dazu kommen mögliche Korrelationen innerhalb eines Calls und systematische Fehler (siehe den Kasten „[Fehleranalyse in drei Sätzen](#ref-fehleranalyse-drei-saetze)“). Die Rechnung zeigt nur, dass zufällige Fehler in dieser Größenordnung die Steigung wenig verändern *könnten*. Sie ersetzt keine Auswertung der Modellfehler.

**Systematische Fehler.** Gefährlicher sind Fehler, die mit etwas zusammenhängen, das auch die Ergebnisgröße erklärt. Beispiele (eigene Überlegungen, nicht aus dem Vortrag): Das Modell erkennt Prioritäten in langen, ausführlichen Calls leichter, und lange Calls hängen mit Unternehmensgröße zusammen. Oder es übersieht Prioritäten, die in Fachsprache einer Branche stehen. Dann ist der Messfehler *nicht klassisch*. Die Verzerrung kann in jede Richtung gehen und die Regression kann einen Zusammenhang erzeugen, der nicht vom Index kommt. Die Autoren haben dagegen, soweit bekannt, Kontrollen: Die 15 Kontrollvariablen der Folie 25 enthalten die Länge des Calls und den Fog-Index (ein Maß für die Lesbarkeit des Textes). Außerdem nannte Köchling Robustheitstests mit etwa 50 weiteren Variablen <span class="zeit">[Aufn. 48:48]</span>. Das kontrolliert für messbare Eigenschaften, schließt aber unbekannte Eigenschaften nicht aus.

> [!UNSICHER] Noch nicht sicher
> Fehlende Information: Eine Analyse der Modellfehler nach Branche, Firmengröße, Call-Länge oder Zeitraum wurde im Vortrag nicht gezeigt. Ob es sie in der Arbeit gibt, ist offen.

<a id="sec-kontamination"></a>

### 4.5 Look-ahead und Kontamination mit Trainingsdaten

Zwei verwandte Risiken sind zu unterscheiden. Beide sind aus der Physik bekannt, wenn man an Auswertungen denkt, bei denen die Analyse die Daten *vorher gesehen* hat.

- **Look-ahead** (Vorausschau): Das Modell benutzt Wissen aus der *Zukunft* des Textes. Beispiel: Es antwortet „Ja, das Unternehmen priorisiert Übernahmen“, weil es aus dem Training weiß, dass das Unternehmen danach tatsächlich viele Firmen kaufte. Dann wäre die Messung nicht unabhängig vom späteren Ergebnis, und die Regression „Aussage $\Rightarrow$ spätere Ausgaben“ würde künstlich verstärkt.

- **Kontamination:** Die Texte (oder ihre Zusammenfassungen) waren Teil der Trainingsdaten des Modells. Das Modell *kennt* dann den Call. Das ist die Variante, über die der Vortrag sprach <span class="zeit">[Aufn. 24:39]</span>.

**Was die Autoren dagegen taten** (laut Vortrag): Namen von Personen, Produkten und Orten werden durch Platzhalter ersetzt <span class="zeit">[Aufn. 1:03:28]</span>. Die Antwort muss aus Zitaten des vorgelegten Textes begründet werden (Abschnitt [2.5](#sec-modell)). Nach Köchling änderte die Anonymisierung die Zahlen nicht <span class="zeit">[Aufn. 25:07]</span>. Er räumte ein, dass das Modell die Firma trotzdem erkennen könnte, weil die Texte im Netz stehen <span class="zeit">[Aufn. 1:03:48]</span>. Seine Begründung, warum das kein Problem sei: Es sei eine Einordnung des vorgelegten Textes und keine Prognose <span class="zeit">[Aufn. 1:04:56]</span>.

**Einordnung.** Bei einer *Extraktion* ist die richtige Antwort im Text enthalten. Kontamination schadet dann weniger als bei einer Vorhersage. Sie schadet aber, wenn das Modell die Zuordnung *Aussage* gegen *Wahrheit* durch Hintergrundwissen beeinflusst. Die Zitatpflicht begrenzt das, weil jede Ja-Antwort mit einer Textstelle belegbar ist. Sie beweist aber nicht, dass das Modell ohne Hintergrundwissen genauso geantwortet hätte. Die Folge ist: **Der Befund „Anonymisierung ändert nichts“ ist ein wichtiger Test, aber er wurde nur berichtet und im Vortrag nicht gezeigt.**

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Weitere Tests, die man sich vorstellen kann** (eigene Überlegungen, *nicht* Teil der Arbeit): (1) Dasselbe Verfahren mit einem Modell, dessen Trainingsende *vor* den ausgewerteten Calls liegt. (2) Calls aus Zeiträumen *nach* dem Trainingsende, die das Modell nicht kennen kann, als Gegenprobe. (3) Prüfen, ob das Modell ohne den Text raten kann, welches Unternehmen und Jahr gemeint ist. (4) Prüfen, ob die Ergebnisse für ältere Calls anders ausfallen als für jüngere, denn das fragte ein Zuhörer <span class="zeit">[Aufn. 1:02:32]</span>. Ob die Autoren solche Tests gemacht haben, ist nicht bekannt.

> [!UNSICHER] Noch nicht sicher
> *Offen:* Der Referent nannte das Risiko „kein Problem“ und sich „100 % sicher“ <span class="zeit">[Aufn. 1:04:56]</span>. Das ist seine Einschätzung. Ich habe weder die Tests noch die Daten gesehen. Dass die Gefahr bei einer Einordnung kleiner ist als bei einer Prognose, ist plausibel. Ganz ausgeschlossen ist sie damit nicht.

<a id="ref-fehleranalyse-drei-saetze"></a>

> [!MERKE] Merke
> **Fehleranalyse in drei Sätzen.** (1) Die Messung des Index ist nach den Folien gut mit der menschlichen Referenz verträglich (Recall 95 %, Precision 97 %), aber die Referenz ist klein (469 Ja-Fälle), nicht fehlerfrei und nicht je Frage ausgewertet. (2) Wie stark Messfehler die Regressionen verändern, ist offen: Zufälliges Rauschen könnte Steigungen in einem hypothetischen Modell nur wenig schwächen, systematische Fehler sind das eigentliche Risiko und wurden im Vortrag nicht ausgewertet. (3) Der Schutz gegen Kontamination (Anonymisierung, Zitatpflicht) ist plausibel, sein Ergebnis wurde nur berichtet.

<a id="chap-statistik"></a>

## 5 Regressionen verstehen

Auch dieses Kapitel ist eine **eigene Erläuterung**. Der Vortrag zeigte die Tabellen der Arbeit und erklärte sie knapp (Abschnitt [3.1](#sec-frage1)). Hier steht, was dahinter steckt, mit Herleitungen und Rechenbeispielen. Die Zahlen stammen von den Folien 22 bis 28, die Rechnungen sind eigene.

### 5.1 Das Modell hinter den Tabellen

Die Folien nennen für alle Tabellen Kontrollen, feste Effekte, ein bereinigtes $R^{2}$ und nach Unternehmen gruppierte Standardfehler. Dass es eine lineare Regression nach der Methode der kleinsten Quadrate ist, steht nicht ausdrücklich auf den Folien und ist meine Rekonstruktion. Sie schätzen demnach etwa eine Gleichung der Form

<a id="gl-regression"></a>

$$
y_{i,t+1}=\beta\,\mathrm{Index}_{i,t}+\gamma^{\top}\mathbf{x}_{i,t}+\mu_{g(i),t}+\varepsilon_{i,t+1}.
  
\tag{5.1}
$$

Dabei ist $i$ das Unternehmen, $t$ das Jahr, $y_{i,t+1}$ die Ergebnisgröße im *Folgejahr* (zum Beispiel die Ausgaben für Anlagen), $\mathrm{Index}_{i,t}$ der Capital Allocation Index, $\mathbf{x}_{i,t}$ die Kontrollvariablen („this year’s level + 15 controls“: der Wert der Ergebnisgröße im selben Jahr und 15 weitere Größen), $\mu_{g(i),t}$ ein fester Wert für jede Kombination aus Branche $g$ und Jahr ($\;$„Industry $\times$ year fixed effects“$\;$) und $\varepsilon$ der Rest. Die Koeffizienten $\beta,\gamma$ werden so gewählt, dass die Summe der Quadrate der Reste $\sum\varepsilon^{2}$ minimal wird (Methode der kleinsten Quadrate, wie bei einem Geradenfit).

**Was $\beta$ bedeutet.** Nach dem Satz von Frisch, Waugh und Lovell ist $\hat\beta$ die Steigung einer einfachen Geraden durch die *Restgrößen*: Man zieht aus $y$ und aus dem Index jeweils den Teil ab, den die Kontrollen erklären, und fittet dann

$$
\hat\beta=\frac{\mathrm{Cov}(\tilde X,\tilde y)}{\mathrm{Var}(\tilde X)},\qquad
  \tilde X=\mathrm{Index}-\widehat{\mathrm{Index}},\quad \tilde y=y-\hat y .
$$

Das ist wie eine *partielle Korrelation*: Die Steigung gilt für Unternehmen, die sich in allen Kontrollen gleichen. Der Koeffizient 0,0136 aus der ersten Zeile der Tabelle 2 ist deshalb keine Steigung durch die rohen Punkte, sondern die Steigung unter „sonst gleichen Bedingungen“.

**Standardfehler und $t$-Wert.** Für eine einfache Regression gilt

$$
\mathrm{SE}(\hat\beta)=\frac{\sigma_{\varepsilon}}{\sqrt{N}\,\sigma_{\tilde X}},\qquad t=\frac{\hat\beta}{\mathrm{SE}(\hat\beta)} .
$$

Dabei ist $\sigma_\varepsilon$ die Streuung der Reste, $\sigma_{\tilde X}$ die Streuung der bereinigten Indexwerte und $N$ die Zahl der Beobachtungen. Der $t$-Wert ist wie das Verhältnis „Signal zu Rauschen“ in der Physik. *Gültigkeit:* Die Näherung gilt für unabhängige Beobachtungen und, bei großem $N$, für ungefähr normalverteilte Schätzer. Als Schwellen nennt die Folie $\lvert t\rvert>2$. Bei großen Stichproben entsprechen die Sterne etwa $\lvert t\rvert>1{,}65$ ($^{*}$), $>1{,}96$ ($^{**}$) und $>2{,}58$ ($^{***}$).

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Nachgerechnet** (unter der Unabhängigkeitsannahme der einfachen Formel, nur zur Veranschaulichung; die Autoren verwenden geclusterte Standardfehler). Für die Anlagen ist $\hat\beta=0{,}0136$ und $t=17{,}54$, also $\mathrm{SE}=0{,}0136/17{,}54=0{,}00078$. Mit $N=42\,672$ folgt $\sigma_\varepsilon/\sigma_{\tilde X}=\mathrm{SE}\cdot\sqrt{N}\approx0{,}16$: Die Reste der Ausgaben streuen etwa 16 % so stark wie der bereinigte Index (in den Einheiten der Variablen). Für die Tabelle 5 (Analysten) ergibt sich aus den Koeffizienten und $t$-Werten ebenfalls ein konsistentes Bild: $\mathrm{SE}=0{,}0070/4{,}52\approx0{,}0015$.

### 5.2 Feste Effekte: Mittelwerte abziehen

Ein *fester Effekt* (*fixed effect*) ist ein eigener Wert für jede Gruppe. Das Verfahren ist gleichwertig dazu, von jeder Größe den *Gruppenmittelwert* abzuziehen. Nach dem Abziehen bleibt nur die Variation *innerhalb* der Gruppe. Zwei Arten kommen vor:

- **Branche mal Jahr:** Es werden die Mittelwerte aller Unternehmen derselben Branche im selben Jahr abgezogen. Verglichen werden verschiedene Unternehmen im selben Umfeld. Allgemeine Branchenschwankungen (zum Beispiel ein Boom bei Energie) fallen heraus.

- **Unternehmens-Effekt** (*firm fixed effect*): Von jedem Unternehmen wird der Mittelwert *über seine eigenen Jahre* abgezogen. Verglichen wird jedes Unternehmen nur mit sich selbst. Alles, was sich bei diesem Unternehmen nicht ändert (zum Beispiel eine dauerhaft gute Führung), fällt heraus.

<figure id="abb-fe">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/skript-02.svg" alt="Zahlenbeispiel zu Aufgabe 5. Zwei Unternehmen, je drei Jahre. Innerhalb jedes Unternehmens ist das Ergebnis konstant (Steigung 0), zusamme" loading="lazy" />

<figcaption>

Abbildung 5.1: Zahlenbeispiel zu Aufgabe [5](#aufg-fe). Zwei Unternehmen, je drei Jahre. Innerhalb jedes Unternehmens ist das Ergebnis konstant (Steigung 0), zusammen ergibt sich die gestrichelte Gerade mit Steigung $6/7\approx0{,}86$. Der Unternehmens-Effekt entfernt den Unterschied zwischen A und B.

</figcaption>

</figure>

**Zahlenbeispiel.** Unternehmen A hat die Indexwerte $1,2,3$ und das Ergebnis $4,4,4$, Unternehmen B die Indexwerte $5,6,7$ und das Ergebnis $8,8,8$ (Abbildung [5.1](#abb-fe)). Ohne Unternehmens-Effekt liegen alle sechs Punkte auf einer gemeinsamen Geraden, die Steigung ist $\sum(x-\bar x)(y-\bar y)/\sum(x-\bar x)^{2}=24/28\approx0{,}86$. Mit Unternehmens-Effekt zieht man für jedes Unternehmen seinen Mittelwert ab, $\tilde x=-1,0,1$ und $\tilde y=0,0,0$, die Steigung ist $0$. Der scheinbare Zusammenhang kam nur davon, dass das Unternehmen B einen höheren Index *und* ein höheres Ergebnis hat. *Das ist der Grund, warum der Test mit Unternehmens-Effekt strenger ist*, und ein Zusammenhang, der darin bestehen bleibt, ist nicht durch feste Eigenschaften erklärbar. Er könnte aber immer noch durch Eigenschaften entstehen, die sich über die Zeit ändern.

**Wie die Autoren es zeigen.** In der Tabelle 4 stehen die Koeffizienten ohne (Spalten 1, 3, 5) und mit Unternehmens-Effekt (Spalten 2, 4, 6). Sie sind in beiden Fällen positiv und deutlich: ROIC $0{,}0026$ gegen $0{,}0034$, ROA $0{,}0019$ gegen $0{,}0022$, ROE $0{,}0092$ gegen $0{,}0090$. Der Effekt bleibt also bestehen, wenn nur Änderungen *innerhalb* der Unternehmen verglichen werden.

### 5.3 Geclusterte Standardfehler

Die Zeilen derselben Firma sind nicht unabhängig: Ein Unternehmen, das heute viel investiert, tut das meist auch morgen. Rechnet man so, als wären alle $N$ Beobachtungen unabhängig, ist der Standardfehler zu klein und der $t$-Wert zu groß. Die Folien sagen, die Standardfehler seien *nach Unternehmen gruppiert* (*clustered by firm*). Das heißt: Beobachtungen desselben Unternehmens dürfen beliebig miteinander zusammenhängen, verschiedene Unternehmen werden als unabhängig angenommen.

<a id="ref-designeffekt"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Wie groß ist der Effekt?** Für den *Mittelwert* einer Größe gilt: Haben $m$ Beobachtungen je Unternehmen die gleiche Korrelation $\rho$, dann ist die Varianz des Mittelwerts um den *Designeffekt* $D=1+(m-1)\rho$ größer, und die effektive Zahl unabhängiger Beobachtungen ist $N_{\mathrm{eff}}=N/D$. Beispiel mit zehn Jahren und $\rho=0{,}5$: $D=5{,}5$, der Standardfehler wächst um $\sqrt{5{,}5}\approx2{,}3$, der $t$-Wert sinkt um denselben Faktor. Ein falscher $t$-Wert von 6 für einen Mittelwert wäre also in Wirklichkeit etwa 2,6. Die Zahlen sind ein Beispiel, die wirkliche Korrelation in den Daten ist nicht bekannt. *Gültigkeit:* Die Formel gilt für die Schätzung eines Mittelwerts mit gleich großen Gruppen und gleichbleibender Korrelation. Sie ist **keine allgemeine Korrekturformel für Standardfehler von Regressionskoeffizienten**: Dort hängt der Faktor auch davon ab, wie stark der Regressor innerhalb eines Unternehmens korreliert. Das Beispiel veranschaulicht nur die Idee. Die Methode der Autoren (geclusterte Standardfehler) rechnet allgemeiner und ist bei 5 729 Unternehmen eine übliche Wahl. Dass die Unternehmen untereinander unabhängig sind, ist eine Annahme, die in Krisen wie Corona verletzt sein kann, weil dann alle Unternehmen gleichzeitig betroffen sind.

<a id="sec-relevanz"></a>

### 5.4 Statistische Signifikanz und wirtschaftliche Relevanz

Ein großer Betrag von $t$ liefert unter den Modellannahmen stärkere Evidenz gegen die Nullhypothese, dass der wahre Koeffizient null ist. Er sagt *nicht*, wie groß der Effekt ist, und er beweist weder die Richtigkeit des Modells noch eine Ursache. Bei unabhängigen Beobachtungen gilt $\mathrm{SE}\propto1/\sqrt{N}$, dann werden bei sehr vielen Beobachtungen auch winzige Effekte „signifikant“. Ein Beispiel unter dieser Unabhängigkeitsannahme: Bei $N=42\,672$ reicht schon ein Korrelationskoeffizient von $r=0{,}02$ für $t\approx4{,}1$, bei $N=100$ wäre derselbe Zusammenhang mit $t\approx0{,}2$ nicht erkennbar. Bei Paneldaten mit geclusterten Standardfehlern sind die Zeilen eines Unternehmens nicht unabhängig, maßgeblich ist dann eher die Zahl der Unternehmen (grob die effektive Stichprobe $N_{\mathrm{eff}}$, siehe den Kasten „[Wie groß ist der Effekt?](#ref-designeffekt)“) als die Zahl der Zeilen. Deshalb braucht man zusätzlich die **Effektgröße**: Wie viel ändert sich, und im Vergleich zu welcher Größe?

Die Folien geben als Vergleich *drei Indexpunkte* an. Nach der Folie 19 ist der Mittelwert des Index 3,41 und die Standardabweichung 2,39. Drei Punkte sind also etwa $3/2{,}39\approx1{,}26$ Standardabweichungen. Das ist ein deutlicher Unterschied, aber kein extremer. Die Tabelle stellt die Effekte für diesen Schritt dar (eigene Berechnung aus den Koeffizienten der Folien):

| Größe | Effekt für 3 Punkte | Vergleichsgröße | relativ |
|:---|:---|:---|:---|
| Gewinn je 100 Euro (Tab. 4, ROIC) | $+0{,}78$ Euro | 7,50 Euro | $+10{,}4\,\%$ |
| Prognosefehler (Tab. 5) | $-0{,}021$ | typischer Fehler $0{,}125$ | $-16{,}8\,\%$ |
| Uneinigkeit (Tab. 5) | $-0{,}0072$ (Spalte 1) | typisch $0{,}083$ | $-8{,}7\,\%$ |
| Kursreaktion (Tab. 6) |  | Reaktion bei vagen Unternehmen | $-9$ bis $-14\,\%$ |

Die Tabelle 2 (Frage 1) steht nicht in dieser Übersicht, weil dort die erklärende Größe nicht der Index ist, sondern die Aussage „mehr Ausgaben“ (0 oder 1), also ein Schritt von „nein“ zu „ja“. Dieser Schritt erhöht die Ausgaben für Anlagen um 1,36 Prozentpunkte des Vermögens, relativ zum Median von 2,5 % sind das $+54\,\%$.

> [!ACHTUNG] Vorsicht
> **Ein großer Betrag von $t$ ist keine große Wirkung, und ein kleiner Anteil erklärter Streuung ist kein kleiner Effekt.** Das bereinigte Bestimmtheitsmaß ($R^{2}$) der Tabellen ist hoch (0,36 bis 0,86), weil „der Wert des Ergebnisses im selben Jahr“ als Kontrolle eingeht und Unternehmen sich von Jahr zu Jahr wenig ändern. Die Folien zeigen nicht, wie viel der Index *zusätzlich* erklärt. Dazu braucht man den Zuwachs von $R^{2}$ gegenüber einem Modell ohne den Index. Er wurde im Vortrag nicht gezeigt.

**Wirtschaftliche Relevanz.** Ob 0,78 Euro mehr Gewinn je 100 Euro Kapital oder 16,8 % kleinere Prognosefehler „viel“ sind, hängt von der Frage ab. Beim Gewinn ist es etwa ein Zehntel mehr, das ist für einen Investor groß, für ein Unternehmen mit wenigen Prozent Rendite aber nicht gewaltig. Beim Prognosefehler ist der Unterschied relativ groß, in absoluten Zahlen aber klein, weil der typische Fehler selbst klein ist. Die Autoren geben diese Einordnung zum Teil selbst: Die Folie nennt zum Beispiel für den Gewinn „etwa ein Zehntel von dem, was das typische Unternehmen verdient“. Ein Urteil über wirtschaftliche Relevanz ist letztlich eine fachliche Bewertung, kein Rechenergebnis.

### 5.5 Prozent, Prozentpunkte und Bezugsgrößen

Viele Missverständnisse im Vortrag und in der automatischen Zusammenfassung entstehen aus der Bezugsgröße. Zur Übersicht:

| Aussage im Vortrag | Gemeint nach Folie und Tabelle | Falsches Verständnis |
|:---|:---|:---|
| „1,4 % mehr Ausgaben für Anlagen“ | $+1{,}36$ Prozentpunkte des Vermögens, etwa $+54\,\%$ der typischen 2,5 % (Median) | 1,4 % mehr Ausgaben |
| „Ein Viertel mehr Übernahmen“ | $+0{,}26$ Abschlüsse je Jahr, eine mehr in vier Jahren. Das Durchschnittsunternehmen kauft seltener als einmal in zwei Jahren (relativ also mehr als $+50\,\%$) | $+25\,\%$ |
| „$-15\,\%$ Verluste bei Übernahmen“ | $-15\,\%$ der Abschreibungen auf gekaufte Unternehmen (relativ zu deren Mittelwert) | 15 Prozentpunkte weniger |
| „$-16\,\%$ Prognosefehler“ | $-16{,}8\,\%$ des typischen Fehlers für drei Indexpunkte | Fehlerquote um 16 Prozentpunkte kleiner |
| „9 bis 14 % kleinere Reaktion“ | Die Kursreaktion fällt um 9 bis 14 % *ihrer Größe* kleiner aus | 9 bis 14 Prozentpunkte |

> [!UNSICHER] Noch nicht sicher
> **Widerspruch im Vortrag, nicht auflösbar:** Köchling sagte erst, Unternehmen mit mehr angekündigten Übernahmen hätten „ein Viertel mehr“ Übernahmen, „also alle vier Jahre eine mehr“ <span class="zeit">[Aufn. 28:39]</span>. Ein paar Sätze später sprach er von Unternehmen mit zehn Übernahmen im Jahr, die „ein Viertel mehr“ machten <span class="zeit">[Aufn. 28:53]</span>. Beides passt nicht zusammen. Die Folie 22 und die Tabelle 2 (Koeffizient $0{,}2634$) stützen die erste Lesart: $+0{,}26$ Abschlüsse je Jahr. Das gilt hier.

### 5.6 Die Tabellen im Überblick

Die Zahlen der drei Tabellen von den Folien 23, 25 und 27, hier in eigener Schreibweise (Koeffizient, darunter in Klammern der $t$-Wert):

| **Tabelle 2** (Folie 23), Ergebnis im Folgejahr, „wir geben mehr aus“ |  |  |  |  |  |  |
|:---|:--:|:--:|:--:|:--:|:--:|:--:|
|  | CapEx | R&D | M&A | Dividenden | Rückkäufe | Schulden |
| $\hat\beta$ | $0{,}0136^{***}$ | $0{,}0090^{***}$ | $0{,}2634^{***}$ | $0{,}0100^{***}$ | $0{,}0278^{***}$ | $-0{,}0280^{***}$ |
| $t$ | $17{,}54$ | $6{,}00$ | $8{,}26$ | $13{,}85$ | $11{,}88$ | $-5{,}03$ |
| Beobachtungen | 42 672 | 42 672 | 42 690 | 42 541 | 39 129 | 42 605 |
| $R^{2}$ (adj.) | 0,741 | 0,859 | 0,232 | 0,611 | 0,418 | 0,846 |

| **Tabelle 4** (Folie 25), Capital Allocation Index, Gewinn im Folgejahr |  |  |  |  |  |  |
|:---|:--:|:--:|:--:|:--:|:--:|:--:|
|  | ROIC (1) | ROIC (2) | ROA (3) | ROA (4) | ROE (5) | ROE (6) |
| $\hat\beta$ | $0{,}0026$ | $0{,}0034$ | $0{,}0019$ | $0{,}0022$ | $0{,}0092$ | $0{,}0090$ |
| $t$ | $5{,}24$ | $6{,}01$ | $6{,}76$ | $6{,}48$ | $5{,}43$ | $4{,}09$ |
| Unternehmens-Effekt | nein | ja | nein | ja | nein | ja |
| Beobachtungen | 37 412 | 37 126 | 42 673 | 42 414 | 42 667 | 42 409 |
| $R^{2}$ (adj.) | 0,500 | 0,580 | 0,586 | 0,671 | 0,107 | 0,169 |

| **Tabelle 5** (Folie 27), Index in $[t-4,t-1]$, Prognosen der Analysten |  |  |  |  |
|:---|:--:|:--:|:--:|:--:|
|  | Uneinigkeit (1) | Uneinigkeit (2) | Fehler (3) | Fehler (4) |
| $\hat\beta$ | $-0{,}0024^{***}$ | $-0{,}0021^{**}$ | $-0{,}0070^{***}$ | $-0{,}0064^{***}$ |
| $t$ | $-2{,}68$ | $-2{,}50$ | $-4{,}52$ | $-4{,}24$ |
| Chef- und Gremien-Kontrollen | nein | ja | nein | ja |
| Beobachtungen | 64 035 | 46 678 | 63 009 | 45 962 |
| $R^{2}$ (adj.) | 0,464 | 0,448 | 0,365 | 0,356 |

Tabelle 5 hat in allen Spalten Unternehmens-Effekte und Jahr-mal-Quartal-Effekte. Tabelle 4 hat 15 Kontrollen, die die Fußnote der Folie nennt: Größe und Alter der Firma, Verschuldung, Bargeld, CapEx, Sachanlagen, Forschung und Entwicklung, Anteil institutioneller Anleger, Tobins $Q$, Volatilität und Rendite der Aktie, Geschäftsfelder, Produktmarkt-Fluidität (englisch *product market fluidity*, hier nicht weiter erklärt), Länge des Calls und Fog-Index.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Plausibilitätsprobe.** Aus den Koeffizienten der Tabelle 5 lassen sich die „typischen Werte“ zurückrechnen, die die Fußnote der Folie 26 verwendet: Für den Fehler ergibt $3\cdot0{,}0070/0{,}168=0{,}125$ und $3\cdot0{,}0064/0{,}154=0{,}125$ denselben typischen Fehler, für die Uneinigkeit ergeben $3\cdot0{,}0024/0{,}087$ und $3\cdot0{,}0021/0{,}076$ beide etwa 0,083. Die Folien sind also in sich stimmig. Ob die Zahlen mit der Arbeit übereinstimmen, kann ich nicht prüfen, solange sie unveröffentlicht ist.

<a id="chap-sicherheit"></a>

## 6 Wie sicher ist das?

Nach den Ergebnissen kam der kritische Teil. Das klinge alles ziemlich gut, sagte Köchling, aber zu einer Arbeit gebe es immer Kritik, und auf die ging er fünf Minuten ein <span class="zeit">[Aufn. 42:57]</span>.

<a id="sec-endogen"></a>

### 6.1 Zusammenhang ist keine Ursache

Die Studie zeigt *Korrelationen* <span class="zeit">[Aufn. 43:13]</span>. Eine Ursache zu belegen ist sehr schwierig. Der Referent nannte das Problem *Endogenität*: Jede Entscheidung eines Unternehmens wird vom Unternehmen selbst getroffen, auch die, seine Regeln zu nennen <span class="zeit">[Aufn. 43:19]</span>. Das ist eine verkürzte Beschreibung (siehe den grünen Kasten „[Endogenität formal](#ref-endogenitaet-formal)“). Deshalb lässt sich schwer ausschließen, dass etwas Drittes beides verursacht, die Entscheidung, ausdrücklich zu sein, und die besseren Ergebnisse. Der typische Einwand lautet: Vielleicht ist das Management einfach besser, deshalb nennt es Regeln und erzielt bessere Ergebnisse <span class="zeit">[Aufn. 43:38]</span> (Abbildung [6.1](#abb-drittfaktor)).

<figure id="abb-drittfaktor">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie32-drittfaktor.jpg" alt="Folie 32: Ein dritter Faktor (zum Beispiel gutes Management) könnte beides erklären. Rechts drei Gegenmaßnahmen. Unten: Das schließt weitgehend aus, d" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 6.1: Folie 32: Ein dritter Faktor (zum Beispiel gutes Management) könnte beides erklären. Rechts drei Gegenmaßnahmen. Unten: Das schließt weitgehend aus, dass manche Unternehmen immer besser sind, aber nicht, dass ein Unternehmen sich ändert und dann auch anders spricht. *Standbild aus dem Video des Vortrags, Aufn. 43:08.*

</figcaption>

</figure>

<figure id="abb-kausal">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/skript-03.svg" alt="Kausalschema (eigene Zeichnung). Ein unbeobachteter dritter Faktor kann Index und Ergebnis zugleich verändern. Dann entsteht ein Zusammenhang ohne Wir" loading="lazy" />

<figcaption>

Abbildung 6.2: Kausalschema (eigene Zeichnung). Ein unbeobachteter dritter Faktor kann Index und Ergebnis zugleich verändern. Dann entsteht ein Zusammenhang ohne Wirkung des Index (gestrichelt). Auch die umgekehrte Richtung (punktiert) ist denkbar, zum Beispiel wenn Unternehmen ihre Pläne sagen, weil sie das Ergebnis erwarten.

</figcaption>

</figure>

Dagegen gehen die Autoren auf die übliche Weise vor <span class="zeit">[Aufn. 44:08]</span> (Folie 32):

1.  **Aussagen zuerst.** Immer wird die Aussage gemessen und danach die Leistung im folgenden Quartal <span class="zeit">[Aufn. 44:14]</span>.

2.  **Unternehmen mit gleichem Ausgangspunkt.** Für die Fragen 1 und 2 werden Unternehmen verglichen, die heute gleich gut dastehen.

3.  **Dasselbe Unternehmen über die Zeit.** In den meisten Tests wird das Unternehmen mit sich selbst in anderen Jahren verglichen (Unternehmens-Effekt) <span class="zeit">[Aufn. 44:21]</span>. Ändert sich die Ausdrücklichkeit innerhalb eines Unternehmens im Lauf der Zeit, ändern sich später auch die Ergebnisse der vier Fragen <span class="zeit">[Aufn. 44:43]</span>. Auch Wechsel im Management werden kontrolliert und erklären das nicht <span class="zeit">[Aufn. 44:43]</span>.

Die Folie bewertet das so: Dies schließt *weitgehend* aus, dass manche Unternehmen einfach immer besser sind. Es schließt *nicht* aus, dass sich ein Unternehmen ändert (neue Strategie, neuer Chef) und dann *auch* anders spricht.

<a id="ref-endogenitaet-formal"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Endogenität formal.** In der Regression $y=\beta X+\varepsilon$ heißt $X$ *endogen*, wenn $X$ mit dem Fehlerterm zusammenhängt, $\mathrm{Cov}(X,\varepsilon)\ne0$. Dann ist die geschätzte Steigung verzerrt, im einfachen Fall gilt $\hat\beta\to\beta+\mathrm{Cov}(X,\varepsilon)/\mathrm{Var}(X)$ (die Kontrollvariablen sind hier der Einfachheit halber weggelassen). Typische Ursachen sind ausgelassene Einflüsse (hier: Management oder Strategie, die sowohl $X$ als auch $y$ beeinflussen), Rückwirkung oder Gleichzeitigkeit (Unternehmen nennen Pläne, weil sie ein Ergebnis erwarten) und Messfehler. Dass ein Unternehmen seine Regeln *selbst wählt*, ist allein noch keine Endogenität. Es wird erst dann zum Problem, wenn die Wahl mit unbeobachteten Einflüssen auf das Ergebnis zusammenhängt (*Selbstselektion*). Der Referent beschrieb genau diesen Fall mit dem besseren Management.

> [!WICHTIG] Besonders wichtig
> Das **Entscheidende**, das die Arbeit zu einer sehr guten Arbeit machen würde, ist die **Trennung zweier Dinge**: Treibt die *Strategie* des Unternehmens die bessere Leistung, oder treibt sie die *Kommunikation über die Strategie*? Dafür braucht man etwas, das die Kommunikation ändert, ohne die Strategie zu ändern.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 45:08]</span> bis <span class="zeit">[Aufn. 45:27]</span>: „This is the tying thing that would make this a very good paper if we could disentangle these two things“.

### 6.2 Das Gedankenexperiment: Wechsel des Chefs

Der Referent beschrieb eine Idee, an der er gerade arbeitet <span class="zeit">[Aufn. 44:53]</span>. Man braucht einen Anlass, der *die Kommunikation ändert, aber nicht die Strategie* <span class="zeit">[Aufn. 45:35]</span>. Wer kommuniziert, ist der Chef (CEO) mit dem Finanzvorstand (CFO). Ersetzt man den Chef, kann sich aber auch die Strategie ändern <span class="zeit">[Aufn. 45:52]</span>, und dann verändert sich beides <span class="zeit">[Aufn. 45:58]</span>.

Die Idee unterscheidet die Gründe des Wechsels <span class="zeit">[Aufn. 46:06]</span>:

- War der Chef schlecht, ist es wahrscheinlich, dass der neue auch die Strategie ändert.

- Der plötzliche Tod des Chefs wird in der Forschung oft als Identifikation verwendet, weil er für das Unternehmen *exogen* ist <span class="zeit">[Aufn. 46:21]</span>. Er hilft hier nicht, weil dann meist ein *Außenstehender* nachfolgt, der die Strategie ändern kann <span class="zeit">[Aufn. 46:30]</span>.

- Geht der Chef in den **Ruhestand**, weil das Unternehmen gut dastand, und folgt ein **Insider**, den man in den letzten Jahren aufgebaut hat, dann sollte sich die Strategie nicht stark ändern <span class="zeit">[Aufn. 46:36]</span>. Die Kommunikation kann sich dennoch ändern, zum Beispiel, weil der Neue gesprächiger ist <span class="zeit">[Aufn. 47:00]</span>.

Die Autoren versuchen deshalb eine *Differenz-in-Differenzen-Analyse* (*difference in difference*) rund um solche Wechsel <span class="zeit">[Aufn. 47:09]</span>. Die Strategie wird so als annähernd gleich angenommen. Man sieht dann, ob ein Sprung in der Kommunikation Sprünge bei den Analysten (präziser) und beim Unternehmen erklärt <span class="zeit">[Aufn. 47:16]</span>. Köchling nannte es selbst weit hergeholt, es gehe um die Denkweise, und es sei Aufgabe eines Wissenschaftsforums, zu zeigen, wie das Fach darüber denkt <span class="zeit">[Aufn. 47:43]</span>. Es ist noch nicht abgeschlossen. Der Referent sagte später, es gehöre zu dem Einwand „it depends on who runs the firm“ auf der Folie 33 <span class="zeit">[Aufn. 50:10]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Differenz-in-Differenzen.** Man vergleicht zwei Gruppen vor und nach einem Ereignis. Die *Behandlungsgruppe* sind hier Unternehmen mit einem Wechsel zu einem internen Nachfolger, die *Kontrollgruppe* ähnliche Unternehmen ohne Wechsel. Der Effekt ist
>
> $$
> \widehat{\delta}=\bigl(Y_{\text{Beh.},\text{nach}}-Y_{\text{Beh.},\text{vor}}\bigr)-\bigl(Y_{\text{Kon.},\text{nach}}-Y_{\text{Kon.},\text{vor}}\bigr),
> $$
>
> mit der Größe $Y$ (hier zum Beispiel dem Prognosefehler der Analysten). Der zweite Klammerausdruck rechnet allgemeine Veränderungen heraus, die beide Gruppen treffen. *Gültigkeit:* Zwei Fragen sind zu trennen. (1) *Wirkung des Wechsels überhaupt:* Dafür müssen beide Gruppen ohne den Wechsel dieselbe Entwicklung genommen haben (*parallele Trends*), und es darf keine *Antizipation* geben (das Unternehmen ändert schon vor dem Wechsel sein Verhalten). Dann misst $\widehat\delta$ die Wirkung des *gesamten Pakets* eines Chefwechsels. (2) *Wirkung der veränderten Kommunikation allein:* Parallele Trends reichen dafür **nicht**. Man müsste zusätzlich annehmen, dass der Wechsel die Ergebnisse *nur über die Kommunikation* beeinflusst, also weder die Strategie noch andere Dinge ändert (neue Mitarbeiter, Reaktion der Investoren auf den Wechsel selbst). Diese Zusatzannahme lässt sich nicht aus den Daten beweisen. Das ist hier die eigentliche Schwierigkeit. Ein Zahlenbeispiel steht in Aufgabe [1](#aufg-did).

<figure id="abb-did">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/skript-04.svg" alt="Differenz-in-Differenzen (eigene Zeichnung mit den Zahlen der Aufgabe 1). Die graue Linie der Kontrollgruppe zeigt, was ohne das Ereignis" loading="lazy" />

<figcaption>

Abbildung 6.3: Differenz-in-Differenzen (eigene Zeichnung mit den Zahlen der Aufgabe [1](#aufg-did)). Die graue Linie der Kontrollgruppe zeigt, was ohne das Ereignis passiert wäre. Der Effekt ist der Abstand der Behandlungsgruppe von dieser Linie nach dem Ereignis.

</figcaption>

</figure>

> [!UNSICHER] Noch nicht sicher
> **Stand: nicht abgeschlossen.** Die Analyse mit Chefwechseln ist *geplant und in Arbeit*. Der Referent sagte „we tried to run“ und „we are working on it“ <span class="zeit">[Aufn. 47:09]</span>, <span class="zeit">[Aufn. 50:19]</span>. Es gibt keine Ergebnisse. Sie darf deshalb nicht als Beleg für eine Wirkung der Kommunikation gelesen werden.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Schwierigkeiten der Idee** (eigene Überlegungen). (1) Der Ruhestand wird meist lange vorher geplant, und ein Unternehmen kann schon davor Kommunikation oder Strategie ändern (Antizipation). Man müsste die Entwicklung vor dem Wechsel prüfen (die „parallelen Trends“). (2) Gewählt sind nur Unternehmen, die gut dastehen und einen Insider als Nachfolger haben. Die Ergebnisse gelten dann vielleicht nur für diese Art von Unternehmen. (3) Auch ein Insider kann die Strategie ändern, und ein Chefwechsel hat weitere direkte Wirkungen (Personal, Reaktion der Investoren). Selbst bei erfüllten parallelen Trends wäre damit nur die Wirkung des Wechsels bestimmt, nicht die der Kommunikation allein. Die Annahme „Strategie gleich“ lässt sich nicht beweisen, weil es keine anerkannte Zahl für die Strategie gibt (Köchling <span class="zeit">[Aufn. 1:01:09]</span>).

Auf eine Nachfrage aus dem Publikum nannte Köchling die Zahlen <span class="zeit">[Aufn. 59:19]</span>: In der Stichprobe gibt es etwa **400 Rücktritte in den Ruhestand** von Chefs. Plötzliche Todesfälle seien viel weniger, sie wären perfekt, weil so exogen, aber dann folge oft ein Außenstehender. Die Rücktrittsidee glaubt er weiterhin <span class="zeit">[Aufn. 59:46]</span>.

<a id="sec-tests"></a>

### 6.3 Weitere Einwände und Tests

Es gibt weitere Erklärungen, und die Folie 33 nennt vier Einwände und die Prüfungen der Autoren (Abbildung [6.4](#abb-tests)) <span class="zeit">[Aufn. 47:49]</span>:

1.  **„Es sind nur die Pläne“** <span class="zeit">[Aufn. 48:08]</span>. Vielleicht misst der Index nur, ob Unternehmen *Pläne* nennen („wir erhöhen das“), nicht Prioritäten. Die Autoren nehmen alle 12 Planfragen aus dem Index heraus und kontrollieren zusätzlich jede einzelne getrennt und alle zusammen. Die Ergebnisse ändern sich nicht <span class="zeit">[Aufn. 48:19]</span>. Ergebnis laut Folie: hält.

2.  **„Manche Manager reden einfach mehr“** <span class="zeit">[Aufn. 48:32]</span>. Längere Calls haben eine höhere Wahrscheinlichkeit, dass irgendwo etwas zu Prioritäten steht. Die Autoren kontrollieren alles, was man aus Calls berechnen kann <span class="zeit">[Aufn. 48:36]</span>. Die neue Fassung der Arbeit hat Robustheitstests mit etwa 50 weiteren Variablen, die messen, wie positiv oder negativ, wie lang oder wie kompliziert ein Text ist, mit Wörterbüchern <span class="zeit">[Aufn. 48:48]</span>. Sie vergleichen Unternehmen mit gleich langen und gleich komplizierten Calls. Ergebnis: hält.

3.  **„Es hängt davon ab, wer das Unternehmen führt“.** Die Autoren vergleichen Unternehmen mit ähnlichen Chefs und Aufsichtsgremien (Alter, Amtszeit, Vergütung, Struktur des Gremiums). Ergebnis nach der Folie: **hält, aber Bewertung und ein Ergebnis zur Krise sind schwächer**.

4.  **„Es reicht, eine Strategie zu nennen“** <span class="zeit">[Aufn. 49:11]</span>. Die Autoren stellten dem Modell eine weitere Frage: „Glauben Sie, dass dieses Unternehmen eine Strategie hat?“, und machten ein *Pferderennen* zwischen ihrem Index und diesem Strategie-Merkmal <span class="zeit">[Aufn. 49:24]</span>. Es wäre schlecht, wenn die Ergebnisse von diesem einfachen Merkmal getrieben wären, das aber nicht so einfach ist, weil das Modell begründet und prüft, ob es eine *kommunizierte* Strategie ist <span class="zeit">[Aufn. 49:34]</span>. Nimmt man nur das Strategie-Merkmal, zeigt es etwa die Hälfte der Ergebnisse <span class="zeit">[Aufn. 49:54]</span>. Nimmt man den Index dazu, wird das Strategie-Merkmal bedeutungslos, und der Index erhält die ganze Wirkung <span class="zeit">[Aufn. 50:03]</span>. Ergebnis laut Folie: hält.

<figure id="abb-tests">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie33-tests.jpg" alt="Folie 33: vier andere Erklärungen und die Prüfungen. „Es sind nur die Pläne“, „manche Manager reden mehr“ und „es reicht, eine Strategie zu nennen“ ha" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 6.4: Folie 33: vier andere Erklärungen und die Prüfungen. „Es sind nur die Pläne“, „manche Manager reden mehr“ und „es reicht, eine Strategie zu nennen“ halten. Bei „es hängt davon ab, wer das Unternehmen führt“ gilt: hält, Bewertung und ein Krisenergebnis schwächer. *Standbild aus dem Video des Vortrags, Aufn. 47:44.*

</figcaption>

</figure>

> [!UNSICHER] Noch nicht sicher
> Der Satz „it shows half of our results“ <span class="zeit">[Aufn. 49:54]</span> ist unklar. Er kann heißen, dass das Strategie-Merkmal allein etwa die Hälfte der Ergebnisse „zeigt“, also signifikant ist. Er kann auch heißen, dass nur die Hälfte der Ergebnisse bestehen bleibt. Die Folie sagt dazu nichts. Der zweite Teil ist eindeutig: Mit dem Index zusammen ist das Strategie-Merkmal nicht mehr signifikant.

Der Referent sagte außerdem, es seien noch mehr Tests nötig <span class="zeit">[Aufn. 50:10]</span>. Gemeint ist der Test zu Chef und Aufsicht, also die Idee mit dem Wechsel des Chefs. „We are working on it“ <span class="zeit">[Aufn. 50:19]</span>.

Ein weiterer Einwand <span class="zeit">[Aufn. 47:58]</span>: Man könnte den Index als Maß für die Strategie des Unternehmens verkaufen. Die Arbeit will ihn nicht so positionieren.

<a id="sec-grenzen"></a>

### 6.4 Was die Ergebnisse sagen und was nicht

<figure id="abb-grenzen">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie34-grenzen.jpg" alt="Folie 34: Was die Ergebnisse nicht sagen (rote Kreuze) und was sie sagen (grüner Kasten). Standbild aus dem Video des Vortrags, Aufn. 50:20." style="width:90%" loading="lazy" />

<figcaption>

Abbildung 6.5: Folie 34: Was die Ergebnisse nicht sagen (rote Kreuze) und was sie sagen (grüner Kasten). *Standbild aus dem Video des Vortrags, Aufn. 50:20.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Was die Ergebnisse *nicht* sagen** <span class="zeit">[Aufn. 50:28]</span>: (1) *Dass das Nennen von Regeln ein Unternehmen besser macht.* Man sieht, dass beides zusammen auftritt, aber nicht, was was verursacht. (2) *Dass die genannten Regeln gute Regeln sind.* Der Index zählt nur, wie ausdrücklich sie genannt werden. (3) *Dass die anderen Unternehmen keine Regeln haben.* Man sieht nur, was in den Calls börsennotierter US-Unternehmen von 2002 bis 2021 gesagt wird <span class="zeit">[Aufn. 50:39]</span>.
>
> **Was sie sagen** <span class="zeit">[Aufn. 51:11]</span>: *Die genannten Regeln eines Unternehmens enthalten Information, die seine Entscheidungen und seine Zahlen, in der Vergangenheit und in der Zukunft, nicht erklären.* Die Regeln sagen etwas darüber, was das Unternehmen tun wird und wie es abschneiden wird. Das belegen die gezeigten Tests <span class="zeit">[Aufn. 51:21]</span>.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 50:25]</span> bis <span class="zeit">[Aufn. 51:21]</span>, mit der Überschrift der Folie 34 „What our results do not say, and what they do say“ (drei rote Kreuze, ein grüner Kasten).

Zum dritten Punkt: Köchling bezweifelt, dass es Unternehmen ohne Strategie gibt. Als er das letzte Mal vortrug, hätten einige Leute das für möglich gehalten <span class="zeit">[Aufn. 50:44]</span>. Man kennt nur die Seite, die spricht. Dass die anderen keine Regeln haben, folgt daraus nicht <span class="zeit">[Aufn. 51:11]</span>.

> [!ACHTUNG] Vorsicht
> **Drei Verwechslungen vermeiden.** „Ausdrücklich“ heißt weder „gut“ noch „ursächlich“. Mehr Index bedeutet nicht, dass ein Unternehmen *wegen* der Regeln besser ist. Und ein niedriger Index bedeutet nicht, dass das Unternehmen keine Regeln hat, sondern nur, dass es sie nicht sagt.

<a id="chap-diskussion"></a>

## 7 Schluss und Diskussion

<a id="sec-mitnahme"></a>

### 7.1 Drei Dinge zum Mitnehmen

Köchling war damit etwas früher fertig <span class="zeit">[Aufn. 51:25]</span> und fasste in drei Punkten zusammen (Abbildung [7.1](#abb-mitnahme)):

<figure id="abb-mitnahme">

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/folie35-mitnahme.jpg" alt="Folie 35: Drei Dinge zum Mitnehmen. Genannte Regeln sind nützliche Information. Sprachmodelle können messen, was Texte sagen. Andere stehen vor dersel" style="width:90%" loading="lazy" />

<figcaption>

Abbildung 7.1: Folie 35: Drei Dinge zum Mitnehmen. Genannte Regeln sind nützliche Information. Sprachmodelle können messen, was Texte sagen. Andere stehen vor derselben Wahl. Unten die Frage an das Publikum. *Standbild aus dem Video des Vortrags, Aufn. 51:20.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **(1) Genannte Regeln sind nützliche Information.** Sie helfen, vorherzusagen, was ein Unternehmen tun wird und wie es abschneiden wird <span class="zeit">[Aufn. 51:34]</span>. Der Referent übertrug das auf das Privatleben: Hat man vorher viel darüber gesagt, was man mit Geld täte, kann der Partner vorhersagen, was man tut, wenn man es bekommt, und das kann Vorteile haben <span class="zeit">[Aufn. 51:39]</span>.
>
> **(2) Sprachmodelle können messen, was Texte sagen.** Das Modell muss den Text zitieren, und die Autoren müssen seine Antworten von Hand prüfen. Der Datensatz soll online gestellt werden, wenn die Arbeit veröffentlicht wird <span class="zeit">[Aufn. 52:00]</span>. Das Verfahren lässt sich auf weitere Mitteilungen übertragen, etwa auf Telefonkonferenzen zu Umwelt-, Sozial- und Unternehmensführungsthemen (ESG) <span class="zeit">[Aufn. 52:25]</span>.
>
> **(3) Andere stehen vor derselben Wahl.** Universitäten, Städte und Haushalte müssen auch entscheiden, wohin ihr Geld geht. Offen sagen, was man mit dem Geld tut und was Vorrang hat, hat nach der Arbeit Vorteile <span class="zeit">[Aufn. 52:25]</span>.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 51:25]</span> bis <span class="zeit">[Aufn. 52:54]</span>, mit der Überschrift der Folie 35 „Three things to take away from this talk“. Die Folie 36 fasst die vier Ergebnisse nochmals zusammen.

Zum Schluss fasste der Referent die Ergebnisse zusammen <span class="zeit">[Aufn. 52:54]</span>: Im Durchschnitt tun die Unternehmen, was sie ankündigen. Unternehmen mit ausdrücklicheren Regeln verdienen mehr auf ihr Kapital. Analysten, Investoren und andere Außenstehende verstehen sie besser. Und im Corona-Einbruch verloren sie weniger, wenn sie hart getroffen waren. Die Schlussfolie (Folie 36) fügt hinzu: „Aber wir können nicht beweisen, dass die Regeln der Grund sind, und ausdrückliche Regeln sind nicht immer gute Regeln.“

Die Folie 35 stellt eine Frage an das Publikum: Hat euer Institut Regeln für sein Geld? Könntet ihr sie in drei Sätzen nennen? Im Transkript gibt es dazu keine Antwort.

### 7.2 Fragen aus dem Publikum

Der Moderator dankte und eröffnete die Diskussion <span class="zeit">[Aufn. 53:19]</span>. Die Fragen und Antworten in der Reihenfolge der Aufnahme:

|  | **Frage** | **Antwort in Kürze** | **Verbleibendes Problem** |
|:---|:---|:---|:---|
| 1 | Gilt es auch bei verfehlter Erwartung? <span class="zeit">[Aufn. 53:34]</span> | Ja, in beide Richtungen | Ob die Reaktion bei Verfehlen gleich stark ist, wurde nicht gezeigt |
| 2 | Wie groß ist der Datensatz? <span class="zeit">[Aufn. 54:01]</span> | Etwa 150 GB insgesamt, 43 000 Zeilen für die Regressionen | kein Problem, nur Größenangabe |
| 3 | Müssten feste Regeln in der Krise schaden? <span class="zeit">[Aufn. 55:05]</span> | Gemessen wird die Ausdrücklichkeit, nicht die Bindung. Der Markt bewertet die Unternehmen höher, die operative Marge ist nicht besser <span class="zeit">[Aufn. 57:03]</span> | Starrheit und Ausdrücklichkeit sind nicht getrennt. Marktwahrnehmung gegen tatsächliche Leistung (Abschnitt [3.4.1](#sec-covid-bewertung)) |
| 4 | Wie ist es, wenn Unternehmen nach der Krise abweichen? <span class="zeit">[Aufn. 57:36]</span> | Beide Richtungen sind denkbar. Für Corona nicht untersucht <span class="zeit">[Aufn. 58:37]</span> | offen |
| 5 | Gibt es einen plötzlichen Schock zur Identifikation? <span class="zeit">[Aufn. 58:40]</span> | Corona trifft alle, Todesfälle von Chefs sind zu selten, etwa 400 Ruhestandsfälle <span class="zeit">[Aufn. 59:19]</span> | Idee mit Ruhestandswechseln geplant, nicht abgeschlossen |
| 6 | Kann ein KI-Modell Strategie und Kommunikation trennen? <span class="zeit">[Aufn. 59:58]</span> | Das größte Problem ist eine Zahl für die Strategie, ein Maßstab fehlt <span class="zeit">[Aufn. 1:00:46]</span> | offen, von den Autoren umgangen |
| 7 | Hängt der Messfehler des Modells von der Zeit ab (Kenntnis der Zukunft)? <span class="zeit">[Aufn. 1:02:32]</span> | Potenziell ja. Anonymisierung und Zitatpflicht, Einordnung statt Prognose <span class="zeit">[Aufn. 1:04:56]</span> | Einschätzung des Referenten, Tests nicht gesehen (Abschnitt [4.5](#sec-kontamination)) |
| 8 | Ist die Methode für die Medizin relevant? <span class="zeit">[Aufn. 1:05:18]</span> | Ja bei seltenen Ja-Fällen, kein konkretes Beispiel <span class="zeit">[Aufn. 1:06:28]</span> | kein Problem, Hinweis zum Klassenungleichgewicht |
| 9 | Wer arbeitet mit, wann erscheint die Arbeit? <span class="zeit">[Aufn. 1:06:56]</span> | Finanzfach, Zusammenarbeit mit Rechnungswesen wäre sinnvoll. Arbeitspapier im Januar 2027 <span class="zeit">[Aufn. 1:08:13]</span> | Termine nicht verbindlich |

Die wichtigsten **noch offenen wissenschaftlichen Probleme**, die sich aus Vortrag und Diskussion ergeben:

1.  **Kausalität:** Wirken genannte Regeln, oder zeigen sie nur gutes Management? Die Idee mit Ruhestandswechseln ist geplant, nicht abgeschlossen.

2.  **Strategie gegen Kommunikation:** Es gibt keine anerkannte Zahl für die Strategie, daher bleibt die Trennung schwierig.

3.  **Messfehler:** Die Validierung ist klein (469 Ja-Fälle), nicht je Frage ausgewertet und möglicherweise an den abgestimmten Daten gemacht (Kapitel [4](#chap-fehleranalyse)).

4.  **Kontamination:** Anonymisierung und Zitate sind plausibel, ihr Ergebnis wurde im Vortrag nur berichtet.

5.  **Krise:** Ein Ereignis, mäßige statistische Stärke, Marktwahrnehmung gegen operative Leistung (Abschnitt [3.4.1](#sec-covid-bewertung)).

6.  **Reichweite:** Nur börsennotierte US-Unternehmen mit Calls, 2002 bis 2021. Unternehmen, die nichts sagen, bleiben unbeobachtet. Offenlegung kann Wettbewerbsnachteile haben, wie der Referent sagte <span class="zeit">[Aufn. 1:07:47]</span>.

Die ausführliche Wiedergabe in der Reihenfolge der Aufnahme:

#### Wirkt die Gewinnüberraschung in beide Richtungen?

Eine Frage bezog sich auf die Folie zur Kursreaktion (Folie 28) <span class="zeit">[Aufn. 53:34]</span>: Gilt das auch, wenn die Gewinnerwartung *verfehlt* wird? Antwort: Ja, es geht in beide Richtungen <span class="zeit">[Aufn. 53:41]</span>.

#### Wie groß ist der Datensatz?

Es sind 200 000 Calls <span class="zeit">[Aufn. 54:07]</span>. In Megabyte, schätzte Köchling, sind es etwa **150 Gigabyte** mit den Calls und allem anderen. Der Datensatz für die Regressionen ist klein: **43 000 Zeilen**, „wie in einem Excel-Blatt“, denn dort sind die Zahlen schon zu Nullen und Einsen verdichtet <span class="zeit">[Aufn. 54:23]</span>. Es sei gut, dass man einen Rechner (Server) hat <span class="zeit">[Aufn. 54:47]</span>. Das passt zu den rund 42 000 Beobachtungen der Tabellen.

#### Sind die Corona-Ergebnisse nicht gegenläufig?

Ein Zuhörer fragte <span class="zeit">[Aufn. 55:05]</span>: Wer sich auf feste Regeln für den Einsatz seiner Mittel festlegt, könnte bei einer plötzlichen Änderung der Umgebung schlecht dastehen, weil die Regeln dann nicht mehr passen. Man würde erwarten, dass solche Unternehmen in der Corona-Krise *schlechter* abschneiden, nicht besser <span class="zeit">[Aufn. 55:24]</span>.

Köchling hielt das für einen sehr guten Punkt <span class="zeit">[Aufn. 56:00]</span>. Wer an Regeln festhält, die für eine andere Umgebung gemacht wurden, könnte tatsächlich schlechter abschneiden. Die Studie misst aber nur die *Ausdrücklichkeit* der Prioritäten. Sie hängt vielleicht mit Starrheit zusammen, es heißt aber nicht, dass die Unternehmen gezwungen sind, die Regeln einzuhalten <span class="zeit">[Aufn. 56:29]</span>. Sie *kommunizieren* nur, was sie tun. Wenn der Einbruch kommt, muss der Markt das bewerten. Er bewertet die Unternehmen, die vorher ausdrücklicher waren, höher <span class="zeit">[Aufn. 56:43]</span>.

Wichtig dabei: Auf der *operativen Marge* sind diese Unternehmen **nicht** besser, nur in der *Wahrnehmung des Marktes* <span class="zeit">[Aufn. 57:03]</span>. Der Markt hat sie also nicht dafür bestraft, zu festgelegt zu sein, er hat sie höher bewertet. Dazu gibt es Regressionen zum *Wert von Bargeld*, die ebenfalls etwas anderes zeigen: Der Markt glaubt, dass diese Unternehmen ihr Geld bei knappem Geld besser einsetzen <span class="zeit">[Aufn. 57:22]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Operative Marge.** Das ist der Anteil des Betriebsgewinns am Umsatz, also wie viel von einem Euro Umsatz nach den Betriebskosten übrig bleibt. Gemeint ist: Die Unternehmen mit ausdrücklichen Regeln verdienten in der Krise nicht mehr an ihren Produkten. Nur die Bewertung ihrer Aktien war höher. Das schränkt die Aussage zu Frage 4 ein und passt zur Folie, die das Krisenergebnis „weniger sicher“ nennt.

#### Haben Unternehmen nach der Krise ihre Prioritäten geändert?

Ein Zuhörer fragte <span class="zeit">[Aufn. 57:36]</span>, ob untersucht wurde, wie es nach der Krise aussieht, wenn Unternehmen von ihrer angekündigten Politik *abweichen*. Köchling nannte die Frage gut. Man kann beobachten, was Unternehmen über die Zeit sagen, und prüfen, ob sie jetzt anders kommunizieren <span class="zeit">[Aufn. 57:52]</span>. Das könnten die sein, die sich anpassen und die Anpassung auch mitteilen. Sie könnten besser abschneiden, weil sie die Anpassung mitteilen, oder schlechter, weil sie sich mehr anpassen müssen <span class="zeit">[Aufn. 58:04]</span>. Zur Beständigkeit der Prioritäten habe man einen Test gemacht, aber nicht für Corona <span class="zeit">[Aufn. 58:25]</span>. Prioritäten sollten sich nicht jedes Quartal ändern.

#### Der Elefant im Raum: Identifikation

Ein Zuhörer sprach den „größten Elefanten im Raum“ an <span class="zeit">[Aufn. 58:40]</span>, die Identifikation der Ursache. Gebe es einen plötzlichen Schock, zum Beispiel den Tod eines Chefs, könnte man Leser besser überzeugen. Köchling antwortete <span class="zeit">[Aufn. 59:12]</span>: Corona treffe alles. Bei den Chefs seien es etwa 400 Rücktritte in den Ruhestand, plötzliche Todesfälle viel weniger. Der plötzliche Tod wäre perfekt, weil so exogen, aber dann folge oft ein Außenstehender, der die Strategie ändern kann. Den Rücktritt mit einem Insider hält er für die bessere Idee <span class="zeit">[Aufn. 59:46]</span> (siehe Abschnitt [6.3](#sec-tests)).

#### Kann man Strategie und Kommunikation mit einem Modell trennen?

Der Moderator fragte <span class="zeit">[Aufn. 59:58]</span>, ob man wie in der Forschung zur künstlichen Intelligenz ein System trainieren und beide Fälle idealisiert nachbilden könnte, um zu trennen, ob die Strategie oder die Kommunikation darüber entscheidend ist. Köchling hielt das für eine Möglichkeit <span class="zeit">[Aufn. 1:00:46]</span>. Das größte Problem sei schon, *eine Zahl für die Strategie* zu finden. Idealerweise würde man beides im Modell kontrollieren, das eine konstant halten und die Abweichung des anderen als Erklärung nehmen <span class="zeit">[Aufn. 1:00:46]</span>. Man kontrolliere alle Bilanzgrößen, die zusammen schon ein Maß für die Strategie sein könnten <span class="zeit">[Aufn. 1:01:09]</span>. Eine Zahl für die Strategie, selbst von einer künstlichen Intelligenz trainiert, würde von Gutachtern kritisiert <span class="zeit">[Aufn. 1:01:29]</span>.

Um zu sagen, ob eine Strategie gut oder schlecht ist, braucht man einen Maßstab <span class="zeit">[Aufn. 1:01:39]</span>. Üblich sind Branchendurchschnitte im Jahr. Weicht ein Unternehmen davon ab, kann es einzigartig in der Branche sein, was weder gut noch schlecht ist. Das ist schwer zu trennen <span class="zeit">[Aufn. 1:01:46]</span>. Deshalb wolle man das Strategiethema umgehen, und deshalb komme der Test mit dem Chefwechsel <span class="zeit">[Aufn. 1:02:03]</span>.

#### Kennt das Modell die Zukunft?

Ein Zuhörer fragte <span class="zeit">[Aufn. 1:02:32]</span>, ob der Messfehler vom Sprachmodell mit der Zeit abhängt: Je älter der Text, desto eher kenne das Modell die Zukunft. Köchling sagte, potenziell ja, er wisse es nicht <span class="zeit">[Aufn. 1:03:04]</span>. Er erklärte die Anonymisierung (Abschnitt [2.6.1](#sec-lookahead)) und räumte ein, dass das Modell das Unternehmen trotz Ersetzung vielleicht erkenne, weil der Text zu ähnlich bleibe <span class="zeit">[Aufn. 1:03:43]</span>. Der Zuhörer schlug vor, den Online-Zugriff zu verbieten. Genau das tue das dreistufige Vorgehen mit den Zitaten <span class="zeit">[Aufn. 1:04:01]</span>: Das Modell soll nur auf die Absätze schauen, daraus begründen und antworten. Man sieht, dass die Antwort Ja ist, weil der Chef das sagt. Köchling zeigte sich überzeugt, dass es kein Problem ist, weil es keine Prognose, sondern eine Einordnung von vorhandenem Text sei <span class="zeit">[Aufn. 1:04:56]</span>. Ein Problem wäre es eher bei Prognosen <span class="zeit">[Aufn. 1:05:07]</span>.

> [!UNSICHER] Noch nicht sicher
> Dass es „kein Problem“ sei, ist die Einschätzung des Referenten. Für ein Urteil fehlen mir der Test und die Daten. Er räumte selbst ein, dass es „diskutierbar“ sei <span class="zeit">[Aufn. 1:05:12]</span>. Plausibel ist, dass das Problem bei einer reinen Einordnung eines vorgelegten Textes kleiner ist als bei einer Prognose.

#### Ist die Methode auch für die Medizin relevant?

Der Moderator sprach eine Folie zur Methode an, die auch für die Medizin wichtig sei <span class="zeit">[Aufn. 1:05:18]</span>. Köchling sagte, er meine die Folie zur Einordnung (Folie 17). Sie sei immer relevant, wenn es *viele Nullen und nur sehr wenige Ja* gebe <span class="zeit">[Aufn. 1:05:47]</span>. Beispiel: 99 % sind Null, 1 % sind Ja, bei einer Million Fällen <span class="zeit">[Aufn. 1:05:53]</span>. Die Aufgabe ist, diese 1 % zu finden. Ein Modell, das zu 99 % richtig ist, klingt gut, wäre aber ein Modell, das immer Nein sagt, und damit ein schlechtes <span class="zeit">[Aufn. 1:06:16]</span>. Wichtig seien die *falsch positiven* und *falsch negativen* Fälle, in einer Vier-Felder-Tafel <span class="zeit">[Aufn. 1:06:25]</span>. Ein medizinisches Beispiel konnte er nicht nennen <span class="zeit">[Aufn. 1:06:28]</span>.

#### Wer arbeitet mit, und wann erscheint die Arbeit?

Auf die Frage, ob die Partner alle aus dem Fach Finanzwirtschaft stammen, antwortete er <span class="zeit">[Aufn. 1:07:13]</span>: ja. Mehr Zusammenarbeit mit anderen Fächern wäre gut. Am ehesten wäre es das Rechnungswesen (*accounting*), denn es geht um Offenlegung: Was legt ein Unternehmen offen und was nicht? Es gebe immer einen Nutzen, und es habe immer Kosten <span class="zeit">[Aufn. 1:07:37]</span>. Die Autoren prüfen auch den Wettbewerb: Warum soll man viel über seine Strategie sagen, wenn die Konkurrenten wissen, was man vorhat? Solche Unternehmen sagen übrigens viel weniger <span class="zeit">[Aufn. 1:07:47]</span>.

### 7.3 Ausblick

Die Arbeit werde gerade zum vierten Mal überarbeitet, die Mitwirkenden von der Universität Aarhus übernähmen gerade viel davon <span class="zeit">[Aufn. 1:07:56]</span>. In dem Fach sei es üblich, sie zuerst als Arbeitspapier ins Netz zu stellen. Das soll wahrscheinlich im **Januar** geschehen, und im **ersten Halbjahr** stehen Konferenzen an <span class="zeit">[Aufn. 1:08:13]</span>. Sie sei schon eingereicht worden. Eine Fachzeitschrift ist im **zweiten Halbjahr**, im vierten Quartal des nächsten Jahres, geplant, „und dann dauert es seine Zeit“ <span class="zeit">[Aufn. 1:08:21]</span>.

Der Moderator dankte <span class="zeit">[Aufn. 1:08:33]</span>. Er habe gelernt, wie schwierig es sei, so große Datensätze zu nutzen und zu eindeutigen Ergebnissen zu kommen. Das sei ein häufiges Thema, auch im Wissenschaftsforum, wo Leute Sprachmodelle für alles nutzen. Die Schwierigkeit der Deutung betreffe alle diese Fächer <span class="zeit">[Aufn. 1:08:36]</span>. Das nächste Wissenschaftsforum sei in der ersten Januarwoche am 6. Januar <span class="zeit">[Aufn. 1:09:32]</span>.

> [!UNSICHER] Noch nicht sicher
> Das Thema des nächsten Wissenschaftsforums ist in der Aufnahme nicht klar. Die automatische Zusammenfassung nennt „scientific teaming“. Ich habe es nicht geprüft.

<a id="chap-uebungen"></a>

## 8 Übungsaufgaben

Versuche zuerst alle Aufgaben selbst. Die Lösungen stehen am Ende des Kapitels. Rechenaufgaben nennen die Werte, die man braucht. Der Vortrag selbst stellte keine Aufgaben.

### Begriffe

1.  Ordne die sechs Verwendungen den Gruppen der Folie 3 zu: „in das Unternehmen investieren“, „den Eigentümern zurückgeben“, „die Kreditgeber bezahlen“. Erkläre mit einem Satz, warum ein Aktienrückkauf den Eigentümern Geld zurückgibt.

2.  Erkläre den Unterschied zwischen einer Entscheidung und einer Regel. Nenne für jede der drei Teile eines Regelwerks (Prinzipien, Prioritäten, Pläne) ein eigenes Beispiel.

3.  Warum reicht es nicht, im Text die Wörter „Übernahmen“ und „Dividenden“ zu zählen? Nenne drei Gründe aus dem Vortrag.

### Messung

1.  Entscheide für jeden Satz, ob die Frage „Stellt das Management Übernahmen vor Dividenden?“ mit Ja oder Nein zu beantworten ist, und begründe nach den Regeln des Modells:

    1.  Ein Chef sagt: „Zuerst bauen wir unser Geschäft aus, dann kaufen wir zu, und zum Schluss erhöhen wir die Dividende.“

    2.  Ein Chef sagt: „Wir haben im letzten Jahr mehr in Übernahmen als in Dividenden gesteckt.“

    3.  Ein Analyst fragt: „Stellen Sie Übernahmen vor Dividenden?“ Der Chef antwortet nicht darauf.

    4.  Ein Chef sagt: „Wir stellen Dividenden vor Übernahmen, aber Zukäufe bleiben unser Ziel Nummer eins.“

2.  Es gibt sechs Verwendungen. Zeige, dass 36 Fragen zu Prioritäten und 12 Fragen zu Plänen entstehen, und berechne die Gesamtzahl der Fragen mit den 19 allgemeinen Fragen. Wie viele Antworten gibt das Modell insgesamt ab, wenn es für 202 589 Calls und beide Teile jeder Call jede Frage einmal beantwortet? Wie viele sind es, wenn jede Frage dreimal gestellt wird?

3.  Prüfe die Folie 10 nach: 202 589 Calls mit je 7 700 Wörtern, Lesetempo 250 Wörter pro Minute, 40 Stunden pro Woche und 52 Wochen im Jahr. Wie viele Jahre ergibt das?

### Treffergüte

1.  Von 13 400 Antworten sind 3,5 % Ja. Wie viele Ja sind das, und welche Trefferquote hat ein Modell, das immer Nein sagt?

2.  Das Modell hat Recall 95 % und Precision 97 %. Berechne bei 469 Ja-Antworten der Menschen die Zahl der richtig positiven, falsch negativen und falsch positiven Antworten und die Gesamttrefferquote.

3.  Bei einer Krankheit sind 1 % von einer Million Menschen krank. Ein Test erkennt 80 % der Kranken und meldet bei 5 % der Gesunden fälschlich „krank“. Wie hoch sind Recall, Precision und Trefferquote? Was zeigt das Beispiel?

### Ergebnisse lesen

1.  In Tabelle 2 steht für die Anlagen der Koeffizient 0,0136 mit $t=17{,}54$. (a) Was bedeutet 0,0136, wenn das Ergebnis die Ausgaben für Anlagen in Anteilen des Vermögens ist? (b) Berechne den Standardfehler. (c) Das typische Unternehmen gibt 2,5 % seines Vermögens aus. Um wie viel Prozent ist der Anstieg größer?

2.  Der Koeffizient des Index für die Gesamtkapitalrendite ist 0,0026 je Indexpunkt. Berechne den Unterschied zwischen einem Unternehmen mit Index 1,75 und einem mit Index 4,75 je 100 Euro Kapital und den Gewinn des ausdrücklicheren Unternehmens, wenn das vage 7,50 Euro verdient.

3.  In Tabelle 5 ist der Koeffizient für den Prognosefehler $-0{,}0070$ je Indexpunkt. Drei Punkte entsprechen $-16{,}8\,\%$ des typischen Fehlers. Wie groß ist der typische Fehler?

4.  Eine Kursreaktion auf eine Gewinnüberraschung ist bei einem vagen Unternehmen 5 %. Wie groß ist sie beim ausdrücklichen Unternehmen, wenn sie 9 bis 14 % kleiner ist?

5.  In Tabelle 4 haben die Spalten 2, 4 und 6 einen Unternehmens-Effekt, die Spalten 1, 3 und 5 nicht. Was wird jeweils verglichen, und warum ist das Ergebnis mit Unternehmens-Effekt strenger?

### Wie sicher ist das?

1.  <a id="aufg-did"></a> Eine Differenz-in-Differenzen-Rechnung: Der Prognosefehler der Analysten (in Euro je Aktie) war bei Unternehmen mit internem Nachfolger vor dem Wechsel 0,20 und danach 0,15. Bei vergleichbaren Unternehmen ohne Wechsel war er vor dem Zeitpunkt 0,20 und danach 0,19. Berechne den Effekt. Welche Annahme brauchst du?

2.  Nenne ein Beispiel für einen dritten Faktor, der sowohl die Ausdrücklichkeit als auch die Leistung erklären könnte. Welche der drei Gegenmaßnahmen der Folie 32 hilft dagegen am besten?

3.  Beurteile, ob die Aussagen vom Vortrag gedeckt sind: (a) „Wer Regeln nennt, wird dadurch besser.“ (b) „Unternehmen mit niedrigem Index haben keine Regeln.“ (c) „Die genannten Regeln enthalten Information, die Entscheidungen und Zahlen allein nicht erklären.“ (d) „Der Index misst, wie gut die Regeln sind.“

### Messung und Statistik (Vertiefung zu den Kapiteln [4](#chap-fehleranalyse) und [5](#chap-statistik))

1.  Ein Modell hat Precision 80 % und Recall 90 %. Berechne den $F_1$-Wert. Warum ist $F_1$ für das Immer-Nein-Modell null, die Trefferquote aber hoch?

2.  Der Recall 95 % wurde an 469 Ja-Fällen gemessen. Berechne die Standardabweichung $\sqrt{x(1-x)/n}$ und ein ungefähres 95-Prozent-Intervall ($\pm1{,}96$ Standardabweichungen). Was ändert sich bei nur 50 Ja-Fällen?

3.  Für Recall $r=0{,}95$ und die Rate falsch positiver Antworten $f=0{,}00107$ gilt $\text{Precision}=rp/(rp+f(1-p))$. Berechne die Precision für Prävalenzen $p=3{,}5\,\%$, $0{,}5\,\%$ und $0{,}1\,\%$. Was folgt für seltene Fragen?

4.  Angenommen (hypothetisch, klassisches additives Messfehlermodell), der wahre Index hat die Varianz $5{,}7$ und das Rauschen die Varianz $0{,}19$. Wie groß ist die Dämpfung $\lambda$? Welche Steigung misst man, wenn die wahre $0{,}0026$ ist? Wie ändert sich das bei Rauschvarianz $5{,}7$?

5.  <a id="aufg-fe"></a> Unternehmen A hat die Indexwerte $1,2,3$ und das Ergebnis $4,4,4$, Unternehmen B die Indexwerte $5,6,7$ und das Ergebnis $8,8,8$. Berechne die Steigung (a) aller sechs Punkte zusammen und (b) mit Unternehmens-Effekt. Was sagt der Unterschied?

6.  Ein Unternehmen hat $m=8$ Jahre mit einer mittleren Korrelation $\rho=0{,}4$. Berechne für den Mittelwert einer Größe den Designeffekt, den Faktor für den Standardfehler und den $t$-Wert, wenn ohne Berücksichtigung $t=5$ herauskäme (Veranschaulichung, keine Korrekturformel für Regressionen).

7.  Der Index hat die Standardabweichung 2,39, der Koeffizient für die Kapitalrendite ist 0,0026 je Punkt. Wie groß ist der Effekt je Standardabweichung (Euro je 100 Euro Kapital)? Für eine Korrelation $r=0{,}05$ gilt $t=r\sqrt{N-2}/\sqrt{1-r^{2}}$. Berechne $t$ für $N=400$ und $N=10\,000$. Was zeigt das?

8.  Erkläre mit der Tabelle in Abschnitt [3.4.1](#sec-covid-bewertung), warum „höhere Bewertung in der Krise“ nicht dasselbe ist wie „bessere operative Leistung“. Welche Daten würden die Frage klären?

### Lösungen

1.  In das Unternehmen investieren: Anlagen und Maschinen, Forschung, Übernahmen. Den Eigentümern zurückgeben: Dividenden und Aktienrückkäufe. Die Kreditgeber bezahlen: Schulden tilgen. Beim Rückkauf gibt es weniger Aktien, jede verbleibende Aktie steht für einen größeren Anteil am Unternehmen, und das Geld ging an die Aktionäre, die verkauft haben.

2.  Eine Entscheidung berichtet, was getan wurde. Eine Regel sagt, was künftig unter welchen Umständen getan wird. Beispiele: Prinzip „wir halten die Schulden niedrig“, Priorität „zuerst das eigene Geschäft, dann Zukäufe“, Plan „wir erhöhen die Ausgaben für Anlagen“.

3.  Die Wortzahl ist für entgegengesetzte Aussagen gleich. Es werden Sätze über die Vergangenheit mitgezählt, obwohl die Pläne gemeint sind. Fragen von Analysten werden mitgezählt, obwohl nur das Management zählt. Außerdem sind die Formulierungen so vielfältig, dass man viele verpasst.

4.  (a) Ja: Rangfolge Geschäft, Zukäufe, Dividende, auf die Zukunft gerichtet. (b) Nein: Vergangenheit, zählt nicht. (c) Nein: Der Analyst fragt, es gibt keine Aussage des Managements. (d) Nein: Widerspruch zählt als Nein. Außerdem braucht ein Ja zwei von drei Antworten. Der erste Teil sagt Dividenden vor Übernahmen, der zweite widerspricht.

5.  Es gibt $6\cdot5=30$ geordnete Paare „A vor B“ und 6 Fragen „A ist Nummer eins“: $36$. Dazu $6\cdot2=12$ Planfragen „erhöhen“ und „senken“: $19+36+12=67$. Antworten: $2\cdot202\,589\cdot67=27\,146\,926$. Bei dreimaliger Frage $81\,440\,778$.

6.  Wörter: $7\,700\cdot202\,589\approx1{,}56\cdot10^{9}$. Minuten: $/250\approx6{,}24\cdot10^{6}$. Stunden: $/60\approx104\,000$. Wochen: $/40\approx2\,600$. Jahre: $/52\approx50$.

7.  $0{,}035\cdot13\,400=469$ Ja. Das Immer-Nein-Modell irrt bei diesen 469 und hat $1-0{,}035=96{,}5\,\%$ Treffer.

8.  Richtig positiv: $0{,}95\cdot469\approx446$. Falsch negativ: $469-446=23$. Falsch positiv: $446\cdot0{,}03/0{,}97\approx14$. Fehler: 37, Trefferquote $1-37/13\,400\approx99{,}7\,\%$. (Cohens $\kappa\approx0{,}96$, wie in der Fußnote der Folie.)

9.  Kranke: 10 000, Gesunde: 990 000. Richtig positiv: 8 000, falsch negativ: 2 000, falsch positiv: $0{,}05\cdot990\,000=49\,500$. Recall 80 %, Precision $8\,000/57\,500\approx14\,\%$, Trefferquote $1-(2\,000+49\,500)/10^{6}\approx94{,}9\,\%$. Die Trefferquote klingt gut, aber nur etwa jeder siebte positive Befund ist richtig. Bei seltenen Fällen sagt die Trefferquote wenig.

10. (a) Im Durchschnitt geben Unternehmen, die mehr Ausgaben für Anlagen ankündigen, im Folgejahr 1,36 Prozentpunkte des Vermögens mehr aus (1,36 Euro je 100 Euro). (b) $0{,}0136/17{,}54\approx0{,}00078$. (c) $1{,}36/2{,}5\approx54\,\%$ mehr.

11. $3\cdot0{,}0026=0{,}0078$, also 0,78 Euro je 100 Euro Kapital. Gewinn: $7{,}50+0{,}78=8{,}28$ Euro.

12. $0{,}0070\cdot3=0{,}021$, und $0{,}021/0{,}168=0{,}125$. Der typische Fehler ist etwa 0,125.

13. $5\,\%\cdot(1-0{,}09)=4{,}55\,\%$ und $5\,\%\cdot(1-0{,}14)=4{,}30\,\%$. Die Reaktion liegt also bei etwa 4,3 bis 4,6 %.

14. Ohne Unternehmens-Effekt werden verschiedene Unternehmen derselben Branche im selben Jahr verglichen. Mit Unternehmens-Effekt wird jedes Unternehmen nur mit sich selbst in anderen Jahren verglichen. Dann können feste Eigenschaften eines Unternehmens (zum Beispiel ein dauerhaft gutes Management) den Zusammenhang nicht erklären. Der Zusammenhang muss in der Änderung innerhalb des Unternehmens stecken.

15. $\widehat{\delta}=(0{,}15-0{,}20)-(0{,}19-0{,}20)=-0{,}05+0{,}01=-0{,}04$. Der Fehler sank durch den Wechsel um 0,04. Annahme: Ohne Wechsel hätten beide Gruppen dieselbe Entwicklung genommen (parallele Trends), und es gab keine Antizipation. Dann misst $\widehat\delta$ die Wirkung des *ganzen Wechsels*. Für die Wirkung der Kommunikation allein braucht man zusätzlich die Annahme, dass der Wechsel nur über die Kommunikation wirkt (keine Strategieänderung, keine anderen direkten Wirkungen).

16. Zum Beispiel ein besonders gutes Management, das sowohl klar spricht als auch gut wirtschaftet. Am besten hilft der Vergleich desselben Unternehmens über die Zeit (Unternehmens-Effekt), weil er feste Eigenschaften herausrechnet. Er hilft nicht, wenn sich das Unternehmen ändert und dann auch anders spricht.

17. (a) Nein. Die Studie zeigt Zusammenhang, nicht Ursache. (b) Nein. Man sieht nur, was gesagt wird. (c) Ja, das ist die Aussage des Vortrags. (d) Nein. Der Index zählt nur, wie ausdrücklich Regeln genannt werden.

18. $F_1=2\cdot0{,}8\cdot0{,}9/(0{,}8+0{,}9)\approx0{,}847$. Für das Immer-Nein-Modell ist $\mathrm{TP}=0$, also Recall 0 und damit $F_1=0$. Die Trefferquote $1-p$ zählt die vielen richtigen Nein mit, der $F_1$-Wert nur die Ja-Fälle.

19. $\sqrt{0{,}95\cdot0{,}05/469}\approx0{,}0101$, das Intervall ist $95\,\%\pm2{,}0$ Prozentpunkte. Bei 50 Ja-Fällen ist die Standardabweichung $0{,}031$ und das Intervall $\pm6{,}0$ Prozentpunkte. Wenige Ja-Fälle bedeuten große Unsicherheit.

20. $p=3{,}5\,\%$: $0{,}03325/(0{,}03325+0{,}00103)\approx0{,}970$. $p=0{,}5\,\%$: $0{,}00475/(0{,}00475+0{,}00106)\approx0{,}82$. $p=0{,}1\,\%$: $0{,}00095/(0{,}00095+0{,}00107)\approx0{,}47$. Bei seltenen Ja-Fällen sinkt die Precision stark, auch wenn Recall und Untergrundrate gleich bleiben.

21. $\lambda=5{,}7/(5{,}7+0{,}19)\approx0{,}968$, gemessen $0{,}0026\cdot0{,}968\approx0{,}0025$. Bei Rauschvarianz $5{,}7$ ist $\lambda=0{,}5$ und man misst nur die Hälfte, $0{,}0013$.

22. (a) $\sum(x-\bar x)(y-\bar y)=24$ und $\sum(x-\bar x)^{2}=28$, Steigung $6/7\approx0{,}86$. (b) Mit Unternehmens-Effekt ist $\tilde x=-1,0,1$ und $\tilde y=0,0,0$, die Steigung ist $0$. Der Zusammenhang kam nur vom Unterschied zwischen den Unternehmen. Eine Steigung, die mit Unternehmens-Effekt bestehen bleibt, ist nicht durch feste Eigenschaften erklärbar.

23. $D=1+(8-1)\cdot0{,}4=3{,}8$, der Standardfehler wächst um $\sqrt{3{,}8}\approx1{,}95$, der $t$-Wert ist $5/1{,}95\approx2{,}6$.

24. $0{,}0026\cdot2{,}39\approx0{,}0062$, also etwa 0,62 Euro je 100 Euro Kapital je Standardabweichung. $N=400$: $t\approx0{,}05\cdot\sqrt{398}/\sqrt{0{,}9975}\approx1{,}0$, nicht signifikant. $N=10\,000$: $t\approx5{,}0$. Derselbe Zusammenhang wird mit mehr Daten „hochsignifikant“, seine Größe ändert sich nicht. Der Betrag von $t$ liefert Evidenz gegen die Nullhypothese und wächst mit $N$ (bei unabhängigen Beobachtungen), die Größe des Effekts sagt er nicht.

25. Eine Kursrendite misst die Erwartung der Anleger, eine operative Marge das realisierte Ergebnis. Die Folien zeigen höhere Bewertung ohne bessere Marge. Man bräuchte die Ergebnisse der Unternehmen in den Folgejahren (Gewinne, Investitionen, Ausfälle), um zu prüfen, ob die Erwartung eingetreten ist, und mehr Ereignisse als nur Corona.

<a id="chap-anhang"></a>

## 9 Anhang

### 9.1 Der Vortrag in einer Seite

1.  Ein Unternehmen kann sein Geld auf sechs Wegen einsetzen: Anlagen und Maschinen, Forschung, Übernahmen, Dividenden, Aktienrückkäufe, Schuldentilgung. Die Wahl heißt *Kapitalallokation*. Die Forschung kennt viele einzelne Entscheidungen, aber wenig über die *Regeln* dahinter (Prinzipien, Prioritäten, Pläne), das *Playbook*.

2.  Die Studie misst, wie *ausdrücklich* ein Unternehmen seine Regeln nennt, nicht, ob sie gut sind. Grundlage sind 202 589 Earnings Calls von 5 729 US-Unternehmen aus den Jahren 2002 bis 2021 (rund 1,5 Milliarden Wörter).

3.  Ein Sprachmodell beantwortet 67 Ja-Nein-Fragen (19 Prinzipien, 36 Prioritäten, 12 Pläne) in drei Schritten: zitieren, begründen, antworten. Nur das Management zählt, nur die Zukunft, im Zweifel Nein. Der *Capital Allocation Index* zählt die Ja-Antworten. Der Durchschnitt ist 3,4, er stieg von etwa 2,5 (2002) auf etwa 4,1 (2021).

4.  Das Modell stimmt in 99,7 % der Fälle mit Menschen überein. Weil nur 3,5 % der Antworten Ja sind, sagt diese Zahl wenig (ein Immer-Nein-Modell hat 96,5 %). Wichtiger sind Precision (97 %) und Recall (95 %).

5.  Vier Fragen, vier Ja: Unternehmen tun im Durchschnitt, was sie sagen (zum Beispiel $+1{,}4$ Euro Anlagen je 100 Euro Vermögen, eine Viertel-Übernahme mehr je Jahr). Sie verdienen mehr je investiertem Euro ($+0{,}80$ Euro je 100 Euro Kapital) und verlieren weniger bei Übernahmen ($-15\,\%$). Analysten sind sich einiger ($-8\,\%$) und genauer ($-16\,\%$), die Kursreaktion auf Überraschungen ist kleiner (9 bis 14 %). Im Corona-Einbruch verloren hart getroffene, ausdrückliche Unternehmen weniger, bei mäßiger statistischer Stärke.

6.  Die Ergebnisse sind Zusammenhänge, keine Ursachen. Dagegen helfen: Aussagen vor den Ergebnissen messen, Unternehmen mit gleichem Ausgangspunkt und dasselbe Unternehmen über die Zeit vergleichen, vier Zusatztests. Offen ist, ob die Kommunikation oder die Strategie wirkt. Eine Idee dafür sind Wechsel zu internen Nachfolgern von Chefs im Ruhestand.

7.  Die Ergebnisse sagen *nicht*, dass Regeln ein Unternehmen besser machen, dass die Regeln gut sind oder dass andere Unternehmen keine haben. Sie sagen, dass genannte Regeln Information enthalten, die Entscheidungen und Zahlen allein nicht erklären.

8.  Zum Mitnehmen: Genannte Regeln sind nützliche Information, Sprachmodelle können messen, was Texte sagen (mit Zitaten und Kontrolle von Hand), und Universitäten, Städte und Haushalte stehen vor derselben Wahl. Das Arbeitspapier soll im Januar 2027 erscheinen.

### 9.2 Folienübersicht: alle 36 Folien

Die Tabelle gleicht alle 36 Folien des Vortrags mit dem Skript ab. „Abbildung“ nennt die Nummer der Abbildung, wenn die Folie als Standbild abgedruckt ist. Die Folien ohne Abbildung sind im Text wiedergegeben, Tabellen als eigene Tabellen (Kapitel [5](#chap-statistik)). Der Vortrag war in fünf Teile gegliedert: Die Frage, Die Messung, Vier Antworten, Wie sicher sind wir, Mitnahme (Trennfolien 8, 21 und 31).

| **Nr.** | **Inhalt** | **Abschnitt** | **Abbildung** |
|:---|:---|:---|:---|
| 1 | Titel, Autorinnen und Autoren | Kap. [1](#chap-frage) | Text |
| 2 | Gedankenexperiment 100 000 Euro | Abschnitt 1.1 | Text |
| 3 | Sechs Wege, einen Euro zu verwenden | Abschnitt 1.2 | [1.1](#abb-sechs-verwendungen) |
| 4 | Zitat Buffett, Lücke der Forschung | Abschnitt 1.3 | Text |
| 5 | Einzelentscheidungen und Regelwerk | Abschnitt 1.4 | [1.2](#abb-rahmen) |
| 6 | Zwei Unternehmen | Abschnitt 1.5 | [1.3](#abb-zwei-firmen) |
| 7 | Vier Fragen | Abschnitt 1.5 | [1.4](#abb-vier-fragen) |
| 8 | Trennfolie Teil 2 | Kap. [2](#chap-messung) | Text |
| 9 | Der Earnings Call | Abschnitt 2.1 | [2.1](#abb-earnings-call) |
| 10 | Daten: 202 589 Calls, 1,5 Milliarden Wörter | Abschnitt 2.2 | Text |
| 11 | Stichwörter reichen nicht | Abschnitt 2.3 | [2.2](#abb-stichwoerter) |
| 12 | 67 Fragen | Abschnitt 2.4 | [2.3](#abb-fragen) |
| 13 | Regeln für das Modell | Abschnitt 2.5 | [2.4](#abb-regeln) |
| 14 | Beispiel: Rangfolge Übernahmen, Dividenden (Ja oder Nein) | Abschnitt 2.5 | Text |
| 15 | Antwort mit Zitaten | Abschnitt 2.5 | [2.5](#abb-beispiel) |
| 16 | Vergleich mit 13 400 Antworten von Hand | Abschnitt 2.6, Kap. [4](#chap-fehleranalyse) | Text, [4.1](#abb-konfusion) |
| 17 | Immer-Nein-Modell 96,5 %, Precision, Recall | Abschnitt 2.6 | [2.6](#abb-trefferquote) |
| 18 | Capital Allocation Index | Abschnitt 2.7 | [2.7](#abb-index) |
| 19 | Index über die Zeit | Abschnitt 2.7 | [2.8](#abb-verlauf) |
| 20 | Branchenmuster | Abschnitt 2.7 | [2.9](#abb-branchen) |
| 21 | Trennfolie Teil 3 | Kap. [3](#chap-antworten) | Text |
| 22 | Frage 1: Tun sie, was sie sagen? | Abschnitt 3.1 | [3.1](#abb-ergebnis-1) |
| 23 | Tabelle 2 der Arbeit | Abschnitt 3.1, Kap. [5](#chap-statistik) | [3.2](#abb-tabelle-2) |
| 24 | Frage 2: Geld besser einsetzen | Abschnitt 3.2 | [3.3](#abb-ergebnis-2) |
| 25 | Tabelle 4 der Arbeit | Abschnitt 3.2, Kap. [5](#chap-statistik) | Tabelle in Kap. [5](#chap-statistik) |
| 26 | Frage 3: Prognosen der Analysten | Abschnitt 3.3 | [3.4](#abb-analysten) |
| 27 | Tabelle 5 der Arbeit | Abschnitt 3.3, Kap. [5](#chap-statistik) | Tabelle in Kap. [5](#chap-statistik) |
| 28 | Kursreaktion auf Gewinnüberraschung | Abschnitt 3.3 | [3.5](#abb-kursreaktion) |
| 29 | Frage 4: Corona-Einbruch | Abschnitt 3.4 | [3.6](#abb-covid) |
| 30 | Zusammenfassung der vier Antworten | Abschnitt 3.5 | [3.7](#abb-zusammenfassung) |
| 31 | Trennfolie Teil 4 | Kap. [6](#chap-sicherheit) | Text |
| 32 | Dritter Faktor, drei Gegenmaßnahmen | Abschnitt [6.1](#sec-endogen) | [6.1](#abb-drittfaktor) |
| 33 | Vier andere Erklärungen und Tests | Abschnitt [6.3](#sec-tests) | [6.4](#abb-tests) |
| 34 | Was die Ergebnisse nicht und was sie sagen | Abschnitt [6.4](#sec-grenzen) | [6.5](#abb-grenzen) |
| 35 | Drei Dinge zum Mitnehmen | Abschnitt [7.1](#sec-mitnahme) | [7.1](#abb-mitnahme) |
| 36 | Schluss: zurück zu den zwei Unternehmen | Abschnitt [7.1](#sec-mitnahme) | Text |

### 9.3 Was berichtet, gedeutet, erläutert und offen ist

Die Tabelle ordnet die Aussagen in vier Klassen: **Berichtetes empirisches Ergebnis** heißt, die Autoren zeigen es mit Daten auf den Folien. Die Arbeit selbst ist noch nicht öffentlich und nicht begutachtet, die Ergebnisse sind vorläufig, und ich konnte sie nicht gegen die Arbeit prüfen. **Deutung** ist eine Interpretation der Autoren. **Eigene Erläuterung** stammt von mir (grüne Kästen). **Offen** ist, was nicht geklärt oder nicht gezeigt wurde, und was nur geplant ist.

| **Aussage** | **Klasse** | **Quelle, Bemerkung** |
|:---|:---|:---|
| Der Index zählt Ja-Antworten auf 67 Fragen | Berichtetes Verfahren | Folien 12 und 18; Arbeit nicht öffentlich |
| Das Modell stimmt in 99,7 % der Fälle mit Menschen überein, Precision 97 %, Recall 95 %, $\kappa=0{,}96$ | Berichtetes Ergebnis, kleine Stichprobe (469 Ja-Fälle) | Folien 16 und 17. In sich stimmig (Kap. [4](#chap-fehleranalyse)), Unsicherheit etwa $\pm2$ Prozentpunkte, ohne Auswertung je Frage |
| $F_1\approx0{,}96$, Konfusionsmatrix (aus gerundeten Angaben rekonstruiert), hypothetische Dämpfung durch Rauschen | Eigene Erläuterung | Kap. [4](#chap-fehleranalyse); nicht im Vortrag |
| Die Anonymisierung ändert die Ergebnisse nicht | Berichtet, Test nicht gesehen | Aussage des Referenten |
| Look-ahead und Kontamination sind „kein Problem“ | Einschätzung des Referenten, offen | vom Referenten als diskutierbar bezeichnet |
| Unternehmen tun im Durchschnitt, was sie ankündigen | Berichtetes empirisches Ergebnis (Zusammenhang) | Folien 22 und 23, Tabelle 2 |
| Mehr Gewinn je Euro (+0,80 je 100 Euro), $-15\,\%$ Abschreibungen | Berichtetes empirisches Ergebnis (Zusammenhang) | Folien 24 und 25, Tabellen 4 und 5 der Arbeit |
| $-8\,\%$ Uneinigkeit, $-16\,\%$ Prognosefehler | Berichtetes empirisches Ergebnis (Zusammenhang) | Folien 26 und 27, Tabelle 5; $t=-2{,}5$ bis $-4{,}5$ |
| Die Kursreaktion ist 9 bis 14 % kleiner | Berichtetes empirisches Ergebnis; Deutung der Autoren | Folie 28, Tabelle 6; „unsere Interpretation“ |
| Hart getroffene ausdrückliche Unternehmen verloren im Corona-Einbruch weniger | Berichtetes empirisches Ergebnis, mäßige Stärke; Marktwahrnehmung | Folie 29, ein Ereignis; operative Marge nicht besser |
| Bewertung etwa 5 % höher | Berichtetes empirisches Ergebnis, in einer Prüfung schwächer | nur Folie 30, im Vortrag nicht genannt |
| Die Zusatztests (nur Pläne, Länge, Chefs, Strategie-Merkmal) halten | Berichtet (Folie 33) | Tabellen der Arbeit nicht gesehen |
| Genannte Regeln enthalten Information, die Entscheidungen und Zahlen nicht erklären | Aussage der Autoren, Kernergebnis | Folie 34, Referent <span class="zeit">[Aufn. 51:11]</span> |
| Regeln machen Unternehmen besser | **nicht** gezeigt | Zusammenhang, keine Ursache (Folie 34) |
| Ob die Strategie oder die Kommunikation darüber wirkt | Offen | Idee mit Ruhestandswechseln, geplant und in Arbeit, keine Ergebnisse |
| Finanzkrise, Abweichung nach der Krise, Auswertung der Modellfehler je Frage | Offen, nicht gezeigt | Referent <span class="zeit">[Aufn. 42:28]</span>, <span class="zeit">[Aufn. 58:37]</span> |
| Arbeitspapier im Januar 2027, Konferenzen im ersten Halbjahr, Zeitschrift im zweiten | Plan, nicht verbindlich | <span class="zeit">[Aufn. 1:08:13]</span> |
| Der Nasdaq verlor „am 14. März“ etwa 9 % | Angabe des Referenten („I think“), vermutlich 12. März | Der 14. März 2020 war ein Samstag; $-9{,}4\,\%$ am 12. März nach Presseberichten |
| 69 oder 67 Fragen | Versprecher, geklärt | Referent korrigierte selbst auf 67 <span class="zeit">[Aufn. 22:20]</span> |
| „Ein Viertel mehr Übernahmen“, „zehn Übernahmen im Jahr“ | Widerspruch im Vortrag, nicht auflösbar | Folie 22 und Tabelle 2 stützen $+0{,}26$ je Jahr (Abschnitt [5.4](#sec-relevanz)) |
| „12 Fragen zur Forschung“ | Unklar | passt nicht zur Aufteilung der Fragen (Kap. [2](#chap-messung)) |

### 9.4 Glossar

Kapitalallokation  
Die Wahl, wie ein Unternehmen sein Geld auf die sechs Verwendungen aufteilt.

CapEx  
*Capital expenditure*, Ausgaben für Anlagen und Maschinen.

R&D  
*Research and development*, Forschung und Entwicklung.

M&A  
*Mergers and acquisitions*, Zusammenschlüsse und Übernahmen.

Dividende  
Teil des Gewinns, der je Aktie an die Aktionäre ausgezahlt wird.

Aktienrückkauf  
Das Unternehmen kauft eigene Aktien zurück (*buyback*).

Verschuldungsgrad  
Anteil der Schulden am Kapital (*leverage*).

Playbook, Regelwerk  
Regeln, die vorher festlegen, wie Geld verwendet wird: Prinzipien, Prioritäten, Pläne.

Earnings Call  
Öffentliche Telefonkonferenz, in der ein Unternehmen jedes Quartal seine Ergebnisse berichtet, mit einem Vortrag und einer Fragerunde.

Analyst  
Beobachtet Unternehmen für Banken oder Berater und sagt ihre Gewinne voraus.

Sprachmodell (LLM)  
Ein Programm, das Texte versteht und beantwortet. Hier ordnet es Sätze aus Calls ein.

Capital Allocation Index  
Anzahl der Ja-Antworten auf die 67 Fragen für ein Unternehmen.

Trefferquote  
Anteil aller Antworten, die richtig sind. Bei seltenen Ja irreführend.

Precision  
Anteil der Ja-Antworten des Modells, die auch Menschen mit Ja beantworten. $\mathrm{TP}/(\mathrm{TP}+\mathrm{FP})$.

Recall  
Anteil der Ja-Antworten der Menschen, die das Modell findet. $\mathrm{TP}/(\mathrm{TP}+\mathrm{FN})$.

Cohens $\kappa$  
Übereinstimmung zweier Bewerter über den Zufall hinaus; 1 ist vollständig, 0 entspricht Zufall.

Regression, Koeffizient  
Schätzt, wie sich ein Ergebnis bei einer Änderung einer erklärenden Größe im Mittel ändert, bei sonst gleichen Kontrollen.

$t$-Statistik  
Koeffizient geteilt durch den Standardfehler. Ein großer Betrag ist unter den Modellannahmen stärkere Evidenz gegen die Nullhypothese „wahrer Koeffizient null“. Er beweist weder die Richtigkeit des Modells noch eine Ursache.

Kontrollvariable  
Eine Größe, die konstant gehalten wird, damit man Gleiches mit Gleichem vergleicht.

Fixer Effekt  
Hält eine feste Eigenschaft heraus. „Branche mal Jahr“ vergleicht Unternehmen derselben Branche im selben Jahr, der Unternehmens-Effekt vergleicht ein Unternehmen mit sich selbst.

ROIC, ROA, ROE  
Renditen: Gewinn bezogen auf das investierte Kapital, das Gesamtvermögen beziehungsweise das Eigenkapital (übliche Definitionen, in den Folien nicht ausformuliert).

Gewinnüberraschung  
Unterschied zwischen dem gemeldeten Gewinn je Aktie und der Erwartung der Analysten.

Prognosefehler, Uneinigkeit  
Abstand der mittleren Prognose vom wahren Gewinn, beziehungsweise Streuung der Prognosen untereinander.

Operative Marge  
Anteil des Betriebsgewinns am Umsatz.

Endogenität  
Eine erklärende Größe $X$ hängt mit dem Fehlerterm der Regression zusammen, $\mathrm{Cov}(X,\varepsilon)\ne0$, zum Beispiel durch einen ausgelassenen gemeinsamen Einfluss, Rückwirkung oder Messfehler. Die Schätzung ist dann verzerrt, Ursache und Wirkung sind nicht trennbar. Dass jemand $X$ selbst wählt, reicht allein nicht.

Exogen  
Von außen kommend, vom Unternehmen nicht beeinflusst (zum Beispiel der Corona-Einbruch).

Differenz-in-Differenzen  
Vergleich zweier Gruppen vor und nach einem Ereignis.

Archivstudie  
Studie, die vorhandene Daten und Texte auswertet, ohne selbst ein Experiment zu machen.

### 9.5 Quellenverzeichnis

- Folien des Vortrags: Gerrit Köchling, Peter Limbach, Roni Michaely, Daniel Neukirchen und Corinna Hesse, *Corporate Capital Allocation Playbooks*. Wissenschaftsforum der TU Ilmenau, 16. Dezember 2026. Als Arbeitspapier (*working paper*, 2026) angegeben und bei der Erstellung nicht öffentlich. Alle Zahlen und Tabellen stammen aus den Folien.

- Tonaufnahme und automatisches Transkript des Vortrags (16. Dezember 2026) sowie die automatisch erzeugte Zusammenfassung und Mindmap. Fehleranfällig, nur zum Nachvollziehen des Ablaufs und der Zeitstempel genutzt, nicht als wissenschaftliche Quelle. Unklare Stellen (Zahl der Fragen, Datum des Kurssturzes, Übernahmen, Validierung, Fragerunde) habe ich mit einer eigenen, lokal erzeugten automatischen Spracherkennung der Tonaufnahme gegengehört. Aufnahme und Transkripte gehören nicht ins Repository und liegen nur lokal.

- Die ursprünglichen Präsentationsdateien des Referenten lagen mir nicht vor. Alle 36 Folien lagen vollständig als aus dem Video extrahierte Standbilder vor (zusammengefasst als PDF, Auflösung etwa $620\times350$ Pixel je Folie), und alle Zahlen und Tabellen stammen aus diesen Standbildern. Tabellen habe ich vergrößert gelesen und die Zahlen durch Gegenrechnen auf Stimmigkeit geprüft (Abschnitt [2.6](#sec-validierung), Kapitel [5](#chap-statistik)). Sollte der Referent die ursprünglichen Präsentationsdateien zur Verfügung stellen, haben sie Vorrang.

- Auf den Folien zitiert und von mir *nur als Quellenangabe der Folie* übernommen: Buffett (1994) für das Zitat zur Kapitalallokation; Jha, Qian, Weber und Yang (2026) zu Plänen als Prädiktor; Li, Liu, Mai und Zhang (2021) zur Betroffenheit durch Corona.

- Oliver Kim und Robert E. Verrecchia (1991): *Trading volume and price reactions to public announcements*. Journal of Accounting Research 29(2), Seiten 302 bis 321. Die Folie 28 beruft sich auf diese Theorie. Bibliografische Angaben geprüft, die Arbeit selbst nicht gelesen.

- Fahlenbrach, Rageth und Stulz (2021): *How valuable is financial flexibility when revenue stops? Evidence from the COVID-19 crisis*. Review of Financial Studies 34(11), Seiten 5474 bis 5521, DOI 10.1093/rfs/hhaa134. Die Folie 29 nennt diese Arbeit für den Zeitraum des Börsenabsturzes. Bibliografische Angaben geprüft, die Arbeit selbst nicht gelesen.

- Presseberichte zum Börsenverlauf im März 2020 (Dow Jones $-10\,\%$ und Nasdaq $-9{,}4\,\%$ am 12. März, Nasdaq $-12{,}3\,\%$ am 16. März), unter anderem TechCrunch vom 12. März 2020 (<https://techcrunch.com/2020/03/12/stocks-dive-on-dows-worst-day-since-1987-tech-crashes-and-bitcoin-is-no-haven>) und Axios vom 16. März 2020 (<https://www.axios.com/2020/03/16/coronavirus-stock-market-halted-again>).

<a id="chap-uebersicht"></a>

## 10 Übersicht der Hervorhebungen

Dieses Kapitel fasst zusammen, was der Referent im Vortrag selbst hervorhob. Es gab Folien, keine Tafel und keine Prüfungshinweise. Eine eigene Mitschrift lag nicht vor, deshalb gibt es keine Hervorhebungen aus einer Mitschrift (Herkunft M). Alle Hervorhebungen stammen vom Referenten (Herkunft D, mit Zeitstempel der Aufnahme und Folie). Die automatisch erzeugte Zusammenfassung zählt nicht als Hervorhebung.

| **Inhalt** | **Formel** | **Herkunft** | **Kapitel** |
|:---|:---|:---|:---|
| Dreistufiges Vorgehen des Modells: Textstellen zitieren, nur daraus begründen, mit Ja oder Nein antworten. Jedes Ja kommt mit einem Zitat | keine | D, <span class="zeit">[Aufn. 25:23]</span>, Folie 15 | Abschnitt [2.5](#sec-modell) |
| Die Gesamttrefferquote von 99,7 % ist irreführend, ein Immer-Nein-Modell hat 96,5 %. Deshalb Precision (97 %) und Recall (95 %) | $\mathrm{TP}/(\mathrm{TP}+\mathrm{FP})$ und $\mathrm{TP}/(\mathrm{TP}+\mathrm{FN})$ (Ergänzung, nicht aus dem Vortrag) | D, <span class="zeit">[Aufn. 23:08]</span> bis <span class="zeit">[Aufn. 23:36]</span>, Folie 17 | Abschnitt [2.6](#sec-validierung) |
| Kontrolle für Chef und Aufsichtsgremium in der Analysten-Tabelle | keine | D, <span class="zeit">[Aufn. 37:41]</span>, Folie 27 | Abschnitt [3.3.1](#sec-analysten) |
| Das Entscheidende: trennen, ob die Strategie oder die Kommunikation darüber wirkt | keine | D, <span class="zeit">[Aufn. 45:08]</span> bis <span class="zeit">[Aufn. 45:27]</span> | Abschnitt [6.1](#sec-endogen) |
| Was die Ergebnisse nicht sagen (kein Beweis für Wirkung, keine Aussage über gute Regeln, keine Aussage über Unternehmen ohne genannte Regeln) und was sie sagen | keine | D, <span class="zeit">[Aufn. 50:25]</span> bis <span class="zeit">[Aufn. 51:21]</span>, Folie 34 | Abschnitt [6.4](#sec-grenzen) |
| Drei Dinge zum Mitnehmen: genannte Regeln sind nützliche Information, Sprachmodelle können messen, was Texte sagen, andere stehen vor derselben Wahl | keine | D, <span class="zeit">[Aufn. 51:25]</span> bis <span class="zeit">[Aufn. 52:54]</span>, Folie 35 | Abschnitt [7.1](#sec-mitnahme) |

<a id="chap-weitere-uebungen"></a>

## 11 Weitere Übungen, Selbsttests, Wissensfragen und Rechenbeispiele

Dieses Kapitel sammelt eigene Aufgaben, Selbsttests, Wissensfragen und Rechenbeispiele zum Stoff der Stunde. Sie stammen nicht vom Dozenten und sind keine Aufgaben aus bewerteten Übungsblättern. Alle Zahlenwerte sind nachgerechnet. Die Kästen haben dieselben Farben wie im übrigen Text, die cyanfarbenen sind Selbsttests, die grünen Rechenbeispiele und Musterantworten.

### 11.1 Aufgaben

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

#### Lösungen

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

### 11.2 Selbsttests mit Musterantworten

**Die 67 Fragen**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Nenne die sechs Verwendungen und unterscheide Entscheidung und Regel.
>
> 2.  Warum reicht Wörterzählen nicht? Nenne drei Gründe.
>
> 3.  Wie setzen sich die 67 Fragen zusammen, und wie läuft die Antwort des Modells ab?
>
> **Muster:** (1) Anlagen, Forschung, Übernahmen, Dividenden, Aktienrückkäufe, Schulden tilgen. Entscheidung: was getan wurde. Regel: was künftig unter welchen Umständen getan wird. (2) Gleiche Wörter bei entgegengesetzter Bedeutung, Vergangenheit statt Plan, Analysten statt Management. (3) $19+36+12$. Zitieren, begründen nur aus den Zitaten, Ja oder Nein, im Zweifel Nein.

**Look-ahead und Kontamination**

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

**Statistische Signifikanz und wirtschaftliche Relevanz**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was bedeutet $\beta$ in der Regression, und was die $t$-Statistik?
>
> 2.  Warum ist der Test mit Unternehmens-Effekt strenger?
>
> 3.  Warum kann ein großer $t$-Wert zu einem kleinen Effekt gehören?
>
> **Muster:** (1) Änderung des Ergebnisses je Indexpunkt bei sonst gleichen Kontrollen. $t=\hat\beta/\mathrm{SE}$, Verhältnis von Signal zu Rauschen, großer Betrag heißt stärkere Evidenz gegen „wahrer Wert null“. (2) Feste Eigenschaften des Unternehmens fallen heraus, nur die Änderung innerhalb des Unternehmens zählt. (3) Bei unabhängigen Beobachtungen gilt $\mathrm{SE}\propto1/\sqrt{N}$: Bei sehr vielen Beobachtungen ist das Rauschen klein, auch ein winziger Effekt hebt sich ab. Die Größe sagt $\hat\beta$, der Betrag von $t$ nur, wie gut sich der Koeffizient mit null verträgt.

**Krise: Marktbewertung gegen tatsächliche Leistung**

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

**Wie sicher ist das?**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist Endogenität? Nenne ein Beispiel.
>
> 2.  Warum helfen Ruhestandswechsel zu internen Nachfolgern?
>
> 3.  Was sagen die Ergebnisse *nicht*?
>
> **Muster:** (1) Die erklärende Größe hängt mit dem Fehlerterm zusammen, $\mathrm{Cov}(X,\varepsilon)\ne0$, zum Beispiel weil ein dritter Faktor beides erklärt (gutes Management macht klare Regeln und gute Leistung). Selbstwahl allein genügt nicht. (2) Die Strategie ändert sich dann vermutlich wenig, die Kommunikation schon. Das ist eine Annahme und kein Beweis. Parallele Trends allein isolieren die Wirkung der Kommunikation nicht, es braucht zusätzlich, dass der Wechsel nur über die Kommunikation wirkt. (3) Kein Beweis, dass Regeln wirken, keine Aussage über gute Regeln, keine Aussage über Unternehmen ohne genannte Regeln.

### 11.3 Rechenbeispiele und weitere Ergänzungen

**Regressionen lesen**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Aus Tabelle 2 (Folie 23)
> Koeffizient $0{,}0136$, $t=17{,}54$, also $\mathrm{SE}=0{,}0136/17{,}54=0{,}00078$ bei $N=42\,672$. Die Bedeutung: 1,36 Euro mehr Ausgaben je 100 Euro Vermögen. Das ist auf dem 1-Prozent-Niveau deutlich, weil $t\gg2{,}58$.

### 11.4 Weitere Abbildungen

**Die Konfusionsmatrix**

<figure>

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/zusatz-01.svg" alt="Konfusionsmatrix der Validierung, rekonstruiert aus den Folien 16 und 17 (eigene Zeichnung, auf ganze Zahlen gerundet)." loading="lazy" />

<figcaption>

Abbildung 11.1: Konfusionsmatrix der Validierung, rekonstruiert aus den Folien 16 und 17 (eigene Zeichnung, auf ganze Zahlen gerundet).

</figcaption>

</figure>

**Wie sicher ist das?**

<figure>

<img src="/abbildungen/wissenschaftsforum/2026-12-16-capital-allocation-playbooks/zusatz-02.svg" alt="Differenz-in-Differenzen mit erfundenen Zahlen (eigene Zeichnung). Die graue Linie zeigt, was ohne das Ereignis passiert wäre. Der Effekt ist der Abst" loading="lazy" />

<figcaption>

Abbildung 11.2: Differenz-in-Differenzen mit erfundenen Zahlen (eigene Zeichnung). Die graue Linie zeigt, was ohne das Ereignis passiert wäre. Der Effekt ist der Abstand der Behandlungsgruppe von dieser Linie nach dem Ereignis.

</figcaption>

</figure>

### 11.5 Wissensfragen mit Antworten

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
