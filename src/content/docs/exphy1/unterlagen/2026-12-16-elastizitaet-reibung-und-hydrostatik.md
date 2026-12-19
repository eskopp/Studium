---
title: "Vorlesung 16.12.2026: Elastizität, Reibung und Hydrostatik"
description: "Torsion und Biegung, elastische Hysterese und Härte, die drei Arten der Reibung und ruhende Flüssigkeiten bis zum Weinheber, dazu ein Exkurs zu den wiederholten Kreiselversuchen."
weight: 3
datum: 2026-12-16
---

- **Thema:** Elastizität, Reibung und Hydrostatik
- **Fach:** Experimentalphysik 1
- **Vorlesung vom:** 16. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

*Zum Nacharbeiten, für Studierende der Technischen Physik*

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.


## Zusammenfassung

Das Skript arbeitet die Vorlesung vom 16. Dezember 2026 nach. Sie setzte das Kapitel über Festkörper fort und begann die Hydrostatik. Nach einem kurzen Rückblick auf den Kreisel behandelte sie die Torsion eines Drahtes mit dem Richtmoment, die Biegung eines Balkens mit der neutralen Faser, die elastische Hysterese, die Härte, die drei Arten der Reibung zwischen festen Körpern und danach die ruhenden Flüssigkeiten: das Rotationsparaboloid, den statischen Druck, die hydraulische Presse, den Schweredruck und seine Anwendungen bis zum Weinheber. Vor der Vorlesung wurden außerdem die Versuche zum Kreisel wiederholt, die am Vortag nicht geklappt hatten (Kapitel [1.3](#chap-exkurs)). Das Skript folgt dem Gang der Vorlesung, ergänzt die Tafelrechnungen Zeile für Zeile und rechnet alle Formeln nach. Wo die Tafel oder die Aufnahme unklar ist, steht das im Text.

## Hinweise zur Benutzung

Die Vorlesung „Experimentalphysik 1“ hält Prof. Kröger. Wo im Skript „der Dozent“ steht, ist er gemeint.

**Woher stammen die Aussagen?** Jede Aussage gehört zu einer von mehreren Sorten, die man am Aussehen erkennt:

- **Normaler Text** gibt den Inhalt der Vorlesung wieder. Wo möglich, steht dahinter ein Zeitstempel <span class="zeit">[Aufn. 1:05:12]</span> auf der Tonaufnahme.

- **Grüne Kästen** sind eigene Ergänzungen: Standardwissen, Herleitungen und eigene Rechnungen. Sie standen nicht in der Vorlesung. Alle Formeln und Zahlen sind nachgerechnet.

- **Orange Kästen** („Noch nicht sicher“) enthalten Aussagen, die ich nicht belegen kann, oder Stellen, an denen die Aufnahme nicht zu verstehen war.

- **Blaue Kästen** enthalten Merksätze und eigene Lernempfehlungen. Rote Kästen warnen vor typischen Fehlern.

**Violette Kästen** mit dem Titel „Besonders wichtig“ enthalten Inhalte, die der Dozent oder meine Mitschrift ausdrücklich hervorgehoben haben. Unter jedem Kasten steht, *von wem* die Hervorhebung stammt:

- **Dozent:** ein roter Rahmen auf der Folie, eine Unterstreichung oder ein Rahmen an der Tafel oder eine ausdrückliche Aussage in der Aufnahme.

- **Eigene Mitschrift:** Rahmen, Markierung oder Randnotiz in meiner handschriftlichen Mitschrift. Das ist meine eigene Gewichtung und keine Aussage des Dozenten.

Eigene Lernempfehlungen stehen *nicht* in einem violetten Kasten, sondern in einem blauen Merkkasten mit dem Vermerk „eigene Empfehlung“. Eine Übersicht aller Hervorhebungen steht in Kapitel [9](#chap-uebersicht). Ein Prüfungshinweis wurde in dieser Stunde nicht gegeben.

**Zeitangaben.** Die Aufnahme begann um 13:02 Uhr, die Vorlesung selbst ist erst ab dem Zeitstempel <span class="zeit">[Aufn. 0:00:05]</span> zu hören. Ein Stempel <span class="zeit">[Aufn. 1:05:12]</span> bedeutet 1 Stunde 5 Minuten 12 Sekunden nach Beginn. Zwischen <span class="zeit">[Aufn. 0:43:28]</span> und <span class="zeit">[Aufn. 0:47:06]</span> fehlt ein Stück der Aufnahme, der Dozent führte den Versuch zur Haftreibung vor. Der Exkurs vor der Vorlesung wurde getrennt aufgenommen und hat eigene Zeitstempel (Beginn 12:53 Uhr).

**Schreibweise.** Vektoren stehen fett ($\boldsymbol{L}$, $\boldsymbol{M}$). Der Krümmungsradius des gebogenen Balkens heißt hier $R_\mathrm{K}$ (auf der Folie $r$), damit er nicht mit dem Drahtradius $R$ und der Dichte $\rho$ verwechselt wird. Die Kraft auf eine Fläche, die senkrecht steht, heißt Druck $p$, tangential Schubspannung $\tau$.

**Abweichungen von der Folie und der Tafel.** Einzelne Aussagen an der Tafel und im Transkript sind nicht korrekt oder unklar (Abschnitt [10.1](#sec-fehlerliste)). Das Skript korrigiert nichts stillschweigend.

**Quellen.** Das Quellenverzeichnis am Ende nennt Folien, Fotos, Mitschrift und Aufnahme. Zwei Quellen sind fehleranfällig: das automatische Transkript (es verwechselt viele Fachwörter, zum Beispiel „Kreisel“ und „Kreis“, „Schermodul“ und „Schermobil“) und die automatisch erzeugte Zusammenfassung. Zahlen und Formeln habe ich nur übernommen, wenn sie mit Folie, Tafelfoto oder eigener Rechnung übereinstimmen. Die Zusammenfassung zählt nicht als Hervorhebung.

<a id="chap-rueckblick"></a>

## 1 Rückblick und Exkurs zum Kreisel

### 1.1 Rückblick auf die letzte Stunde

Der Dozent begann mit einer Zusammenfassung der letzten Stunde <span class="zeit">[Aufn. 0:00:05]</span>. Er nannte noch einmal die Stabilität freier Drehachsen, die sich mit den Eulerschen Gleichungen zeigen lässt: Eine Drehung um die Achse des kleinsten und um die des größten Trägheitsmoments ist stabil, die um die mittlere nicht <span class="zeit">[Aufn. 0:00:35]</span>. Dazu kamen der kardanisch aufgehängte Kreisel <span class="zeit">[Aufn. 0:01:03]</span> und der *Kreisel unter Zwang*. Den Namen hatte er am Vortag nicht erklärt: Der Zwang besteht darin, dass man dem Kreisel von außen eine Änderung der Richtung des Drehimpulses aufzwingt und ihm so die Präzessionsbewegung aufprägt <span class="zeit">[Aufn. 0:01:24]</span>. Der gefesselte Kreisel funktioniert als Kreiselkompass.

Danach folgte der Beginn von Kapitel 6: Der Festkörper wird als Ansammlung von Massenpunkten betrachtet, die durch Federn verbunden sind. Das Hookesche Gesetz kennt man in zwei Formen <span class="zeit">[Aufn. 0:02:06]</span>: für die Dehnung mit der Zugspannung $\sigma=E\varepsilon$ (Kraft senkrecht zur Fläche) und für die Scherung mit $\tau=G\alpha$, bei der die Kraft *tangential* an der Fläche angreift <span class="zeit">[Aufn. 0:02:46]</span>.

<a id="sec-praezession"></a>

### 1.2 Eine Klarstellung zur Präzession

Zu einer Folie vom Vortag hatte es eine Frage gegeben, wie die Präzession zustande kommt <span class="zeit">[Aufn. 0:03:05]</span>. Der Dozent erklärte es noch einmal mit einer Seitenansicht und einer Aufsicht <span class="zeit">[Aufn. 0:03:24]</span>:

- Das Rad hängt an einem Seil, die Achse zeigt etwas zur Seite. Das Gewicht $\boldsymbol{G}$ greift im Schwerpunkt am Kraftarm $\boldsymbol{r}$ an und erzeugt das Drehmoment $\boldsymbol{M}=\boldsymbol{r}\times\boldsymbol{G}$ <span class="zeit">[Aufn. 0:04:22]</span>. Nach der Rechte-Hand-Regel zeigt es in die Tafel hinein und will die Achse nach unten kippen <span class="zeit">[Aufn. 0:04:47]</span>.

- Weil sich das Rad dreht, gibt es zusätzlich den Drehimpuls $\boldsymbol{L}$ <span class="zeit">[Aufn. 0:05:21]</span>. Von oben gesehen steht das Drehmoment *senkrecht* auf $\boldsymbol{L}$ <span class="zeit">[Aufn. 0:05:50]</span>.

- Wegen $\boldsymbol{M}=\dot{\boldsymbol{L}}$, also $\boldsymbol{M}\,\mathrm{d}t=\mathrm{d}\boldsymbol{L}$, ist die Änderung $\mathrm{d}\boldsymbol{L}$ *parallel* zu $\boldsymbol{M}$. Der Dozent betonte, dass $\mathrm{d}\boldsymbol{L}$ senkrecht auf $\boldsymbol{L}$ steht und dass es hier immer wieder Verwechslungen gibt <span class="zeit">[Aufn. 0:06:36]</span>: Es geht um die *Änderung* des Drehimpulses, nicht um $\boldsymbol{L}$ selbst.

Meine Mitschrift hält das so fest: $\mathrm{d}\boldsymbol{L}\parallel\boldsymbol{M}$ mit der Randnotiz „Danke Prof. Kröger“ (Abbildung [2.2](#abb-tafel-torsion) zeigt links unten die Tafel dazu). Damit ist die falsche Aussage „$\boldsymbol{M}\parallel\boldsymbol{L}$“ aus der Vorlesung vom 15. Dezember geklärt.

> [!ACHTUNG] Vorsicht
> **$\boldsymbol{M}\perp\boldsymbol{L}$, aber $\mathrm{d}\boldsymbol{L}\parallel\boldsymbol{M}$.** Das Drehmoment steht senkrecht auf dem Drehimpuls. Es verändert deshalb nicht den Betrag von $\boldsymbol{L}$, sondern dreht ihn. Die Präzessionsfrequenz folgt daraus: $\omega_P=M/(L\sin\theta)$ mit dem Winkel $\theta$ zwischen $\boldsymbol{L}$ und der Präzessionsachse (Senkrechte). Für eine waagerechte Achse ($\theta=90^\circ$) ist $\omega_P=M/L$, bei geneigter Achse kommt der Faktor $1/\sin\theta$ dazu (Skript zum 15. Dezember, Kapitel zum schweren Kreisel).

<a id="chap-exkurs"></a>

### 1.3 Exkurs: die Kreiselversuche, die am Vortag nicht klappten

Vor der Vorlesung, ab etwa 12:53 Uhr, zeigte ein Praktikant noch einmal die Experimente, die in der Vorlesung am Dienstag nicht funktioniert hatten. Es gibt dazu eine eigene kurze Aufnahme (7:40 Minuten), ein Foto (Abbildung [1.1](#abb-magnetkreisel)) und die automatische Zusammenfassung. Das Transkript ist hier sehr lückenhaft, ich gebe nur wieder, was klar zu verstehen war.

**Aufbau dieses Abschnitts.** Zuerst steht, was im Exkurs gesagt und gezeigt wurde (normaler Text, mit Zeitstempel). Fachliche Einordnungen und Korrekturen stehen in grünen Kästen und stammen von mir, nicht aus der Vorlesung.

**Kardanisch gelagerter Kreisel.** Der laufende Kreisel ist in Rahmen gelagert, die Drehungen in jede Richtung erlauben, während der Schwerpunkt gestützt bleibt <span class="zeit">[Aufn. 0:00:05]</span>. Dreht man den Rahmen, bleibt die Kreisebene erhalten: Der Drehimpuls bleibt erhalten <span class="zeit">[Aufn. 0:00:19]</span>. Der Vorführende sprach vom „kräftefreien“ Kreisel und vom „schweren“ Kreisel <span class="zeit">[Aufn. 0:00:37]</span>. Ein im Schwerpunkt unterstützter Kreisel ist im Gleichgewicht. Schraubt man ein zusätzliches Gewicht an, sodass er nicht mehr im Gleichgewicht ist, wird er zum schweren Kreisel <span class="zeit">[Aufn. 0:01:02]</span>. „Schwer“ bedeutet nur, dass er nicht im Schwerpunkt unterstützt wird <span class="zeit">[Aufn. 0:00:45]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **„Kräftefrei“ fachlich genauer: drehmomentfrei.** Entscheidend für die Kreiselbewegung ist nicht, ob Kräfte wirken, sondern ob ein *Drehmoment* bezüglich des Unterstützungspunktes wirkt. Der im Schwerpunkt gelagerte Kreisel ist *drehmomentfrei*: Die Lagerkraft hebt die Gewichtskraft auf und greift im Schwerpunkt an, das Gewicht liefert kein Drehmoment, und der Drehimpuls $\boldsymbol{L}$ bleibt nach Betrag und Richtung konstant. „Kräftefreier Kreisel“ ist der historische Name für diesen Fall. Wörtlich genommen ist der Kreisel nicht kräftefrei, denn Gewicht und Lagerkraft wirken, sie heben sich nur auf. Beim schweren Kreisel erzeugt die Gewichtskraft im Abstand $\boldsymbol{r}$ vom Unterstützungspunkt das Drehmoment $\boldsymbol{M}=\boldsymbol{r}\times m\boldsymbol{g}$, das senkrecht auf $\boldsymbol{L}$ steht und die Achse präzedieren lässt, mit $\omega_P=M/(L\sin\theta)$ ($\theta$ Winkel zwischen $\boldsymbol{L}$ und der Senkrechten; für eine waagerechte Achse $\omega_P=M/L$), gültig für $\omega_P\ll\omega$.

**Gyroskop mit Gegengewicht.** Das Gyroskop ist historisch ein Kreisel an einer starren Achse, im Schwerpunkt unterstützt, mit verschiebbarem Gegengewicht <span class="zeit">[Aufn. 0:01:28]</span>. Mit ausgeglichenem Gewicht passiert beim Aufziehen nichts. Verschiebt man das Gewicht, wirkt ein Drehmoment, und der Kreisel präzediert <span class="zeit">[Aufn. 0:02:01]</span>. Das macht jeder Kreisel, auf den ein Drehmoment wirkt. Als technische Anwendung nannte der Vorführende die Stabilisierung der Richtung der Kanonen bei Panzern <span class="zeit">[Aufn. 0:02:20]</span>.

**Magnetisch schwebender Kreisel.** Der Vorführende sagte <span class="zeit">[Aufn. 0:02:47]</span>: Im Magnetfeld der Magnete sei der schwebende Kreisel ein *labiles* Gleichgewicht, er könne nach allen Richtungen herunterkippen, es sei ein Potenzial ohne Minimum, eher ein Sattel. In dem Moment, in dem er rotiert, werde daraus ein stabiles Gleichgewicht, weil zeitlich immer wieder die labilen Richtungen durch stabile abgelöst werden <span class="zeit">[Aufn. 0:03:07]</span>. Gezeigt wurde der Kreisel auf seiner Basis (Abbildung [1.1](#abb-magnetkreisel)).

<figure id="abb-magnetkreisel">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/exkurs_magnetkreisel.jpg" alt="Der magnetisch schwebende Kreisel auf seiner Basis mit durchsichtiger Kuppel, wie er beim Exkurs gezeigt wurde. Das Gerät kann ich nicht genauer benen" style="width:50%" loading="lazy" />

<figcaption>

Abbildung 1.1: Der magnetisch schwebende Kreisel auf seiner Basis mit durchsichtiger Kuppel, wie er beim Exkurs gezeigt wurde. Das Gerät kann ich nicht genauer benennen. *Eigene Aufnahme, 12:59 Uhr.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wie ein magnetisch schwebender Kreisel (Levitron-Prinzip) stabil wird** (eigene fachliche Einordnung, nicht aus der Vorlesung). Dieser Absatz gilt für einen Kreisel mit eingebautem Permanentmagneten, der über einem Basismagneten schwebt, wie beim Spielzeug „Levitron“. Ob das gezeigte Gerät genau so arbeitet, weiß ich nicht.
>
> - **Kräfte und Moment.** Auf den Kreiselmagneten mit dem magnetischen Moment $\boldsymbol{m}$ wirken die magnetische Kraft $\boldsymbol{F}_\mathrm{m}=\nabla(\boldsymbol{m}\cdot\boldsymbol{B})$, die Gewichtskraft $m_\mathrm{K}\boldsymbol{g}$ und das magnetische Drehmoment $\boldsymbol{\tau}=\boldsymbol{m}\times\boldsymbol{B}$. Beim Schweben hält $\boldsymbol{F}_\mathrm{m}$ das Gewicht. Das Drehmoment will den Dipol zu einer energetisch *günstigeren* Ausrichtung drehen, nämlich parallel zum Feld. Für das Schweben ist genau diese Ausrichtung ungünstig: Dann zieht der Basismagnet den Kreisel an (oder kippt ihn um), statt ihn abzustoßen. Der Kreisel muss deshalb entgegen dem Feld ausgerichtet bleiben, und das leistet sein Drehimpuls.
>
> - **Earnshaw.** Ein ruhendes Magnetsystem mit fest ausgerichtetem Dipol kann nicht in allen Raumrichtungen stabil sein (Satz von Earnshaw). Das ist das „labile Gleichgewicht“ des Vorführenden.
>
> - **Gyroskopische Stabilisierung.** Der Drehimpuls $\boldsymbol{L}$ des Kreisels widersteht dem Kippmoment: Statt umzukippen, *präzediert* die Achse um die Feldrichtung. Ist die Rotation schnell genug, folgt die Achse dem Magnetfeld *adiabatisch*, das heißt, sie bleibt (im Mittel) entgegen dem Feld ausgerichtet, und der Kreisel erfährt eine über die Präzession gemittelte, *stabilisierende* Kraft. So entsteht ein Gleichgewicht in allen drei Raumrichtungen (M. V. Berry, Proc. R. Soc. A 452, 1207 (1996)).
>
> - **Nur ein Fenster funktioniert.** Die Stabilität gibt es nur in einem begrenzten Bereich der Drehfrequenz und bei passender Masse: Dreht der Kreisel zu langsam, kippt er um oder fällt zur Basis. Dreht er zu schnell, kann die Achse dem Feld nicht mehr adiabatisch folgen, und die Stabilität geht verloren. Mit der Zeit bremst die Reibung die Drehung ab, und der Kreisel fällt bei Unterschreiten der unteren Grenze. Eine allgemeine Aussage „schneller ist besser“ stimmt also nicht.
>
> **Unterschied zum rotierenden mechanischen Sattel.** Der Vorführende verglich den Kreisel mit einem Sattelpotenzial, das zeitlich gewechselt wird. Das ist eine andere Art von Stabilisierung. Beim Levitron stabilisiert der *Eigendrehimpuls des Körpers* (gyroskopisch, adiabatisch). Beim rotierenden Sattel oder bei der Paul-Falle ändert sich das *äußere Potenzial* periodisch in der Zeit, der Körper selbst hat keinen stabilisierenden Eigendrehimpuls (parametrische, dynamische Stabilisierung). Die Wortwahl des Vorführenden („zeitlich immer wieder die labilen durch stabile abgelöst“) trifft den zweiten Fall, nicht den Levitron.

**Mechanisches Sattelpotenzial.** Das Prinzip lässt sich mit Kugeln auf einer drehenden Sattelfläche zeigen: In einem Sattelpotenzial können die Kugeln in einer Richtung wegrollen und in der anderen nicht. Dreht man die Fläche, liegen die Kugeln in der Mitte, weil das Potenzial sich zeitlich ändert und gehalten wird <span class="zeit">[Aufn. 0:05:34]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wann stabilisiert ein rotierender Sattel?** (eigene Einordnung). Ein Potenzial $V=\tfrac12k(x^2-y^2)$ hat im Ursprung einen Sattelpunkt. Dreht man den Sattel mit der Frequenz $\Omega$, kann ein Teilchen im Mittel gebunden sein. Das gilt aber *nicht* für jede ausreichend schnelle Drehung: Die Bewegungsgleichungen führen auf eine Mathieu-ähnliche Gleichung, die nur für *bestimmte Bereiche* der Parameter (das Verhältnis aus Drehfrequenz und Eigenfrequenz, die Stärke der Potenzialmodulation) stabile Lösungen hat und dazwischen instabile. Eine einfache Näherung mit einem gemittelten Zusatzpotenzial (Pseudopotenzial) gilt nur im Grenzfall schneller Drehung und schwacher Modulation. Siehe zum Beispiel W. Rueckner et al., Am. J. Phys. 63, 186 (1995), für das mechanische Modell der Paul-Falle. Ob die Kugeln im Hörsaal in einem solchen Bereich lagen, wurde nicht gesagt.

**Schwebende Lautsprecher.** Der Vorführende sagte, schwebende Lautsprecher funktionierten genauso: Man müsse dort nicht den Magneten drehen, sondern unter dem starren Lautsprecher mit dem Magneten liegen Spulen, die das Magnetfeld erzeugen <span class="zeit">[Aufn. 0:05:13]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Schwebende Lautsprecher und ähnliche Geräte arbeiten üblicherweise mit einer *aktiven elektromagnetischen Regelung*: Ein Sensor misst die Lage des schwebenden Körpers, eine Regelschaltung steuert den Strom in den Spulen so, dass die Kraft die Lage ständig nachführt. Das umgeht den Satz von Earnshaw durch Rückkopplung. Das ist eine andere Physik als die *passive* gyroskopische Stabilisierung des Levitrons (kein Sensor, kein Regelkreis, nur Drehimpuls und Magnetfeld). „Genauso“ stimmt daher nur im Sinn von „ein statisch labiles Gleichgewicht wird stabilisiert“, nicht im Mechanismus.

**Ausblick: Paul-Falle.** Elektrisch gibt es so etwas auch, und dafür gab es einen Nobelpreis: die Paul-Falle, in der ein elektrisches Wechselfeld ein Sattelpotenzial erzeugt, in dem ein geladenes Teilchen in der Mitte stabil gehalten wird <span class="zeit">[Aufn. 0:06:18]</span>. Der Vorführende beschrieb sie mit zwei Ringen, „zwischen dem mittleren Ring und dem äußeren Ring“ <span class="zeit">[Aufn. 0:06:26]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Paul-Falle genauer.** In der klassischen dreidimensionalen Paul-Falle sitzt eine *Ringelektrode* (Querschnitt hyperbolisch) in der Mitte zwischen *zwei Endkappenelektroden* (oben und unten, ebenfalls hyperbolisch geformt). Zwischen Ringelektrode und Endkappen liegt eine Wechselspannung (Radiofrequenz), gegebenenfalls mit einer Gleichspannung. Das erzeugt ein Quadrupolfeld, das in einem Moment in radialer Richtung fokussiert und in axialer defokussiert und im nächsten umgekehrt. Weil es keine statische Konfiguration gibt, die in allen Richtungen bindet (Earnshaw), erreicht man die Bindung *dynamisch*: Die Bewegungsgleichungen sind Mathieu-Gleichungen mit den Parametern $a$ (Gleichspannung) und $q$ (Wechselspannung). Stabil ist die Bewegung nur in begrenzten Bereichen der $a$-$q$-Ebene (Stabilitätsdiagramm), im Grenzfall schneller Wechselspannung beschreibt ein gemitteltes Pseudopotenzial die langsame (säkulare) Bewegung. Nobelpreis für Physik 1989: eine Hälfte an Norman F. Ramsey, die andere Hälfte gemeinsam an Hans G. Dehmelt und Wolfgang Paul „für die Entwicklung der Ionenfallentechnik“. Die Aussage des Dozenten „dafür gab es einen Nobelpreis“ stimmt damit, die Geometrie „zwei Ringe“ habe ich in diesem Kasten richtiggestellt (genau konnte ich die Beschreibung im Transkript nicht verstehen).

**Ausblick: Laserpinzette.** Die Laserpinzette hält kleine Teilchen im Intensitätsmaximum eines Laserstrahls <span class="zeit">[Aufn. 0:06:49]</span>. Der Vorführende sagte, mit zwei gekreuzten Laserstrahlen könne man kleine Tröpfchen in der Mitte fixieren und mit drei Strahlen in alle drei Raumrichtungen <span class="zeit">[Aufn. 0:07:03]</span>. Beides sei „nichts anderes als das Schaffen eines stabilen Gleichgewichts aus labilen Zuständen“ <span class="zeit">[Aufn. 0:07:16]</span>. Die Einzelheiten kommen später in der Vorlesung <span class="zeit">[Aufn. 0:07:25]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Laserpinzette genauer.** Ein *einzelner* stark fokussierter Laserstrahl (Objektiv mit großer numerischer Apertur) reicht für einen *dreidimensionalen* Einschluss eines kleinen, durchsichtigen Teilchens mit höherem Brechungsindex als die Umgebung (A. Ashkin et al., Opt. Lett. 11, 288 (1986)). Man unterscheidet zwei Kräfte: Die *Gradientenkraft* zieht das Teilchen zum Ort der größten Intensität, also in den Fokus, und wirkt in allen drei Richtungen rückstellend. Die *Streukraft* schiebt das Teilchen in Strahlrichtung. Bei starker Fokussierung gleicht die axiale Komponente der Gradientenkraft die Streukraft (und das Gewicht) aus, das Gleichgewicht liegt etwas hinter dem Fokus. Es ist ein statisches, stabiles Minimum der effektiven Energie, kein dynamisch stabilisierter Sattel, und die Intensität ändert sich im Prinzip nicht periodisch. Die Beschreibung mit zwei gekreuzten und drei Strahlen passt zu älteren und anderen Anordnungen (zum Beispiel gegenläufige Strahlen), ist aber für den Einschluss nicht nötig. Nobelpreis für Physik 2018: eine Hälfte an Arthur Ashkin „für optische Pinzetten und ihre Anwendung auf biologische Systeme“.

> [!UNSICHER] Noch nicht sicher
> Wer im Transkript spricht, ist nicht erkennbar. Den Satz über die Panzer und die Details zum Magnetkreisel (Typ, Drehzahl) habe ich nicht belegen können. Ob der gezeigte Kreisel ein Levitron-Typ ist, ist offen. Das Transkript zu <span class="zeit">[Aufn. 0:03:33]</span> bis <span class="zeit">[Aufn. 0:05:06]</span> (die Vorführung selbst) enthält fast keinen Text.

<a id="chap-torsion"></a>

## 2 Scherung: die Torsion eines Drahtes

### 2.1 Von der Scherung zur Torsion

Nach dem Rückblick ging der Dozent zu einem Beispiel für die Scherung über: die **Torsion eines Drahtes** <span class="zeit">[Aufn. 0:07:21]</span>. Man kennt sie von der Drehschwingung mit dem Torsionsdraht, die schon einmal vorkam. Die Frage lautet: Kann man aus Materialeigenschaften etwas über das dort eingeführte *Richtmoment* lernen <span class="zeit">[Aufn. 0:07:43]</span>? Mechanisch ist die Torsion eines Drahtes nichts anderes als eine Scherung <span class="zeit">[Aufn. 0:07:52]</span>.

<figure id="abb-folie-torsion">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_09_torsion_draht.jpg" alt="Folie 9: Torsion eines Drahtes der Länge und des Radius . Ein herausgegriffenes Flächenstück (rot) wird um den Scherwinkel verschoben, der Bogen gehör" style="width:62%" loading="lazy" />

<figcaption>

Abbildung 2.1: Folie 9: Torsion eines Drahtes der Länge $L$ und des Radius $R$. Ein herausgegriffenes Flächenstück (rot) wird um den Scherwinkel $\alpha$ verschoben, der Bogen $b$ gehört zum Verdrehwinkel $\varphi$. Die Kraft $\boldsymbol{F}$ greift tangential an. *Folie des Dozenten.*

</figcaption>

</figure>

### 2.2 Der Scherwinkel und die Spannung

Man schneidet sich aus dem Draht einen dünnen Hohlzylinder mit dem Radius $r$ und der Dicke $\mathrm{d}r$ heraus. Wird das Drahtende um den Winkel $\varphi$ verdreht, so wandert ein Punkt auf dem Zylinder um den Bogen $b=r\varphi$. Der Scherwinkel $\alpha$ hängt mit der Länge $L$ zusammen <span class="zeit">[Aufn. 0:08:48]</span>:

$$
\alpha\approx\frac{b}{L}=\frac{r\varphi}{L}\qquad\Bigl(\frac{r\varphi}{L}\ll1\Bigr).
$$

Eingesetzt in das Hookesche Gesetz der Scherung $\tau=G\alpha$ mit dem Schermodul $G$ ergibt das <span class="zeit">[Aufn. 0:09:33]</span>

$$
\tau=G\,\frac{r\varphi}{L}.
$$

### 2.3 Die Kraft auf einen Kreisring und das Drehmoment

Die für diese Scherung nötige Kraft greift tangential an und wirkt zunächst nur auf ein *infinitesimales* Flächenstück, noch nicht auf den ganzen Draht <span class="zeit">[Aufn. 0:10:15]</span>. Die Fläche des Kreisrings ist $\mathrm{d}A=2\pi r\,\mathrm{d}r$ (Umfang mal Dicke) <span class="zeit">[Aufn. 0:11:14]</span>. Aus der Definition $\tau=\mathrm{d}F/\mathrm{d}A$ folgt

$$
\mathrm{d}F=\tau\,\mathrm{d}A=\tau\,2\pi r\,\mathrm{d}r=G\,\frac{2\pi r^{2}\varphi}{L}\,\mathrm{d}r .
$$

Das zugehörige Drehmoment um die Drahtachse ist Kraft mal Hebelarm $r$ <span class="zeit">[Aufn. 0:12:29]</span>:

$$
\mathrm{d}M=r\,\mathrm{d}F=G\,\frac{2\pi r^{3}\varphi}{L}\,\mathrm{d}r .
$$

Alle Kreisringe werden aufsummiert. Die Konstanten kommen vor das Integral, es bleibt ein einfaches Polynom <span class="zeit">[Aufn. 0:13:09]</span>:

$$
M=G\,\frac{2\pi\varphi}{L}\int_{0}^{R}r^{3}\,\mathrm{d}r=G\,\frac{\pi\varphi}{2L}\,R^{4}.
$$

<figure id="abb-tafel-torsion">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/tafel_torsion_draht.jpg" alt="Tafel zur Torsion eines Drahtes: mit , die Kraft auf den Zylindermantel und darunter (links unten) die Tafel zur Präzession aus dem Rückblick. Eigene " style="width:85%" loading="lazy" />

<figcaption>

Abbildung 2.2: Tafel zur Torsion eines Drahtes: $\tau=G\alpha$ mit $\alpha=r\varphi/L$, die Kraft $\mathrm{d}F=\tau\,\mathrm{d}A=\tau\,2\pi r\,\mathrm{d}r$ auf den Zylindermantel und darunter (links unten) die Tafel zur Präzession aus dem Rückblick. *Eigene Aufnahme, 13:14 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Drehmoment und Richtmoment beim Torsionsdraht**
>
> $$
> M=G\,\frac{\pi\varphi}{2L}\,R^{4},\qquad D_r=\frac{\pi}{2}\,G\,\frac{R^{4}}{L}.
> $$
>
> Dabei ist $M$ das Drehmoment, das den Draht um den Winkel $\varphi$ verdrillt, $G$ der Schermodul, $R$ der Drahtradius, $L$ die Länge und $D_r$ das Richtmoment. Die Näherung gilt im elastischen Bereich (Hookesches Gesetz der Scherung) für einen vollen kreisförmigen Querschnitt und eine *kleine Scherverformung* $R\varphi/L\ll1$ (am Rand ist sie am größten). Entscheidend ist also nicht ein kleiner Gesamtwinkel $\varphi$, sondern die kleine Verschiebung der Mantelpunkte im Verhältnis zur Länge: Ein langer, dünner Draht darf um viele Grad verdrillt werden, ein kurzer dicker nicht. Einheiten: $[M]=\mathrm{N\,m}$, $[D_r]=\mathrm{N\,m}$ (pro Radiant, $\varphi$ ist dimensionslos), $[G]=\mathrm{N/m^2}$.
>
> **Herkunft der Hervorhebung:** Dozent: Unterstreichung des Ergebnisses $M=G\frac{\pi\varphi}{2L}R^4$ an der Tafel (Abbildung [2.2](#abb-tafel-torsion) und Tafelfoto der Rechnung); der Dozent zitierte das „Richtmoment“ ausdrücklich als Begriff <span class="zeit">[Aufn. 0:15:55]</span>. Eigene Mitschrift: das Ergebnis ist unterstrichen, „Richtmoment“ steht in Anführungszeichen.

### 2.4 Das Richtmoment

Verdrillt man den Draht, baut er ein *Gegendrehmoment* auf, bis eine Gleichgewichtslage erreicht ist <span class="zeit">[Aufn. 0:13:59]</span>. Die Verformung des Festkörpers erzeugt ein *rückstellendes* Gegenmoment $\tilde M=-D_r\varphi$ (das Minuszeichen heißt: es wirkt der Verdrehung entgegen). Im Gleichgewicht hebt es das äußere Moment $M$ auf, $\tilde M=-M$ <span class="zeit">[Aufn. 0:15:00]</span>

$$
\tilde M=-D_r\,\varphi=-M\quad\Longleftrightarrow\quad D_r=\frac{\pi}{2}\,G\,\frac{R^{4}}{L}.
$$

Das Material (über $G$) und die Geometrie ($R$ und $L$) legen also das Richtmoment fest <span class="zeit">[Aufn. 0:16:08]</span>. Zum Abschluss erinnerte der Dozent an die Drehschwingung am Torsionsdraht mit der Periode <span class="zeit">[Aufn. 0:16:44]</span>

$$
T=2\pi\sqrt{\frac{I}{D_r}},
$$

wobei $I$ das Trägheitsmoment des schwingenden Körpers ist. Mit der Rechnung wird der Zusammenhang zwischen dem Material und der Schwingungsdauer hergestellt.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Stahldraht
> Ein Stahldraht ($G=80\,\mathrm{GPa}$, Näherungswert) mit $R=0{,}5\,\mathrm{mm}$ und $L=1\,\mathrm{m}$ hat $D_r=\tfrac{\pi}{2}\cdot80\cdot10^{9}\cdot(0{,}5\cdot10^{-3})^{4}/1\,\mathrm{N\,m/rad}=7{,}85\cdot10^{-3}\,\mathrm{N\,m/rad}$. Ein Drehmoment von $0{,}01\,\mathrm{N\,m}$ verdrillt ihn um $\varphi=M/D_r=1{,}27\,\mathrm{rad}$ (etwa $73^\circ$; die Scherverformung am Rand ist dabei $R\varphi/L=6{,}4\cdot10^{-4}\ll1$, die Näherung ist erfüllt). Trägt er einen Körper mit $I=10^{-5}\,\mathrm{kg\,m^2}$, schwingt er mit $T=2\pi\sqrt{I/D_r}=0{,}22\,\mathrm{s}$. Weil $D_r\propto R^{4}$ gilt, macht eine Verdopplung des Radius den Draht $16$-mal steifer.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Kontrolle der Herleitung.** Man kann das Ergebnis mit sympy nachrechnen: $\int_0^R G\,2\pi\varphi\,r^3/L\,\mathrm{d}r=\pi G\varphi R^4/(2L)$. Die Dimensionen stimmen: $[G]=\mathrm{N/m^2}$, also $[G R^4/L]=\mathrm{N\,m}$. Für einen *Hohlzylinder* mit Innenradius $R_i$ und Außenradius $R_a$ geht das Integral von $R_i$ bis $R_a$, es ergibt sich $D_r=\tfrac{\pi}{2}G(R_a^4-R_i^4)/L$ (eigene Rechnung, nicht aus der Vorlesung).

> [!MERKE] Merke (eigene Empfehlung)
> Merke die Struktur der Herleitung: erst eine kleine Fläche (Kreisring), dann die Kraft $\mathrm{d}F$, dann das Drehmoment $\mathrm{d}M=r\,\mathrm{d}F$, zum Schluss das Integral. Dasselbe Verfahren trägt auch die Biegung (Kapitel [3](#chap-biegung)).

> [!UNSICHER] Noch nicht sicher
> Der Dozent sprach im Transkript von „Schermobil“ und „Scherbimmel“. Gemeint sind Schermodul und Scherwinkel, wie die Folie zeigt. In der Tafelrechnung steht $\tilde M=-D_r\varphi=-M$ ohne Betragsstriche. Das Vorzeichen bezieht sich auf die Richtung des Gegenmoments.

<a id="chap-biegung"></a>

## 3 Biegung eines Balkens

### 3.1 Die Fragestellung

Als nächste Verformung nannte der Dozent die Biegung, die vor allem in den Ingenieurwissenschaften eine Rolle spielt <span class="zeit">[Aufn. 0:17:20]</span>. Man befestigt einen Stab (Balken) an einem Ende und lässt am anderen Ende eine Kraft $\boldsymbol{F}_0$ wirken <span class="zeit">[Aufn. 0:17:45]</span>. Dass sich der Stab biegt, überrascht nicht. Die Fragen sind: Wie weit biegt er sich, kann man das vorhersagen, und wann und wo bricht er <span class="zeit">[Aufn. 0:18:06]</span>? Dafür betrachtet man einen Balken mit rechteckigem Querschnitt $b\cdot d$ (Breite $b$, Höhe $d$) und der Länge $L$ <span class="zeit">[Aufn. 0:18:21]</span>.

<figure id="abb-folie-balken">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_10_biegung_balken.jpg" alt="Folie 10: Ein Balken (Querschnitt ) ist bei eingespannt, am Ende wirkt die Kraft . Die gestrichelte Linie ist die neutrale Faser. Folie des Dozenten." style="width:60%" loading="lazy" />

<figcaption>

Abbildung 3.1: Folie 10: Ein Balken (Querschnitt $b\cdot d$) ist bei $x=0$ eingespannt, am Ende $x=L$ wirkt die Kraft $\boldsymbol{F}_0$. Die gestrichelte Linie ist die neutrale Faser. *Folie des Dozenten.*

</figcaption>

</figure>

### 3.2 Die neutrale Faser

Bei der Biegung wird der Balken auf der *oberen* Seite gedehnt und auf der *unteren* Seite gestaucht <span class="zeit">[Aufn. 0:19:04]</span>. Dazwischen liegt die **neutrale Faser**: Sie behält ihre ursprüngliche Länge und erleidet keine Dehnung <span class="zeit">[Aufn. 0:19:25]</span>. Der Balken liegt zwischen $z=+d/2$ und $z=-d/2$, die neutrale Faser bei $z=0$ <span class="zeit">[Aufn. 0:18:42]</span>.

<figure id="abb-folie-faser">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_11_neutrale_faser.jpg" alt="Folie 11: Zur Definition der neutralen Faser. Die gekrümmten Kanten werden durch Kreisbögen mit dem Krümmungsradius ersetzt (im Skript ). Obere Kante " style="width:70%" loading="lazy" />

<figcaption>

Abbildung 3.2: Folie 11: Zur Definition der neutralen Faser. Die gekrümmten Kanten werden durch Kreisbögen mit dem Krümmungsradius $r$ ersetzt (im Skript $R_\mathrm{K}$). Obere Kante $(r+d/2)\varphi$, untere $(r-d/2)\varphi$, neutrale Faser $\ell=r\varphi$. *Folie des Dozenten.*

</figcaption>

</figure>

Der Balken wehrt sich gegen die Verformung wie eine gespannte oder gestauchte Feder: Je stärker man ihn verformt, desto größer wird die rückstellende Kraft <span class="zeit">[Aufn. 0:19:52]</span>. Es baut sich ein Gegenmoment auf, das schließlich die äußere Kraft ausgleicht <span class="zeit">[Aufn. 0:20:07]</span>.

### 3.3 Dehnung und Zugspannung im Abstand $z$

Die Länge der neutralen Faser ist $\ell=R_\mathrm{K}\varphi$ mit dem Krümmungsradius $R_\mathrm{K}$ und dem Bogenwinkel $\varphi$. Die obere Kante hat die Länge $(R_\mathrm{K}+d/2)\varphi$, die untere $(R_\mathrm{K}-d/2)\varphi$ <span class="zeit">[Aufn. 0:20:24]</span>. Eine Schicht im Abstand $z$ über der neutralen Faser wird deshalb um

$$
\Delta\ell(z)=z\,\varphi=z\,\frac{\ell}{R_\mathrm{K}}
$$

gedehnt <span class="zeit">[Aufn. 0:21:52]</span>. Aus dem Hookeschen Gesetz folgt die dazu erforderliche Zugspannung <span class="zeit">[Aufn. 0:22:40]</span>:

$$
\sigma=E\,\frac{\Delta\ell}{\ell}=E\,\frac{z}{R_\mathrm{K}}.
$$

Unterhalb der neutralen Faser wird der Balken gestaucht. Dort ist $z<0$, also $\sigma=Ez/R_\mathrm{K}=-E|z|/R_\mathrm{K}$ negativ (Stauchung). Als positiv gezählter Druck gilt

$$
p=-\sigma=+E\,\frac{|z|}{R_\mathrm{K}}\ \ (>0)
$$

<span class="zeit">[Aufn. 0:23:17]</span>.

<a id="ref-vorzeichen-folie12"></a>

> [!ACHTUNG] Vorsicht
> **Vorzeichen auf Folie 12 und an der Tafel.** Folie 12 und die Tafel schreiben $p=-\sigma=-E|z|/r$ mit einem zusätzlichen Minuszeichen vor dem Betrag. Das ist ein Vorzeichenfehler: Wegen $\sigma=-E|z|/R_\mathrm{K}<0$ unterhalb der neutralen Faser ist $p=-\sigma=+E|z|/R_\mathrm{K}>0$. Die Dozentenaussage „es braucht einen Druck“ stimmt, nur das Vorzeichen des Ausdrucks ist verrutscht. Die Folie selbst ist unverändert im Bild gezeigt.

### 3.4 Kraft und Drehmoment einer Schicht

Man schneidet eine rechteckige Schicht der Breite $b$, der Höhe $\mathrm{d}z$ im Abstand $z$ von der neutralen Faser heraus (Abbildung [3.3](#abb-tafel-biegung)). Auf sie wirkt senkrecht zur Fläche die Kraft <span class="zeit">[Aufn. 0:26:03]</span>

$$
\mathrm{d}F=\sigma\,b\,\mathrm{d}z=\frac{bE}{R_\mathrm{K}}\,z\,\mathrm{d}z,
$$

denn $b\,\mathrm{d}z$ ist das Flächenstück $\mathrm{d}A$ <span class="zeit">[Aufn. 0:26:35]</span>. Diese Kraft erzeugt ein Drehmoment um die $y$-Achse (die Achse, um die gebogen wird). Der Hebelarm ist $z$ <span class="zeit">[Aufn. 0:27:41]</span>:

$$
\mathrm{d}M_y=z\,\mathrm{d}F=\frac{bE}{R_\mathrm{K}}\,z^{2}\,\mathrm{d}z .
$$

<figure id="abb-tafel-biegung">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/tafel_biegung_dehnung.jpg" alt="Tafel zur Biegung: , erforderliche Zugspannung , unterhalb der neutralen Faser (so steht es an der Tafel, mit dem Vorzeichenfehler, siehe Abschnitt 3.3) und di" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 3.3: Tafel zur Biegung: $\Delta\ell(z)=z\varphi=z\ell/r$, erforderliche Zugspannung $\sigma=E\,\Delta\ell/\ell=E\,z/r$, unterhalb der neutralen Faser (so steht es an der Tafel, mit dem Vorzeichenfehler, siehe [Vorzeichen auf Folie 12](#ref-vorzeichen-folie12) in Abschnitt 3.3) $p=-\sigma=-E|z|/r$ und die Kraft auf die rechteckige Schicht. *Eigene Aufnahme, 13:30 Uhr.*

</figcaption>

</figure>

Das gesamte Drehmoment ergibt sich durch Integration über den Querschnitt von $z=-d/2$ bis $z=+d/2$. Wieder bleibt ein einfaches Polynom <span class="zeit">[Aufn. 0:29:02]</span>:

$$
M_y=\frac{bE}{R_\mathrm{K}}\int_{-d/2}^{d/2}z^{2}\,\mathrm{d}z=\frac{E\,b\,d^{3}}{12\,R_\mathrm{K}}.
$$

<figure id="abb-tafel-biegung2">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/tafel_biegung_drehmoment.jpg" alt="Tafel: und das Ergebnis . Rechts die Gleichgewichtsbedingung an der Stelle des Balkens. Eigene Aufnahme, 13:34 Uhr." style="width:85%" loading="lazy" />

<figcaption>

Abbildung 3.4: Tafel: $\mathrm{d}M_y=z\,\mathrm{d}F=\frac{bE}{r}z^2\mathrm{d}z$ und das Ergebnis $M_y=\frac{Ebd^3}{12r}$. Rechts die Gleichgewichtsbedingung an der Stelle $x$ des Balkens. *Eigene Aufnahme, 13:34 Uhr.*

</figcaption>

</figure>

### 3.5 Das Gleichgewicht und die größte Krümmung

Der Körper antwortet mit einem Gegenmoment, bis sich ein Gleichgewicht einstellt, hoffentlich bevor der Balken bricht (die Vorhersage der Bruchstelle gilt nur für den idealen homogenen Balken, siehe den Kasten „[Die Biegung ist am Einspannpunkt am größten](#ref-biegung-einspannpunkt)“) <span class="zeit">[Aufn. 0:29:46]</span>. Das innere Moment $Ebd^{3}/(12R_\mathrm{K})$ muss dem äußeren Moment der Kraft $\boldsymbol{F}_0$ am Hebelarm $L-x$ entsprechen <span class="zeit">[Aufn. 0:30:29]</span>. Die Tafel schreibt mit einem Minuszeichen. Es gehört zur vorzeichenbehafteten Krümmung: Zählt man die Durchbiegung $y$ nach oben und biegt sich der Balken nach unten, ist $y''=-1/R_\mathrm{K}<0$. Mit dieser Konvention lautet die Tafelgleichung

$$
\frac{E\,b\,d^{3}}{12\,R_\mathrm{K}}=-(L-x)\,F_0\quad\Longleftrightarrow\quad\frac{1}{R_\mathrm{K}}=-\frac{12\,F_0}{E\,b\,d^{3}}\,(L-x).
$$

Die Krümmung ist am **Einspannpunkt $x=0$** am größten <span class="zeit">[Aufn. 0:31:42]</span>: Dort ist der Hebelarm $L-x=L$ am längsten. Für den Betrag gilt $1/R_\mathrm{K}=12F_0(L-x)/(Ebd^3)$. Im Skript steht $R_\mathrm{K}>0$ für den Betrag des Krümmungsradius, $\sigma>0$ für Zug und $p>0$ für Druck. Die Vorzeichen des Drehmoments und der Krümmung hängen von der Wahl der Achsen ab, die Beträge nicht.

<a id="ref-biegung-einspannpunkt"></a>

> [!WICHTIG] Besonders wichtig
> **Die Biegung ist am Einspannpunkt am größten.** Dort ist das Moment der äußeren Kraft maximal, deshalb auch die Krümmung $1/R_\mathrm{K}\propto(L-x)$, die Dehnung der Randfaser $\varepsilon=d/(2R_\mathrm{K})$ und damit, *für den idealisierten homogenen Balken ohne lokale Materialfehler, Kerben oder Eigenspannungen*, auch die größte Randspannung. Dort setzt der Bruch zuerst an. Im realen Bauteil kann ein Fehler an anderer Stelle früher versagen.
>
> **Herkunft der Hervorhebung:** Dozent: Die Tafel hält als Ergebnis fest „maximale Krümmung $1/r$ liegt an $x=0$“ (Tafelfoto), der Dozent erklärte es mit dem größten Hebelarm <span class="zeit">[Aufn. 0:31:42]</span>. Das Transkript ordnet den ersten Satz einem anderen Sprecher zu, der Sinn ist durch die Tafel gesichert. Auf der Folie 10 ist der Balken mit der Einspannung und der Kraft gezeichnet (roter Rahmen um die Zeichnung). Eigene Mitschrift: keine Markierung zur Biegung außer dem Verweis auf Folie 10 und 11.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Durchbiegung und Randspannung** (eigene Rechnung, nicht aus der Vorlesung). Zählt man die Durchbiegung $y(x)$ nach unten (in Richtung der Kraft), ist für kleine Durchbiegungen die Krümmung $1/R_\mathrm{K}\approx y''(x)>0$. Mit $y(0)=0$ und $y'(0)=0$ (eingespannt) folgt aus $y''=12F_0(L-x)/(Ebd^3)$ durch zweimaliges Integrieren
>
> $$
> y(x)=\frac{F_0}{E\,b\,d^{3}}\bigl(6Lx^{2}-2x^{3}\bigr),\qquad y(L)=\frac{4\,F_0\,L^{3}}{E\,b\,d^{3}}.
> $$
>
> Beispiel: Ein Stahllineal ($E=210\,\mathrm{GPa}$) mit $L=0{,}3\,\mathrm{m}$, $b=25\,\mathrm{mm}$, $d=1\,\mathrm{mm}$ biegt sich unter $F_0=1\,\mathrm{N}$ am Ende um $y(L)=2{,}06\,\mathrm{cm}$. Wegen $d^{3}$ im Nenner ist ein dünnes Lineal sehr viel weicher als ein dickes: Verdoppelt man die Dicke, biegt es sich nur noch ein Achtel so stark. Die größte Zugspannung sitzt an der Oberseite bei $x=0$: $\sigma_{\max}=E\,\tfrac{d}{2R_\mathrm{K}}=6F_0L/(bd^2)$. *Gültigkeit:* kleine Durchbiegung $|y'|\ll1$, linear-elastisches Material, dünner Balken ($d\ll L$), die Kraft wirkt am freien Ende senkrecht zur Balkenachse.

> [!ACHTUNG] Vorsicht
> **$d^{3}$, nicht $d$.** Die Steifigkeit des Balkens wächst mit der *dritten* Potenz der Höhe, weil die Randfasern den größten Hebelarm haben und am stärksten gedehnt werden. Ein hochkant gestelltes Brett trägt deshalb viel mehr als ein flach liegendes.

> [!UNSICHER] Noch nicht sicher
> Zwischen <span class="zeit">[Aufn. 0:24:09]</span> und <span class="zeit">[Aufn. 0:25:58]</span> beschreibt der Dozent die Skizze des Balkenstücks (Koordinaten $x$, $y$, $z$). Das Transkript ist dort verstümmelt. Die Vertauschung „Y und X“ bei <span class="zeit">[Aufn. 0:27:09]</span> bezieht sich auf die Achsenbezeichnung: Die Biegung erfolgt um die $y$-Achse, die Kraft wirkt entlang $z$. Der Satz um <span class="zeit">[Aufn. 0:32:29]</span> („It’s the risk, where“) ist unverständlich und nicht übernommen.

<a id="chap-hysterese"></a>

## 4 Elastische Hysterese und Härte

### 4.1 Die Spannungs-Dehnungs-Kurve

Der Dozent erinnerte an die Auftragung von $\sigma$ gegen $\varepsilon$ <span class="zeit">[Aufn. 0:32:42]</span>. Im *linearen*, proportionalen Bereich gibt es nur elastische Verformung: Man bleibt beim Be- und Entlasten auf derselben Kurve <span class="zeit">[Aufn. 0:32:55]</span>. Verlässt man diesen Bereich und verformt *plastisch*, knickt die Kurve ab. Nimmt man dann die äußere Zugspannung wieder zurück, läuft man nicht auf der ursprünglichen Kurve zurück, sondern auf einer dazu versetzten <span class="zeit">[Aufn. 0:33:20]</span>. Man muss eine bestimmte Zugspannung oder Längenänderung aufbringen, damit die Spannung aus dem Festkörper wieder herauskommt <span class="zeit">[Aufn. 0:33:32]</span>. Dasselbe gilt für Druck, von D über C zu B <span class="zeit">[Aufn. 0:33:44]</span>. Das ist die **elastische Hysterese** <span class="zeit">[Aufn. 0:34:09]</span>.

<figure id="abb-folie-hysterese">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_15_hysterese.jpg" alt="Folie 15: Mechanische Hysteresekurve, gegen . A und C sind die Umkehrpunkte. Nach meiner Lesart der Pfeile läuft die Belastung von C nach A auf dem ob" style="width:55%" loading="lazy" />

<figcaption>

Abbildung 4.1: Folie 15: Mechanische Hysteresekurve, $\sigma$ gegen $\varepsilon$. A und C sind die Umkehrpunkte. Nach meiner Lesart der Pfeile läuft die Belastung von C nach A auf dem oberen Ast (über D, wo $\sigma=0$ bei negativem $\varepsilon$) und die Entlastung von A nach C auf dem unteren Ast (über B, wo $\sigma=0$ bei bleibender positiver Dehnung). Die Schleife wird im Uhrzeigersinn durchlaufen und schließt eine Fläche ein. Die zweite Achse zeigt $p=-\sigma$. *Folie des Dozenten.*

</figcaption>

</figure>

### 4.2 Arbeit zur Dehnung und die Fläche unter der Kurve

Die Arbeit zur Dehnung eines Körpers um $\Delta L$ ist Kraft mal Weg <span class="zeit">[Aufn. 0:34:59]</span>. Mit der Zugkraft $F=\sigma A_0$ und $\mathrm{d}L=L_0\,\mathrm{d}\varepsilon$ (Definition der Dehnung) wird daraus <span class="zeit">[Aufn. 0:35:16]</span>. Hier sind $\sigma=F/A_0$ die *technische* Spannung (Kraft durch den Ausgangsquerschnitt $A_0$) und $\varepsilon=\Delta L/L_0$ die technische Dehnung (bezogen auf die Ausgangslänge $L_0$). Dann ist das *Ausgangsvolumen* $V_0=A_0L_0$ die richtige Bezugsgröße. Bei großen Dehnungen unterscheiden sich wahre und technische Größen, das Skript bleibt bei den technischen. Die Tafel schreibt $A$, $L$ und $V$ ohne Index:

$$
W=\int_{0}^{\Delta L}F\,\mathrm{d}L=\int_{0}^{\Delta L}\sigma A_0\,\mathrm{d}L=\int_{0}^{\varepsilon}\sigma\,\underbrace{A_0L_0}_{=V_0}\,\mathrm{d}\varepsilon=V_0\int_{0}^{\varepsilon}\sigma\,\mathrm{d}\varepsilon
  \quad\Rightarrow\quad\frac{W}{V_0}=\int_{0}^{\varepsilon}\sigma\,\mathrm{d}\varepsilon .
$$

$A_0L_0=V_0$ ist das Ausgangsvolumen des Körpers (die Tafel schreibt $V$) <span class="zeit">[Aufn. 0:35:42]</span>. Das Integral ist die *Fläche unter der $\sigma$-Kurve* entlang der $\varepsilon$-Achse <span class="zeit">[Aufn. 0:36:03]</span>. Gilt das Hookesche Gesetz $\sigma=E\varepsilon$, so ist <span class="zeit">[Aufn. 0:36:45]</span>

$$
\frac{W}{V_0}=\int_{0}^{\varepsilon}E\varepsilon'\,\mathrm{d}\varepsilon'=\frac12\,E\,\varepsilon^{2}.
$$

<figure id="abb-tafel-hysterese">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/tafel_hysterese.jpg" alt="Tafel zur elastischen Hysterese: Arbeit zur Dehnung eines Körpers um , und für das Hookesche Gesetz . Eigene Aufnahme, 13:39 Uhr." style="width:85%" loading="lazy" />

<figcaption>

Abbildung 4.2: Tafel zur elastischen Hysterese: Arbeit zur Dehnung eines Körpers um $\Delta L$, $W/V=\int\sigma\,\mathrm{d}\varepsilon$ und für das Hookesche Gesetz $W/V=\frac 12E\varepsilon^2$. *Eigene Aufnahme, 13:39 Uhr.*

</figcaption>

</figure>

Außerhalb des linearen Bereichs ist $\int_{0}^{\varepsilon_A}\sigma\,\mathrm{d}\varepsilon$ die Arbeit je Volumen, um den Körper auszudehnen. Bei Wegnahme der Spannung gewinnt man nur $\int_{\varepsilon_B}^{\varepsilon_A}\sigma\,\mathrm{d}\varepsilon$ zurück (Folie 16). Die Differenz ist die **Fläche der Hystereseschleife**: Die Arbeit, die bei einem vollen Durchlauf an elastischer Energie verloren geht, ist $V_0\oint\sigma\,\mathrm{d}\varepsilon$ <span class="zeit">[Aufn. 0:33:50]</span>. Dabei ist $\oint\sigma\,\mathrm{d}\varepsilon$ die *dissipierte Energiedichte* (Energie je Ausgangsvolumen, Einheit $\mathrm{J/m^3}$) und $V_0\oint\sigma\,\mathrm{d}\varepsilon$ die dissipierte *Energie* des Körpers. Die Energie ist nicht weg, sagte der Dozent, sie gehe in die plastischen Verformungen des Körpers <span class="zeit">[Aufn. 0:34:02]</span> (zur genaueren Einordnung siehe den grünen Kasten „[Was Hysterese bedeutet und was nicht](#ref-hysterese-einordnung)“).

<figure id="abb-folie-arbeit">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_16_hysterese_arbeit.jpg" alt="Folie 16: Außerhalb des linearen Bereichs gilt als Arbeit je Volumen. Bei Entlastung gewinnt man nur zurück, der Verlust ist (Ausgangsvolumen ). Folie" style="width:60%" loading="lazy" />

<figcaption>

Abbildung 4.3: Folie 16: Außerhalb des linearen Bereichs gilt $\int_0^{\varepsilon_A}\sigma\,\mathrm{d}\varepsilon$ als Arbeit je Volumen. Bei Entlastung gewinnt man nur $\int_{\varepsilon_B}^{\varepsilon_A}\sigma\,\mathrm{d}\varepsilon$ zurück, der Verlust ist $V_0\oint\sigma\,\mathrm{d}\varepsilon$ (Ausgangsvolumen $V_0$). *Folie des Dozenten.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Arbeit je Volumen und Hystereseverlust**
>
> $$
> \frac{W}{V_0}=\int_{0}^{\varepsilon}\sigma\,\mathrm{d}\varepsilon'\ \xrightarrow{\ \sigma=E\varepsilon\ }\ \frac12\,E\,\varepsilon^{2},\qquad
>   w_\mathrm{diss}=\frac{W_\mathrm{diss}}{V_0}=\oint\sigma\,\mathrm{d}\varepsilon .
> $$
>
> Das erste gilt für beliebige $\sigma(\varepsilon)$, die zweite Umformung nur im linear-elastischen Bereich. $w_\mathrm{diss}$ (Einheit $\mathrm{J/m^3}$) ist die Fläche der Schleife in der $\sigma$-$\varepsilon$-Ebene, im Uhrzeigersinn durchlaufen, bezogen auf das Ausgangsvolumen $V_0$. Die dissipierte Energie des ganzen Körpers ist $W_\mathrm{diss}=V_0\,w_\mathrm{diss}$.
>
> **Herkunft der Hervorhebung:** Dozent: Die Hysterese nannte der Dozent ausdrücklich „eine ganz wichtige“ Sache (Transkript: „eine ganz wichtige Verteilung“, vermutlich verhört) <span class="zeit">[Aufn. 0:34:15]</span>. Eigene Mitschrift: Die Fläche unter der Kurve ist mit einer geschweiften Klammer markiert, $W/V=\int\sigma\,\mathrm{d}\varepsilon$.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Federenergie im Stahlstab
> Stahl ($E=210\,\mathrm{GPa}$, Näherungswert) wird um $\varepsilon=10^{-3}$ gedehnt. Dann ist $W/V=\tfrac12E\varepsilon^{2}=\tfrac12\cdot210\cdot10^{9}\cdot10^{-6}\,\mathrm{J/m^3}=1{,}05\cdot10^{5}\,\mathrm{J/m^3}$. Das sind $0{,}105\,\mathrm{J}$ je Kubikzentimeter. Die zugehörige Spannung ist $\sigma=E\varepsilon=210\,\mathrm{MPa}$.

<a id="ref-hysterese-einordnung"></a>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Was Hysterese bedeutet und was nicht** (eigene Einordnung, nicht aus der Vorlesung). Eine Hysterese entsteht, wenn der Zustand nicht allein von der augenblicklichen Dehnung abhängt, sondern vom Weg dorthin. Die Fläche der Schleife ist die in einem Zyklus *dissipierte* Energiedichte. Sie wird in Wärme umgesetzt. Man muss mehrere Ursachen unterscheiden:
>
> - **Plastische Verformung:** Versetzungen bewegen sich irreversibel, es bleibt eine Restdehnung (Punkt B der Folie). Das ist der Fall, den der Dozent beschrieb.
>
> - **Viskoelastisches Verhalten** (zum Beispiel Gummi, Kunststoffe): Es gibt *keine* bleibende Verformung, aber die Spannung hinkt der Dehnung hinterher. Die Schleife entsteht durch innere Reibung und hängt von der Geschwindigkeit des Zyklus ab.
>
> - **Andere irreversible Prozesse** im Material (Mikrorisse, Phasenumwandlungen, Domänenwände).
>
> Eine bloß *nichtlineare* Elastizität, bei der $\sigma(\varepsilon)$ gekrümmt ist, aber Be- und Entlastung auf derselben Kurve laufen, hat *keine* Hysterese und gibt die gesamte Arbeit zurück. Nichtlinearität allein und plastische Verformung sind also nicht dasselbe. Einen Zahlenwert nannte der Dozent nicht.

### 4.3 Die Härte eines Festkörpers

Die Härte schloss den Teil über Festkörper ab, als „Ingenieursthema“, das von der Physik weit entfernt ist <span class="zeit">[Aufn. 0:37:40]</span>. Die Folie definiert: Die Härte ist ein Maß für den Widerstand, den ein Festkörper dem Eindringen eines anderen Körpers entgegensetzt (festlegbar zum Beispiel durch Ritzverfahren).

**Ritzverfahren nach Mohs.** Man ritzt mit einer bestimmten Klinge und Kraft in den Festkörper und sieht, wie weit sie eindringt. Je weniger sie eindringt, desto größer ist die Mohshärte <span class="zeit">[Aufn. 0:37:49]</span>. Blei hat $1{,}5$ und ist sehr weich, Chrom hat $8$ und ist sehr hart <span class="zeit">[Aufn. 0:38:28]</span>. Die Folie gibt die Skala von Talk ($1$) bis Diamant ($10$) an und nennt als weitere Beispiele Aluminium ($2{,}3$ bis $2{,}9$), Eisen ($3{,}5$ bis $4{,}5$), Graphit ($1$) und Wolfram ($7$) (Folie 18).

**Härteprüfung nach Brinell.** Man drückt eine Kugel mit vorgegebener Kraft in den Festkörper und sieht, wie tief sie einsinkt <span class="zeit">[Aufn. 0:38:39]</span>. Die Folie zeigt die Kugel (Durchmesser $D$), den Eindruck (Durchmesser $d$, Tiefe $h$) und die Kraft $\boldsymbol{F}$ (Folie 19).

<figure id="abb-folie-mohs">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_18_haerte_mohs.jpg" alt="Folie 18: Härte eines Festkörpers, Mohssche Härteskala und Beispiele. Folie des Dozenten." style="width:55%" loading="lazy" />

<figcaption>

Abbildung 4.4: Folie 18: Härte eines Festkörpers, Mohssche Härteskala und Beispiele. *Folie des Dozenten.*

</figcaption>

</figure>

<figure id="abb-folie-brinell">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_19_brinell.jpg" alt="Folie 19: Härteprüfung nach Brinell. Eine Kugel (Durchmesser ) wird mit der Kraft eingedrückt, es entsteht ein Eindruck mit Durchmesser und Tiefe . Fo" style="width:45%" loading="lazy" />

<figcaption>

Abbildung 4.5: Folie 19: Härteprüfung nach Brinell. Eine Kugel (Durchmesser $D$) wird mit der Kraft $\boldsymbol{F}$ eingedrückt, es entsteht ein Eindruck mit Durchmesser $d$ und Tiefe $h$. *Folie des Dozenten.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Die Mohsskala ist eine *Rangskala*: Der Abstand zwischen zwei Stufen ist nicht gleich groß. Das stand nicht in der Vorlesung. Der Dozent sagte nur, dass die Härte „uns nicht vom Hocker haut“ und dass man sich eigentlich nur für die Reibung interessiert <span class="zeit">[Aufn. 0:39:04]</span>.

<a id="chap-reibung"></a>

## 5 Reibung zwischen festen Körpern

### 5.1 Warum die Reibung hier hineingehört

Zur Reibung leitete der Dozent mit der Bemerkung über, dass große Reibung zwischen Festkörpern hilfreich ist, zum Beispiel wenn man auf Eis landet <span class="zeit">[Aufn. 0:39:13]</span>. Man kennt die Begriffe aus der Schule. Es gibt drei Arten: Haftreibung, Gleitreibung und Rollreibung. Meine Mitschrift enthält dazu nur die Notiz „kurzer Exkurs zur Reibung, bis Folie 26“ und die Skizze eines großen Rades auf einem Feld („Traktorreifen auf Feld“). Deshalb gibt es in diesem Kapitel *keine* Hervorhebungen aus der Mitschrift, alle Hervorhebungen stammen von den Folien und aus der Aufnahme.

<a id="sec-haft"></a>

### 5.2 Haftreibung

Der experimentelle Befund: Man hat einen Körper und lässt eine endliche Kraft auf ihn wirken. Nach dem bisherigen Verständnis müsste ihn die Kraft beschleunigen. Beobachtet wird, dass der Körper völlig unbeeindruckt liegen bleibt, bis die Kraft eine gewisse Schwelle erreicht und er sich in beschleunigte Bewegung setzt <span class="zeit">[Aufn. 0:39:47]</span>. Die von außen wirkende Kraft muss die *Haftreibungskraft* überwinden <span class="zeit">[Aufn. 0:40:14]</span>. Sie wird mit der Normalkraft verknüpft, mit der der Körper auf die Unterlage drückt, über den **Haftreibungskoeffizienten** $\mu_H$ <span class="zeit">[Aufn. 0:40:42]</span>.

<figure id="abb-folie-haft">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_21_haftreibung.jpg" alt="Folie 21: Experimenteller Befund. Der Körper setzt sich für in Bewegung. Die Normalkraft ist links bei flacher, rechts bei hochkant gestellter Lage gl" style="width:65%" loading="lazy" />

<figcaption>

Abbildung 5.1: Folie 21: Experimenteller Befund. Der Körper setzt sich für $F\ge F_H$ in Bewegung. Die Normalkraft $F_N=mg$ ist links bei flacher, rechts bei hochkant gestellter Lage gleich. *Folie des Dozenten.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Haftreibungskraft**
>
> $$
> F_H=\mu_H\,F_N,\qquad[\mu_H]=1 .
> $$
>
> $F_H$ ist die *maximale* Haftreibungskraft. Die tatsächlich wirkende Haftreibungskraft ist genau so groß wie die äußere Kraft und hält den Körper in Ruhe: $F_{H,\mathrm{tats}}\le\mu_HF_N$. Nur am Grenzpunkt, kurz vor dem Losrutschen, gilt die Gleichheit. $F_N$ ist die Normalkraft, die der Körper auf die Unterlage ausübt. Der Körper bewegt sich, sobald die äußere Kraft $F\ge F_H=\mu_HF_N$ ist. $\mu_H$ hängt vom Material der sich berührenden Körper und von der Oberflächenbeschaffenheit ab, in guter Näherung *nicht* von der scheinbaren Größe der Auflagefläche (Folie 21 zeigt beide Lagen mit gleicher Normalkraft). Das ist eine Näherung des einfachen Coulombschen Reibungsmodells (Amontons-Coulomb) und kein Naturgesetz: Bei sehr weichen Materialien, sehr glatten Flächen oder hohen Drücken weicht die Reibung davon ab, weil die *wahre* Kontaktfläche zählt.
>
> **Herkunft der Hervorhebung:** Dozent: roter Rahmen um die Formel $F_H=\mu_H F_N$ auf Folie 22 (Zusatz: „$\mu_H$: Haftreibungskoeffizient (dimensionslos)“). Der Dozent sagte außerdem ausdrücklich, dass $\mu_H$ dimensionslos und eine Materialgröße ist <span class="zeit">[Aufn. 0:41:02]</span>. Eigene Mitschrift: keine Markierung.

Dass $\mu_H$ vom Material abhängt, macht einen Unterschied, ob man Gummi auf Asphalt oder Stahl auf Stahl hat. Mikroskopisch haben die Oberflächen lauter kleine Zacken, in der Größenordnung von etwa zehn Mikrometern, die ineinandergreifen <span class="zeit">[Aufn. 0:41:12]</span> (Folie 22 zeigt das als Zahnung der Flächen $A$ und $B$).

### 5.3 Bestimmung von $\mu_H$ mit der schiefen Ebene

Der Dozent führte einen Versuch vor: ein Klotz mit einer glatten Holzfläche und einer Fläche mit Schmirgelpapier auf einer schiefen Ebene <span class="zeit">[Aufn. 0:42:02]</span>. Er stellte die Neigung so ein, dass der Klotz gerade anfängt zu rutschen (leichtes Klopfen hilft, den kritischen Winkel zu überwinden) <span class="zeit">[Aufn. 0:42:21]</span>. Der Winkel, bei dem das gerade passiert, ist der kritische Winkel $\alpha_{\max}$. Mit der glatten Fläche ist die Reibungszahl eine ganz andere, die Ebene muss flacher gestellt werden <span class="zeit">[Aufn. 0:42:54]</span>. So bestimmt man $\mu_H$ für verschiedene Materialkombinationen <span class="zeit">[Aufn. 0:43:10]</span>.

<figure id="abb-schiefe-ebene">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/versuch_schiefe_ebene.jpg" alt="Die schiefe Ebene aus Holz mit Klotz vor Beginn der Vorlesung. Eigene Aufnahme, 12:42 Uhr." style="width:55%" loading="lazy" />

<figcaption>

Abbildung 5.2: Die schiefe Ebene aus Holz mit Klotz vor Beginn der Vorlesung. *Eigene Aufnahme, 12:42 Uhr.*

</figcaption>

</figure>

Die Rechnung dazu <span class="zeit">[Aufn. 0:47:06]</span>: Die Hangabtriebskraft $mg\sin\alpha$ ist gerade gleich der Haftreibungskraft, also $\mu_H F_N=\mu_H\,mg\cos\alpha$. Beim maximalen Winkel $\alpha_{\max}$ beginnt der Körper zu gleiten:

$$
mg\sin\alpha_{\max}=\mu_H\,mg\cos\alpha_{\max}\quad\Longrightarrow\quad\mu_H=\tan\alpha_{\max}.
$$

Der eingestellte Winkel liefert damit direkt die Zahl $\mu_H$ <span class="zeit">[Aufn. 0:47:55]</span>.

<figure id="abb-folie-haftbestimmung">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_23_haftreibung_bestimmung.jpg" alt="Folie 23: Der Körper beginnt zu gleiten, falls , also . Folie des Dozenten." style="width:55%" loading="lazy" />

<figcaption>

Abbildung 5.3: Folie 23: Der Körper beginnt zu gleiten, falls $mg\sin\alpha_{\max}=\mu_H\,mg\cos\alpha_{\max}$, also $\mu_H=\tan\alpha_{\max}$. *Folie des Dozenten.*

</figcaption>

</figure>

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Kritische Winkel
> Für $\mu_H=0{,}5$ ist $\alpha_{\max}=\arctan0{,}5=26{,}6^\circ$, für $\mu_H=0{,}8$ ist $\alpha_{\max}=38{,}7^\circ$. Die Masse des Körpers fällt heraus: Ein schwerer und ein leichter Körper aus demselben Material rutschen beim selben Winkel.

### 5.4 Gleitreibung

Die Gleitreibung ist völlig analog, nur muss sich der Körper relativ zur Unterlage bewegen. Deshalb spielt für $\mu_G$ auch die Relativgeschwindigkeit eine Rolle <span class="zeit">[Aufn. 0:48:11]</span>. Ansonsten ist sie materialabhängig, $\mu_G$ ist eine dimensionslose Zahl, und über $F_G=\mu_G F_N$ definiert <span class="zeit">[Aufn. 0:48:28]</span>.

> [!WICHTIG] Besonders wichtig
> **Gleitreibungskraft**
>
> $$
> F_G=\mu_G\,F_N,\qquad\mu_G<\mu_H\ \text{(typisch)} .
> $$
>
> Es ist typischerweise schwieriger, einen ruhenden Körper in Bewegung zu setzen, als einen bereits gleitenden in Bewegung zu halten <span class="zeit">[Aufn. 0:48:44]</span>. $\mu_G$ hängt zusätzlich von der Relativgeschwindigkeit ab.
>
> **Herkunft der Hervorhebung:** Dozent: roter Rahmen um die Formel $F_G=\mu_G F_N$ auf Folie 24 und der Satz „Es gilt $\mu_G<\mu_H$“, den der Dozent auch ausdrücklich sagte <span class="zeit">[Aufn. 0:48:41]</span>. Hinweis: $\mu_G<\mu_H$ ist eine typische experimentelle Beobachtung, kein universelles Gesetz. Eigene Mitschrift: keine Markierung.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Einordnung des Coulombschen Modells** (eigene Ergänzung). Die Gesetze $F_H\le\mu_HF_N$ und $F_G=\mu_GF_N$ sind empirische Näherungen. Sie beschreiben viele trockene Reibpaare gut, aber nicht alle: Es gibt Paare mit $\mu_G\approx\mu_H$, Reibungszahlen hängen von Gleitgeschwindigkeit, Temperatur, Feuchte und Verschleiß ab, und bei Gummi ist die Reibung zeit- und druckabhängig. Deshalb ist $\mu_G<\mu_H$ eine häufige Erfahrung (der Schlitten, der erst losrutschen muss) und kein Satz, den man aus anderen Gesetzen ableiten kann.

Der Dozent nannte als Alltagsbeispiel den Schlitten, den man mit Last hinter sich herzieht: Am Anfang ist es schwer, ihn überhaupt in Bewegung zu setzen, doch wenn er gleitet, lässt er sich einfach ziehen <span class="zeit">[Aufn. 0:49:03]</span>.

<a id="sec-roll"></a>

**Zum Ausprobieren.** Ziehe einen Körper mit wachsender Kraft und beobachte den Sprung von der Haft- zur Gleitreibung. Die zweite Anordnung ist die schiefe Ebene aus dem vorigen Abschnitt: Der Grenzwinkel hängt nur von $\mu_H$ ab.

<div data-applet="reibung"><noscript>Für die Simulation wird JavaScript benötigt.</noscript></div>

### 5.5 Rollreibung

Bei der Rollreibung muss man aufpassen. Es sieht so aus, als wäre es die gleiche analytische Beziehung, aber das ist es nicht: Der Rollreibungskoeffizient $\mu_R$ ist eine *dimensionsbehaftete* Größe, denn $\mu_R F_N$ ist ein **Drehmoment** <span class="zeit">[Aufn. 0:49:24]</span>.

<figure id="abb-folie-roll">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_25_rollreibung.jpg" alt="Folie 25: Rollreibung. (Drehmoment um die Berührungslinie), . Das Rad drückt eine kleine Mulde in die Unterlage. Die Normalkraft und die elastische Rü" style="width:60%" loading="lazy" />

<figcaption>

Abbildung 5.4: Folie 25: Rollreibung. $M_R=\mu_R F_N$ (Drehmoment um die Berührungslinie), $[\mu_R]=\mathrm{m}$. Das Rad drückt eine kleine Mulde in die Unterlage. Die Normalkraft $F_N=mg$ und die elastische Rückstellkraft $F_e$ greifen nicht in einem Punkt an. *Folie des Dozenten.*

</figcaption>

</figure>

**Physikalische Erklärung** (eigene Ergänzung zur Vorlesung). Das Rad und die Unterlage verformen sich im Kontaktbereich. Vor dem Rad wird das Material zusammengedrückt, hinter ihm entspannt es sich. Weil die Verformung nicht vollständig elastisch ist (innere Reibung, Hysterese des Materials, Kapitel [4](#chap-hysterese)), ist der Druck vor dem tiefsten Punkt größer als dahinter: Die Druckverteilung ist *asymmetrisch*. Die resultierende Normalkraft greift deshalb nicht im Auflagepunkt, sondern um die Länge $\mu_R$ *vor* ihm an. Zusammen mit der Gewichtskraft entsteht ein bremsendes Drehmoment $M_R=\mu_RF_N$. Die dabei dissipierte Energie ist die Hystereseenergie der wiederholten Verformung. Bei einem perfekt elastischen, symmetrisch verformten Kontakt wäre $\mu_R=0$.

Woher kommt das? Der Dozent hatte dazu ein kleines Experiment mitgebracht <span class="zeit">[Aufn. 0:49:54]</span>. Ein Zylinder wird mit einem Kraftmesser auf zwei Unterlagen gezogen. Auf einer harten Fläche ist die nötige Kraft sehr klein (der Dozent sagte „zwei Zehntel“ Newton) <span class="zeit">[Aufn. 0:50:58]</span>. Legt man die Rolle auf eine weiche Unterlage, einen Schwamm, sinkt sie ein und muss ständig diese Delle überwinden <span class="zeit">[Aufn. 0:51:11]</span>. Der Kraftmesser mit $1\,\mathrm{N}$ Bereich reichte nicht, ein stärkerer mit bis zu $3\,\mathrm{N}$ wurde nötig, und der Zylinder setzte sich erst bei etwa $1{,}5$ bis $2\,\mathrm{N}$ in Bewegung <span class="zeit">[Aufn. 0:51:57]</span>. Die Rollreibung hängt also wesentlich von der Unterlage ab <span class="zeit">[Aufn. 0:52:19]</span>.

<figure id="abb-schwamm">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/versuch_schwamm_zylinder.jpg" alt="Der Versuch zur Rollreibung: Ein Metallzylinder mit Faden liegt auf einem Schwamm. Der Zylinder sinkt etwas ein und muss die Mulde überwinden. Eigene " style="width:60%" loading="lazy" />

<figcaption>

Abbildung 5.5: Der Versuch zur Rollreibung: Ein Metallzylinder mit Faden liegt auf einem Schwamm. Der Zylinder sinkt etwas ein und muss die Mulde überwinden. *Eigene Aufnahme, 12:42 Uhr.*

</figcaption>

</figure>

> [!UNSICHER] Noch nicht sicher
> Die Zahlen im Transkript sind verstümmelt („4 Newton, 5 Newton, wie 0,6, 5, oh“, „über ein Newton“, „bis drei Newton“, „bei zwei“) <span class="zeit">[Aufn. 0:51:43]</span>. Ich konnte nur die Größenordnung entnehmen: Auf der harten Fläche etwa $0{,}2\,\mathrm{N}$, auf dem Schwamm mehr als $1\,\mathrm{N}$ bis etwa $2\,\mathrm{N}$. Die Videos `rollreibung_schwamm` liegen nur lokal vor.

Die Folie 26 (A. Recknagel, Physik, Mechanik) erklärt das Drehmoment: Um das Rad mit konstanter Geschwindigkeit zu bewegen, muss eine Kraft an der Drehachse horizontal so angreifen, dass sie dem Drehmoment $M_R=rF_R$ ($r$ Radius des Rades, $F_R$ Zwangskraft der verformten Unterlage) ein entgegengesetzt gleich großes Drehmoment bietet. Die Rollreibungskraft ist $F_R=M_R/r$ <span class="zeit">[Aufn. 0:53:22]</span>.

<figure id="abb-folie-roll2">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_26_rollreibung_drehmoment.jpg" alt="Folie 26: Warum wird die Rollreibung über ein Drehmoment definiert? Das Rad verformt die Unterlage; die Zwangskraft greift in statt in an und erzeugt " style="width:70%" loading="lazy" />

<figcaption>

Abbildung 5.6: Folie 26: Warum wird die Rollreibung über ein Drehmoment definiert? Das Rad verformt die Unterlage; die Zwangskraft greift in $B$ statt in $A$ an und erzeugt das Drehmoment $M_R=rF_R$. *Folie des Dozenten.*

</figcaption>

</figure>

Zur Frage, ob man besser mit einem kleinen oder großen Rad über einen unebenen Acker fährt, antwortete das Publikum: groß <span class="zeit">[Aufn. 0:53:56]</span>. Das hängt damit zusammen, dass man Unebenheiten mit dem größeren Hebelarm leichter überwindet, im Sinne des Kraftaufwands, und passt zu $F_R=M_R/r$.

### 5.6 Bestimmung von $\mu_R$ und Kugellager

Ein gleiches Experiment mit der schiefen Ebene bestimmt den Rollreibungskoeffizienten, mit der Vorsicht, dass hier ein Drehmoment wirken muss <span class="zeit">[Aufn. 0:54:18]</span> (Folie 27).

<figure id="abb-folie-roll3">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_27_rollreibungskoeffizient.jpg" alt="Folie 27: Bestimmung des Rollreibungskoeffizienten mit der schiefen Ebene, (roter Rahmen). Der Angriffspunkt der Normalkraft liegt neben dem Auflagepu" style="width:60%" loading="lazy" />

<figcaption>

Abbildung 5.7: Folie 27: Bestimmung des Rollreibungskoeffizienten mit der schiefen Ebene, $\mu_R=r\tan\alpha_{\max}$ (roter Rahmen). Der Angriffspunkt $B$ der Normalkraft $F_N$ liegt neben dem Auflagepunkt. *Folie des Dozenten.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Rollreibung**
>
> $$
> M_R=\mu_R\,F_N,\quad[\mu_R]=\mathrm{m},\qquad F_R=\frac{M_R}{r}=\frac{\mu_R}{r}\,F_N,\qquad\mu_R=r\tan\alpha_{\max}.
> $$
>
> $M_R$ ist das Drehmoment um die Berührungslinie, $F_N$ die Normalkraft, $r$ der Radius des Rades und $F_R$ die Kraft, die das Rad am Rollen hindert. $\mu_R$ ist eine *Länge*.
>
> **Herkunft der Hervorhebung:** Dozent: roter Rahmen um die Formel $M_R=\mu_R F_N$ auf Folie 25 und um $\mu_R=r\tan\alpha_{\max}$ auf Folie 27. Der Dozent hob außerdem ausdrücklich hervor, dass $\mu_R$ *dimensionsbehaftet* ist, weil $\mu_R F_N$ ein Drehmoment ist <span class="zeit">[Aufn. 0:49:31]</span>. Eigene Mitschrift: keine Markierung.

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Warum $\mu_R=r\tan\alpha_{\max}$.** Auf der schiefen Ebene liegt der Angriffspunkt $B$ der Normalkraft wegen der Verformung ein Stück $\mu_R$ vor dem Auflagepunkt $A$ (dem Fußpunkt des Lots vom Schwerpunkt). Beim kritischen Winkel halten sich um $A$ die Momente die Waage: Die Hangabtriebskraft $mg\sin\alpha$ greift im Schwerpunkt im Abstand $r$ an, die Normalkraft $mg\cos\alpha$ im Abstand $\mu_R$, und die tangentiale Kraft in $B$ liefert um $A$ kein Moment. Also $mg\sin\alpha\cdot r=\mu_R\,mg\cos\alpha$, das heißt $\mu_R=r\tan\alpha_{\max}$ (eigene Rechnung, Übereinstimmung mit der Folie). Beispiel: Ein Wagenrad mit $\mu_R=2\,\mathrm{mm}$, $F_N=10\,000\,\mathrm{N}$ und $r=0{,}35\,\mathrm{m}$ braucht zur Überwindung der Rollreibung $F_R=\mu_R F_N/r=57\,\mathrm{N}$. Die Näherung gilt für kleine $\mu_R/r$.

Die technische Anwendung der kleinen Rollreibung sind die **Kugellager** <span class="zeit">[Aufn. 0:54:18]</span>: Wann immer man Körper möglichst reibungsfrei gegeneinander bewegen will, ersetzt man Gleiten durch Rollen und senkt so die Reibung.

> [!MERKE] Merke (eigene Empfehlung)
> Merke die Dimensionen: $\mu_H$ und $\mu_G$ sind Zahlen, $\mu_R$ ist eine Länge. Das ist die häufigste Fehlerquelle bei der Reibung. Die Reibung wird auch in den Übungen behandelt, der Dozent sagte, mehr sage er zum festen Körper nicht <span class="zeit">[Aufn. 0:55:01]</span>.

<a id="chap-druck"></a>

## 6 Ruhende Flüssigkeiten: Rotationsparaboloid und statischer Druck

### 6.1 Beginn der Hydrostatik

Mit den festen Körpern war die Vorlesung fertig <span class="zeit">[Aufn. 0:55:15]</span>. Es folgt Kapitel 6.2, die **Hydrostatik**, also ruhende Flüssigkeiten. Im siebten Kapitel soll es um Hydrodynamik, also strömende Flüssigkeiten, gehen. Davon lässt der Dozent zunächst die Finger <span class="zeit">[Aufn. 0:55:34]</span>.

Als Physiker betrachtet man zunächst die ideale Welt, um Gesetzmäßigkeiten zu finden. In einer **idealen Flüssigkeit** gibt es keine Reibung und keine Oberflächeneffekte. Atome und Moleküle sind frei verschiebbar <span class="zeit">[Aufn. 0:56:15]</span>. Die Folge: Die Oberfläche einer idealen Flüssigkeit steht immer *senkrecht zur wirkenden Gesamtkraft* <span class="zeit">[Aufn. 0:56:42]</span>.

<figure id="abb-folie-ideal">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_29_hydrostatik_ideal.jpg" alt="Folie 29: Ruhende Flüssigkeiten. Links Flüssigkeit im Gefäß mit waagerechter Oberfläche (Gewichtskraft ), rechts die rotierende Flüssigkeit mit gekrüm" style="width:70%" loading="lazy" />

<figcaption>

Abbildung 6.1: Folie 29: Ruhende Flüssigkeiten. Links Flüssigkeit im Gefäß mit waagerechter Oberfläche (Gewichtskraft $mg$), rechts die rotierende Flüssigkeit mit gekrümmter Oberfläche, bei der Zentrifugalkraft $F_1=m\omega^2r$ und Gewichtskraft $F_2=mg$ wirken. *Folie des Dozenten.*

</figcaption>

</figure>

Der Dozent brachte das Beispiel einer Kaffeetasse <span class="zeit">[Aufn. 0:56:51]</span>. Stellt man sie auf den Tisch, bleibt die Oberfläche parallel zum Boden, also senkrecht zur Schwerkraft. Hält man sie schräg, verschieben sich die Teilchen, bis alles senkrecht zur Gesamtkraft steht und keine Kraft mehr die Oberfläche verformen kann <span class="zeit">[Aufn. 0:57:12]</span>. Dreht man die Tasse um die Achse (in der Mensa ausprobierbar), sieht man eine gekrümmte Oberfläche <span class="zeit">[Aufn. 0:57:33]</span>.

<a id="sec-parabel"></a>

### 6.2 Das Rotationsparaboloid

Wie sieht die Oberfläche der rotierenden Flüssigkeit aus? Der Dozent fragte nach der Steigung im Punkt $A=(r,z)$ <span class="zeit">[Aufn. 0:58:30]</span>. Sie ist $\tan\alpha=\mathrm{d}z/\mathrm{d}r$, wobei $\alpha$ der Winkel der Oberflächentangente zur Waagerechten ist. Aus dem Kräftedreieck: Auf ein herausgegriffenes Flüssigkeitsteilchen wirken die Gewichtskraft $mg$ nach unten und, weil es mitrotiert, die Zentrifugalkraft $m\omega^2r$ nach außen <span class="zeit">[Aufn. 0:59:03]</span>. Die Oberfläche steht senkrecht zur Resultierenden, also <span class="zeit">[Aufn. 0:59:27]</span>

$$
\tan\alpha=\frac{m\omega^{2}r}{mg}=\frac{\omega^{2}r}{g}=\frac{\mathrm{d}z}{\mathrm{d}r}.
$$

Die Masse $m$ kürzt sich. Durch Integration findet man $z(r)$ <span class="zeit">[Aufn. 1:00:02]</span>:

$$
z(r)=\frac{\omega^{2}}{g}\int r\,\mathrm{d}r=\frac{\omega^{2}}{2g}\,r^{2}+c .
$$

Das ist eine **Parabel**. Dreht sich das Ganze um die $z$-Achse, entsteht ein Rotationskörper, das *Rotationsparaboloid* <span class="zeit">[Aufn. 1:00:33]</span>.

> [!WICHTIG] Besonders wichtig
> **Form der Oberfläche einer rotierenden Flüssigkeit**
>
> $$
> z(r)=\frac{\omega^{2}}{2g}\,r^{2}+c .
> $$
>
> $\omega$ ist die Winkelgeschwindigkeit der Rotation, $g$ der Ortsfaktor, $r$ der Abstand von der Drehachse und $c$ eine Integrationskonstante (die Höhe in der Mitte). Die Rechnung gilt für eine ideale Flüssigkeit im stationären Zustand, die wie ein starrer Körper mit $\omega$ mitrotiert.
>
> **Herkunft der Hervorhebung:** Eigene Mitschrift: gelb markiert ist das Ergebnis $z(r)=\frac{\omega^2}{2g}r^2+c$ mit der Randnotiz „Ast einer Parabel“. Vom Dozenten nicht ausdrücklich hervorgehoben.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Kaffeetasse im Rührschwung
> Eine Tasse mit dem Radius $4\,\mathrm{cm}$ rotiert mit $2$ Umdrehungen pro Sekunde, also $\omega=4\pi\,\mathrm{rad/s}$. Dann steht der Rand um $\Delta z=\omega^{2}R^{2}/(2g)=(4\pi)^{2}\cdot0{,}04^{2}/(2\cdot9{,}81)\,\mathrm{m}=1{,}3\,\mathrm{cm}$ höher als die Mitte (die Rechnung nimmt an, dass die Flüssigkeit starr mitrotiert).

### 6.3 Statischer Druck

Der Dozent führte den **statischen Druck** ein, weil es hinterher auch einen dynamischen Druck geben wird <span class="zeit">[Aufn. 1:01:25]</span>. Wirkt eine Kraft senkrecht auf eine Fläche, gilt

$$
p=\frac FA,\qquad[p]=\frac{\mathrm N}{\mathrm{m}^2}=\mathrm{Pa}\ (\text{Pascal}).
$$

> [!WICHTIG] Besonders wichtig
> **Statischer Druck**
>
> $$
> p=\frac{F}{A},\qquad[p]=\mathrm{N/m^2}=\mathrm{Pa}.
> $$
>
> Die Kraft $F$ steht *senkrecht* auf der Fläche $A$. Der Druck ist ein Skalar, keine Richtungsgröße.
>
> **Herkunft der Hervorhebung:** Dozent: roter Rahmen um die Definition auf Folie 30 („Wirkt eine Kraft $F$ senkrecht auf eine Fläche der Größe $A$, dann lautet der statische Druck $p=F/A$“). Eigene Mitschrift: „Statischer Druck, $p=F/A$, $[p]=N/m^2=\text{Pa}=\text{Pascal}$“, ohne Markierung.

### 6.4 Die Kraft auf ein Flüssigkeitsteilchen

Wie groß ist die *Druckkraft* auf ein beliebig herausgegriffenes Flüssigkeitsteilchen <span class="zeit">[Aufn. 1:02:25]</span>? (Die Druckkraft ist nur der Anteil der Kraft, der vom Druck der Umgebung kommt. Die *Gesamtkraft* enthält zusätzlich Körperkräfte wie das Gewicht, siehe [Kapitel 7](#chap-schweredruck).) Man betrachtet einen kleinen Quader mit den Kanten $\mathrm{d}x$, $\mathrm{d}y$, $\mathrm{d}z$ (Folie 31). In $x$-Richtung wirkt links der Druck $p$ auf die Fläche $\mathrm{d}y\,\mathrm{d}z$, rechts der Druck $p+\frac{\partial p}{\partial x}\mathrm{d}x$ (lineare Näherung) <span class="zeit">[Aufn. 1:03:05]</span>. Die resultierende Kraftkomponente ist <span class="zeit">[Aufn. 1:04:18]</span>

$$
F_x=p\,\mathrm{d}y\,\mathrm{d}z-\Bigl(p+\frac{\partial p}{\partial x}\,\mathrm{d}x\Bigr)\mathrm{d}y\,\mathrm{d}z=-\frac{\partial p}{\partial x}\,\underbrace{\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z}_{=\mathrm{d}V}.
$$

Der Term $p\,\mathrm{d}y\,\mathrm{d}z$ hebt sich weg, es bleibt nur die Ableitung <span class="zeit">[Aufn. 1:05:12]</span>. Analog gilt $F_y=-\frac{\partial p}{\partial y}\mathrm{d}V$ und $F_z=-\frac{\partial p}{\partial z}\mathrm{d}V$ <span class="zeit">[Aufn. 1:05:43]</span>. Zusammen als Vektor <span class="zeit">[Aufn. 1:06:07]</span>:

$$
\boldsymbol{F}_p=-\nabla p\,\mathrm{d}V .
$$

Dabei ist $\nabla=(\partial_x,\partial_y,\partial_z)$ der *Nabla-Operator*. Er fasst die drei partiellen Ableitungen zu einem Vektor zusammen, und $\nabla p=\mathrm{grad}\,p$ ist der *Gradient* des Drucks. Er zeigt in die Richtung, in der der Druck am stärksten ansteigt, und sein Betrag ist die Änderung des Drucks je Meter in dieser Richtung (Einheit $\mathrm{Pa/m}$). Das Minuszeichen sorgt dafür, dass die Druckkraft vom hohen zum niedrigen Druck zeigt.

<figure id="abb-tafel-druck">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/tafel_druckkraft_gradient.jpg" alt="Tafel: Die Kraft auf das Flüssigkeitsteilchen, , , und das Ergebnis (gerahmt). Die Aussage gilt nur ohne weitere Kräfte auf das Teilchen (siehe Abschn" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 6.2: Tafel: Die Kraft auf das Flüssigkeitsteilchen, $F_y=-\frac{\partial p}{\partial y}\mathrm{d}V$, $F_z=-\frac{\partial p}{\partial z}\mathrm{d}V$, $\boldsymbol{F}=0\Rightarrow\nabla p=0$ und das Ergebnis $\boldsymbol{F}=-\nabla p\,\mathrm{d}V$ (gerahmt). Die Aussage $\nabla p=0$ gilt nur ohne weitere Kräfte auf das Teilchen (siehe Abschnitt [6.5.1](#sec-gleichgewicht)). *Eigene Aufnahme, 14:10 Uhr.*

</figcaption>

</figure>

<figure id="abb-folie-teilchen">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_31_kraft_fluessigkeitsteilchen.jpg" alt="Folie 31: Kraft auf ein beliebig herausgegriffenes Flüssigkeitsteilchen, (gerahmt). Die Folie ist hier unverändert abgebildet. Sie enthält einen offen" style="width:65%" loading="lazy" />

<figcaption>

Abbildung 6.3: Folie 31: Kraft auf ein beliebig herausgegriffenes Flüssigkeitsteilchen, $\boldsymbol{F}=-\mathrm{grad}\,p\cdot\mathrm{d}V$ (gerahmt). Die Folie ist hier unverändert abgebildet. Sie enthält einen offensichtlichen Beschriftungsfehler: An der Fläche in $y$-Richtung steht $p+\frac{\partial p}{\partial z}\mathrm{d}y$. Richtig ist $p+\frac{\partial p}{\partial y}\mathrm{d}y$, denn der Druck ändert sich auf dem Weg $\mathrm{d}y$ mit der Ableitung *nach $y$*. Die Beschriftungen in $x$- und $z$-Richtung sind richtig. *Folie des Dozenten.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Druckkraft auf ein Flüssigkeitselement**
>
> $$
> \boldsymbol{F}_p=-\nabla p\,\mathrm{d}V .
> $$
>
> Eine Druckkraft auf das Flüssigkeitsteilchen gibt es nur, wenn der Druck sich im Raum ändert (Druckgradient). Verschwindet die *Gesamtkraft* und gibt es keine Körperkräfte (ohne Schwerkraft), folgt $\nabla p=\boldsymbol{0}$: Der Druck ist dann räumlich konstant. Mit Schwerkraft gilt statt dessen $\nabla p=\rho\boldsymbol{g}$ (Abschnitt [6.5.1](#sec-gleichgewicht)).
>
> **Herkunft der Hervorhebung:** Dozent: gerahmte Formel $\boldsymbol{F}=-\mathrm{grad}\,p\cdot\mathrm{d}V$ auf Folie 31 und an der Tafel (Rahmen in der Abbildung); ausdrücklicher Satz „für eine endliche Kraft braucht es einen Druckgradienten“ <span class="zeit">[Aufn. 1:06:35]</span>. Eigene Mitschrift: $\boldsymbol{F}=-\nabla p\,\mathrm{d}V$ ohne Markierung.

### 6.5 Isotrope Druckverteilung und hydraulische Presse

<a id="sec-gleichgewicht"></a>

#### 6.5.1 Hydrostatisches Gleichgewicht

Der Dozent argumentierte: Im Gleichgewicht muss die Gesamtkraft null sein, also gibt es in der Flüssigkeit keine Druckgradienten, der Druck ist *konstant* <span class="zeit">[Aufn. 1:06:44]</span>. Das gilt, wenn außer dem Druck *keine* Kräfte auf das Teilchen wirken, zum Beispiel bei einem kleinen Ballon, dessen Schwerkraft man vernachlässigt. Allgemein kommt die Gewichtskraft $\rho\boldsymbol{g}\,\mathrm{d}V$ dazu, und das Gleichgewicht lautet

$$
-\nabla p\,\mathrm{d}V+\rho\boldsymbol{g}\,\mathrm{d}V=\boldsymbol{0}\quad\Longleftrightarrow\quad\nabla p=\rho\boldsymbol{g}.
$$

Dabei ist $\boldsymbol{g}$ der Vektor der Fallbeschleunigung (er zeigt nach unten). Wählt man die $z$-Achse nach oben, ist $\boldsymbol{g}=(0,0,-g)$ und $\mathrm{d}p/\mathrm{d}z=-\rho g$ (Folie 34): Der Druck nimmt nach oben ab. Der Druck ist also in der ruhenden Flüssigkeit mit Schwerkraft nicht konstant, nur in jeder *Horizontalebene*.

**Isotropie ist etwas anderes.** Isotrop heißt: Der Druck in einem Punkt ist unabhängig von der Orientierung der Fläche, auf die er wirkt (Satz von Pascal). Das ist eine Aussage über die Richtungsabhängigkeit des Drucks an einem Punkt und nicht über die Ortsabhängigkeit. Ein Druck kann isotrop und trotzdem räumlich veränderlich sein, wie beim Schweredruck. Zur Anschauung brachte der Dozent einen Ballon: Hat man einen Ballon mit Löchern, der mit Flüssigkeit gefüllt ist, und übt einen Druck aus, verteilt sich dieser Druck **isotrop**, also unabhängig von der Raumrichtung. Das zeigen die Wasserflecken, die überall um den Ballon herum in gleicher Weise entstehen <span class="zeit">[Aufn. 1:07:12]</span>.

<figure id="abb-folie-isotrop">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_32_isotrope_druckverteilung.jpg" alt="Folie 32: Isotrope Druckverteilung in ruhender Flüssigkeit, (Schwerkraft vernachlässigt). Ein Stempel drückt auf den Ballon, die Wasserflecken zeigen," style="width:60%" loading="lazy" />

<figcaption>

Abbildung 6.4: Folie 32: Isotrope Druckverteilung in ruhender Flüssigkeit, $\mathrm{grad}\,p=0$ (Schwerkraft vernachlässigt). Ein Stempel drückt auf den Ballon, die Wasserflecken zeigen, dass der Druck in alle Richtungen gleich ist. *Folie des Dozenten.*

</figcaption>

</figure>

Dass sich der Druck in der ganzen Flüssigkeit gleich ausbreitet, nutzt die **hydraulische Presse**, ein weiteres Beispiel für eine einfache mechanische Maschine (wie der Hebel) <span class="zeit">[Aufn. 1:08:05]</span>. Sie besteht aus einem Gefäß mit Öl oder Wasser und zwei Stempeln mit verschiedenen Querschnittsflächen $A_1$ und $A_2$. Der kleine Stempel erzeugt einen Druck, der sich isotrop ausbreitet und auf den großen Stempel wirkt <span class="zeit">[Aufn. 1:08:35]</span>. Mit dem Druck $p=F_1/A_1=F_2/A_2$ folgt

$$
\frac{F_1}{F_2}=\frac{A_1}{A_2}.
$$

Man kann damit große Lasten heben oder Bolzen sprengen <span class="zeit">[Aufn. 1:08:56]</span>. Der Dozent sagte, man spreche von einer „Maschine“, wenn sie ein Kraftverhältnis hat <span class="zeit">[Aufn. 1:09:25]</span>. Die Presse im Hörsaal war kaputt, ihre Vorführung soll im nächsten Jahr folgen <span class="zeit">[Aufn. 1:08:09]</span>.

<figure id="abb-folie-presse">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_33_hydraulische_presse.jpg" alt="Folie 33: Hydraulische Presse mit Vorratsgefäß, zwei Ventilen und den Kolben mit den Flächen und . Gerahmt: . Folie des Dozenten." style="width:60%" loading="lazy" />

<figcaption>

Abbildung 6.5: Folie 33: Hydraulische Presse mit Vorratsgefäß, zwei Ventilen und den Kolben mit den Flächen $A_1$ und $A_2$. Gerahmt: $F_1/F_2=A_1/A_2$. *Folie des Dozenten.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Kraftverhältnis der hydraulischen Presse**
>
> $$
> p=\text{const}=\frac{F_1}{A_1}=\frac{F_2}{A_2}\quad\Longrightarrow\quad\frac{F_1}{F_2}=\frac{A_1}{A_2}.
> $$
>
> $F_1$ und $F_2$ sind die Kräfte auf die Kolben mit den Flächen $A_1$ und $A_2$. Gültigkeitsbedingungen: ruhende (quasistatische) inkompressible Flüssigkeit, ideale Druckübertragung ohne Reibungsverluste in Kolbendichtungen und Rohren, und die Kolben liegen auf gleicher Höhe oder der Höhenunterschied wird berücksichtigt: Liegt Kolben 1 um $h$ höher als Kolben 2, ist $F_2/A_2=F_1/A_1+\rho gh$. Es ist ein *Kraft*verhältnis, keine Energievermehrung.
>
> **Herkunft der Hervorhebung:** Dozent: gerahmte Formel $F_1/F_2=A_1/A_2$ auf Folie 33 <span class="zeit">[Aufn. 1:09:56]</span>. Eigene Mitschrift: blauer Rahmen um $F_1/F_2=A_1/A_2$ mit einem eingekreisten Kreuz („Maschine: Hydraulische Presse, Folie 33“).

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Kraftverstärkung ist kein Arbeits- oder Energiegewinn.** Was man an Kraft gewinnt, verliert man am Weg. Verschiebt sich der kleine Kolben um $s_1$ und der große um $s_2$, so ist das verdrängte Volumen gleich, $A_1s_1=A_2s_2$ (inkompressible Flüssigkeit). Die Arbeit $F_1s_1=pA_1s_1=pA_2s_2=F_2s_2$ bleibt im idealen Fall erhalten (mit Reibungsverlusten ist $F_2s_2<F_1s_1$). Mehr Arbeit als hineingesteckt kann die Presse nie liefern. Beispiel: Bei $A_1/A_2=1/100$ und $F_1=50\,\mathrm N$ ist $F_2=5000\,\mathrm N$, aber der große Kolben bewegt sich nur $1/100$ so weit.

> [!UNSICHER] Noch nicht sicher
> Das Transkript zu „Hebel als Maschine“ und „Kraftverhältnis“ ist bei <span class="zeit">[Aufn. 1:09:25]</span> bis <span class="zeit">[Aufn. 1:09:56]</span> teilweise verstümmelt. Die Beschreibung der Presse im Transkript („Öl und Wasser“, „Bolzen springen“) habe ich nur sinngemäß übernommen. Der Satz „Auch physische Maschine“ ist nicht zu verstehen. Die Aussage, die Presse sei „gerade kaputt, aber im nächsten Jahr repariert“, bezieht sich auf die Vorführung im Hörsaal.

<a id="chap-schweredruck"></a>

## 7 Schweredruck und seine Anwendungen

### 7.1 Der Schweredruck

Der **Schweredruck** (Kapitel 6.2.1.2) ist der Druck, den die Gewichtskraft einer Flüssigkeitssäule erzeugt <span class="zeit">[Aufn. 1:10:41]</span>. Bisher ging es um den Druck, den eine äußere Kraft über einen Stempel auf die Flüssigkeit ausübt. Jetzt bewirkt die Gravitationskraft eines Flüssigkeitselements einen Druck auf den Boden des Gefäßes <span class="zeit">[Aufn. 1:11:04]</span>. Man fragt, wie groß der Druck am Boden einer Säule der Höhe $H$ ist. Erstaunlicherweise hängt er nicht von der Breite der Säule ab, sondern nur von der Höhe <span class="zeit">[Aufn. 1:11:12]</span>.

**Herleitung.** Für ein Flächenelement $\mathrm{d}A$ in der Säule betrachtet man ein Volumenelement $\mathrm{d}V=\mathrm{d}A\,\mathrm{d}h$ der Dichte $\rho$. Hier ist $h$ die *Tiefe*, von der Flüssigkeitsoberfläche nach unten gemessen. Die Masse des Elements ist $\rho\,\mathrm{d}V$, seine Gewichtskraft $\rho g\,\mathrm{d}V$ <span class="zeit">[Aufn. 1:12:08]</span>. Der Druckzuwachs ist die Gewichtskraft durch die Fläche <span class="zeit">[Aufn. 1:12:22]</span>:

$$
\mathrm{d}p=\frac{\rho g\,\mathrm{d}V}{\mathrm{d}A}=\frac{\rho g\,\mathrm{d}A\,\mathrm{d}h}{\mathrm{d}A}=\rho g\,\mathrm{d}h .
$$

Die Fläche $\mathrm{d}A$ kürzt sich <span class="zeit">[Aufn. 1:12:36]</span>. Summiert man über alle Schichten von der Oberfläche ($h=0$) bis zur Tiefe $H$ und nimmt konstante Dichte an (für Flüssigkeiten sinnvoll) <span class="zeit">[Aufn. 1:13:17]</span>, so folgt der Zuwachs gegenüber dem Druck $p_0$ an der Oberfläche

$$
p-p_0=\int_{0}^{H}\rho g\,\mathrm{d}h=\rho g H,\qquad\text{also}\qquad p=p_0+\rho g H .
$$

Der Dozent und die Folie 34 schreiben $p=\rho gH$. Das ist der *hydrostatische Überdruck* gegenüber der Oberfläche (der Druck $p_0$ an der Oberfläche, bei einem offenen Gefäß der Luftdruck, wird weggelassen). Der *Absolutdruck* ist $p=p_0+\rho gH$. Der Schweredruck hängt nur von der Tiefe ab, nicht von der Fläche <span class="zeit">[Aufn. 1:13:37]</span>.

**Achsen konsistent halten.** Die Tafel integriert mit der Variable $z$ von $0$ bis $H$ ($\int_0^H\rho g\,\mathrm{d}z$). Dort zählt $z$ nach *unten* von der Oberfläche, es ist also die Tiefe $h$. Folie 34 dagegen zählt $z$ von $0$ am Boden *nach oben* und schreibt $\mathrm{d}p/\mathrm{d}z=-\rho g$ und $p=\rho g(H-z)$. Beides ist dasselbe: Mit der Tiefe $h=H-z$ und der nach oben gerichteten Achse $z$ gilt

$$
\frac{\mathrm{d}p}{\mathrm{d}z}=-\rho g,\qquad p(z)=p_0+\rho g\,(H-z),\qquad p(h)=p_0+\rho g\,h .
$$

Im Rest des Skripts steht $z$ nach oben und $h$ nach unten.

<figure id="abb-folie-schwere">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_34_schweredruck.jpg" alt="Folie 34: Schweredruck. Die Gewichtskraft eines Flüssigkeitselements bewirkt den Druck auf den Gefäßboden. (gerahmt, als Überdruck gegenüber der Oberf" style="width:65%" loading="lazy" />

<figcaption>

Abbildung 7.1: Folie 34: Schweredruck. Die Gewichtskraft eines Flüssigkeitselements bewirkt den Druck auf den Gefäßboden. $p=\rho gH$ (gerahmt, als Überdruck gegenüber der Oberfläche), $\mathrm{d}p/\mathrm{d}z=-\rho g$ und $p=\rho g(H-z)$ (hier $z$ nach oben). *Folie des Dozenten.*

</figcaption>

</figure>

<figure id="abb-tafel-schwere">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/tafel_schweredruck.jpg" alt="Tafel zum Schweredruck: links die Herleitung des statischen Drucks und die hydraulische Presse, rechts und das gerahmte Ergebnis (dort ist die Tiefe n" style="width:85%" loading="lazy" />

<figcaption>

Abbildung 7.2: Tafel zum Schweredruck: links die Herleitung des statischen Drucks und die hydraulische Presse, rechts $\mathrm{d}p=\rho g\,\mathrm{d}V/\mathrm{d}A=\rho g\,\mathrm{d}A\,\mathrm{d}z/\mathrm{d}A=\rho g\,\mathrm{d}z$ und das gerahmte Ergebnis $p=\int_0^H\rho g\,\mathrm{d}z=\rho gH$ (dort ist $z$ die Tiefe nach unten). *Eigene Aufnahme, 14:16 Uhr.*

</figcaption>

</figure>

> [!WICHTIG] Besonders wichtig
> **Schweredruck**
>
> $$
> p=\rho\,g\,H\ \ (\text{Überdruck}),\qquad p=p_0+\rho\,g\,H\ \ (\text{Absolutdruck}),\qquad\frac{\mathrm{d}p}{\mathrm{d}z}=-\rho g\ \ (z\text{ nach oben}).
> $$
>
> $\rho$ ist die Dichte, $g$ der Ortsfaktor, $H$ die Tiefe unter der Oberfläche, $p_0$ der Druck an der Oberfläche. Gilt für konstante Dichte und eine ruhende Flüssigkeit. Der Druck hängt nicht von der Form des Gefäßes ab.
>
> **Herkunft der Hervorhebung:** Dozent: roter Rahmen um $p=\varrho gH$ auf Folie 34; die Aussage, dass der Schweredruck „nur von der Höhe, nicht von der Fläche“ abhängt, sagte der Dozent ausdrücklich <span class="zeit">[Aufn. 1:13:37]</span>. Eigene Mitschrift: blauer Rahmen um $p=\int_0^H\rho g\,\mathrm{d}z=\rho gH$ (die Überschrift „Schweredruck“ ist ebenfalls blau).

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Zehn Meter Wasser
> Der Schweredruck in $10\,\mathrm m$ Wassertiefe ist $p=1000\cdot9{,}81\cdot10\,\mathrm{Pa}=9{,}81\cdot10^{4}\,\mathrm{Pa}\approx0{,}98\,\mathrm{bar}$, also etwa ein zusätzlicher Atmosphärendruck. Das ist der Überdruck. Der Absolutdruck ist $p=p_0+\rho gH\approx1{,}01\,\mathrm{bar}+0{,}98\,\mathrm{bar}\approx2{,}0\,\mathrm{bar}$ mit dem Luftdruck $p_0\approx1{,}01\,\mathrm{bar}$ (nicht Teil der Vorlesung).

**Zum Ausprobieren.** Verändere Tiefe, Flüssigkeit und Plattenfläche. Der Überdruck wächst linear mit der Tiefe, und die Kraft auf die Platte ist das Gewicht der Säule darüber.

<div data-applet="hydrostatischer-druck"><noscript>Für die Simulation wird JavaScript benötigt.</noscript></div>

### 7.2 Die Kompressibilität

Der Dozent wies darauf hin, dass bei Flüssigkeiten die *Kompressibilität*

$$
\kappa=-\frac1V\,\frac{\partial V}{\partial p}
$$

sehr klein ist: Für Wasser gilt $\kappa=5\cdot10^{-10}\,\mathrm{m^2/N}$ <span class="zeit">[Aufn. 1:13:50]</span>. Die Einheit $\mathrm{m^2/N}$ ist dasselbe wie $\mathrm{Pa^{-1}}$. Die Ableitung ist bei einer festen Randbedingung zu nehmen: Man unterscheidet die *isotherme* Kompressibilität $\kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T$ (konstante Temperatur) und die *adiabatische* $\kappa_S$ (konstante Entropie, zum Beispiel für schnelle Schallwellen). Der Wert $5\cdot10^{-10}\,\mathrm{Pa^{-1}}$ gilt für Wasser bei Raumtemperatur als Größenordnung der isothermen Kompressibilität (die Folie nennt keine Randbedingung). Bei Gasen unterscheiden sich beide stark. Das Volumen und damit die Dichte ändern sich mit dem Druck kaum. Das ist bei Gasen ganz anders <span class="zeit">[Aufn. 1:14:34]</span>. Das Vorgehen mit konstanter Dichte ist deshalb für Flüssigkeiten gerechtfertigt.

> [!WICHTIG] Besonders wichtig
> **Kompressibilität**
>
> $$
> \kappa=-\frac1V\frac{\partial V}{\partial p},\qquad[\kappa]=\mathrm{m^2/N}=\mathrm{Pa^{-1}},\qquad\kappa_\mathrm{Wasser}\approx5\cdot10^{-10}\,\mathrm{Pa^{-1}}.
> $$
>
> Gilt bei fester Temperatur (isotherm, $\kappa_T$) oder fester Entropie (adiabatisch, $\kappa_S$). Je kleiner $\kappa$, desto weniger ändert sich das Volumen bei einer Druckänderung.
>
> **Herkunft der Hervorhebung:** Dozent: roter Rahmen um die Definition $\kappa=-\frac1V\frac{\partial V}{\partial p}$ auf Folie 35. Der Dozent sagte außerdem ausdrücklich, dass Flüssigkeiten kaum kompressibel sind, Gase dagegen sehr <span class="zeit">[Aufn. 1:14:26]</span>. Eigene Mitschrift: keine Markierung.

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Wie stark wird Wasser zusammengedrückt?
> Ein Druckanstieg um $\Delta p=10^{7}\,\mathrm{Pa}$ (rund $100$ Atmosphären) verkleinert das Volumen um $\Delta V/V=-\kappa\,\Delta p=-5\cdot10^{-10}\cdot10^{7}=-0{,}5\,\%$. Auch bei $100$ Atmosphären sind es also nur etwa $0{,}5\,\%$.

<a id="sec-staumauer"></a>

### 7.3 Beispiel: die Staumauer

Der Dozent wollte klären, warum die meisten Staumauern das bekannte Profil haben, unten breit und oben schmal <span class="zeit">[Aufn. 1:14:52]</span>. Dazu braucht man den Schweredruck. Man betrachtet ein Flächenelement der Staumauer der Länge $L$ in der Höhe $z$. Mit $\mathrm{d}A=L\,\mathrm{d}z$ ist die Kraft <span class="zeit">[Aufn. 1:15:54]</span>

$$
\mathrm{d}F=p\,\mathrm{d}A=p(z)\,L\,\mathrm{d}z,\qquad p(z)=\rho g\,(H-z).
$$

Dabei ist $H$ die Höhe des gesamten Wassers, gezählt von unten, und $z$ die Höhe über dem Boden <span class="zeit">[Aufn. 1:16:34]</span>. Ganz oben ($z=H$) gibt es keinen Schweredruck, dort kann die Mauer dünn sein. Je kleiner $z$ ist, desto größer ist der Schweredruck, deshalb wird die Mauer nach unten breiter <span class="zeit">[Aufn. 1:16:48]</span>. Die Gesamtkraft ist das Integral <span class="zeit">[Aufn. 1:17:09]</span>. Dabei ist $p$ der Überdruck gegenüber dem Luftdruck: Der Luftdruck wirkt auch auf die Luftseite der Mauer und hebt sich auf, deshalb zählt nur der Schweredruck des Wassers. Voraussetzungen der Formel: senkrechte, ebene Wand der Länge $L$ (das Wasser hat überall die Tiefe $H$ und die Wand die gleiche Länge), ruhendes Wasser mit konstanter Dichte, Kraft senkrecht zur Wand:

$$
F=\int_{0}^{H}\mathrm{d}F=\rho g L\int_{0}^{H}(H-z)\,\mathrm{d}z=\frac12\,\rho\,g\,L\,H^{2}.
$$

<figure id="abb-folie-stau">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_36_staumauer.jpg" alt="Folie 36: Beispiel Staumauer der Länge . wirkt in -Richtung auf die Mauer, die Mauer wird nach unten breiter. Folie des Dozenten." style="width:55%" loading="lazy" />

<figcaption>

Abbildung 7.3: Folie 36: Beispiel Staumauer der Länge $L$. $p(z)$ wirkt in $x$-Richtung auf die Mauer, die Mauer wird nach unten breiter. *Folie des Dozenten.*

</figcaption>

</figure>

<figure id="abb-folie-stau2">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_37_staumauer_aufsicht.jpg" alt="Folie 37: Staumauer, Ableiten der Kräfte auf die Bergwände (Aufsicht). Die gewölbte Mauer gibt die Kräfte an die Bergwände weiter. Folie des Dozenten." style="width:50%" loading="lazy" />

<figcaption>

Abbildung 7.4: Folie 37: Staumauer, Ableiten der Kräfte auf die Bergwände (Aufsicht). Die gewölbte Mauer gibt die Kräfte an die Bergwände weiter. *Folie des Dozenten.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Angriffspunkt und Kippmoment** (eigene Rechnung, nicht aus der Vorlesung). Das Drehmoment der Wasserkraft um den Fuß der Mauer ist $M=\int_0^H z\,\mathrm{d}F=\rho gL\int_0^H z(H-z)\,\mathrm{d}z=\tfrac16\rho gLH^{3}$. Der Angriffspunkt der Gesamtkraft liegt damit bei $M/F=H/3$ über dem Boden, nicht in der Mitte (gilt nur für diese senkrechte, ebene Rechteckwand mit linear wachsendem Überdruck; bei geneigten oder gewölbten Wänden ändert sich der Angriffspunkt). Beispiel: Für $H=50\,\mathrm m$ und $L=200\,\mathrm m$ ist $F=\tfrac12\cdot1000\cdot9{,}81\cdot200\cdot50^{2}\,\mathrm N=2{,}45\cdot10^{9}\,\mathrm N$ (etwa $250\,000$ Tonnen Gewichtskraft), der Angriffspunkt liegt bei $16{,}7\,\mathrm m$ und das Kippmoment beträgt $4{,}1\cdot10^{10}\,\mathrm{N\,m}$. *Gültigkeit:* eine senkrechte, ebene Mauer, ruhendes Wasser mit konstanter Dichte, Luftdruck auf beiden Seiten gleich (er hebt sich auf).

> [!UNSICHER] Noch nicht sicher
> Das Transkript bricht bei der Staumauer an mehreren Stellen ab (<span class="zeit">[Aufn. 1:15:33]</span> bis <span class="zeit">[Aufn. 1:17:38]</span>). Die Rechnung $\mathrm{d}F=p\,L\,\mathrm{d}z$ und das Ergebnis $F=\frac12\rho gLH^2$ stehen in meiner Mitschrift, der Dozent sagte „das Integral des Lebensrades“ (verstümmelt, gemeint: Integral über $z$). Warum die Mauer *gewölbt* ist (Folie 37), erklärte der Dozent in der Vorlesung nicht. Die Folie sagt nur „Ableiten der Kräfte auf Bergwände“.

### 7.4 Hydrostatisches Paradoxon, kommunizierende Röhren und Schlauchwaage

Aus $p=\rho gH$ folgt, dass der Druck auf die Bodenfläche eines Gefäßes bei gleicher Füllhöhe $H$ für alle Gefäßformen gleich ist: Die Füllhöhe ist überall gleich, die Füllmenge nicht <span class="zeit">[Aufn. 1:17:52]</span>. Das ist das **hydrostatische Paradoxon**, „was natürlich keines ist, weil wir ja wissen, was der Schweredruck ist“ <span class="zeit">[Aufn. 1:18:58]</span>. Das Wasser, das in einem sich nach außen erweiternden Gefäß seitlich liegt, trägt nicht zum Druck auf die Bodenfläche bei <span class="zeit">[Aufn. 1:18:37]</span>: Sein Gewicht wird zum Teil von der schrägen Gefäßwand getragen. Die Richtung ist: Die Flüssigkeit drückt senkrecht auf die Wand. Bei einem sich nach oben erweiternden Gefäß liegt die schräge Wand unter dem Wasser, die Kraft des Wassers auf die Wand zeigt nach außen und *unten*, die Gegenkraft der Wand auf das Wasser zeigt nach innen und *oben* und trägt einen Teil des Gewichts. Die Bodenkraft ist dann kleiner als das Gewicht. Bei einem sich verengenden Gefäß liegt die Wand über dem Wasser, die Kraft der Wand auf das Wasser zeigt nach unten, und die Bodenkraft ist größer als das Gewicht. Allgemein gilt: Gewicht des Wassers = Bodenkraft + vertikale Komponente der Wandkraft auf das Wasser, mit Vorzeichen (nach oben positiv).

<figure id="abb-folie-paradox">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_38_paradoxon.jpg" alt="Folie 38: Hydrostatisches Paradoxon. Vier Gefäße mit gleicher Bodenfläche und gleicher Füllhöhe : Der Druck auf den Boden ist in allen gleich. Folie d" style="width:60%" loading="lazy" />

<figcaption>

Abbildung 7.5: Folie 38: Hydrostatisches Paradoxon. Vier Gefäße mit gleicher Bodenfläche $A$ und gleicher Füllhöhe $H$: Der Druck auf den Boden ist in allen gleich. *Folie des Dozenten.*

</figcaption>

</figure>

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Bodenkraft
> Ein Gefäß mit der Bodenfläche $A=0{,}01\,\mathrm{m^2}$ und der Füllhöhe $H=0{,}5\,\mathrm m$ erfährt am Boden die Kraft $F=\rho gHA=1000\cdot9{,}81\cdot0{,}5\cdot0{,}01\,\mathrm N=49\,\mathrm N$. Das gilt für ein zylindrisches Gefäß ebenso wie für ein sich nach oben erweiterndes oder verengendes, auch wenn die Wassermenge verschieden ist. Die Kraft auf den *Boden* ist nicht notwendigerweise gleich dem Gewicht des Wassers: Bei einem sich nach oben erweiternden Gefäß ist sie kleiner, bei einem sich verengenden größer, den Unterschied nimmt die schräge Gefäßwand auf.

**Kommunizierende Röhren.** Verbindet man Gefäße unten miteinander und lässt die Flüssigkeit zur Ruhe kommen, ist die Flüssigkeitshöhe überall gleich, egal wie die Gefäße geformt oder geneigt sind <span class="zeit">[Aufn. 1:19:10]</span>. Das gilt für dieselbe Flüssigkeit mit gleichem Druck über beiden Spiegeln, wenn man Oberflächenspannung und Kapillarkräfte vernachlässigt (in sehr engen Röhren gilt es nicht). Wäre die Säule links viel höher, wäre der Schweredruck unten größer als bei der Nachbarsäule. Das müsste einen Ausgleich geben, weil es eine Kraft gibt, und der dauert, bis die Höhen überall gleich sind und überall der gleiche Druck herrscht <span class="zeit">[Aufn. 1:19:34]</span>.

<figure id="abb-folie-komm">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_39_kommunizierende_roehren.jpg" alt="Folie 39: Kommunizierende Röhren. Folie des Dozenten." style="width:60%" loading="lazy" />

<figcaption>

Abbildung 7.6: Folie 39: Kommunizierende Röhren. *Folie des Dozenten.*

</figcaption>

</figure>

**Schlauchwasserwaage.** Mit ihr überprüft man, ob zwei Punkte auf gleicher Höhe liegen <span class="zeit">[Aufn. 1:20:26]</span>. Ein Schlauch verbindet zwei senkrechte Messröhren, beide Wasserstände $h_1$ und $h_2$ werden abgelesen. Sind beide Punkte auf gleicher Höhe, sind die Wasserhöhen gleich. Sonst ergibt die Differenz $h_1-h_2$ den Höhenunterschied <span class="zeit">[Aufn. 1:20:44]</span>. Heute verwendet man andere Wasserwaagen, die Schlauchwaage ist manchmal noch aktuell, zum Beispiel für größere Entfernungen <span class="zeit">[Aufn. 1:20:56]</span>.

<figure id="abb-folie-schlauch">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_40_schlauchwasserwaage.jpg" alt="Folie 40: Schlauchwasserwaage. Die Höhendifferenz der Standpunkte ist . Folie des Dozenten." style="width:55%" loading="lazy" />

<figcaption>

Abbildung 7.7: Folie 40: Schlauchwasserwaage. Die Höhendifferenz der Standpunkte ist $h_2-h_1$. *Folie des Dozenten.*

</figcaption>

</figure>

### 7.5 Der Weinheber

Zum Schluss fragte der Dozent, ob jemand den **Weinheber** kennt <span class="zeit">[Aufn. 1:21:16]</span>. Im Gespräch wurde beschrieben, dass der Schlauch einmal gefüllt sein muss, dann laufe die Flüssigkeit von allein <span class="zeit">[Aufn. 1:21:53]</span>, „weil nämlich dann der Druck links größer ist als der Druck rechts“. Oben baue sich so eine Druckdifferenz auf, die die Flüssigkeit aus dem Fass herauszieht <span class="zeit">[Aufn. 1:21:53]</span>. Das Befüllen des Schlauchs war nicht Teil der Vorlesung und wird hier nicht beschrieben. Ansaugen mit dem Mund wird ausdrücklich nicht empfohlen.

<figure id="abb-folie-wein">

<img src="/abbildungen/exphy1/2026-12-16-elastizitaet-reibung-und-hydrostatik/folie_41_weinheber.jpg" alt="Folie 41: Weinheber. Am höchsten Punkt des Schlauchs sind die Drücke und angeschrieben, wobei gilt. Ich lese sie als die hydrostatischen Drücke, die s" style="width:55%" loading="lazy" />

<figcaption>

Abbildung 7.8: Folie 41: Weinheber. Am höchsten Punkt des Schlauchs sind die Drücke $p_0-h_1\rho g$ und $p_0-h_2\rho g$ angeschrieben, wobei $h_2>h_1$ gilt. Ich lese sie als die hydrostatischen Drücke, die sich ergäben, wenn man die beiden Flüssigkeitssäulen getrennt betrachtet. *Folie des Dozenten.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Wie der Weinheber wirklich funktioniert** (eigene Ausarbeitung, nicht aus der Vorlesung). An derselben Stelle einer zusammenhängenden Flüssigkeit kann nur *ein* Druck herrschen. Die zwei Ausdrücke der Folie sind deshalb *keine* gleichzeitig vorliegenden Drücke am Scheitel, sondern die hydrostatischen Drücke, die man für die beiden Schenkel getrennt ausrechnet: $p_0-\rho gh_1$ gilt für eine ruhende Säule vom Vorratsspiegel bis zum Scheitel (Höhe $h_1$ über dem Spiegel), $p_0-\rho gh_2$ für eine ruhende Säule vom offenen Auslauf bis zum Scheitel (Höhe $h_2$ über dem Auslauf, $h_2>h_1$). Weil der Auslauf tiefer liegt als der Vorratsspiegel, ist der erste Wert größer. Diese Druckdifferenz $\rho g(h_2-h_1)=\rho g\,\Delta h$ treibt die Strömung an, wobei $\Delta h$ der Höhenunterschied zwischen Vorratsspiegel und Auslauf ist.
>
> Die Strömung berechnet man mit der *Bernoulli-Gleichung*. Annahmen: stationäre, reibungsfreie, inkompressible Strömung, konstanter Schlauchquerschnitt, ein großes Vorratsgefäß (Spiegelgeschwindigkeit $\approx0$), der Schlauch bleibt vollständig gefüllt. Vom Spiegel (Höhe $0$, Druck $p_0$) zum Auslauf (Höhe $-\Delta h$, Druck $p_0$, Geschwindigkeit $v$) gilt
>
> $$
> p_0=p_0+\tfrac12\rho v^2-\rho g\Delta h\quad\Longrightarrow\quad v=\sqrt{2g\,\Delta h}.
> $$
>
> Vom Spiegel zum Scheitel (Höhe $h_1$, gleiche Geschwindigkeit $v$) gilt $p_0=p_S+\tfrac12\rho v^2+\rho gh_1$. Mit $\tfrac12\rho v^2=\rho g\Delta h$ folgt der *eine* Druck am Scheitel
>
> $$
> p_S=p_0-\rho g\,(h_1+\Delta h)=p_0-\rho g\,h_2 .
> $$
>
> Er stimmt mit dem zweiten Ausdruck der Folie überein. Der erste Ausdruck $p_0-\rho gh_1$ wäre der Druck bei ruhender Flüssigkeit, die Differenz $\rho g\Delta h=\tfrac12\rho v^2$ ist genau der Druckanteil, der die Flüssigkeit auf die Geschwindigkeit $v$ beschleunigt.
>
> **Grenze der Steighöhe.** Der Druck am Scheitel darf den Dampfdruck $p_D$ der Flüssigkeit nicht unterschreiten, sonst bilden sich Dampfblasen und die Flüssigkeitssäule reißt ab (Kavitation, aus der Flüssigkeit austretende Gase wirken ebenso). Aus $p_S\ge p_D$ folgt $h_2\le(p_0-p_D)/(\rho g)$. Für Wasser ($p_0=101\,\mathrm{kPa}$, $p_D\approx2{,}3\,\mathrm{kPa}$ bei $20^\circ\mathrm C$) ergibt das $h_2\le10{,}1\,\mathrm m$. Die oft genannten rund $10\,\mathrm m$ sind ein *idealisierter Grenzwert* (Höhe des Scheitels über dem Auslauf). In der Praxis ist die erreichbare Höhe deutlich kleiner wegen gelöster Gase, Reibung und Luftblasen.

Der Auftrieb, der als Nächstes kommen sollte, wurde auf nach den Weihnachtsferien verschoben <span class="zeit">[Aufn. 1:22:24]</span>. Der Dozent schloss mit Weihnachtswünschen <span class="zeit">[Aufn. 1:22:32]</span>.

> [!UNSICHER] Noch nicht sicher
> Das Transkript zum Weinheber (<span class="zeit">[Aufn. 1:21:23]</span> bis <span class="zeit">[Aufn. 1:21:53]</span>) enthält ein Gespräch mit mehreren Sprechern und ist teilweise verstümmelt. Der Hinweis auf „Kochfass“ im Transkript ist vermutlich verhört. Der Auftrieb ist noch nicht behandelt, der Dozent nannte ihn für das nächste Mal.

<a id="chap-uebungen"></a>

## 8 Übungsaufgaben

Versuche zuerst alle Aufgaben selbst. Die Lösungen stehen am Ende des Kapitels. Verwende $g=9{,}81\,\mathrm{m/s^2}$. Zahlenwerte für Materialien ($G=80\,\mathrm{GPa}$, $E=210\,\mathrm{GPa}$ für Stahl) sind Näherungswerte. Die Vorlesung selbst stellte keine Aufgaben.

### Elastizität

1.  Ein Stahldraht mit $R=0{,}5\,\mathrm{mm}$ und $L=1\,\mathrm m$ ($G=80\,\mathrm{GPa}$) wird mit dem Drehmoment $0{,}01\,\mathrm{N\,m}$ verdrillt. Berechne das Richtmoment $D_r$ und den Verdrehwinkel $\varphi$. Welchen Wert bekommt man bei halbem Radius?

2.  Der Draht aus Aufgabe 1 trägt einen Körper mit $I=10^{-5}\,\mathrm{kg\,m^2}$. Berechne die Schwingungsdauer $T=2\pi\sqrt{I/D_r}$.

3.  Leite für einen *Hohlzylinder* mit Innenradius $R_i$ und Außenradius $R_a$ das Richtmoment her.

4.  Ein Stahllineal ($E=210\,\mathrm{GPa}$) mit $L=0{,}3\,\mathrm m$, $b=25\,\mathrm{mm}$ und $d=1\,\mathrm{mm}$ ist an einem Ende eingespannt. Am freien Ende hängt $F_0=1\,\mathrm N$. Berechne die Durchbiegung $y(L)=4F_0L^3/(Ebd^3)$ und die Durchbiegung bei doppelter Dicke.

5.  Zeige, dass die Zugspannung an der Oberseite eines Balkens bei $x=0$ den Wert $\sigma_{\max}=6F_0L/(bd^2)$ hat. Verwende $\sigma=Ez/R_\mathrm{K}$ und $M_y=Ebd^3/(12R_\mathrm{K})=F_0L$.

6.  Stahl wird um $\varepsilon=10^{-3}$ gedehnt. Berechne $\sigma$ und die Energiedichte $W/V=\tfrac12E\varepsilon^2$.

### Reibung

1.  Ein Klotz beginnt auf einer schiefen Ebene bei $\alpha_{\max}=30^\circ$ zu gleiten. Berechne $\mu_H$. Ändert sich der Winkel, wenn man den Klotz mit einem zweiten gleichen Klotz belastet?

2.  Ein Körper der Masse $5\,\mathrm{kg}$ liegt auf einer waagerechten Fläche mit $\mu_H=0{,}4$ und $\mu_G=0{,}3$. Welche Kraft braucht man, um ihn loszureißen, und welche, um ihn gleichförmig zu schieben?

3.  Ein Wagenrad ($r=0{,}35\,\mathrm m$, $F_N=10\,000\,\mathrm N$) hat $\mu_R=2\,\mathrm{mm}$. Berechne die Rollreibungskraft $F_R=\mu_RF_N/r$. Wie ändert sie sich, wenn der Radius verdoppelt wird?

4.  Ein Rad rollt auf einer schiefen Ebene bei $\alpha_{\max}=1{,}2^\circ$ gerade an. Wie groß ist $\mu_R$ bei $r=0{,}35\,\mathrm m$?

### Hydrostatik

1.  Eine Kaffeetasse mit Radius $4\,\mathrm{cm}$ rotiert mit $2\,\mathrm{s^{-1}}$ (Umdrehungen pro Sekunde). Wie viel höher steht der Rand als die Mitte?

2.  Leite aus $F_x=p\,\mathrm dy\,\mathrm dz-(p+\partial_xp\,\mathrm dx)\,\mathrm dy\,\mathrm dz$ die Druckkraft $\boldsymbol{F}_p=-\nabla p\,\mathrm dV$ her. Wie lautet das Gleichgewicht mit der Gewichtskraft, und was folgt daraus für $\mathrm dp/\mathrm dz$ (mit $z$ nach oben)?

3.  Eine hydraulische Presse hat die Kolbenflächen $A_1=2\,\mathrm{cm^2}$ und $A_2=200\,\mathrm{cm^2}$. Mit welcher Kraft $F_1$ muss man drücken, um eine Last von $F_2=5000\,\mathrm N$ zu heben? Welchen Weg macht dabei der kleine Kolben, wenn sich der große um $1\,\mathrm{cm}$ hebt?

4.  Berechne den Überdruck und den Absolutdruck ($p_0=101\,\mathrm{kPa}$) in $10\,\mathrm m$ Wassertiefe und in $5\,\mathrm{cm}$ Quecksilbertiefe ($\rho=13\,600\,\mathrm{kg/m^3}$). Um wie viel Prozent verkleinert sich das Volumen von Wasser bei $\Delta p=10^7\,\mathrm{Pa}$ ($\kappa=5\cdot10^{-10}\,\mathrm{m^2/N}$)?

5.  Zwei Gefäße haben dieselbe Bodenfläche $A=0{,}01\,\mathrm{m^2}$ und dieselbe Füllhöhe $H=0{,}5\,\mathrm m$, aber das eine fasst $5\,\mathrm l$, das andere $2\,\mathrm l$. Berechne die Kraft auf den Boden in beiden Fällen.

6.  Eine Staumauer ist $L=200\,\mathrm m$ lang, das Wasser steht $H=50\,\mathrm m$ hoch. Berechne die Gesamtkraft, die Höhe des Angriffspunkts und das Kippmoment um den Fuß.

7.  Ein Weinheber hat den Scheitel $h_1=0{,}3\,\mathrm m$ über dem Vorratsspiegel, der Auslauf liegt $\Delta h=0{,}5\,\mathrm m$ unter dem Spiegel. Berechne die Ausflussgeschwindigkeit (reibungsfrei), den Druck am Scheitel und die größte Scheitelhöhe $h_2$ über dem Auslauf, die für Wasser (Dampfdruck $2{,}3\,\mathrm{kPa}$, $p_0=101\,\mathrm{kPa}$) im Idealfall möglich ist.

### Lösungen

1.  $D_r=\tfrac{\pi}{2}\cdot80\cdot10^{9}\cdot(0{,}5\cdot10^{-3})^{4}/1=7{,}85\cdot10^{-3}\,\mathrm{N\,m/rad}$. $\varphi=M/D_r=1{,}27\,\mathrm{rad}\approx73^\circ$. Bei halbem Radius ist $D_r$ um den Faktor $2^{4}=16$ kleiner, $D_r=4{,}9\cdot10^{-4}\,\mathrm{N\,m/rad}$.

2.  $T=2\pi\sqrt{10^{-5}/7{,}85\cdot10^{-3}}=0{,}224\,\mathrm s$.

3.  $M=G\,\frac{2\pi\varphi}{L}\int_{R_i}^{R_a}r^{3}\mathrm dr=G\,\frac{\pi\varphi}{2L}(R_a^{4}-R_i^{4})$, also $D_r=\frac{\pi G}{2L}(R_a^4-R_i^4)$.

4.  $y(L)=4\cdot1\cdot0{,}3^{3}/(210\cdot10^{9}\cdot0{,}025\cdot10^{-9})=0{,}0206\,\mathrm m=2{,}06\,\mathrm{cm}$. Bei doppelter Dicke wird $d^3$ achtmal so groß, die Durchbiegung ist $0{,}26\,\mathrm{cm}$.

5.  Bei $x=0$ ist das äußere Moment $F_0L$. Aus $M_y=Ebd^{3}/(12R_\mathrm{K})=F_0L$ folgt $E/R_\mathrm{K}=12F_0L/(bd^{3})$. An der Oberseite ist $z=d/2$, also $\sigma_{\max}=E\,\tfrac{d}{2R_\mathrm{K}}=\tfrac{d}{2}\cdot\tfrac{12F_0L}{bd^{3}}=\tfrac{6F_0L}{bd^{2}}$.

6.  $\sigma=E\varepsilon=210\cdot10^{9}\cdot10^{-3}=2{,}1\cdot10^{8}\,\mathrm{Pa}=210\,\mathrm{MPa}$. $W/V=\tfrac12E\varepsilon^2=1{,}05\cdot10^{5}\,\mathrm{J/m^3}$.

7.  $\mu_H=\tan30^\circ=0{,}577$. Der Winkel ändert sich nicht, weil die Masse in $mg\sin\alpha=\mu_Hmg\cos\alpha$ herausfällt.

8.  Losreißen: $F=\mu_Hmg=0{,}4\cdot5\cdot9{,}81=19{,}6\,\mathrm N$. Gleichförmig schieben: $F=\mu_Gmg=14{,}7\,\mathrm N$.

9.  $F_R=2\cdot10^{-3}\cdot10^{4}/0{,}35=57\,\mathrm N$. Bei doppeltem Radius halbiert sich $F_R$ auf $28{,}6\,\mathrm N$ (bei gleichem $\mu_R$ und $F_N$).

10. $\mu_R=r\tan\alpha_{\max}=0{,}35\cdot\tan1{,}2^\circ=0{,}35\cdot0{,}0209=7{,}3\,\mathrm{mm}$.

11. $\Delta z=\omega^2R^2/(2g)$ mit $\omega=4\pi\,\mathrm{s^{-1}}$: $(157{,}9)\cdot0{,}0016/(19{,}62)=0{,}0129\,\mathrm m=1{,}3\,\mathrm{cm}$.

12. Der Term $p\,\mathrm dy\,\mathrm dz$ hebt sich weg, es bleibt $F_x=-\partial_xp\,\mathrm dx\,\mathrm dy\,\mathrm dz=-\partial_xp\,\mathrm dV$. Analog für $y$ und $z$, zusammen $\boldsymbol{F}_p=-\nabla p\,\mathrm dV$. Mit dem Gewicht $\rho\boldsymbol{g}\,\mathrm dV$ lautet das Gleichgewicht $-\nabla p\,\mathrm dV+\rho\boldsymbol{g}\,\mathrm dV=0$, also $\nabla p=\rho\boldsymbol{g}$. Mit $\boldsymbol{g}=(0,0,-g)$ folgt $\mathrm dp/\mathrm dz=-\rho g$.

13. $F_1=F_2A_1/A_2=5000\cdot2/200=50\,\mathrm N$. Wegen $A_1s_1=A_2s_2$ ist $s_1=s_2A_2/A_1=1\,\mathrm{cm}\cdot100=100\,\mathrm{cm}=1\,\mathrm m$.

14. Wasser: Überdruck $\rho gH=1000\cdot9{,}81\cdot10=9{,}81\cdot10^{4}\,\mathrm{Pa}$, Absolutdruck $p_0+\rho gH=1{,}99\cdot10^{5}\,\mathrm{Pa}$. Quecksilber: Überdruck $13\,600\cdot9{,}81\cdot0{,}05=6{,}67\cdot10^{3}\,\mathrm{Pa}$, Absolutdruck $101\,000+6\,670\approx107{,}7\,\mathrm{kPa}$. $\Delta V/V=-\kappa\Delta p=-0{,}5\,\%$.

15. In beiden Gefäßen $F=\rho gHA=1000\cdot9{,}81\cdot0{,}5\cdot0{,}01=49\,\mathrm N$ (hydrostatisches Paradoxon). Das Gewicht des Wassers ist $49\,\mathrm N$ bei $5\,\mathrm l$ und $19{,}6\,\mathrm N$ bei $2\,\mathrm l$, die Bodenkraft ist nicht notwendigerweise gleich dem Gewicht (beim zweiten Gefäß größer, die Wand trägt den Rest).

16. $F=\tfrac12\rho gLH^{2}=\tfrac12\cdot1000\cdot9{,}81\cdot200\cdot2500=2{,}45\cdot10^{9}\,\mathrm N$. Angriffspunkt $H/3=16{,}7\,\mathrm m$. Kippmoment $F\cdot H/3=4{,}09\cdot10^{10}\,\mathrm{N\,m}$ (gleich $\rho gLH^3/6$).

17. $v=\sqrt{2g\Delta h}=\sqrt{2\cdot9{,}81\cdot0{,}5}=3{,}13\,\mathrm{m/s}$. Der Druck am Scheitel ist $p_S=p_0-\rho g(h_1+\Delta h)=101\,000-1000\cdot9{,}81\cdot0{,}8=93{,}2\,\mathrm{kPa}$ (Scheitel $h_2=0{,}8\,\mathrm m$ über dem Auslauf). Aus $p_S\ge p_D$ folgt $h_2\le(101\,000-2300)/(1000\cdot9{,}81)=10{,}06\,\mathrm m$, im Idealfall etwa $10\,\mathrm m$. In der Praxis liegt die Grenze niedriger (gelöste Gase, Reibung).

<a id="chap-uebersicht"></a>

## 9 Übersicht: hervorgehobene Inhalte

Diese Übersicht sammelt alle Inhalte, die in der Vorlesung oder in meiner Mitschrift hervorgehoben wurden. Die Spalten zeigen, von wem die Hervorhebung stammt:

- **D**: Hervorhebung durch den Dozenten (roter Rahmen auf der Folie, Unterstreichung oder Rahmen an der Tafel, ausdrückliche Aussage in der Aufnahme).

- **M**: Hervorhebung in meiner eigenen Mitschrift (Rahmen, Markierung, Randnotiz).

Eigene didaktische Empfehlungen stehen nie in dieser Tabelle, sondern in den blauen Merkkästen. Ein Prüfungshinweis wurde in dieser Stunde nicht gegeben.

| Inhalt | Gleichung | Hervorhebung | Kap. |
|:---|:---|:---|---:|
| Torsion, Richtmoment | $M=G\frac{\pi\varphi}{2L}R^4$, $D_r=\frac\pi2G\frac{R^4}{L}$ | **D:** Unterstreichung an der Tafel, „Richtmoment“ ausdrücklich genannt <span class="zeit">[Aufn. 0:15:55]</span>. **M:** Ergebnis unterstrichen. | [2](#chap-torsion) |
| Biegung | $\frac{1}{R_\mathrm{K}}=\frac{12F_0(L-x)}{Ebd^3}$ | **D:** Tafel „maximale Krümmung bei $x=0$“, Erklärung <span class="zeit">[Aufn. 0:31:42]</span>. **M:** nur Verweis auf Folien 10 und 11. | [3](#chap-biegung) |
| Arbeit je Volumen, Hysterese | $\frac WV=\int\sigma\,\mathrm d\varepsilon=\frac12E\varepsilon^2$ | **D:** „eine ganz wichtige“ Sache <span class="zeit">[Aufn. 0:34:15]</span>. **M:** Klammer an der Fläche unter der Kurve. | [4](#chap-hysterese) |
| Haftreibung | $F_H^{\max}=\mu_HF_N$ (tatsächlich $F_H\le\mu_HF_N$), $\mu_H=\tan\alpha_{\max}$ | **D:** roter Rahmen Folie 22, $\mu_H$ dimensionslos <span class="zeit">[Aufn. 0:41:02]</span>. **M:** keine. | [5](#chap-reibung) |
| Gleitreibung | $F_G=\mu_GF_N$, typisch $\mu_G<\mu_H$ | **D:** roter Rahmen Folie 24, Aussage <span class="zeit">[Aufn. 0:48:41]</span>. **M:** keine. | [5](#chap-reibung) |
| Rollreibung | $M_R=\mu_RF_N$, $[\mu_R]=\mathrm m$, $\mu_R=r\tan\alpha_{\max}$ | **D:** roter Rahmen Folie 25 und 27, Hinweis zur Dimension <span class="zeit">[Aufn. 0:49:31]</span>. **M:** Skizze Traktorreifen. | [5](#chap-reibung) |
| Rotations­paraboloid | $z=\frac{\omega^2}{2g}r^2+c$ | **M:** gelb markiert, „Ast einer Parabel“. **D:** keine. | [6](#chap-druck) |
| Statischer Druck | $p=F/A$ (isotrop, nicht überall gleich) | **D:** roter Rahmen Folie 30. **M:** keine. | [6](#chap-druck) |
| Druckkraft auf Flüssigkeitselement | $\boldsymbol{F}_p=-\nabla p\,\mathrm dV$, Gleichgewicht $\nabla p=\rho\boldsymbol{g}$ | **D:** gerahmt, „es braucht einen Druckgradienten“ <span class="zeit">[Aufn. 1:06:35]</span>. **M:** keine. | [6](#chap-druck) |
| Hydraulische Presse | $F_1/F_2=A_1/A_2$ | **D:** Rahmen Folie 33. **M:** blauer Rahmen mit eingekreistem Kreuz. | [6](#chap-druck) |
| Schweredruck | $p=\rho gH$ (Überdruck), $p=p_0+\rho gH$ | **D:** roter Rahmen Folie 34, Aussage <span class="zeit">[Aufn. 1:13:37]</span>. **M:** blauer Rahmen. | [7](#chap-schweredruck) |
| Kompressibilität | $\kappa=-\frac1V\frac{\partial V}{\partial p}$ | **D:** roter Rahmen Folie 35, Aussage <span class="zeit">[Aufn. 1:14:26]</span>. **M:** keine. | [7](#chap-schweredruck) |

### Inhalte ohne ausdrückliche Hervorhebung

- Die **Staumauer** mit $F=\frac12\rho gLH^2$ und das **hydrostatische Paradoxon** wurden ausführlich behandelt, aber nicht hervorgehoben. Das Ergebnis der Staumauer steht in meiner Mitschrift ohne Markierung.

- Die Versuche (schiefe Ebene, Schwamm, Kaffeetasse) und der Weinheber sind Demonstrationen ohne Formel.

### Wie sicher sind diese Angaben?

- Die Rahmen auf den Folien habe ich aus der Folien-Datei des Dozenten gelesen (rote Rahmen), die Markierungen an der Tafel aus den Fotos und die der Mitschrift bei $260\,\mathrm{dpi}$.

- Das Transkript ist besonders bei <span class="zeit">[Aufn. 0:24:09]</span> bis <span class="zeit">[Aufn. 0:25:58]</span>, <span class="zeit">[Aufn. 0:43:28]</span> bis <span class="zeit">[Aufn. 0:47:06]</span> (Lücke), <span class="zeit">[Aufn. 1:09:25]</span> bis <span class="zeit">[Aufn. 1:09:56]</span>, <span class="zeit">[Aufn. 1:15:33]</span> bis <span class="zeit">[Aufn. 1:17:38]</span> und <span class="zeit">[Aufn. 1:21:23]</span> bis <span class="zeit">[Aufn. 1:21:53]</span> lückenhaft.

- Die automatisch erzeugte Zusammenfassung zählt nicht als Quelle für Hervorhebungen.

- Ob der Rahmen auf Folie 33 (hydraulische Presse) rot oder anders gefärbt ist, habe ich nicht erkannt. Er ist da, daher steht er als Hervorhebung des Dozenten.

<a id="chap-anhang"></a>

## 10 Anhang

<a id="sec-fehlerliste"></a>

### 10.1 Fehler und Unklarheiten in Tafel, Folie und Transkript

| Stelle | Aussage | Richtig oder unklar |
|:---|:---|:---|
| Vorlesung vom 15. Dezember (Präzession) | „Wegen $\boldsymbol{M}\parallel\boldsymbol{L}$“ | Der Dozent stellte am 16. Dezember klar: $\boldsymbol{M}\perp\boldsymbol{L}$, aber $\mathrm d\boldsymbol{L}\parallel\boldsymbol{M}$ (Abschnitt [1.2](#sec-praezession)). |
| Folie 26 und Folie 27 (Rollreibung) | $F_R=M_R/r$ und $\mu_R=r\tan\alpha_{\max}$ | Beides gilt für kleine $\mu_R/r$. Die Beschriftung mit $F$ und $S$ auf Folie 27 ist klein und nur im Zusammenhang lesbar. |
| Tafel zur Biegung (Gleichgewicht) | $\frac{Ebd^3}{12r}=-(L-x)F_0$ mit Minuszeichen | Vorzeichenkonvention der Krümmung. Für den Betrag gilt $1/R_\mathrm{K}=12F_0(L-x)/(Ebd^3)$. |
| Aufnahme <span class="zeit">[Aufn. 0:21:15]</span> bis <span class="zeit">[Aufn. 0:21:45]</span> | Beschreibung des Winkels $\varphi$ | Transkript verstümmelt. Die Definition $\Delta\ell=z\varphi$ stammt aus Folie 12. |
| Aufnahme <span class="zeit">[Aufn. 0:51:43]</span> (Rollreibung, Zahlen) | „4 Newton, 5 Newton, 0,6“ | Nicht verwertbar. Nur die Größenordnung ist sicher (Abschnitt [5.5](#sec-roll)). |
| Folie 12 und Tafel (Biegung) | $p=-\sigma=-E\vert z\vert /r$ unterhalb der neutralen Faser | Vorzeichenfehler: Wegen $\sigma<0$ ist $p=-\sigma=+E\vert z\vert /R_\mathrm{K}$ (Abschnitt 3.3). |
| Folie 31 (Druckkraft) | Beschriftung $p+\frac{\partial p}{\partial z}\mathrm dy$ an der $y$-Fläche | Indexfehler: richtig $p+\frac{\partial p}{\partial y}\mathrm dy$ (Abschnitt 6.4). Die Folie bleibt unverändert. |
| Aufnahme <span class="zeit">[Aufn. 1:06:44]</span> (Druck konstant) | „Im Gleichgewicht ist der Druck konstant“ | Gilt nur ohne Körperkräfte. Mit Schwerkraft ist $\nabla p=\rho\boldsymbol{g}$ (Abschnitt [6.5.1](#sec-gleichgewicht)). |
| Aufnahme, Folie 34 und Tafel (Schweredruck) | $p=\rho gH$ | Überdruck. Der Absolutdruck ist $p_0+\rho gH$. Die Tafel zählt $z$ nach unten, Folie 34 nach oben (Abschnitt 7.1). |
| Folie 41 (Weinheber) | zwei Drücke am höchsten Punkt | Zwei gleichzeitige Drücke an einer Stelle gibt es nicht. Es sind die hydrostatischen Drücke der getrennt betrachteten Schenkel (Abschnitt 7.5). |
| Exkurs <span class="zeit">[Aufn. 0:06:26]</span> (Paul-Falle) | „zwei Ringe“ | Ringelektrode und zwei Endkappen (Abschnitt 1.3). |
| Exkurs <span class="zeit">[Aufn. 0:02:47]</span> bis <span class="zeit">[Aufn. 0:03:07]</span> (Magnetkreisel) | Der rotierende Kreisel sei wie ein zeitlich gewechseltes Sattelpotenzial | Levitron: gyroskopische Stabilisierung durch den Eigendrehimpuls, nicht parametrisch (Abschnitt 1.3). |
| Aufnahme <span class="zeit">[Aufn. 1:09:25]</span> (Presse) | „Auch physische Maschine“ | Nicht zu verstehen. |
| Aufnahme <span class="zeit">[Aufn. 1:17:09]</span> (Staumauer) | „Integral des Lebensrades“ | Gemeint ist die Integration über die Höhe $z$. |

### 10.2 Offene Punkte

- Die Vorführung der hydraulischen Presse fiel aus und soll im nächsten Jahr folgen. Der Auftrieb (Kapitel 6.2.1.3) kommt ebenfalls erst nach den Ferien.

- Die genauen Kraftwerte beim Rollreibungsversuch sind nicht belegt.

- Welches Gerät der Magnetkreisel im Exkurs war und ob es ein Levitron-Typ ist, weiß ich nicht.

- Die Einordnungen zum Levitron, zum rotierenden Sattel, zur Paul-Falle und zur Laserpinzette stützen sich auf die genannten Veröffentlichungen und allgemein bekanntes Wissen. Ich habe die Originalarbeiten nicht vollständig gelesen.

- Die Folien 13 und 14 der Vorlesung (zwischen Hysterese und Härte, Spannungs-Dehnungs-Diagramm des Stabes) habe ich nicht gesondert behandelt, sie sind im Folienstapel enthalten. Folie 17 (Titel Reibung) ist ein Bild und enthält keine Aussage.

- Die Probeklausur und ihre Lösung (Serie 11), die im selben Ordner liegen, sind nicht Teil dieses Skripts.

### 10.3 Nachrechnungen

Folgende Aussagen habe ich selbst nachgerechnet (symbolisch mit sympy und numerisch):

- $\int_0^R2\pi G\varphi r^3/L\,\mathrm dr=\pi G\varphi R^4/(2L)$ und damit $D_r=\pi GR^4/(2L)$.

- $\int_{-d/2}^{d/2}bEz^2/R_\mathrm{K}\,\mathrm dz=Ebd^3/(12R_\mathrm{K})$, die zweimalige Integration zu $y(L)=4F_0L^3/(Ebd^3)$ und $\sigma_{\max}=6F_0L/(bd^2)$.

- $\int_0^\varepsilon E\varepsilon'\,\mathrm d\varepsilon'=\tfrac12E\varepsilon^2$.

- Die Bernoulli-Rechnung zum Weinheber ($v=\sqrt{2g\Delta h}$, $p_S=p_0-\rho gh_2$, $h_2\le10{,}1\,\mathrm m$).

- $\int\omega^2r/g\,\mathrm dr=\omega^2r^2/(2g)$, $\int_0^H\rho g(H-z)L\,\mathrm dz=\tfrac12\rho gLH^2$, das Moment $\rho gLH^3/6$ und der Angriffspunkt $H/3$.

- Alle Zahlenbeispiele und die Lösungen der Aufgaben.

### 10.4 Quellen

- Folien des Dozenten zur Vorlesung Experimentalphysik 1, Wintersemester 2026/27, Kapitel 6 (Datei `6_exphys1_ws2026_fest_fl_gasf`, Folien 9 bis 41), gerendert und für das Skript zugeschnitten. Die Folien nennen als Quellen W. Demtröder, Experimentalphysik 1 (Springer, 2013) und L. Bergmann, C. Schaefer, Lehrbuch der Experimentalphysik 1 (de Gruyter, 2008) sowie A. Recknagel, Physik, Mechanik (VEB, 1980).

- Tafelbilder und Fotos der Versuche (eigene Fotos, am 16. Dezember 2026 aufgenommen).

- Eigene handschriftliche Mitschrift (GoodNotes, fünf Seiten).

- Zu den Einordnungen im Exkurs: M. V. Berry, The Levitron: an adiabatic trap for spins, Proc. R. Soc. A 452, 1207 (1996); W. Rueckner, J. Georgi, D. Goodale, D. Rosenberg, Rotating saddle Paul trap, Am. J. Phys. 63, 186 (1995); A. Ashkin, J. M. Dziedzic, J. E. Bjorkholm, S. Chu, Observation of a single-beam gradient force optical trap for dielectric particles, Opt. Lett. 11, 288 (1986); Nobelpreis für Physik 1989 (Ramsey, Dehmelt, Paul) und 2018 (Ashkin, Mourou, Strickland), nobelprize.org.

- Tonaufnahme der Vorlesung und des Exkurses mit automatischem Transkript (nicht im Repository). Die automatisch erzeugte Zusammenfassung wurde nicht als Quelle für Aussagen benutzt.

- Zahlenwerte aus der Literatur: Schermodul von Stahl $80\,\mathrm{GPa}$, Elastizitätsmodul $210\,\mathrm{GPa}$ (gängige Näherungswerte, nur in Beispielen und Aufgaben benutzt), Dichte von Wasser $1000\,\mathrm{kg/m^3}$ und von Quecksilber $13\,600\,\mathrm{kg/m^3}$.

Die Folien und Tafelbilder gehören dem Dozenten beziehungsweise den genannten Autoren. Die Lizenz des Repositories gilt nicht für sie.

<a id="chap-weitere-uebungen"></a>

## 11 Weitere Übungen, Selbsttests, Wissensfragen und Rechenbeispiele

Dieses Kapitel sammelt eigene Aufgaben, Selbsttests, Wissensfragen und Rechenbeispiele zum Stoff der Stunde. Sie stammen nicht vom Dozenten und sind keine Aufgaben aus bewerteten Übungsblättern. Alle Zahlenwerte sind nachgerechnet. Die Kästen haben dieselben Farben wie im übrigen Text, die cyanfarbenen sind Selbsttests, die grünen Rechenbeispiele und Musterantworten.

### 11.1 Aufgaben

1.  Ein Draht ($G=80\,\mathrm{GPa}$) mit $R=0{,}2\,\mathrm{mm}$ und $L=0{,}5\,\mathrm m$ wird mit $2\cdot10^{-4}\,\mathrm{N\,m}$ verdrillt. Berechne $D_r$ und $\varphi$.

2.  Ein Balken ($E=70\,\mathrm{GPa}$, $b=2\,\mathrm{cm}$, $d=1\,\mathrm{cm}$, $L=0{,}5\,\mathrm m$) wird am Ende mit $F_0=20\,\mathrm N$ belastet. Berechne $y(L)$ und $\sigma_{\max}$.

3.  Aluminium wird um $\varepsilon=2\cdot10^{-3}$ gedehnt ($E=70\,\mathrm{GPa}$). Berechne $\sigma$ und $W/V$.

4.  Ein Klotz rutscht bei $\alpha_{\max}=22^\circ$. Berechne $\mu_H$. Welcher Winkel gilt bei $\mu_H=0{,}9$?

5.  Ein Rad ($r=0{,}25\,\mathrm m$) rollt auf einer schiefen Ebene bei $1{,}5^\circ$ gerade an. Berechne $\mu_R$ und für $F_N=800\,\mathrm N$ die Kraft $F_R$ auf waagerechter Bahn.

6.  Eine Flüssigkeit rotiert mit $\omega=10\,\mathrm{s^{-1}}$. Wie groß ist der Höhenunterschied zwischen $r=0$ und $r=5\,\mathrm{cm}$?

7.  Eine Presse hat $A_1=5\,\mathrm{cm^2}$ und $A_2=250\,\mathrm{cm^2}$. Wie groß ist $F_2$ bei $F_1=80\,\mathrm N$, und welchen Weg macht der große Kolben bei $10\,\mathrm{cm}$ Weg des kleinen?

8.  Berechne die Kraft auf einen Damm mit $L=30\,\mathrm m$ und $H=8\,\mathrm m$ sowie die Höhe des Angriffspunkts.

**Lösungen.**

1.  $D_r=\frac\pi2\cdot80\cdot10^9\cdot(0{,}2\cdot10^{-3})^4/0{,}5=4{,}02\cdot10^{-4}\,\mathrm{N\,m/rad}$, $\varphi=2\cdot10^{-4}/4{,}02\cdot10^{-4}=0{,}50\,\mathrm{rad}$ (etwa $28{,}5^\circ$).

2.  $y(L)=4\cdot20\cdot0{,}5^3/(70\cdot10^9\cdot0{,}02\cdot10^{-6})=7{,}14\,\mathrm{mm}$. $\sigma_{\max}=6\cdot20\cdot0{,}5/(0{,}02\cdot10^{-4})=30\,\mathrm{MPa}$.

3.  $\sigma=140\,\mathrm{MPa}$, $W/V=\frac12\cdot70\cdot10^9\cdot4\cdot10^{-6}=1{,}4\cdot10^5\,\mathrm{J/m^3}$.

4.  $\mu_H=\tan22^\circ=0{,}404$. Für $0{,}9$ ist $\alpha_{\max}=42{,}0^\circ$.

5.  $\mu_R=0{,}25\cdot\tan1{,}5^\circ=6{,}5\,\mathrm{mm}$, $F_R=\mu_RF_N/r=6{,}5\cdot10^{-3}\cdot800/0{,}25=21\,\mathrm N$.

6.  $\Delta z=\omega^2R^2/(2g)=100\cdot0{,}0025/19{,}62=1{,}27\,\mathrm{cm}$.

7.  $F_2=80\cdot250/5=4000\,\mathrm N$, Weg $s_2=10\,\mathrm{cm}\cdot5/250=0{,}2\,\mathrm{cm}$.

8.  $F=\frac12\cdot1000\cdot9{,}81\cdot30\cdot64=9{,}42\cdot10^6\,\mathrm N$, Angriffspunkt $8/3=2{,}67\,\mathrm m$.

### 11.2 Selbsttests mit Musterantworten

**Torsion eines Drahtes**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Woher kommen die drei Potenzen von $r$ im Integral?
>
> 2.  Was ändert sich am Richtmoment, wenn man den Draht doppelt so lang macht?
>
> **Muster:** (1) $\mathrm dA\propto r$ (Umfang), $\tau\propto r$ (Scherwinkel $\propto r\varphi$), Hebelarm $r$. (2) $D_r\propto1/L$, es halbiert sich.

**Biegung eines Balkens**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum ist die Krümmung bei $x=0$ am größten?
>
> 2.  Welche Schicht wird bei der Biegung weder gedehnt noch gestaucht?
>
> **Muster:** (1) Das Moment der Kraft $F_0$ ist $(L-x)F_0$, am Einspannpunkt ist der Hebelarm am längsten. (2) Die neutrale Faser bei $z=0$.

**Arbeit, elastische Hysterese und Härte**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was bedeutet die Fläche der Hystereseschleife?
>
> 2.  Wie groß ist $W/V$ für $\sigma=E\varepsilon$?
>
> **Muster:** (1) Die bei einem Durchlauf dissipierte Energiedichte (Energie je Ausgangsvolumen). Sie wird in Wärme umgesetzt, bei plastischer Verformung oder bei viskoelastischem Verhalten. (2) $\frac12E\varepsilon^2$.

**Reibung zwischen festen Körpern**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum rutschen ein leichter und ein schwerer Klotz aus demselben Material beim gleichen Winkel?
>
> 2.  Welche Einheit hat $\mu_R$, und warum?
>
> **Muster:** (1) Die Masse kürzt sich in $mg\sin\alpha=\mu_Hmg\cos\alpha$, $\mu_H=\tan\alpha_{\max}$. (2) Meter, weil $\mu_RF_N$ ein Drehmoment ist.

**Ruhende Flüssigkeiten: Paraboloid und statischer Druck**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum steht die Oberfläche einer idealen Flüssigkeit senkrecht zur Gesamtkraft?
>
> 2.  Wann ist der Druck in einer ruhenden Flüssigkeit konstant, und was gilt mit Schwerkraft?
>
> **Muster:** (1) Eine Kraftkomponente parallel zur Oberfläche würde die Teilchen verschieben, bis sie verschwindet. (2) Ohne Körperkräfte ist $-\nabla p\,\mathrm dV=0$, also $\nabla p=0$. Mit Schwerkraft gilt $\nabla p=\rho\boldsymbol{g}$, der Druck nimmt nach oben ab.

**Schweredruck und Anwendungen**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum ist die Kraft auf die Staumauer nicht $\rho gH\cdot LH$?
>
> 2.  Wie groß ist die Kraft auf den Boden eines Gefäßes mit $A=0{,}01\,\mathrm{m^2}$ bei $H=0{,}5\,\mathrm m$ Wasser?
>
> **Muster:** (1) Der Druck ist oben null und wächst linear, nur der Mittelwert $\frac12\rho gH$ zählt. (2) $\rho gHA=1000\cdot9{,}81\cdot0{,}5\cdot0{,}01=49\,\mathrm N$.

### 11.3 Wissensfragen mit Antworten

| Frage | Antwort |
|:---|:---|
| Wie lautet das Richtmoment eines Drahtes? | $D_r=\frac\pi2G R^4/L$, $\propto R^4$, $\propto1/L$. |
| Was ist die neutrale Faser? | Die Schicht des gebogenen Balkens, die ihre Länge behält, bei $z=0$. |
| Wo ist die Krümmung des Balkens am größten? | Am Einspannpunkt $x=0$, größter Hebelarm $L-x$. |
| Was ist die Fläche der Hystereseschleife? | Verlorene Arbeit je Volumen, geht in plastische Verformung. |
| Welche Dimension hat $\mu_R$? | Meter, weil $\mu_RF_N$ ein Drehmoment ist. |
| Wie bestimmt man $\mu_H$? | Schiefe Ebene, $\mu_H=\tan\alpha_{\max}$. |
| Warum ist die Oberfläche einer ruhenden Flüssigkeit waagerecht? | Sie steht senkrecht zur Gesamtkraft, sonst würden die Teilchen verschoben. |
| Warum ist der Druck in einer ruhenden Flüssigkeit konstant? | $\boldsymbol{F}=-\nabla p\,\mathrm dV=0$, also $\nabla p=0$. |
| Wie funktioniert die hydraulische Presse? | Isotroper Druck, $F_1/F_2=A_1/A_2$. |
| Wovon hängt der Schweredruck ab? | Nur von der Höhe der Säule, $p=\rho gH$. |
| Wie groß ist die Kraft auf die Staumauer? | $F=\frac12\rho gLH^2$, Angriffspunkt $H/3$. |
