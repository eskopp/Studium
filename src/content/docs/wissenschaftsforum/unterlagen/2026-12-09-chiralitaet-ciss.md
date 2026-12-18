---
title: "Vortrag 09.12.2026: Chiralitätsinduzierte Spinselektivität in supraleitenden Einzelmolekül-Kontakten"
description: "Chiralität und chiralitätsinduzierte Spinselektivität (CISS) und ein Experiment, das CISS an einzelnen Molekülen mit einem supraleitenden Rastertunnelmikroskop misst. Der Vortrag war größtenteils auf Englisch."
weight: 1
datum: 2026-12-09
---

- **Thema:** Chiralitätsinduzierte Spinselektivität in supraleitenden Einzelmolekül-Kontakten
- **Veranstaltung:** Wissenschaftsforum der TU Ilmenau
- **Vortrag vom:** 9. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

*Zum Nacharbeiten, für Studierende der Technischen Physik*

> [!NOTE] Zu diesen Unterlagen
> Ich schreibe sie als Student und ordne sie selbst ein. Sie können Fehler enthalten. Was ich nicht sicher weiß, steht im Text in einem orangen Kasten mit dem Titel „Noch nicht sicher“.


## Zusammenfassung

Das Skript arbeitet einen Vortrag im Wissenschaftsforum vom 9. Dezember 2026 nach. Der Vortrag gehört zu keinem Modul. Er stellte Forschungsarbeiten einer Arbeitsgruppe vor und wurde größtenteils auf Englisch gehalten. Er behandelte Chiralität und ihre Folgen, die chiralitätsinduzierte Spinselektivität (CISS) und ein Experiment, das CISS an einzelnen Molekülen mit einem supraleitenden Rastertunnelmikroskop misst. Das Skript folgt dem Gang des Vortrags, erklärt die physikalischen Begriffe in einfachen Worten und schließt mit Übungsaufgaben und Lösungen ab. Grundlage sind die Folien, die im Video des Vortrags zu sehen sind, und die Tonaufnahme mit automatischem Transkript. Wo die Aufnahme unklar ist oder eine Aussage nicht geprüft werden konnte, steht das im Text.

## Hinweise zur Benutzung

**Woher stammen die Aussagen?** Jede Aussage gehört zu einer von drei Sorten, die man am Aussehen erkennt:

- **Normaler Text** gibt den Inhalt des Vortrags wieder. Wo möglich, steht dahinter ein Zeitstempel <span class="zeit">[Aufn. 12:09]</span> auf der Tonaufnahme.

- **Grüne Kästen** sind eigene Ergänzungen aus der Literatur oder eigene Rechnungen. Sie standen nicht im Vortrag und sind zum Verstehen und zum Prüfen gedacht.

- **Orange Kästen** („Noch nicht sicher“) enthalten Unsicheres. Hier war die Aufnahme nicht zu verstehen, oder ich konnte eine Aussage nicht prüfen.

Blaue Kästen enthalten Merksätze, rote Kästen Warnungen vor typischen Fehlern.

**Zeitangaben.** Die Aufnahme begann um 17:01:50 Uhr. Ein Stempel <span class="zeit">[Aufn. 12:09]</span> bedeutet 12 Minuten und 9 Sekunden nach Beginn. Das Video des Vortrags ist gekürzt und hat andere Zeiten, deshalb beziehen sich alle Stempel auf die Tonaufnahme.

**Sprache.** Der Vortrag war englisch, die anschließende Diskussion teils deutsch. Zitate sind sinngemäß ins Deutsche übertragen. Englische Fachbegriffe stehen in Klammern, wenn man sie in der Literatur braucht.

**Abbildungen.** Die Abbildungen sind Standbilder von Folien aus dem Video des Vortrags, zugeschnitten und ohne Personen. Die Folien gehören Prof. Kröger und den Autoren der dort zitierten Arbeiten. Die Beschriftungen und Zitate auf den Bildern stammen von den Folien.

**Personen.** Der Vortrag stammt von Prof. Kröger (TU Ilmenau). Im Text steht er als Prof. Kröger, seine Arbeitsgruppe heißt „die Gruppe“; weitere Mitglieder der Gruppe sind nicht namentlich genannt. Historische Personen der Physik und der Chemie und Preisträger sind genannt, wo es der Vortrag tat.

**Quellen.** Das Quellenverzeichnis am Ende nennt Folien, Aufnahme und die auf den Folien zitierten Arbeiten. Zwei Quellen sind fehleranfällig: das automatische Transkript und die automatisch erzeugte Zusammenfassung. Zahlen daraus habe ich nur übernommen, wenn sie mit den Folien übereinstimmen.

<a id="chap-chiralitaet"></a>

## 1 Chiralität und warum sie wichtig ist

### 1.1 Einstieg

Der Vortrag begann mit einer kurzen Einleitung. Prof. Kröger kündigte an, über Chiralität und Spinselektivität zu sprechen und darüber, wie die Rastertunnelspektroskopie dazu beitragen kann <span class="zeit">[Aufn. 0:43]</span>. Er gab einen Überblick: eine kurze Einführung, die Gründe, warum Chiralität wichtig ist, und die Grundidee der Experimente <span class="zeit">[Aufn. 1:04]</span>. Die Aufnahme ist an dieser Stelle schlecht zu verstehen.

### 1.2 Was heißt chiral?

Man spricht von *Chiralität*, sobald man Objekte hat, die sich zu ihrem Spiegelbild verhalten wie eine linke zu einer rechten Hand <span class="zeit">[Aufn. 2:38]</span>. Das Objekt und sein Spiegelbild heißen *Enantiomere*.

> [!MERKE] Merke
> Ein Objekt heißt *chiral*, wenn es sich nicht durch Drehen und Verschieben mit seinem Spiegelbild zur Deckung bringen lässt. Die beiden spiegelbildlichen Formen heißen *Enantiomere*.

Prof. Kröger zeigte ein einfaches Bild zweier Moleküle (Abbildung [1.1](#abb-enantiomere)) <span class="zeit">[Aufn. 2:38]</span>. Auf Einzelmolekül-Ebene legt man in der Chemie eine chirale Achse fest. Dann nummeriert man die Atome nach steigender Ordnungszahl, von $Z_1$ bis $Z_2$, und bekommt eine Orientierung, im oder gegen den Uhrzeigersinn <span class="zeit">[Aufn. 2:58]</span>. Die beiden Moleküle sind spiegelsymmetrische Enantiomere. Auf der Folie heißen sie „Rectus“ und „Sinister“, lateinisch für rechts und links.

<figure id="abb-enantiomere">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/enantiomere.jpg" alt="Folie: Zwei spiegelbildliche Moleküle, rechts (Rectus) und links (Sinister). Die Pfeile darunter zeigen die Reihenfolge der Atome nach steigender Ordn" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 1.1: Folie: Zwei spiegelbildliche Moleküle, rechts (*Rectus*) und links (*Sinister*). Die Pfeile darunter zeigen die Reihenfolge der Atome nach steigender Ordnungszahl, $Z_1\to Z_2>Z_1$. *Standbild aus dem Video des Vortrags, Aufn. 2:58.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Formale Fassung.** Ein Körper ist genau dann *nicht* chiral, wenn seine Symmetriegruppe mindestens eine Spiegelung, eine Inversion oder eine andere uneigentliche Drehung enthält. Die Hand hat keine solche Symmetrie und ist deshalb chiral. Eine Kugel und ein Würfel sind es nicht. Die Bezeichnungen „R“ und „S“ (von lateinisch *rectus* und *sinister*) gehören zu einem festen Regelwerk der Chemie, das die Substituenten am Zentralatom nach ihrer Ordnungszahl ordnet.

### 1.3 Optische Aktivität und Pasteur

Chiralität ist wichtig, und Prof. Kröger nannte dafür mehrere Gründe. Der erste kommt aus der Optik. Im dritten Semester lernen Physikstudierende, dass *optisch aktive* Medien die Polarisationsrichtung von linear polarisiertem Licht drehen können <span class="zeit">[Aufn. 3:34]</span>. Auf der Folie (Abbildung [1.2](#abb-optik)) ist ein Aufbau mit Lichtquelle, Polarisator, optisch aktivem Medium und Analysator zu sehen. Ein optisch aktives Medium besteht aus chiraler Materie <span class="zeit">[Aufn. 3:58]</span>.

<figure id="abb-optik">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/optik.jpg" alt="Folie: Linear polarisiertes Licht durchläuft ein optisch aktives Medium. Die Polarisationsrichtung wird gedreht. Standbild aus dem Video des Vortrags," style="width:70%" loading="lazy" />

<figcaption>

Abbildung 1.2: Folie: Linear polarisiertes Licht durchläuft ein optisch aktives Medium. Die Polarisationsrichtung wird gedreht. *Standbild aus dem Video des Vortrags, Aufn. 3:58.*

</figcaption>

</figure>

Dazu kam eine Geschichte aus dem Jahr 1850 <span class="zeit">[Aufn. 3:58]</span>. Man untersuchte Weinsäure und ihre Salze. Manche Proben waren optisch aktiv, andere nicht. Das war rätselhaft <span class="zeit">[Aufn. 4:13]</span>. Dann kam Louis Pasteur mit seinem berühmten Experiment <span class="zeit">[Aufn. 4:25]</span>. Er betrachtete die Kristalle des Salzes mit einer Lupe und trennte sie mit einer Pinzette. Die Kristalle haben zwei Formen, die sich wie Spiegelbilder verhalten, linkshändige und rechtshändige Kristalle (Abbildung [1.3](#abb-pasteur)). Er konnte sie so voneinander trennen <span class="zeit">[Aufn. 4:55]</span>.

<figure id="abb-pasteur">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/pasteur.jpg" alt="Folie: Händige Kristalle eines Weinsäuresalzes, die mit einer Pinzette getrennt wurden. Links das zitierte Zitat aus der Arbeit von Pasteur. Die Folie" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 1.3: Folie: Händige Kristalle eines Weinsäuresalzes, die mit einer Pinzette getrennt wurden. Links das zitierte Zitat aus der Arbeit von Pasteur. Die Folie zeigt außerdem ein Porträt, das hier abgeschnitten ist. *Standbild aus dem Video des Vortrags, Aufn. 4:55.*

</figcaption>

</figure>

Pasteurs Lösung für das Rätsel war, dass die optische Inaktivität von einem *racemischen Gemisch* kam <span class="zeit">[Aufn. 4:55]</span>. Ein racemisches Gemisch enthält beide Enantiomere zu gleichen Teilen. Hat man dagegen eine reine Probe mit nur einer Händigkeit, bekommt man die optische Aktivität zurück <span class="zeit">[Aufn. 5:26]</span>. Prof. Kröger sagte, er komme auf Pasteur in einigen Minuten noch einmal zurück <span class="zeit">[Aufn. 5:31]</span>. Das tat er beim Experiment mit den Molekülen auf der Oberfläche (Abschnitt [5.3](#sec-domaenen)).

> [!MERKE] Merke
> Ein *racemisches Gemisch* (Racemat) aus beiden Enantiomeren zu gleichen Teilen ist optisch inaktiv, weil sich die Drehungen aufheben. Eine enantiomerenreine Probe dreht die Polarisationsebene.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Jahreszahl.** Prof. Kröger nannte für das rätselhafte Ergebnis das Jahr 1850. Die Folie zitiert die Arbeit von Pasteur mit dem Jahr 1848. In Lehrbüchern und Übersichten wird die erste Beobachtung auf 1848 datiert, die vollständige Auflösung der Racemate teils auf 1850. Die Angaben unterscheiden sich also je nach Quelle.

### 1.4 Chiralität im Alltag und in den Naturgesetzen

#### Geruch

Ein Molekül, das Limonen, tritt in zwei Händigkeiten auf <span class="zeit">[Aufn. 5:47]</span>. Das eine riecht nach Zitrone, das andere nach Orangen (Abbildung [1.4](#abb-limonen)). Es gibt also einen dramatischen Effekt, wenn man nur die Chiralität eines Moleküls ändert <span class="zeit">[Aufn. 5:53]</span>.

<figure id="abb-limonen">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/limonen.jpg" alt="Folie: Die beiden Enantiomere des Limonens. Das --Limonen riecht nach Zitrone, das --Limonen nach Orangen. Standbild aus dem Video des Vortrags, Aufn." style="width:70%" loading="lazy" />

<figcaption>

Abbildung 1.4: Folie: Die beiden Enantiomere des Limonens. Das $(S)$-$(-)$-Limonen riecht nach Zitrone, das $(R)$-$(+)$-Limonen nach Orangen. *Standbild aus dem Video des Vortrags, Aufn. 5:53.*

</figcaption>

</figure>

#### Homochiralität

Prof. Kröger nannte den Chemie-Nobelpreis des Jahres 2026, der an zwei Preisträger ging, die sich mit *Homochiralität* beschäftigten <span class="zeit">[Aufn. 6:09]</span>. Sie fanden einen Weg, wie Homochiralität in chemischen Reaktionen entsteht und verstärkt wird <span class="zeit">[Aufn. 6:17]</span>.

> [!MERKE] Merke
> *Homochiralität* heißt, dass in einem System nur eine der beiden Händigkeiten vorkommt. In der belebten Natur sind zum Beispiel die Aminosäuren fast nur einhändig.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Der Preis.** Der Nobelpreis für Chemie 2026 ging an Henri B. Kagan und Kenso Soai. Sie bekamen ihn für die Entdeckung nichtlinearer Effekte und der Autokatalyse in der asymmetrischen organischen Synthese. Die Namen stehen auf der Folie, die hier nicht abgebildet ist, weil sie Porträts zeigt. Das Preisjahr und die Namen habe ich im Netz geprüft.

#### Paritätsverletzung

Im vierten Semester lernen Physikstudierende ein Experiment, das Prof. Kröger sehr mag <span class="zeit">[Aufn. 6:37]</span>. Es stammt von Chien-Shiung Wu <span class="zeit">[Aufn. 6:37]</span>. Sie untersuchte den Betazerfall von Kobalt-60 in einem Magnetfeld. Dazu baute sie das Experiment zusätzlich in einer spiegelsymmetrischen Version auf (Abbildung [1.5](#abb-wu)) <span class="zeit">[Aufn. 6:46]</span>.

<figure id="abb-wu">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/wu.jpg" alt="Folie: Das Experiment zum Betazerfall von im Magnetfeld, einmal real und einmal als Spiegelbild. Die Folie zeigt außerdem ein Porträt, das hier abgesc" style="width:55%" loading="lazy" />

<figcaption>

Abbildung 1.5: Folie: Das Experiment zum Betazerfall von $\mathrm{^{60}Co}$ im Magnetfeld, einmal real und einmal als Spiegelbild. Die Folie zeigt außerdem ein Porträt, das hier abgeschnitten ist. *Standbild aus dem Video des Vortrags, Aufn. 6:46.*

</figcaption>

</figure>

Man betrachtete die Winkelverteilung der Elektronen aus dem Betazerfall <span class="zeit">[Aufn. 7:06]</span>. Gilt *Paritätsinvarianz*, also Invarianz gegenüber Spiegelung, dann müsste die räumliche Winkelverteilung der Elektronen in der realen Welt und im Spiegelbild gleich sein. Beobachtet wurde aber eine *Paritätsverletzung* <span class="zeit">[Aufn. 7:14]</span>. Sie gehört zur schwachen Wechselwirkung <span class="zeit">[Aufn. 7:42]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Wie das Experiment tatsächlich ablief.** Das Schaubild der Folie zeigt ein reales und ein gespiegeltes Experiment. Historisch wurde der Aufbau nicht zweimal gebaut. In der Originalarbeit von 1957 wurden Kobalt-60-Kerne bei sehr tiefer Temperatur durch ein Magnetfeld polarisiert, und man verglich die Zählrate der Betaelektronen für die beiden Richtungen des Feldes. Die Umkehr des Magnetfelds ist dem Spiegelbild des Aufbaus gleichwertig, weil sich ein Magnetfeld (ein axialer Vektor) bei Spiegelung anders verhält als die Bewegungsrichtung der Elektronen. Gefunden wurde eine Asymmetrie: Die Elektronen wurden bevorzugt entgegen der Richtung des Kernspins ausgesandt. Die Darstellung des Vortrags ist also eine Vereinfachung des Aufbaus, nicht des Ergebnisses.

Prof. Kröger verband das mit einer weiteren berühmten Homochiralität, der Helizität der Neutrinos <span class="zeit">[Aufn. 7:47]</span>. Er sagte, Neutrinos kämen nur mit einer Händigkeit vor. Die Folie zeigt eine Arbeit von 1958, die negative Helizität fand, also $H=-1$. Die Neutrinos seien sozusagen nur linkshändig <span class="zeit">[Aufn. 8:11]</span> (Abbildung [1.6](#abb-neutrino)). Diese Aussage ist eine Vereinfachung, siehe die folgende Ergänzung.

<figure id="abb-neutrino">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/neutrino.jpg" alt="Folie: Die Helizität der Neutrinos wurde 1958 gemessen. Spin und Impuls sind entgegengesetzt, . Standbild aus dem Video des Vortrags, Aufn. 7:47." style="width:60%" loading="lazy" />

<figcaption>

Abbildung 1.6: Folie: Die Helizität der Neutrinos wurde 1958 gemessen. Spin $\vec S$ und Impuls $\vec v$ sind entgegengesetzt, $H=-1$. *Standbild aus dem Video des Vortrags, Aufn. 7:47.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Helizität und Chiralität.** Die *Helizität* $H$ ist das Vorzeichen der Projektion des Spins auf die Bewegungsrichtung. Zeigt der Spin entgegen der Bewegungsrichtung, ist $H=-1$. Eine Spiegelung ändert das Vorzeichen von $H$. Die Helizität ist aber nur für masselose Teilchen eine feste Eigenschaft. Ein Teilchen mit Masse kann man überholen. Ein schnellerer Beobachter sieht dann die Bewegungsrichtung umgekehrt und damit das andere Vorzeichen von $H$.
>
> Die *Chiralität* im Sinn der Teilchenphysik ist dagegen eine Eigenschaft des Feldes, die in jedem Bezugssystem gleich bleibt. Die schwache Wechselwirkung koppelt nur an die linkshändige Chiralität (bei Antiteilchen an die rechtshändige). Nur ohne Masse sind Helizität und Chiralität gleich. Neutrinos haben Masse, das zeigen die Neutrinooszillationen. Die bei der schwachen Wechselwirkung erzeugten Neutrinos haben bei hohen Energien nahezu $H=-1$ (Antineutrinos nahezu $H=+1$). Ein massives Neutrino ist aber nicht grundsätzlich auf negative Helizität beschränkt. Die Messung von 1958 bestimmte die Helizität bei einem Kernprozess mit hoher Energie und fand das negative Vorzeichen.
>
> Der Begriff „chiral“ in diesem Absatz ist also ein anderer als der der Chemie. Er bezeichnet die Eigenschaft des Teilchenfeldes bei Lorentztransformationen und nicht die räumliche Form eines Moleküls.

> [!UNSICHER] Noch nicht sicher
> Das Transkript nennt für die Arbeit zur Helizität und für das Experiment mit Kobalt-60 Namen, die sich nicht sicher verstehen lassen („Ms. Wong“ und ein Name für die Neutrinomessung). Die Folien nennen als Quellen zwei Arbeiten in der Zeitschrift *Physical Review* von 1957 und 1958. Beide stehen mit DOI im Quellenverzeichnis, ich habe sie dort geprüft.

#### Die einsame Schnecke

Als letzten Punkt nannte Prof. Kröger einen dramatischen Effekt aus dem Garten <span class="zeit">[Aufn. 8:11]</span>. Schneckenhäuser sind chiral. Beim Nachfahren eines rechts gewundenen Gehäuses geht der Finger von innen nach außen im Uhrzeigersinn <span class="zeit">[Aufn. 8:26]</span>. Im Jahr 2025 fand man in einem Garten in Neuseeland eine Schnecke mit linksgewundenem Gehäuse (Abbildung [1.7](#abb-schnecken)) <span class="zeit">[Aufn. 8:42]</span>. Auch ihre Anatomie war spiegelbildlich. Weil das sehr selten ist, fand sie keinen Partner zur Fortpflanzung und starb 2026 ohne Nachkommen <span class="zeit">[Aufn. 8:55]</span>.

<figure id="abb-schnecken">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/schnecken.jpg" alt="Folie: Oben eine Schnecke mit rechtsgewundenem, unten die einsame Schnecke mit linksgewundenem Gehäuse. Standbild aus dem Video des Vortrags, Aufn. 8:" style="width:55%" loading="lazy" />

<figcaption>

Abbildung 1.7: Folie: Oben eine Schnecke mit rechtsgewundenem, unten die einsame Schnecke mit linksgewundenem Gehäuse. *Standbild aus dem Video des Vortrags, Aufn. 8:42.*

</figcaption>

</figure>

Der Vortrag verwendete diese Beispiele, um zu zeigen: „Chirality matters“. Auf dieser Grundlage kam er zum eigentlichen Thema.

<a id="chap-ciss"></a>

## 2 Chiralitätsinduzierte Spinselektivität

### 2.1 Der CISS-Effekt

Nun kam Prof. Kröger zum CISS-Effekt, der *chiralitätsinduzierten Spinselektivität* (englisch *chirality-induced spin selectivity*) <span class="zeit">[Aufn. 9:26]</span>.

> [!MERKE] Merke
> *CISS* bezeichnet die bevorzugte Übertragung einer Spinrichtung beim Elektronentransport durch ein chirales, insbesondere helikales Molekül. Für die beiden Enantiomere ist die bevorzugte Spinrichtung entgegengesetzt.
>
> *Bevorzugt* heißt nicht *vollständig*. Als Maß dient die Spinpolarisation $P=(I_\uparrow-I_\downarrow)/(I_\uparrow+I_\downarrow)$ aus den Strömen der beiden Spinrichtungen. $|P|=1$ wäre eine vollständige Polarisation, $P=0$ keine. Die Messungen dieses Vortrags liefern deutlich kleinere Werte (Kapitel [5](#chap-messung)).

Gefunden wurde der Effekt in einer Arbeit mit Photoelektronenspektroskopie an einem dünnen Film aus sehr langen, schraubenförmigen Molekülen auf einer Oberfläche <span class="zeit">[Aufn. 9:33]</span>. Die Folie zitiert dazu eine Arbeit von 1999 (Abbildung [2.1](#abb-ciss-ray)). Prof. Kröger beschrieb den Versuch so <span class="zeit">[Aufn. 9:49]</span>:

- Elektronen aus dem Substrat durchlaufen die Moleküle.

- Sie treten durch Photoemission ins Vakuum aus <span class="zeit">[Aufn. 10:00]</span>.

- Die chiralen Moleküle bilden riesige Bereiche mit nur einer Händigkeit (*enantiomerenreine Domänen*). Deshalb kann die Photoelektronenspektroskopie, die über eine große Fläche mittelt, die Spinpolarisation der Elektronen messen.

- Das Ergebnis: Für die eine Händigkeit gab es nach der Schilderung Prof. Krögers nur eine Spinsorte der Elektronen, für die andere die entgegengesetzte <span class="zeit">[Aufn. 10:00]</span>. Gemeint ist die bevorzugte Spinrichtung. Eine vollständige Polarisation ist damit nicht gesagt.

<figure id="abb-ciss-ray">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/ciss_ray.jpg" alt="Folie: CISS in helikalen Molekülen. Links und rechts zwei spiegelbildliche Moleküle, die Elektronen mit entgegengesetztem Spin bevorzugt transportiere" style="width:70%" loading="lazy" />

<figcaption>

Abbildung 2.1: Folie: CISS in helikalen Molekülen. Links und rechts zwei spiegelbildliche Moleküle, die Elektronen mit entgegengesetztem Spin bevorzugt transportieren. Die Folie zitiert die Erstveröffentlichung (Science, 1999). *Standbild aus dem Video des Vortrags, Aufn. 10:00.*

</figcaption>

</figure>

Das nennt man *chiralitätsinduzierte Spinselektivität* <span class="zeit">[Aufn. 10:27]</span>. Prof. Kröger wies darauf hin, dass die Arbeit inzwischen 27 Jahre alt ist und trotzdem der mikroskopische Ursprung noch nicht gefunden wurde. Die Frage ist bis heute unbeantwortet <span class="zeit">[Aufn. 10:37]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Die Erstveröffentlichung.** Gemeint ist eine Arbeit, die 1999 in der Zeitschrift *Science* erschien. Sie untersuchte, wie spinpolarisierte Elektronen an dünnen Filmen aus chiralen Molekülen gestreut werden (Langmuir-Blodgett-Filme). Der Titel und die Angaben stehen im Quellenverzeichnis. Das Jahr 1999 und 27 Jahre bis 2026 passen zusammen.

### 2.2 Eine einfache Vorstellung

Weil der Mechanismus nicht geklärt ist, gab Prof. Kröger ein einfaches Bild zum Merken <span class="zeit">[Aufn. 10:53]</span>. Man stellt sich ein Elektron vor, das von oben nach unten durch ein schraubenförmiges Molekül läuft, zum Beispiel wegen eines angelegten elektrischen Feldes <span class="zeit">[Aufn. 10:53]</span>. Das Elektron hat einen Spin $\vec S$. Weil der Strom durch die Schraube fließt, wirkt sie wie eine Spule: Der Strom erzeugt ein Magnetfeld <span class="zeit">[Aufn. 11:17]</span>. Dieses Magnetfeld bevorzugt eine Spinrichtung und die andere nicht. Der Elektronenspin muss gewissermaßen zum Magnetfeld passen <span class="zeit">[Aufn. 11:21]</span>. So versteht man, warum chirale Moleküle eine Spinsorte bevorzugen <span class="zeit">[Aufn. 11:45]</span>.

<figure id="abb-ciss-helix">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/ciss_helix.jpg" alt="Folie: Ein Elektron läuft durch eine Schraube. Der Strom erzeugt wie in einer Spule ein Magnetfeld , zu dem der Spin passen muss. Standbild aus dem Vi" style="width:45%" loading="lazy" />

<figcaption>

Abbildung 2.2: Folie: Ein Elektron läuft durch eine Schraube. Der Strom erzeugt wie in einer Spule ein Magnetfeld $\vec B$, zu dem der Spin $\vec S$ passen muss. *Standbild aus dem Video des Vortrags, Aufn. 11:21.*

</figcaption>

</figure>

Physikalisch steckt dahinter die *Spin-Bahn-Kopplung*. Das heißt, der Spin des Elektrons ist an seine Bahnbewegung durch das schraubenförmige Molekül gekoppelt <span class="zeit">[Aufn. 11:45]</span>. Prof. Kröger betonte, dass das ein grobes, anschauliches Bild ist und „überhaupt nicht der endgültige Mechanismus“ <span class="zeit">[Aufn. 12:01]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Spin-Bahn-Kopplung.** Ein Elektron, das sich in einem elektrischen Feld bewegt, sieht in seinem Ruhesystem ein Magnetfeld. Dieses Feld koppelt an den Spin. Der zugehörige Beitrag zur Energie hat die Form $H_\mathrm{SO}\propto(\nabla V\times\vec p)\cdot\vec\sigma$ mit dem Potential $V$, dem Impuls $\vec p$ und den Paulimatrizen $\vec\sigma$. In einem helikalen Molekül hängt die Richtung von $\nabla V\times\vec p$ von der Händigkeit ab. Deshalb wechselt der Effekt mit der Händigkeit das Vorzeichen.

### 2.3 Wie groß ist das Feld?

Man kann fragen, wie groß das Magnetfeld tatsächlich ist <span class="zeit">[Aufn. 12:09]</span>. Prof. Kröger nannte eine sehr neue Rechnung einer Gruppe aus Washington. Die Folie (Abbildung [2.3](#abb-ciss-feld)) zeigt das Magnetfeld in Tesla in Abhängigkeit von der Länge des Moleküls, für ein elektrisches Feld von $E=0{,}01$ in atomaren Einheiten. Bei sehr kurzen Molekülen liegt das Feld in der Größenordnung von $0{,}3\,\mathrm{T}$ <span class="zeit">[Aufn. 12:09]</span>.

<figure id="abb-ciss-feld">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/ciss_feld.jpg" alt="Folie: Berechnetes Magnetfeld in Abhängigkeit von der Länge eines Helicens, a.u. Standbild aus dem Video des Vortrags, Aufn. 12:09." style="width:60%" loading="lazy" />

<figcaption>

Abbildung 2.3: Folie: Berechnetes Magnetfeld in Abhängigkeit von der Länge eines Helicens, $E=0{,}01$ a.u. *Standbild aus dem Video des Vortrags, Aufn. 12:09.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Umrechnung der atomaren Einheiten.** Die atomare Einheit der elektrischen Feldstärke beträgt $5{,}142\cdot10^{11}\,\mathrm{V/m}$. Damit ist $E=0{,}01$ a.u. gleich $5{,}14\cdot10^{9}\,\mathrm{V/m}$, also $5{,}14\,\mathrm{V/nm}$ oder $0{,}514\,\mathrm{V/\AA}$. Über eine Strecke von $1\,\mathrm{nm}$ fällt bei dieser Feldstärke eine Spannung von etwa $5\,\mathrm{V}$ ab. Ein Volt entspricht einer Strecke von etwa $0{,}19\,\mathrm{nm}$.

> [!UNSICHER] Noch nicht sicher
> Prof. Kröger sagte, das elektrische Feld in „seltsamen atomaren Einheiten“ entspreche ungefähr einem Volt <span class="zeit">[Aufn. 12:09]</span>. Nach der Umrechnung passt das nur für eine Strecke von etwa $0{,}2\,\mathrm{nm}$, also ungefähr eine Bindungslänge. Gemeint sein kann auch ein Wert in einer anderen Einheit: Die atomare Einheit des Potentials ist $27{,}2\,\mathrm{V}$, und $0{,}01$ a.u. wären dann $0{,}27\,\mathrm{V}$. Welche Größe Prof. Kröger meinte, ist in der Aufnahme nicht zu verstehen. Die Folie beschriftet die Größe als $E$ in atomaren Einheiten. Von der Folie lese ich ungefähr $0{,}3$ bis $0{,}46\,\mathrm{T}$ ab, je nach Länge des Moleküls. Das ist eine Ablesung am Diagramm, kein Zahlenwert aus dem Vortrag. Das berechnete Feld ist eine Theorie und keine Messung.

#### Kramers-Entartung

Aus quantenphysikalischer Sicht bedeutet das <span class="zeit">[Aufn. 12:38]</span>: Ohne Strom durch die Schraube haben beide Spinrichtungen dieselbe Energie. Das nennt man *Kramers-Entartung*. Fließt Strom durch das helikale Molekül, wird diese Entartung aufgehoben. Für die eine Händigkeit wird Spin up bevorzugt und Spin down nicht, für die andere Händigkeit ist es umgekehrt <span class="zeit">[Aufn. 13:00]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Kramers-Entartung.** Ein System mit einer ungeraden Zahl von Elektronen und einer Wechselwirkung, die die Zeitumkehr nicht bricht, hat zu jedem Zustand einen entarteten Partner mit umgekehrtem Spin. Ein Strom bricht die Zeitumkehrsymmetrie, weil die Bewegungsrichtung bei Zeitumkehr wechselt. Dann kann die Entartung aufgehoben sein.
>
> **Wie groß ist die Energieaufspaltung?** Für ein Magnetfeld von $0{,}3\,\mathrm{T}$ und den Landé-Faktor $g=2$ ist die Zeeman-Aufspaltung $g\mu_\mathrm{B}B\approx35\,\mu\mathrm{eV}$ mit dem Bohrschen Magneton $\mu_\mathrm{B}\approx57{,}9\,\mu\mathrm{eV}/\mathrm{T}$. Zum Vergleich: Bei $5\,\mathrm{K}$ ist die thermische Energie $k_\mathrm{B}T\approx431\,\mu\mathrm{eV}$, also mehr als zehnmal so groß. Das Bild einer Spule allein ergibt deshalb nur eine kleine Aufspaltung gegenüber der thermischen Energie. Diese Rechnung ist eigen und soll nur die Größenordnung zeigen.

<a id="sec-sauerstoff"></a>

### 2.4 Anwendung: Sauerstoffreduktion

Das ist nicht nur Grundlagenphysik. Man hat CISS schon für Anwendungen genutzt <span class="zeit">[Aufn. 13:15]</span>. Ein Beispiel ist die *Sauerstoffreduktion* <span class="zeit">[Aufn. 13:24]</span>. Die Folie (Abbildung [2.4](#abb-sauerstoff)) zeigt links den Elektronengrundzustand des Sauerstoffmoleküls.

<figure id="abb-sauerstoff">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/sauerstoff.jpg" alt="Folie: Sauerstoffreduktion mit chiraler und achiraler Schicht. Oben die Energieniveaus des Sauerstoffs in Abhängigkeit vom Abstand zum chiralen Molekü" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 2.4: Folie: Sauerstoffreduktion mit chiraler und achiraler Schicht. Oben die Energieniveaus des Sauerstoffs in Abhängigkeit vom Abstand zum chiralen Molekül, unten die Spinkombinationen, die zur Reaktion führen (Häkchen) und nicht führen (Kreuz). *Standbild aus dem Video des Vortrags, Aufn. 14:53.*

</figcaption>

</figure>

Ohne chirales Molekül ist der Grundzustand des Sauerstoffs ein *Triplettzustand*: $\alpha\alpha$, $\alpha\beta+\beta\alpha$ und $\beta\beta$. Die Buchstaben stehen für die Spins der Elektronen <span class="zeit">[Aufn. 13:36]</span>. Das ist ein entartetes Niveausystem <span class="zeit">[Aufn. 13:49]</span>. Kommt das $\mathrm{O_2}$-Molekül nun einem chiralen Molekül mit bestimmter Händigkeit näher, wird die Entartung des Triplettzustands aufgehoben. Das ist das Ergebnis einer Veröffentlichung von 2022 <span class="zeit">[Aufn. 13:53]</span>. Die Elektronen mit Spin down werden stabilisiert <span class="zeit">[Aufn. 14:13]</span>.

Das hat zwei Folgen für die Reaktion <span class="zeit">[Aufn. 14:13]</span>:

- Die *enthalpische* Barriere wird kleiner.

- Die *entropische* Barriere wird ebenfalls kleiner, denn die chirale Schicht liefert nur die passenden Spins <span class="zeit">[Aufn. 14:31]</span>.

Bietet man eine *achirale* Schicht an, so werden alle Spins angeboten, auch die falschen. Prof. Kröger sagte, dass dann nur einer von vier Fällen zur Reaktion führt. Eine achirale Schicht hebt die Entartung nicht auf, und es gibt keine entropische Barrierenabsenkung <span class="zeit">[Aufn. 14:53]</span>. Das gilt als weiteres Beispiel dafür, dass „Chiralität auch bei diesen wichtigen Reaktionen zählt“ <span class="zeit">[Aufn. 15:23]</span>.

> [!UNSICHER] Noch nicht sicher
> Prof. Kröger verband die chirale Schicht mit einer „100 % Effizienz“ für die Reaktion <span class="zeit">[Aufn. 14:53]</span>. Was damit genau gemeint ist, ob eine Reaktionsausbeute oder ein theoretischer Grenzwert, ist in der Aufnahme nicht zu verstehen. Ebenso ist unklar, wie die „einer von vier“ gezählt werden. Gemeint sind vermutlich die vier Spinkombinationen zweier Elektronen. Ich habe das nicht geprüft.

<a id="chap-heptahelicen"></a>

## 3 Heptahelicen und die Frage der Zwei-Kontakt-Messung

### 3.1 Das Molekül

Das untersuchte Molekül ist ein *Heptahelicen* (Abbildung [3.1](#abb-heptahelicen)) <span class="zeit">[Aufn. 15:31]</span>. Es besteht aus sieben miteinander verbundenen Kohlenstoffringen <span class="zeit">[Aufn. 16:02]</span>. Sie bilden eine einzige schraubenförmige Windung <span class="zeit">[Aufn. 16:17]</span>. Es gibt zwei Formen, die sich wie linke und rechte Hand verhalten, die Enantiomere *M7H* und *P7H* <span class="zeit">[Aufn. 16:17]</span>. Die Folie schreibt $(M)$-\[7\]H und $(P)$-\[7\]H.

<figure id="abb-heptahelicen">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/heptahelicen.jpg" alt="Folie: Die beiden Enantiomere des Heptahelicens, -[7]H links und -[7]H rechts, als Spiegelbilder wie linke und rechte Hand. Die Pfeile am Rand deuten " style="width:75%" loading="lazy" />

<figcaption>

Abbildung 3.1: Folie: Die beiden Enantiomere des Heptahelicens, $(M)$-\[7\]H links und $(P)$-\[7\]H rechts, als Spiegelbilder wie linke und rechte Hand. Die Pfeile am Rand deuten die bevorzugten Spinrichtungen an. *Standbild aus dem Video des Vortrags, Aufn. 16:17.*

</figcaption>

</figure>

Die Gruppe wollte Ladungstransfer untersuchen, so wie bei der Reaktion im vorigen Kapitel <span class="zeit">[Aufn. 15:31]</span>. Man schickt einen Elektronenstrom mit beiden Spinrichtungen durch ein Molekül und hofft, dass nur eine Spinrichtung durchkommt, beim M7H die eine, beim P7H die entgegengesetzte <span class="zeit">[Aufn. 15:51]</span>.

### 3.2 Was man schon wusste

Man weiß schon, dass diese Moleküle den CISS-Effekt zeigen. Im Jahr 2018 hat eine Messung mit Photoelektronenspektroskopie und Spinpolarimetrie (nach Mott) gezeigt, dass auf Bereichen mit gleichhändigen Molekülen nur eine Spinrichtung im Photoelektronenstrom bevorzugt wird <span class="zeit">[Aufn. 16:27]</span>. Die Folie (Abbildung [3.2](#abb-photoemission)) zeigt die Anordnung: Moleküle auf einer Oberfläche, Licht der Energie $h\nu$ und austretende Elektronen mit Spin.

<figure id="abb-photoemission">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/photoemission.jpg" alt="Folie: [7]H zeigt CISS. Photoelektronenspektroskopie mit Spinauflösung durch Mott-Polarimetrie an Molekülen auf einer Oberfläche (Messung von 2018). S" style="width:65%" loading="lazy" />

<figcaption>

Abbildung 3.2: Folie: \[7\]H zeigt CISS. Photoelektronenspektroskopie mit Spinauflösung durch Mott-Polarimetrie an Molekülen auf einer Oberfläche (Messung von 2018). *Standbild aus dem Video des Vortrags, Aufn. 16:46.*

</figcaption>

</figure>

Die Gruppe wollte den Effekt aber in einer *Zwei-Kontakt-Anordnung* (englisch *two-terminal junction*) testen <span class="zeit">[Aufn. 16:57]</span>. Das haben schon andere versucht.

### 3.3 Frühere Zwei-Kontakt-Messungen

Üblich war folgender Aufbau (Abbildung [3.3](#abb-magnetwiderstand)) <span class="zeit">[Aufn. 17:05]</span>:

- eine nichtmagnetische Spitze,

- die Moleküle auf einem magnetischen, ferromagnetischen Substrat <span class="zeit">[Aufn. 17:11]</span>.

Man misst Strom-Spannungs-Kennlinien (I-V-Kurven) in Abhängigkeit vom Enantiomer und von der Magnetisierung des Substrats. Die Magnetisierung muss dazu durch ein äußeres Feld umgekehrt werden <span class="zeit">[Aufn. 17:17]</span>.

<figure id="abb-magnetwiderstand">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/magnetwiderstand.jpg" alt="Folie: CISS auf Einzelmolekül-Ebene über den Magnetwiderstand. Nichtmagnetische Spitze, Moleküle und auf einem magnetischen Substrat mit zwei entgegen" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 3.3: Folie: CISS auf Einzelmolekül-Ebene über den Magnetwiderstand. Nichtmagnetische Spitze, Moleküle $(M)$ und $(P)$ auf einem magnetischen Substrat mit zwei entgegengesetzten Magnetisierungen. *Standbild aus dem Video des Vortrags, Aufn. 17:11.*

</figcaption>

</figure>

Das Ergebnis: Wenn man die Magnetisierung der ferromagnetischen Elektrode umkehrt, vertauschen sich die Kennlinien der beiden Enantiomere <span class="zeit">[Aufn. 17:35]</span>. Das wird gewöhnlich als Signal des CISS-Effekts gedeutet <span class="zeit">[Aufn. 17:45]</span>.

### 3.4 Der Einwand: Das Kontaktpotential

Prof. Kröger sagte „Es gibt immer ein Aber“ <span class="zeit">[Aufn. 17:58]</span>. Eine Gruppe fand einen zusätzlichen Effekt (Abbildung [3.4](#abb-kontaktpotential)) <span class="zeit">[Aufn. 18:05]</span>:

- Auf der ferromagnetischen Elektrode sind die Moleküle adsorbiert. Sie haben ein bestimmtes *Kontaktpotential*, das für die Enantiomere verschieden ist <span class="zeit">[Aufn. 18:14]</span>.

- Kehrt man die Magnetisierung um, ändert sich das Kontaktpotential der Moleküle, wieder abhängig vom Enantiomer <span class="zeit">[Aufn. 18:26]</span>.

- Ein anderes Kontaktpotential bedeutet eine andere Transportbarriere für die Elektronen. Dadurch ändert sich der Widerstand des Kontakts <span class="zeit">[Aufn. 18:43]</span>.

<figure id="abb-kontaktpotential">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/kontaktpotential.jpg" alt="Folie: Änderung des Kontaktpotentials zwischen einer ferromagnetischen Probe mit Enantiomer, einer chiralen Schicht und der Spitze. bezeichnet die Ver" style="width:60%" loading="lazy" />

<figcaption>

Abbildung 3.4: Folie: Änderung des Kontaktpotentials zwischen einer ferromagnetischen Probe mit Enantiomer, einer chiralen Schicht und der Spitze. $\Delta\psi$ bezeichnet die Verschiebung. Die Folie zeigt die Energieniveaus LUMO und HOMO des Moleküls und die Fermi-Energie $E_\mathrm{F}$. *Standbild aus dem Video des Vortrags, Aufn. 18:43.*

</figcaption>

</figure>

Das könnte den CISS-Effekt „nachahmen“ <span class="zeit">[Aufn. 18:43]</span>. Es entsteht also ein Problem, weil man die Magnetisierung umkehrt: Die Transporteigenschaften unterscheiden sich je nach Enantiomer, aber nicht notwendig wegen CISS <span class="zeit">[Aufn. 18:56]</span>.

> [!MERKE] Merke
> Wenn man die Magnetisierung der Elektrode umkehrt, ändern sich auch das Kontaktpotential und damit der Widerstand. Eine Änderung der Kennlinie ist deshalb kein eindeutiger Beweis für CISS.

Daraus folgt die Motivation der Gruppe, die auf der Folie in Abbildung [3.5](#abb-motivation) steht <span class="zeit">[Aufn. 19:12]</span>: Man will CISS in einem Zwei-Kontakt-Aufbau messen, *ohne die Magnetisierung umzukehren*.

<figure id="abb-motivation">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/motivation.jpg" alt="Folie: „Key motivation“: Zugang zu CISS in Zwei-Kontakt-Anordnungen ohne Magnetisierungsumkehr. Der Trick ist ein supraleitender Rastertunnelkontakt m" style="width:55%" loading="lazy" />

<figcaption>

Abbildung 3.5: Folie: „Key motivation“: Zugang zu CISS in Zwei-Kontakt-Anordnungen ohne Magnetisierungsumkehr. Der Trick ist ein supraleitender Rastertunnelkontakt mit funktionalisierter Spitze (Blei-Spitze, Blei-Probe). *Standbild aus dem Video des Vortrags, Aufn. 19:28.*

</figcaption>

</figure>

<a id="chap-stm"></a>

## 4 Rastertunnelmikroskopie, Supraleiter und YSR-Zustände

<a id="sec-stm-voraussetzung"></a>

### 4.1 Das Rastertunnelmikroskop

Der Trick ist ein supraleitender Rastertunnelkontakt mit funktionalisierter Spitze <span class="zeit">[Aufn. 19:28]</span>. Als Probe dient ein einkristallines Stück Blei, ein konventioneller Supraleiter. Auch die Spitze ist aus Blei, beide befinden sich im supraleitenden Zustand. Zusätzlich bringt man an der Spitze eine magnetische Verunreinigung an <span class="zeit">[Aufn. 19:28]</span>. Das kann ein magnetisches Atom sein, ein Cluster magnetischer Atome oder ein einzelnes Molekül <span class="zeit">[Aufn. 19:52]</span>. Warum, erklärte Prof. Kröger gleich <span class="zeit">[Aufn. 19:56]</span>. Der Aufbau verbindet *Supraleitung* und *Quantenmagnetismus*, das gehört zu den Lieblingsthemen der Gruppe <span class="zeit">[Aufn. 19:59]</span>.

#### Prinzip

Prof. Kröger ging davon aus, dass die meisten das Rastertunnelmikroskop kennen, und gab eine kurze Einführung <span class="zeit">[Aufn. 20:10]</span>. Man hat eine *Spitze* und eine *Probe* und legt zwischen ihnen eine Spannung $V$ an, die die Fermi-Niveaus von Spitze und Probe gegeneinander verschiebt <span class="zeit">[Aufn. 20:30]</span>. Üblicherweise nimmt man für die Spitze eine konstante Zustandsdichte an <span class="zeit">[Aufn. 20:40]</span>. Die Probe hat eine Zustandsdichte, die sich mit der Energie ändert, und man möchte sie als Funktion der Energie kennen. Deshalb betrachtet man die *Ableitung der Strom-Spannungs-Kennlinie*, die unter geeigneten Voraussetzungen die Zustandsdichte liefert <span class="zeit">[Aufn. 20:49]</span>.

Legt man die Spannung an, fließt ein Nettostrom *Tunnelstrom* von besetzten Zuständen der Spitze zu unbesetzten Zuständen der Probe <span class="zeit">[Aufn. 21:13]</span>. Man misst also nur die Strom-Spannungs-Kennlinie des Tunnelkontakts, und alles ist darin enthalten <span class="zeit">[Aufn. 21:13]</span>.

<figure id="abb-stm">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/stm.jpg" alt="Folie: Energieschema eines Tunnelkontakts mit Spitze (Zustandsdichte links) und Probe (rechts), verschoben um . und sind die Austrittsarbeiten, und di" style="width:60%" loading="lazy" />

<figcaption>

Abbildung 4.1: Folie: Energieschema eines Tunnelkontakts mit Spitze (Zustandsdichte links) und Probe (rechts), verschoben um $eV$. $\Phi_\mathrm{t}$ und $\Phi_\mathrm{s}$ sind die Austrittsarbeiten, $E_\mathrm{F,t}$ und $E_\mathrm{F,s}$ die Fermi-Energien, $z$ der Abstand. Die rote Aufschrift sagt: Gemessen wird die Strom-Spannungs-Kennlinie des Tunnelkontakts. Die Zustandsdichte der Probe ist unter den Voraussetzungen der folgenden Ergänzung proportional zu $\mathrm{d}I/\mathrm{d}V$. *Standbild aus dem Video des Vortrags, Aufn. 21:34.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Formel.** Bei kleiner Temperatur und konstanter Tunnelwahrscheinlichkeit gilt für den Tunnelstrom
>
> $$
> I(V)\ \propto\ \int \rho_\mathrm{t}(E-eV)\,\rho_\mathrm{s}(E)\,\bigl[f(E-eV)-f(E)\bigr]\,\mathrm{d}E ,
> $$
>
> mit den Zustandsdichten $\rho_\mathrm{t}$ der Spitze und $\rho_\mathrm{s}$ der Probe und der Fermi-Funktion $f$. Ist $\rho_\mathrm{t}$ konstant, folgt bei $T=0$
>
> $$
> \frac{\mathrm{d}I}{\mathrm{d}V}\ \propto\ \rho_\mathrm{s}(eV).
> $$
>
> Die Ableitung der Kennlinie zeigt dann die Zustandsdichte der Probe bei der Energie $eV$. Das gilt nur unter Voraussetzungen:
>
> - Der Tunnelstrom wird in der Näherung schwacher Kopplung beschrieben, mit einem Matrixelement, das nicht von Energie und Spannung abhängt.
>
> - Die Zustandsdichte der Spitze ist im betrachteten Energiebereich konstant, zum Beispiel bei einer normalleitenden Metallspitze.
>
> - Die Temperatur ist klein gegen die Breite der Strukturen, sonst verschmiert die Fermi-Funktion das Spektrum.
>
> - Die Spannung ist klein gegen die Energie, bei der sich die Tunnelbarriere merklich ändert, und es gibt keine inelastischen Beiträge.
>
> Im Experiment dieses Vortrags sind Spitze und Probe supraleitend, und die Spitze trägt YSR-Zustände. Die Zustandsdichte der Spitze ist daher nicht konstant, und $\mathrm{d}I/\mathrm{d}V$ ist eine Faltung der beiden Zustandsdichten. Man liest die Zustandsdichte der Probe also nicht direkt ab. Die scharfe Lücke der Probe wirkt eher wie ein Energiefilter, durch den man die Zustände der Spitze bei $eV=\pm(\Delta+\varepsilon)$ sieht. Bei der Temperatur des Experiments kommen thermische Repliken hinzu (Abschnitt [4.3](#sec-replika)).

Prof. Kröger betonte <span class="zeit">[Aufn. 21:34]</span>, dass die Anregungen bei sehr kleiner Energie zugänglich sein müssen. Das macht die Sache komplizierter. Man muss im Ultrahochvakuum arbeiten, bei tiefer Temperatur und mit wenig elektronischem Rauschen. Das ist ein sehr aufwändiges Experiment, das der Gruppe aber gelingt <span class="zeit">[Aufn. 21:54]</span>.

### 4.2 Supraleiter und magnetische Verunreinigungen

Warum braucht man Supraleiter und magnetische Verunreinigungen <span class="zeit">[Aufn. 21:59]</span>? Eine magnetische Verunreinigung an der Spitze hat eine magnetische *Austauschwechselwirkung* mit dem Kondensat der Cooper-Paare <span class="zeit">[Aufn. 22:15]</span>. Dabei konkurrieren zwei Energieskalen <span class="zeit">[Aufn. 22:15]</span>:

- $J$ ist die magnetische Austauschwechselwirkung der Verunreinigung mit dem Cooper-Paar-Kondensat.

- $\Delta$ hält die beiden Elektronen eines Cooper-Paares zusammen <span class="zeit">[Aufn. 22:41]</span>.

> [!MERKE] Merke
> Ein *Cooper-Paar* ist ein Paar von Elektronen in einem Supraleiter, das durch eine Wechselwirkung gebunden ist. Die *BCS-Energielücke* $\Delta$ ist die kleinste Energie, mit der man den Supraleiter anregen kann (ein Paar aufzubrechen kostet $2\Delta$). Im Spektrum eines reinen Supraleiters gibt es innerhalb der Lücke von $-\Delta$ bis $+\Delta$ keine Zustände.

Dieses Zusammenspiel führt bei einer Verunreinigung mit Spin $\tfrac12$ zu einem einzelnen Paar von *Yu-Shiba-Rusinov-Zuständen* (YSR-Zuständen) <span class="zeit">[Aufn. 22:41]</span>. Auf der Folie (Abbildung [4.2](#abb-ysr)) liegen sie in der Lücke, daneben stehen die Reste der BCS-Lücke <span class="zeit">[Aufn. 23:02]</span>.

<figure id="abb-ysr">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/ysr.jpg" alt="Folie: Yu-Shiba-Rusinov-Zustände einer Spin--Verunreinigung. Das magnetische Atom koppelt mit an den Supraleiter mit der Lücke . In der Lücke von bis " style="width:55%" loading="lazy" />

<figcaption>

Abbildung 4.2: Folie: Yu-Shiba-Rusinov-Zustände einer Spin-$\tfrac 12$-Verunreinigung. Das magnetische Atom koppelt mit $J$ an den Supraleiter mit der Lücke $\Delta$. In der Lücke von $-\Delta$ bis $+\Delta$ liegt ein Paar gebundener Zustände bei $\pm\varepsilon$. *Standbild aus dem Video des Vortrags, Aufn. 23:02.*

</figcaption>

</figure>

Prof. Kröger hob zwei Dinge hervor, die man sich merken soll <span class="zeit">[Aufn. 23:21]</span>:

- Es gibt ein *einzelnes Paar* gebundener Zustände innerhalb der supraleitenden Energielücke. Sie treten paarweise auf, wegen der Elektron-Loch-Symmetrie des Supraleiters <span class="zeit">[Aufn. 23:02]</span>.

- Diese Zustände sind *spinpolarisiert* <span class="zeit">[Aufn. 23:30]</span>. Sie werden im Experiment gebraucht.

Die Zustände wurden vor langer Zeit theoretisch entdeckt <span class="zeit">[Aufn. 23:02]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Voraussetzungen für ein einzelnes Paar.** Ein einzelnes YSR-Paar entsteht für eine magnetische Verunreinigung mit einem einzigen Streukanal (ein Orbital mit isotroper Austauschkopplung) in einem konventionellen $s$-Wellen-BCS-Supraleiter, sowohl für einen klassischen Spin als auch für Spin $\tfrac12$. Haben das Molekül oder der Cluster mehrere Orbitale beteiligt, Anisotropie oder einen größeren Spin, treten mehrere Paare auf (so beim Mangancluster). Beim Durchlaufen von $\varepsilon=0$ ändert sich der Grundzustand des Systems (Paritätswechsel).
>
> **Energie der YSR-Zustände.** Für einen klassischen Spin ergibt die Theorie die Energie
>
> $$
> \varepsilon=\Delta\,\frac{1-\kappa^{2}}{1+\kappa^{2}} ,
> $$
>
> wobei die dimensionslose Kopplung $\kappa$ proportional zu $J\,S$ und zur Zustandsdichte des Supraleiters im Normalzustand ist. Die genaue Konvention für $\kappa$ ist in der Literatur nicht einheitlich. Für schwache Kopplung ($\kappa\to0$) liegt der Zustand an der Kante der Lücke, $\varepsilon\to\Delta$. Für $\kappa=1$ liegt er bei null Energie. Der Buchstabe $\alpha$ wird im Vortrag für die Spinpolarisation benutzt (Kapitel [5](#chap-messung)), deshalb steht hier $\kappa$.

### 4.3 Die Grundidee des Experiments

Nun kommt die Grundidee <span class="zeit">[Aufn. 23:39]</span>. Die Folie (Abbildung [4.3](#abb-tip-plus), links) zeigt die energieaufgelöste Zustandsdichte der Spitze mit der BCS-Lücke des Supraleiters und dem einzelnen Paar YSR-Zustände <span class="zeit">[Aufn. 23:45]</span>. Gegenüber, auf der anderen Seite der Tunnelbarriere, steht die Zustandsdichte der Probe, mit nur der BCS-Lücke <span class="zeit">[Aufn. 24:01]</span>.

<figure id="abb-tip-plus">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/tip_m_plus.jpg" alt="Folien: Zustandsdichte der Spitze mit dem Paar von YSR-Zuständen (rot und blau) und der Probe mit der BCS-Lücke, links bei positiver Spannung (), rech" loading="lazy" />

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/tip_m_minus.jpg" alt="Folien: Zustandsdichte der Spitze mit dem Paar von YSR-Zuständen (rot und blau) und der Probe mit der BCS-Lücke, links bei positiver Spannung (), rech" loading="lazy" />

<figcaption>

Abbildung 4.3: Folien: Zustandsdichte der Spitze mit dem Paar von YSR-Zuständen (rot und blau) und der Probe mit der BCS-Lücke, links bei positiver Spannung ($eV=\Delta+\varepsilon$), rechts bei negativer Spannung ($eV=-(\Delta+\varepsilon)$). In der Mitte steht jeweils das $(M)$-\[7\]H, der Pfeil zeigt die Stromrichtung. *Standbilder aus dem Video des Vortrags, Aufn. 24:11 und 24:28.*

</figcaption>

</figure>

Prof. Kröger nahm an, dass das M7H gern Spin-up-Elektronen überträgt <span class="zeit">[Aufn. 24:11]</span>. Dann hat man bei positiver Spannung einen hohen Strom. Kehrt man die Spannung um, fließt der Strom von der Probe zur Spitze <span class="zeit">[Aufn. 24:28]</span>. Wegen des CISS-Effekts passt in dieser Stromrichtung bevorzugt das Spin-down-Elektron durch das Molekül <span class="zeit">[Aufn. 24:33]</span>. Für das P-Enantiomer ist es gerade umgekehrt <span class="zeit">[Aufn. 24:45]</span>: Bei positiver Spannung ist der Strom klein, weil das P Spin-down-Elektronen in dieser Richtung bevorzugt. Bei negativer Spannung ist der Strom ebenfalls klein <span class="zeit">[Aufn. 24:58]</span>.

> [!MERKE] Merke
> Bei $M$ und positiver Spannung (Strom von der Spitze zur Probe) ist der Strom hoch. Bei negativer Spannung (Strom von der Probe zur Spitze) wird bevorzugt die andere Spinrichtung transportiert. Für $P$ ist es in beiden Richtungen umgekehrt. Aus der *Amplitude der YSR-Zustände* im Spektrum kann man ablesen, ob CISS wirkt <span class="zeit">[Aufn. 25:03]</span>.

> [!UNSICHER] Noch nicht sicher
> Die Folien zeichnen die beiden YSR-Zustände rot und blau. Dass Rot und Blau die beiden Spinrichtungen bedeuten, ist eine naheliegende Deutung, wurde in der Aufnahme aber nicht gesagt. Auch welcher Zustand bei welchem Vorzeichen der Spannung im Spektrum sichtbar ist, habe ich nur aus den Folien abgelesen.

<a id="sec-replika"></a>

#### Thermische Repliken

Hinzu kommen die sogenannten *thermischen Repliken* (englisch *thermal replica*) <span class="zeit">[Aufn. 25:20]</span>. Die Gruppe arbeitet bei endlicher Temperatur, leider knapp unter $5\,\mathrm{K}$ <span class="zeit">[Aufn. 25:28]</span>. Dann gibt es thermisch angeregte Elektronen <span class="zeit">[Aufn. 25:35]</span>. Auch bei kleineren positiven Spannungen kann man einen Tunnelstrom haben (Abbildung [4.4](#abb-replika)) <span class="zeit">[Aufn. 25:43]</span>. Für das M7H ist es in dieser Richtung der Spin down, der nicht bevorzugt wird. Beim P ist der Strom stark <span class="zeit">[Aufn. 25:54]</span>. Deshalb muss man zur Auswertung die *thermischen Repliken und die YSR-Zustände selbst* betrachten <span class="zeit">[Aufn. 25:54]</span>.

<figure id="abb-replika">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/replika.jpg" alt="Folie: Thermal-replica-Tunneln. Die Resonanz liegt bei der kleineren Spannung statt bei . Standbild aus dem Video des Vortrags, Aufn. 25:35." style="width:55%" loading="lazy" />

<figcaption>

Abbildung 4.4: Folie: Thermal-replica-Tunneln. Die Resonanz liegt bei der kleineren Spannung $eV=\Delta-\varepsilon$ statt bei $eV=\Delta+\varepsilon$. *Standbild aus dem Video des Vortrags, Aufn. 25:35.*

</figcaption>

</figure>

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Was eine thermische Replik ist.** Bei endlicher Temperatur ist der gebundene YSR-Zustand der Spitze mit einer gewissen Wahrscheinlichkeit besetzt, obwohl er über der Fermi-Energie liegt. Ein Elektron aus diesem Zustand kann schon bei einer kleineren Spannung tunneln. Dadurch erscheint im Spektrum eine zweite, schwächere Struktur bei $eV=\Delta-\varepsilon$ neben der Hauptresonanz bei $eV=\Delta+\varepsilon$. Die Besetzung des Zustands bei der Energie $\varepsilon$ ist ungefähr durch die Fermi-Funktion $1/(e^{\varepsilon/k_\mathrm{B}T}+1)$ gegeben. Für $\varepsilon=1\,\mathrm{meV}$ und $T=5\,\mathrm{K}$ sind das etwa $9\,\%$. Die Zahlen sind eigene Beispielwerte.

<a id="sec-cobaltocen"></a>

### 4.4 Cobaltocen als Spin-$\tfrac12$-Sonde

Alles bisher gilt für ein System mit Spin $\tfrac12$ <span class="zeit">[Aufn. 26:10]</span>. Die Frage ist, ob man ein solches System hat. Die Gruppe hat eines gefunden, das Molekül *Cobaltocen* <span class="zeit">[Aufn. 26:21]</span>.

> [!MERKE] Merke
> *Cobaltocen* gehört zu den *Metallocenen*: Ein einzelnes Metallatom, hier Kobalt, sitzt wie in einem Sandwich zwischen zwei Kohlenstoff-Fünfringen <span class="zeit">[Aufn. 26:26]</span>.

Berechnet man die elektronische Struktur in der Gasphase, so findet man einen Spin-Dublett-Grundzustand <span class="zeit">[Aufn. 26:40]</span>. Die Folie (Abbildung [4.5](#abb-cobaltocen)) zeigt die Energieniveaus des Kobaltatoms, die im Ligandenfeld des Moleküls nicht mehr entartet sind. Das oberste Niveau trägt das Spin-Dublett. Es sollte, wie erklärt, ein einzelnes Paar von YSR-Zuständen erzeugen <span class="zeit">[Aufn. 27:10]</span>, wenn das Molekül nach der Adsorption an Spitze oder Probe den Spin-Dublett-Grundzustand behält. Das haben zwei Gruppen gezeigt, eine in Frankreich und eine in den USA, und es funktioniert <span class="zeit">[Aufn. 27:13]</span>.

<figure id="abb-cobaltocen">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/cobaltocen.jpg" alt="Folie: Auf der Suche nach einer -Verunreinigung: Cobaltocen mit seinem Spin-Dublett-Grundzustand. Rechts der Aufbau mit Blei-Spitze, Cobaltocen am End" style="width:70%" loading="lazy" />

<figcaption>

Abbildung 4.5: Folie: Auf der Suche nach einer $S=\tfrac 12$-Verunreinigung: Cobaltocen mit seinem Spin-Dublett-Grundzustand. Rechts der Aufbau mit Blei-Spitze, Cobaltocen am Ende der Spitze und Pb(111)-Probe. *Standbild aus dem Video des Vortrags, Aufn. 26:26.*

</figcaption>

</figure>

Es bleibt also, das Cobaltocen an die Spitze zu bekommen und damit Spektroskopie an den beiden Enantiomeren zu machen <span class="zeit">[Aufn. 27:30]</span>. Die Experimente führte ein Mitglied der Gruppe mit großem experimentellen Geschick aus <span class="zeit">[Aufn. 27:42]</span>.

<a id="chap-messung"></a>

## 5 Die Messung

### 5.1 Das Spektrum der Cobaltocen-Spitze

Nun zeigte Prof. Kröger die Ergebnisse <span class="zeit">[Aufn. 27:42]</span>. Die Folie in Abbildung [5.1](#abb-stm-ringe) zeigt Heptahelicen-Moleküle, die auf einer Pb(111)-Oberfläche adsorbiert sind. Sie erscheinen als Ringe mit fast gleichmäßigem Kontrast <span class="zeit">[Aufn. 28:11]</span>. Die Ursache ist, dass die Metallspitze auf den obersten Kohlenstoffring blickt. Dieser hat ein delokalisiertes $\pi$-Elektronensystem, und das ergibt den breiten Ring <span class="zeit">[Aufn. 28:31]</span>.

Die Cobaltocen-Moleküle müssen auf die Spitze übertragen werden. Man „pickt“ sie mit den richtigen Parametern auf <span class="zeit">[Aufn. 28:38]</span>. Dann kann man Spektroskopie machen, und es kommt heraus, was man will <span class="zeit">[Aufn. 28:49]</span>: ein einzelnes Paar sehr deutlicher YSR-Zustände <span class="zeit">[Aufn. 29:00]</span>. Näher bei null Spannung liegt die thermische Replik, und man sieht Reste der Kohärenzpeaks der supraleitenden Energielücke <span class="zeit">[Aufn. 29:06]</span>.

<figure id="abb-stm-ringe">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/stm_ringe.jpg" alt="Folie: STM-Bild von Heptahelicen-Molekülen auf Pb(111) als Ringe. Das Bild zeigt die Cobaltocen-Spitze (Modell) und im Kasten ein Spektrum der Spitze " style="width:65%" loading="lazy" />

<figcaption>

Abbildung 5.1: Folie: STM-Bild von Heptahelicen-Molekülen auf Pb(111) als Ringe. Das Bild zeigt die Cobaltocen-Spitze (Modell) und im Kasten ein Spektrum der Spitze über Pb(111). *Standbild aus dem Video des Vortrags, Aufn. 29:00.*

</figcaption>

</figure>

### 5.2 Wie man die Spinpolarisation misst

Die durchgezogene Linie im Spektrum ist eine Anpassung (englisch *fit*) an die Daten <span class="zeit">[Aufn. 29:21]</span>. Prof. Kröger zeigte dazu die einzige Formel seines Vortrags <span class="zeit">[Aufn. 29:28]</span> (Abbildung [5.2](#abb-formel)). Man zerlegt den Tunnelstrom in einen Strom von Spin-up- und einen von Spin-down-Elektronen, von der Spitze zur Probe und umgekehrt <span class="zeit">[Aufn. 29:35]</span>:

$$
I=\tfrac12\Bigl[(1+\alpha)\,I^{\uparrow}_{t\to s}+(1-\alpha)\,I^{\downarrow}_{t\to s}-(1-\alpha)\,I^{\uparrow}_{s\to t}-(1+\alpha)\,I^{\downarrow}_{s\to t}\Bigr].
$$

Dabei bedeuten $t\to s$ den Strom von der Spitze (*tip*) zur Probe (*sample*) und $s\to t$ den Strom in die Gegenrichtung. Der Parameter $\alpha$ ist ein Anpassungsparameter, und er *quantifiziert die Spinpolarisation* <span class="zeit">[Aufn. 29:35]</span>.

> [!MERKE] Merke
> Der Parameter $\alpha$ misst die Spinpolarisation des Tunnelstroms:
>
> - $\alpha=1$: Das $M$-Enantiomer überträgt Spin up <span class="zeit">[Aufn. 29:35]</span>.
>
> - $\alpha=-1$: Das andere Enantiomer überträgt Spin down <span class="zeit">[Aufn. 30:06]</span>.
>
> - $\alpha=0$: Es gibt keine Spinpolarisation des Stroms.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Nachgerechnet.** Für $\alpha=1$ ist $I=I^{\uparrow}_{t\to s}-I^{\downarrow}_{s\to t}$. Bei positiver Spannung fließt nur Spin up, bei negativer nur Spin down. Das ist das Bild des $M$-Enantiomers aus Kapitel [4](#chap-stm). Für $\alpha=-1$ ist $I=I^{\downarrow}_{t\to s}-I^{\uparrow}_{s\to t}$, das Bild des $P$-Enantiomers. Für $\alpha=0$ gilt $I=\tfrac12\bigl[I^{\uparrow}_{t\to s}+I^{\downarrow}_{t\to s}-I^{\uparrow}_{s\to t}-I^{\downarrow}_{s\to t}\bigr]$, beide Spinrichtungen werden gleich behandelt.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Idealisierte Grenzfälle.** $\alpha=\pm1$ sind idealisierte Grenzfälle einer vollständigen Spinselektivität. Der Referent erwartete sie nicht, nur Unterschiede zwischen den Enantiomeren <span class="zeit">[Aufn. 30:52]</span>. Die Aussage „erwartet $\alpha=1$ und $\alpha=-1$“ zeigt die Richtung des Effekts, nicht die erwartete Größe.
>
> **$\alpha$ und die Spinpolarisation.** Die Formel gewichtet die Ströme von der Spitze zur Probe mit $(1+\alpha)/2$ für Spin up und $(1-\alpha)/2$ für Spin down. Wären die beiden Ströme ohne diese Gewichtung gleich groß, so wäre $\alpha$ genau die Spinpolarisation $P=(I_\uparrow-I_\downarrow)/(I_\uparrow+I_\downarrow)$ dieses Stroms. Im allgemeinen Fall ist $\alpha$ ein Parameter der Anpassung und nicht unmittelbar eine gemessene Polarisation. „Bevorzugte Spinrichtung“ heißt $|\alpha|>0$, vollständige Polarisation wäre $|\alpha|=1$. Die gemessenen Werte um $0{,}1$ stehen für eine schwache Polarisation.

<figure id="abb-formel">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/formel.jpg" alt="Folie: Oben die Formel für den Tunnelstrom mit dem Parameter . Mitte: Kontrollmessung mit der Cobaltocen-Spitze über Pb(111) mit (die Anpassung liefer" style="width:70%" loading="lazy" />

<figcaption>

Abbildung 5.2: Folie: Oben die Formel für den Tunnelstrom mit dem Parameter $\alpha$. Mitte: Kontrollmessung mit der Cobaltocen-Spitze über Pb(111) mit $\alpha=0$ (die Anpassung liefert einen Wert nahe null). Unten: erwartete Spektren für $\alpha=1$ über $(M)$-\[7\]H und $\alpha=-1$ über $(P)$-\[7\]H. *Standbild aus dem Video des Vortrags, Aufn. 30:15.*

</figcaption>

</figure>

#### Kontrollmessung und Erwartung

Zur Kontrolle nahm die Gruppe die Cobaltocen-Spitze über Pb(111), dasselbe Spektrum wie auf der Folie davor <span class="zeit">[Aufn. 30:15]</span>. Die Anpassung ergibt $\alpha=0$. Das ist zu erwarten, weil es in diesem System keinen spinpolarisierten Strom gibt <span class="zeit">[Aufn. 30:25]</span>.

Für $(M)$-\[7\]H und $(P)$-\[7\]H erwartet man $\alpha=1$ und $\alpha=-1$ <span class="zeit">[Aufn. 30:37]</span>. Das bedeutet eine Verstärkung der YSR-Zustände bei dem einen Molekül und eine Verstärkung der thermischen Replik beim anderen Molekül <span class="zeit">[Aufn. 30:43]</span>. Es gäbe also einen klaren Unterschied. Der Extremfall maximaler Spinpolarisation wird aber nicht erwartet, es soll nur Unterschiede geben <span class="zeit">[Aufn. 30:52]</span>.

<a id="sec-domaenen"></a>

### 5.3 Die Moleküle auf der Oberfläche

Nun kamen die Messdaten <span class="zeit">[Aufn. 31:11]</span>. Das $[7]$H-Molekül auf Pb(111) ordnet sich in *enantiomerenreinen Domänen* an <span class="zeit">[Aufn. 31:27]</span> (Abbildung [5.3](#abb-domaenen)). Das ist das Pasteur-Experiment, von dem Prof. Kröger zu Beginn sprach <span class="zeit">[Aufn. 31:33]</span>. Hier macht die Natur die Arbeit: Die Moleküle sortieren sich von selbst in reine Domänen <span class="zeit">[Aufn. 31:39]</span>.

<figure id="abb-domaenen">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/domaenen.jpg" alt="Folie: [7]H auf Pb(111). Streifen mit - und -Domänen (rot und türkis eingefärbt). Die Einsätze oben zeigen die Moleküle mit submolekularer Auflösung, " style="width:65%" loading="lazy" />

<figcaption>

Abbildung 5.3: Folie: \[7\]H auf Pb(111). Streifen mit $(M)$- und $(P)$-Domänen (rot und türkis eingefärbt). Die Einsätze oben zeigen die Moleküle mit submolekularer Auflösung, $(M)$ links und $(P)$ rechts. *Standbild aus dem Video des Vortrags, Aufn. 32:26.*

</figcaption>

</figure>

Man muss wissen, welches Molekül welches ist. Dazu macht man Bilder mit *submolekularer Auflösung* <span class="zeit">[Aufn. 32:07]</span>. Prof. Kröger räumte ein, dass die Originaldaten viel schöner sind als die Projektion <span class="zeit">[Aufn. 32:07]</span>. Ein einzelnes Molekül besteht aus drei Punkten mit zunehmender Höhe. Das legt in diesem Fall eine Orientierung im Uhrzeigersinn fest, das andere Molekül ist genau umgekehrt <span class="zeit">[Aufn. 32:26]</span>. Damit weiß man, welches Molekül vorliegt <span class="zeit">[Aufn. 32:35]</span>.

### 5.4 Spektren der Enantiomere

Danach macht man Spektroskopie, und zwar an der hellsten Stelle des Moleküls, die auf der Folie mit einem Stern markiert ist <span class="zeit">[Aufn. 32:49]</span>. Man hat auch Spektroskopie über das ganze Molekül, aber Prof. Kröger konzentrierte sich auf die hellste Stelle <span class="zeit">[Aufn. 32:49]</span>.

- **Ohne Magnetfeld** ($B=0$) sehen die Spektren von $M$ und $P$ schon verschieden aus <span class="zeit">[Aufn. 33:04]</span>. Das ist gut, denn die beiden Moleküle sind ja verschieden <span class="zeit">[Aufn. 33:21]</span>. Zur Überraschung der Gruppe gibt es aber schon hier ein endliches $\alpha$, es ist nicht null <span class="zeit">[Aufn. 33:30]</span>.

- **Mit Magnetfeld** ($B\neq0$) ändern sich die Spektren stark <span class="zeit">[Aufn. 33:43]</span>. Beim $M$-Molekül wird $\alpha$ etwas kleiner, beim $P$-Molekül wird $\alpha$ größer <span class="zeit">[Aufn. 34:01]</span>.

Die Folie (Abbildung [5.4](#abb-histogramme)) nennt die Werte. Für einzelne Spektren bei $B=0$ ist $\alpha=0{,}09$ für $M$ und $\alpha=0{,}12$ für $P$. Bei angelegtem Feld sind es $\alpha=0{,}06$ für $M$ und $\alpha=0{,}17$ für $P$.

### 5.5 Statistik

Eine einzelne Messung genügt nicht. Ein Mitglied der Gruppe untersuchte viele Moleküle und erstellte Histogramme <span class="zeit">[Aufn. 34:13]</span>:

- Bei $B=0$ liegen die Histogramme beider Enantiomere im Rahmen der Unsicherheit fast beieinander, bei etwa demselben $\alpha$ <span class="zeit">[Aufn. 34:26]</span>.

- Bei $B>0$ gibt es nach Aussage des Referenten einen *statistisch signifikanten* Unterschied zwischen den beiden Histogrammen <span class="zeit">[Aufn. 34:39]</span>. Das habe ich nicht selbst überprüft.

<figure id="abb-histogramme">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/histogramme.jpg" alt="Folie: Oben Einzelspektren für -[7]H und -[7]H bei (links) und (rechts) mit den Werten von . Unten die Histogramme von aus vielen Messungen. Die Besch" style="width:80%" loading="lazy" />

<figcaption>

Abbildung 5.4: Folie: Oben Einzelspektren für $(M)$-\[7\]H und $(P)$-\[7\]H bei $B=0$ (links) und $B\neq 0$ (rechts) mit den Werten von $\alpha$. Unten die Histogramme von $\alpha$ aus vielen Messungen. Die Beschriftung „CISS“ markiert den Unterschied bei $B\neq 0$, „magnetic exchange interaction“ den von null verschiedenen Wert bei $B=0$. *Standbild aus dem Video des Vortrags, Aufn. 35:33.*

</figcaption>

</figure>

Die Folie nennt für die Histogramme die Mittelwerte und Unsicherheiten:

|                |       $B=0$       |     $B\neq0$      |
|:---------------|:-------------------:|:-------------------:|
| $(M)$-\[7\]H | $0{,}09\pm0{,}05$ | $0{,}06\pm0{,}03$ |
| $(P)$-\[7\]H | $0{,}12\pm0{,}03$ | $0{,}17\pm0{,}05$ |

Die Zahlen habe ich von der Folie abgelesen. Man kann fragen, warum der Wert nicht $\pm1$ ist <span class="zeit">[Aufn. 34:45]</span>. Prof. Kröger erklärte, dass diese Kontakte sehr schwer zu handhaben sind <span class="zeit">[Aufn. 34:56]</span>. Die Moleküle liegen sehr dicht beieinander, und man hat vielleicht etwa zehn solcher Spektren für eine gegebene Spitze <span class="zeit">[Aufn. 35:08]</span>. Die beiden Histogramme rücken im Feld auseinander. Das ist der Effekt, der der Grundidee des Experiments entspricht <span class="zeit">[Aufn. 35:21]</span>.

> [!UNSICHER] Noch nicht sicher
> Die Folie stellt die Mittelwerte mit „$\pm$“ dar. Der Vortrag sagt nicht, ob das Standardabweichungen der Verteilung oder Fehler der Mittelwerte sind. Ich habe deshalb keine Signifikanz selbst nachgerechnet. Dass bei $B=0$ beide Enantiomere ein positives $\alpha$ von ähnlicher Größe haben, hat Prof. Kröger als überraschend bezeichnet <span class="zeit">[Aufn. 33:30]</span>. Wie das mit der Festlegung $\alpha=+1$ für $M$ und $\alpha=-1$ für $P$ zusammenpasst, wurde nicht ausgeführt. Das Kapitel [6](#chap-deutung) gibt die Erklärung der Gruppe wieder.

<a id="chap-deutung"></a>

## 6 Deutung der Ergebnisse

### 6.1 Warum schon bei $B=0$ ein endliches $\alpha$?

Das Ergebnis bei $B=0$ ist auf den ersten Blick nicht klar <span class="zeit">[Aufn. 35:33]</span>. Die Gruppe führt es auf eine *magnetische Austauschwechselwirkung* zurück <span class="zeit">[Aufn. 35:33]</span>. Es gibt also schon ohne äußeres Feld eine endliche Spinpolarisation, und die Frage ist, wie das kommt <span class="zeit">[Aufn. 35:43]</span>.

Hier half die Rechnung eines Theoretikers aus Schweden <span class="zeit">[Aufn. 35:48]</span>. Er hat für helikale Moleküle die Spinpolarisation berechnet. Die Folie (Abbildung [6.1](#abb-fransson)) zeigt für jeden Platz (englisch *site*) entlang der Helix, also für die Atome in der schraubenförmigen Kette, den Unterschied der Besetzung mit Spin up und Spin down <span class="zeit">[Aufn. 35:55]</span>. Man findet <span class="zeit">[Aufn. 36:15]</span>:

- Für das eine Enantiomer wird an einem Ende des Moleküls Spin up bevorzugt, für das andere ist es genau umgekehrt <span class="zeit">[Aufn. 36:20]</span>.

- Es braucht dafür einen *Strom* <span class="zeit">[Aufn. 36:34]</span>. Der Pfeil in der Folie zeigt die Stromrichtung. An dem Ende, an dem der Strom eintritt, ist die Spinpolarisation nach unten, und dort, wo der Strom das Molekül verlässt, nach oben, die bevorzugte Spinrichtung dieses Moleküls <span class="zeit">[Aufn. 36:47]</span>. Das Molekül ist also an *beiden Enden* spinpolarisiert <span class="zeit">[Aufn. 36:56]</span>.

<figure id="abb-fransson">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/fransson.jpg" alt="Folie: Berechnete Spinpolarisation in einem helikalen Molekül. Aufgetragen ist für und die Differenz der Elektronenzahlen für jeden Platz entlang der " style="width:60%" loading="lazy" />

<figcaption>

Abbildung 6.1: Folie: Berechnete Spinpolarisation in einem helikalen Molekül. Aufgetragen ist für $(M)$ und $(P)$ die Differenz $n_\uparrow-n_\downarrow$ der Elektronenzahlen für jeden Platz entlang der Kette. Oben ist die Stromrichtung eingezeichnet, die Spinpfeile an den Enden zeigen entgegengesetzt. *Standbild aus dem Video des Vortrags, Aufn. 36:47.*

</figcaption>

</figure>

### 6.2 Das Modell der Gruppe

Daraus baute Prof. Kröger die Idee, die auf der Folie in Abbildung [6.2](#abb-modell) steht <span class="zeit">[Aufn. 37:07]</span>. Er erklärte sie mit der ersten Spalte, also $B=0$ <span class="zeit">[Aufn. 37:12]</span>:

1.  Man schickt den Strom von unten durch das Heptahelicen nach oben zur Cobaltocen-Spitze <span class="zeit">[Aufn. 37:18]</span>.

2.  Wegen der Rechnung weiß man, dass dort oben eine Spinpolarisation vorliegt, hier mit Spin up <span class="zeit">[Aufn. 37:26]</span>.

3.  Das erzeugt über die magnetische Austauschwechselwirkung ein inneres Feld <span class="zeit">[Aufn. 37:34]</span>.

4.  Das Spin-Dublett-Niveau des Cobaltocens hebt in diesem Feld seine Entartung auf <span class="zeit">[Aufn. 37:40]</span>.

5.  Das untere Niveau wird mit einem Elektron mit passendem Spin besetzt <span class="zeit">[Aufn. 37:49]</span>.

6.  Diese elektronische Struktur wird den YSR-Zuständen aufgeprägt <span class="zeit">[Aufn. 37:57]</span>.

7.  Es gibt damit schon einen spinpolarisierten Strom für dieses Molekül <span class="zeit">[Aufn. 38:05]</span>.

Beim anderen Molekül ist es der andere Spin, aber das Verhalten in den Kennlinien ist dasselbe <span class="zeit">[Aufn. 38:16]</span>. Der Strom fließt wieder von unten nach oben. Für dieses Molekül ist die Spinpolarisation entgegengesetzt. Wegen des nun anderen inneren Feldes gibt es wieder ein Elektron mit passendem Spin, das den YSR-Zuständen aufgeprägt wird <span class="zeit">[Aufn. 38:22]</span>. Man hat wieder einen spinpolarisierten Strom, und das führt nach Ansicht der Gruppe zu einem endlichen $\alpha$ schon bei $B=0$ <span class="zeit">[Aufn. 38:41]</span>.

<figure id="abb-modell">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/modell.jpg" alt="Folie: Modell der Gruppe. Links die Fälle (a) für und (b) für bei , rechts die Fälle (c) und (d) bei . Zu sehen sind die Zustandsdichte der Spitze mit" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 6.2: Folie: Modell der Gruppe. Links die Fälle (a) für $(M)$ und (b) für $(P)$ bei $B=0$, rechts die Fälle (c) und (d) bei $B\neq 0$. Zu sehen sind die Zustandsdichte der Spitze mit den YSR-Zuständen, die Aufspaltung des Cobaltocen-Niveaus und der Spin am Kontakt. *Standbild aus dem Video des Vortrags, Aufn. 38:55.*

</figcaption>

</figure>

### 6.3 Was passiert im Magnetfeld?

Was geschieht, wenn man ein äußeres Magnetfeld anlegt <span class="zeit">[Aufn. 38:55]</span>? Das ist der Fall $B>0$ <span class="zeit">[Aufn. 39:00]</span>. Es kommt auf die Richtung an:

- Bei dem einen Molekül kann das äußere Feld dem inneren Feld *entgegengerichtet* sein. Dann wird die Aufspaltung des Niveaus kleiner oder verschwindet sogar. Die YSR-Zustände sind dann nicht mehr spinpolarisiert, und $\alpha$ sinkt. Das beobachtet man für dieses Molekül <span class="zeit">[Aufn. 39:06]</span>.

- Beim anderen Molekül haben das äußere und das innere Feld dieselbe Richtung. Das *vergrößert* die Aufspaltung und damit die Spinpolarisation. Das sieht man im Experiment an einem größeren $\alpha$ <span class="zeit">[Aufn. 39:31]</span>.

> [!MERKE] Merke
> Die Gruppe deutet den Verlauf so: Ein inneres Feld aus der magnetischen Austauschwechselwirkung zwischen der Spinpolarisation am Molekülende und dem Cobaltocen erklärt das von null verschiedene $\alpha$ bei $B=0$. Ein äußeres Feld verstärkt es je nach Händigkeit (größeres $\alpha$ beim $P$) oder schwächt es ab (kleineres $\alpha$ beim $M$). Das ist eine *mögliche Deutung*, kein bestätigter Mechanismus <span class="zeit">[Aufn. 39:50]</span>.

> [!UNSICHER] Noch nicht sicher
> Prof. Kröger sagte „das ist unsere Idee“ <span class="zeit">[Aufn. 39:50]</span> und nannte sie nicht abschließend bestätigt. Die Zuordnung, bei welchem Enantiomer das äußere Feld dem inneren entgegengerichtet ist, steht in den Folien nur als Pfeile. Ich habe sie hier nicht eigenständig geprüft.

### 6.4 Ein früheres Ergebnis mit einem Mangancluster

Prof. Kröger verwies auf eine Arbeit, die früher im Jahr 2026 in *Physical Review Letters* erschien (Quellenverzeichnis) <span class="zeit">[Aufn. 39:56]</span>. Dort war ein Cluster aus Manganatomen an der Spitze. Das war ein komplizierteres Experiment, weil es mehr als nur ein einzelnes Paar von YSR-Zuständen gab, aber es führte zu konsistenten Ergebnissen <span class="zeit">[Aufn. 40:00]</span>. Die Gruppe war froh, nun ein Molekül gefunden zu haben, das das früher Gefundene bestätigt <span class="zeit">[Aufn. 40:07]</span>.

<a id="chap-diskussion"></a>

## 7 Schlussfolgerungen und Diskussion

### 7.1 Schlussfolgerungen des Vortrags

Prof. Kröger kam zum Schluss und fasste zusammen <span class="zeit">[Aufn. 40:28]</span>. Die Folie (Abbildung [7.1](#abb-fazit)) nennt fünf Punkte.

<figure id="abb-fazit">

<img src="/abbildungen/wissenschaftsforum/2026-12-09-chiralitaet-ciss/fazit.jpg" alt="Folie: Schlussfolgerungen. Neuer Zugang zu CISS ohne Magnetisierungsumkehr, CISS auf der Ebene eines einzelnen Enantiomers, zwei offene Fragen und mög" style="width:75%" loading="lazy" />

<figcaption>

Abbildung 7.1: Folie: Schlussfolgerungen. Neuer Zugang zu CISS ohne Magnetisierungsumkehr, CISS auf der Ebene eines einzelnen Enantiomers, zwei offene Fragen und mögliche neue Einsichten zur Onsager-Casimir-Reziprozität. *Standbild aus dem Video des Vortrags, Aufn. 40:32.*

</figcaption>

</figure>

1.  Man hat einen neuen Zugang zu CISS vorgestellt, der die Magnetisierungsumkehr und die damit verbundenen Zweideutigkeiten vermeidet <span class="zeit">[Aufn. 40:32]</span>. Prof. Kröger hält das für gut, um bei diesem wichtigen Thema voranzukommen.

2.  Der CISS-Effekt tritt *auf der Ebene eines einzelnen Enantiomers* auf <span class="zeit">[Aufn. 40:49]</span>.

3.  Verlangt CISS einen Transport im Nichtgleichgewicht <span class="zeit">[Aufn. 40:56]</span>?

4.  Ist eine Spinpolarisation im Gleichgewicht in chiraler Materie thermodynamisch erlaubt <span class="zeit">[Aufn. 41:28]</span>?

5.  Mögliche neue Einsichten in die Onsager-Casimir-Reziprozität für chirale Materie. Dieser Punkt stand nur auf der Folie.

### 7.2 Offene Grundsatzfragen

Über Fragen der Grundlagenphysik, die die Gruppe die ganze Zeit diskutiert, hatte Prof. Kröger im Vortrag selbst nicht gesprochen <span class="zeit">[Aufn. 40:56]</span>.

**Braucht CISS Nichtgleichgewicht?** Die Gruppe arbeitet bei sehr niedrigen Spannungen in der Größenordnung von $1\,\mathrm{meV}$. Das ist sehr nah am thermischen Gleichgewicht <span class="zeit">[Aufn. 41:11]</span>. Viele Leute denken, dass CISS einen Nichtgleichgewichtszustand braucht <span class="zeit">[Aufn. 41:21]</span>. Das müsse man vielleicht überdenken <span class="zeit">[Aufn. 41:28]</span>.

Später erklärte Prof. Kröger, warum das seltsam ist <span class="zeit">[Aufn. 46:33]</span>. Angenommen, man hat CISS im Gleichgewicht. Dann gehen Elektronen durch das Molekül, Spin up staut sich auf der einen Seite und Spin down auf der anderen. Man bekommt also im Gleichgewicht eine *Nichtgleichgewichts-Spinpopulation*. Das sei seltsam und „wild“ <span class="zeit">[Aufn. 46:43]</span>.

**Reziprozität.** Die Frage, ob im Gleichgewicht eine Spinpolarisation in chiraler Materie thermodynamisch erlaubt ist, hängt stark mit den *Onsager-Casimir-Reziprozitätsrelationen* zusammen. Prof. Kröger sagte, diese Relationen verböten CISS im linearen Transportbereich <span class="zeit">[Aufn. 41:32]</span>. Das ist eine Kurzfassung einer Diskussion, die in der Fachliteratur nicht abgeschlossen ist (siehe die folgende Ergänzung). Weil die Spannungen so klein sind, ist man schon sehr nahe am thermischen Gleichgewicht, und die Gruppe behauptet trotzdem, den CISS-Effekt zu sehen <span class="zeit">[Aufn. 47:05]</span>. Deshalb schrieb Prof. Kröger diese Frage auf <span class="zeit">[Aufn. 47:23]</span>. Ob man sie während einer Doktorarbeit beantworten kann, wisse er nicht <span class="zeit">[Aufn. 41:54]</span>.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Was die Onsager-Casimir-Relationen sagen.** Die Relationen verknüpfen im linearen Transport die Leitfähigkeit bei einem Magnetfeld $B$ (oder einer Magnetisierung $M$) mit der bei umgekehrtem Feld. Für eine Zwei-Kontakt-Anordnung folgt daraus nach der Literatur, dass ein Magnetwiderstand, der mit dem Spintransport zusammenhängt, bei vollständiger Umkehr von Feld oder Magnetisierung im linearen Bereich verschwinden muss. Das betrifft vor allem die Auswertung von Magnetwiderstandsmessungen an chiralen Systemen. Es schließt aber nach den genannten Arbeiten nicht grundsätzlich aus, dass ein chirales System einen spinpolarisierten Strom erzeugt, und es betrifft Magnetwiderstände anderer Ursache nicht. Welche Aussagen gelten, hängt von der Messanordnung ab, etwa von der Zahl der Kontakte, davon, ob die Elektroden magnetisch sind, von Relaxationsprozessen und davon, ob man im linearen oder im nichtlinearen Bereich misst. Für eine streng kohärente Zwei-Kontakt-Anordnung ohne inelastische Streuung gibt es außerdem Aussagen aus der Büttiker-Reziprozität. Die Frage ist in der Literatur umstritten. Eine neue Arbeit zum Bruch der Zeitumkehrsymmetrie und der Onsager-Reziprozität in chiralen Molekülen steht auf der Literaturliste (Quellenverzeichnis). Ich habe die Originalarbeiten nur anhand ihrer Zusammenfassungen gelesen, nicht vollständig.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Wie weit ist „nahe am Gleichgewicht“?** Bei $5\,\mathrm{K}$ ist die thermische Energie $k_\mathrm{B}T\approx0{,}43\,\mathrm{meV}$. Eine Spannung von $1\,\mathrm{mV}$ entspricht der Energie $eV=1\,\mathrm{meV}$, also etwa $2{,}3\,k_\mathrm{B}T$. Die Spannung ist damit klein, aber nicht viel kleiner als die thermische Energie. Ob man das „lineare Antwort“ nennen darf, hängt von der Größe der relevanten Energien im Kontakt ab, zum Beispiel von der Lücke des Supraleiters und der Lage der YSR-Zustände. Das beantwortet der Vortrag nicht, und ich habe es nicht weiter untersucht.

### 7.3 Fragen aus dem Publikum

Der Moderator bedankte sich und eröffnete die Diskussion <span class="zeit">[Aufn. 42:13]</span>. Die wichtigsten Fragen und Antworten:

#### Der Jahn-Teller-Effekt

Ein Teilnehmer fragte <span class="zeit">[Aufn. 42:40]</span>: Das Cobaltocen ist keine einfache Sache, denn viele Effekte stören die Besetzung der Niveaus. Insbesondere diskutiert man bei diesem Molekül immer wieder einen sehr komplexen *Jahn-Teller-Effekt*. Hat das Auswirkungen auf die Ergebnisse <span class="zeit">[Aufn. 43:03]</span>?

Prof. Kröger antwortete „I don’t know“ <span class="zeit">[Aufn. 43:12]</span>. Er sagte, er habe die Ergebnisse gezeigt. Den Jahn-Teller-Effekt kenne er für dieses Molekül in der Gasphase, aber ob er nach der Adsorption und dem Ladungstransfer erhalten bleibe, wisse er nicht <span class="zeit">[Aufn. 43:33]</span>.

> [!UNSICHER] Noch nicht sicher
> In der Aufnahme sagt Prof. Kröger außerdem, die Daten „unterstützen irgendwie diesen Effekt“ <span class="zeit">[Aufn. 43:25]</span>. Es ist nicht zu verstehen, ob er damit meinte, dass die Daten mit einem Jahn-Teller-Effekt vereinbar sind oder ihn belegen. Er wollte ausdrücklich nicht behaupten, dass es ihn gibt. Ich gebe es deshalb nur so vorsichtig wieder.

> [!ERGAENZUNG] Ergänzung (nicht aus dem Vortrag)
> **Jahn-Teller-Effekt.** Ein nichtlineares Molekül mit einem entarteten elektronischen Zustand verformt sich so, dass die Entartung aufgehoben wird. Das senkt die Energie. Wenn das Cobaltocen sich verformt, ändert sich die Aufspaltung der Niveaus, die der Vortrag als Grundlage des Spin-Dubletts angibt.

#### Die größte Schwierigkeit

Auf die Frage nach der größten Herausforderung antwortete ein Experimentator der Gruppe <span class="zeit">[Aufn. 44:22]</span>:

- Man muss zwei Moleküle in Kontakt bringen, und beide sind Moleküle. Man kann sie wie Isolatoren ansehen, keines leitet wirklich <span class="zeit">[Aufn. 44:33]</span>.

- Die Leitfähigkeit im Kontakt ist daher sehr niedrig. Das macht das Abbilden mit dem Rastertunnelmikroskop schwierig, bei dem man einen Tunnelstrom braucht <span class="zeit">[Aufn. 44:40]</span>.

- Die Spitze mit dem Cobaltocen-Molekül zu schließen, ist ebenfalls schwierig. Man braucht ein bis zwei Tage, um eine richtige Spitze zu finden, und muss hoffen, damit die Heptahelicen-Moleküle abbilden zu können <span class="zeit">[Aufn. 44:54]</span>.

- Die Spitze formt man durch Versuch und Irrtum: durch gezielte Eindrücke in das Substrat, in der Hoffnung, dass sie die passende Form hat und das Molekül am Ende der Spitze sitzt <span class="zeit">[Aufn. 45:28]</span>.

#### Ist das ein Ferromagnet?

Ein Teilnehmer fragte zum inneren Feld bei $B\neq0$ <span class="zeit">[Aufn. 47:30]</span>, ob das etwas wie ferromagnetisches Verhalten bedeute. Prof. Kröger antwortete <span class="zeit">[Aufn. 47:49]</span>: Man schickt einen Strom durch ein chirales Molekül. Die Rechnung des Theoretikers legt nahe, dass sich oben auf dem Molekül eine Spinpopulation aufstaut <span class="zeit">[Aufn. 47:55]</span>. Das führt zu einer Spinpolarisation des chiralen Moleküls, die mit dem Niveau des Cobaltocens über die magnetische Austauschwechselwirkung wechselwirkt <span class="zeit">[Aufn. 48:07]</span>. Er würde aber nicht sagen, dass es Ferromagnetismus gibt <span class="zeit">[Aufn. 48:18]</span>.

Der Fragesteller meinte, dann wäre es eine Art Antiferromagnetismus, denn bei Antiferromagneten sieht man auf atomarer Ebene die Spinpolarisation, aber im Ganzen nichts mehr <span class="zeit">[Aufn. 48:25]</span>. Prof. Kröger fragte zurück, wo er Antiferromagnetismus sehe, und meinte, es sei „oder noch schlimmer“ <span class="zeit">[Aufn. 48:39]</span>. Eine abschließende Einordnung gab es nicht.

#### Nächste Schritte

Auf die Frage, was er mit einer Million Euro bauen würde, sagte Prof. Kröger <span class="zeit">[Aufn. 49:02]</span>: ein starkes Magnetfeld und noch tiefere Temperaturen, das verbessere die Auflösung in der Spektroskopie <span class="zeit">[Aufn. 49:13]</span>. Wer ihm die Million und das passende Labor gebe, sei aber die Frage <span class="zeit">[Aufn. 49:22]</span>.

> [!UNSICHER] Noch nicht sicher
> Prof. Kröger sagte vorher, dass dies „unmöglich“ sei, und nannte einen Ort, der in der Aufnahme als „Elmen“ erscheint <span class="zeit">[Aufn. 49:07]</span>. Gemeint ist vermutlich der Standort der Gruppe. Ich gebe es deshalb nicht als Zitat wieder.

Der Moderator beendete die Veranstaltung mit einem Dank <span class="zeit">[Aufn. 49:36]</span>.

<a id="chap-anhang"></a>

## 8 Anhang

### 8.1 Der Vortrag in einer Seite

1.  Ein Objekt ist *chiral*, wenn es sich nicht mit seinem Spiegelbild zur Deckung bringen lässt. Die beiden Formen heißen *Enantiomere*. Chiralität beeinflusst Optik (optische Aktivität, Pasteur), Geruch (Limonen), Chemie (Homochiralität) und die Naturgesetze (Paritätsverletzung, Neutrino-Helizität).

2.  Die *chiralitätsinduzierte Spinselektivität (CISS)* ist die bevorzugte Übertragung einer Spinrichtung durch ein chirales, helikales Molekül. Die Richtung kehrt sich mit der Händigkeit um. Der mikroskopische Ursprung ist nach 27 Jahren noch nicht geklärt. Anschaulich: Der Strom durch die Schraube wirkt wie eine Spule, dahinter steckt die Spin-Bahn-Kopplung.

3.  Eine Anwendung ist die Sauerstoffreduktion: Eine chirale Schicht kann die Entartung des Triplett-Grundzustands von $\mathrm{O_2}$ aufheben und passende Spins liefern.

4.  Frühere Zwei-Kontakt-Messungen auf ferromagnetischen Substraten kehren die Magnetisierung um. Dabei ändert sich auch das Kontaktpotential, und das kann CISS nachahmen.

5.  Die Gruppe misst deshalb ohne Magnetisierungsumkehr: mit einem supraleitenden Rastertunnelkontakt (Blei) und einer Spitze mit Cobaltocen als Spin-$\tfrac12$-Sonde. Die Sonde erzeugt ein Paar spinpolarisierter YSR-Zustände in der Energielücke.

6.  Aus dem Spektrum bestimmt man einen Parameter $\alpha$, der die Spinpolarisation des Tunnelstroms beschreibt (im einfachsten Fall ist $\alpha$ gleich der Polarisation $P$). Die Heptahelicene $M$ und $P$ bilden enantiomerenreine Domänen auf Pb(111).

7.  Ergebnis: Schon bei $B=0$ ist $\alpha$ endlich (rund $0{,}1$). Im Magnetfeld wird $\alpha$ beim $M$ kleiner und beim $P$ größer. Die Gruppe deutet das mit einem inneren Austauschfeld, das die Spinpolarisation am Molekülende auf das Cobaltocen überträgt.

8.  Offene Fragen: Braucht CISS Nichtgleichgewicht? Ist eine Gleichgewichts-Spinpolarisation in chiraler Materie erlaubt? Die Onsager-Casimir-Relationen schränken die Aussagen im linearen Transport ein. Wie weit, hängt von der Messanordnung ab, und die Fachliteratur ist sich darüber nicht einig.

### 8.2 Was gesagt, gemessen, berechnet und offen ist

Die Tabelle trennt, was Prof. Kröger im Vortrag *sagte*, was als *Experiment* berichtet oder veröffentlicht ist, was eine *Rechnung oder Deutung* ist und was als *offene Frage* bleibt. Die Spalte „Quelle“ nennt, wo ich die Aussage gefunden habe.

| **Aussage** | **Einordnung** | **Quelle, Bemerkung** |
|:---|:---|:---|
| CISS existiert: Die bevorzugte Spinrichtung hängt von der Händigkeit ab | Experiment (veröffentlicht) | Erstveröffentlichung 1999, für Helicene Photoelektronenspektroskopie 2018 |
| Mikroskopischer Ursprung von CISS | offene Forschungsfrage | Prof. Kröger: nach 27 Jahren ungeklärt. Theorieüberblick in der Literatur |
| Spulenbild und Spin-Bahn-Kopplung | anschauliches Modell | Prof. Kröger: „hand-waving“, kein endgültiger Mechanismus |
| Magnetfeld von etwa $0{,}3\,\mathrm{T}$ bei kurzen Molekülen | Rechnung (Theorie) | Folie mit zitierter Arbeit von 2026, keine Messung |
| Kramers-Entartung wird bei Strom aufgehoben | Aussage des Vortrags, Theorie | von mir nicht geprüft |
| Sauerstoffreduktion mit chiraler Schicht | veröffentlichte Arbeit von 2022 | Art der Belege (Experiment und Rechnung) von mir nicht geprüft; Zahlenangaben Prof. Krögers unklar |
| Einwand: Umkehr der Magnetisierung ändert das Kontaktpotential | Einwand aus der Literatur (Mechanismus) | zitierte Arbeit von 2024, dem Titel nach ein Mechanismus ohne Spinselektivität |
| YSR-Zustände einer Spin-$\tfrac12$-Verunreinigung | etablierte Theorie, in STM-Experimenten beobachtet | Übersichtsarbeit von 2018 |
| Cobaltocen behält nach der Adsorption seinen Spin-Dublett-Zustand | Aussage Prof. Krögers | zwei andere Gruppen hätten es gezeigt, von mir nicht geprüft |
| Messwerte von $\alpha$ und Histogramme | Experiment der Gruppe, im Vortrag vorgestellt | von mir nicht gegen eine Veröffentlichung geprüft |
| Berechnete Spinpolarisation an den Molekülenden bei Strom | Rechnung eines Theoretikers | zitierte Arbeit von 2026 |
| Inneres Austauschfeld erklärt $\alpha\neq0$ bei $B=0$ und die Änderung im Feld | Deutung der Gruppe („unsere Idee“) | nicht bestätigt |
| Ergebnisse mit einem Mangancluster an der Spitze | veröffentlicht (Phys. Rev. Lett. 2026) | Prof. Kröger: konsistent mit dem Molekül |
| Braucht CISS Nichtgleichgewicht? Ist Gleichgewichts-Spinpolarisation erlaubt? | offene Forschungsfrage | Onsager-Casimir-Relationen schränken ein, aber nicht pauschal (Kapitel [7](#chap-diskussion)) |

### 8.3 Glossar

Chiral  
Nicht mit dem Spiegelbild zur Deckung zu bringen.

Enantiomere  
Die beiden spiegelbildlichen Formen eines chiralen Objekts, hier $M$ und $P$ oder $R$ und $S$.

Racemat  
Gemisch aus beiden Enantiomeren zu gleichen Teilen, optisch inaktiv.

Homochiralität  
Nur eine Händigkeit liegt vor.

Helizität  
Vorzeichen der Projektion des Spins auf die Bewegungsrichtung. Nur bei masselosen Teilchen unabhängig vom Bezugssystem.

Chiralität (Teilchenphysik)  
Eigenschaft eines Feldes bei Lorentztransformationen. Die schwache Wechselwirkung koppelt nur an die linkshändige Chiralität. Sie ist von der Chiralität der Chemie zu unterscheiden.

Parität  
Verhalten bei Spiegelung. Die schwache Wechselwirkung verletzt sie.

CISS  
Chiralitätsinduzierte Spinselektivität.

Spin-Bahn-Kopplung  
Kopplung des Elektronenspins an seine Bahnbewegung.

Kramers-Entartung  
Entartung zweier Zustände mit entgegengesetztem Spin bei erhaltener Zeitumkehrsymmetrie.

Cooper-Paar  
Gebundenes Elektronenpaar im Supraleiter.

BCS-Lücke $\Delta$  
Kleinste Anregungsenergie eines Supraleiters, in der Lücke gibt es keine Zustände.

YSR-Zustände  
Gebundene, spinpolarisierte Zustände (Yu-Shiba-Rusinov) einer magnetischen Verunreinigung in der Energielücke eines Supraleiters. Sie treten paarweise bei $\pm\varepsilon$ auf.

Austauschwechselwirkung $J$  
Kopplung zwischen den Spins zweier Systeme über das Pauli-Prinzip und die Coulomb-Wechselwirkung.

STM, STS  
Rastertunnelmikroskopie und Rastertunnelspektroskopie.

$\mathrm{d}I/\mathrm{d}V$  
Ableitung der Strom-Spannungs-Kennlinie. Sie ist proportional zur Zustandsdichte der Probe, wenn die Spitze eine konstante Zustandsdichte hat und die Temperatur klein ist (Abschnitt [4.1](#sec-stm-voraussetzung)).

Thermische Replik  
Schwächere Kopie einer Resonanz bei endlicher Temperatur, hier bei $eV=\Delta-\varepsilon$.

Metallocen  
Molekül mit einem Metallatom zwischen zwei Fünfringen, zum Beispiel Cobaltocen.

Heptahelicen  
Schraubenförmiges Molekül aus sieben Kohlenstoffringen.

Onsager-Casimir-Relationen  
Symmetriebeziehungen der Transportkoeffizienten bei Umkehr eines Magnetfelds. Sie schränken Messungen im linearen Transportbereich ein, zum Beispiel den Magnetwiderstand in Zwei-Kontakt-Anordnungen. Ein pauschales Verbot von CISS folgt daraus nicht.

<a id="ref-quellen"></a>

### 8.4 Quellenverzeichnis

#### 8.4.1 Material aus dem Vortrag

1.  Video des Vortrags vom 9. Dezember 2026 (gekürzt, 41 Minuten). Die Folien daraus sind als Standbilder abgebildet. Die Folien gehören Prof. Kröger, die abgebildeten Grafiken den Autoren der zitierten Arbeiten.

2.  Tonaufnahme des Vortrags (50 Minuten) mit automatischem Transkript. Das Transkript enthält viele Erkennungsfehler und ist nur mit Vorsicht zu benutzen. Es ist die Quelle für die Zeitstempel.

3.  Automatisch erzeugte Zusammenfassung der Aufnahme. Sie wurde nur zum Abgleich benutzt, nicht als Quelle für Aussagen.

#### 8.4.2 Auf den Folien zitierte Arbeiten

Titel, Zeitschrift, Band, Seiten und DOI habe ich am 10. Dezember 2026 bei Crossref geprüft. Die Zuordnung der Folienangaben von Upadhyay und Fransson erfolgte über Zeitschrift, Band, Artikelnummer und Autorennamen.

- L. Pasteur: *Comptes rendus de l’Académie des sciences* **26**, 535 (1848). Kein DOI.

- C. S. Wu et al.: Experimental Test of Parity Conservation in Beta Decay. *Physical Review* **105**, 1413–1415 (1957). [doi:10.1103/PhysRev.105.1413](https://doi.org/10.1103/PhysRev.105.1413)

- M. Goldhaber, L. Grodzins, A. W. Sunyar: Helicity of Neutrinos. *Physical Review* **109**, 1015–1017 (1958). [doi:10.1103/PhysRev.109.1015](https://doi.org/10.1103/PhysRev.109.1015)

- K. Ray, S. P. Ananthavel, D. H. Waldeck, R. Naaman: Asymmetric Scattering of Polarized Electrons by Organized Organic Films of Chiral Molecules. *Science* **283**, 814–816 (1999). [doi:10.1126/science.283.5403.814](https://doi.org/10.1126/science.283.5403.814)

- R. Naaman, Y. Paltiel, D. H. Waldeck: Chiral molecules and the electron spin. *Nature Reviews Chemistry* **3**, 250–260 (2019). [doi:10.1038/s41570-019-0087-1](https://doi.org/10.1038/s41570-019-0087-1)

- S. Upadhyay et al.: Chirality-driven magnetization emerges from relativistic four-current dynamics. *APL Computational Physics* **2**, 016103 (2026). [doi:10.1063/5.0313445](https://doi.org/10.1063/5.0313445)

- Sang et al.: Chirality enhances oxygen reduction. *Proceedings of the National Academy of Sciences* **119**, e2202650119 (2022). [doi:10.1073/pnas.2202650119](https://doi.org/10.1073/pnas.2202650119)

- Kettner et al.: Chirality-Dependent Electron Spin Filtering by Molecular Monolayers of Helicenes. *Journal of Physical Chemistry Letters* **9**, 2025–2030 (2018). [doi:10.1021/acs.jpclett.8b00208](https://doi.org/10.1021/acs.jpclett.8b00208)

- Safari et al.: Spin-Selective Electron Transport Through Single Chiral Molecules. *Small* **20**, 2308233 (2024). [doi:10.1002/smll.202308233](https://doi.org/10.1002/smll.202308233)

- S. H. Tirion, B. J. van Wees: Mechanism for Electrostatically Generated Magnetoresistance in Chiral Systems without Spin Selectivity. *ACS Nano* **18**, 6028–6037 (2024). [doi:10.1021/acsnano.3c12925](https://doi.org/10.1021/acsnano.3c12925)

- B. W. Heinrich, J. I. Pascual, K. J. Franke: Single magnetic adsorbates on s-wave superconductors. *Progress in Surface Science* **93**, 1–19 (2018). [doi:10.1016/j.progsurf.2018.01.001](https://doi.org/10.1016/j.progsurf.2018.01.001)

- J. Fransson: Breaking of time-reversal symmetry and Onsager reciprocity in chiral molecule interfaced with an environment. *APL Computational Physics* **2**, 016111 (2026). [doi:10.1063/5.0312951](https://doi.org/10.1063/5.0312951)

- Single-Enantiomer Spin Polarizers in Superconducting Junctions. *Physical Review Letters* **136**, 226201 (2026). [doi:10.1103/pgs4-4nds](https://doi.org/10.1103/pgs4-4nds). Das ist die Arbeit der Gruppe mit dem Mangancluster an der Spitze.

- Eine Dissertation (TU Ilmenau, 2027), aus der das Energieschema des Tunnelkontakts stammt (Abbildung [4.1](#abb-stm)).

#### 8.4.3 Weitere Literatur für die Ergänzungen

- M. Evers et al.: Theory of Chirality Induced Spin Selectivity: Progress and Challenges. *Advanced Materials* **34**, 2106629 (2022). [doi:10.1002/adma.202106629](https://doi.org/10.1002/adma.202106629)

- X. Yang, C. H. van der Wal, B. J. van Wees: Detecting Chirality in Two-Terminal Electronic Nanodevices. *Nano Letters* **20**, 6148–6154 (2020). [doi:10.1021/acs.nanolett.0c02417](https://doi.org/10.1021/acs.nanolett.0c02417)

- X. Yang, B. J. van Wees: Linear-response magnetoresistance effects in chiral systems. *Physical Review B* **104**, 155420 (2021). [doi:10.1103/PhysRevB.104.155420](https://doi.org/10.1103/PhysRevB.104.155420)

#### 8.4.4 Webquellen zur Überprüfung (abgerufen am 10. Dezember 2026)

- Nobelpreis für Chemie 2026: <https://www.nobelprize.org/prizes/chemistry/2026/prize-announcement/> und <https://www.chemistryworld.com/news/the-nobel-prize-in-chemistry-2026-as-it-happened/4024303.article>

- Pasteurs Trennung der Weinsäurekristalle: <https://openstax.org/books/organic-chemistry/pages/5-4-pasteurs-discovery-of-enantiomers> und <https://en.wikipedia.org/wiki/Racemic_acid>

- Wu-Experiment (Feldumkehr, Asymmetrie): <https://www.aps.org/apsnews/2001/12/fall-parity-conservation-1956>

- Helizität und Chiralität bei massiven Neutrinos: <https://en.wikipedia.org/wiki/Chirality_(physics)> und die Übersichten <https://arxiv.org/pdf/hep-ph/0012312> und <https://arxiv.org/pdf/1712.06675>

- YSR-Energie für einen klassischen Spin: <https://arxiv.org/pdf/1705.03672>

- Atomare Einheit der elektrischen Feldstärke (CODATA): <https://physics.nist.gov/cuu/pdf/nonsi_2018.pdf>

- Onsager-Reziprozität und Magnetwiderstand in chiralen Systemen: <https://arxiv.org/abs/1912.09085> und <https://arxiv.org/pdf/2106.08586>

> [!UNSICHER] Noch nicht sicher
> **Grenzen der Überprüfung.** Ich habe die Literaturangaben bei Crossref geprüft. Titel, Jahr und DOI stimmen mit den Folien überein. Die Aussagen zu Helizität und Chiralität, zum Wu-Experiment, zu den Onsager-Casimir-Relationen und zur atomaren Einheit habe ich anhand der im [Quellenverzeichnis](#ref-quellen) genannten Übersichten, Zusammenfassungen und Webseiten geprüft. Die Originalarbeiten und Lehrbücher habe ich nicht vollständig gelesen. Die Messwerte, die Zahlen zu $\alpha$ und das Modell der Gruppe stammen allein von den Folien und aus der Aufnahme und sind nicht gegen eine Veröffentlichung der Gruppe geprüft. Vor dem Zitieren in einer Arbeit sind die Aussagen in den Originalen nachzuschlagen.

### 8.5 Offene Fragen

- Was bedeuten die Farben (rot, blau) der YSR-Zustände auf den Folien genau?

- Welche Größe meinte Prof. Kröger mit „ungefähr einem Volt“ beim berechneten Feld: eine Feldstärke, ein Potential oder eine Spannung über einer bestimmten Strecke?

- Was ist mit „100 % Effizienz“ bei der Sauerstoffreduktion gemeint?

- Sind die Werte „$\pm$“ bei $\alpha$ Standardabweichungen oder Fehler der Mittelwerte?

- Warum haben bei $B=0$ beide Enantiomere ein positives $\alpha$?

- Wie ordnet man das innere Feld ein (ferromagnetisch, antiferromagnetisch, etwas anderes)?

<a id="chap-uebungen"></a>

## 9 Übungsaufgaben

Versuche zuerst alle Aufgaben selbst. Die Lösungen stehen am Ende des Kapitels. Rechenaufgaben nennen die Werte, die man braucht. Der Vortrag selbst stellte keine Aufgaben.

### Chiralität

1.  Welche der folgenden Objekte sind chiral: eine Hand, eine Kugel, ein Würfel, eine Schraube mit Rechtsgewinde, eine Wendeltreppe, eine Tasse ohne Muster und ohne Henkel? Begründe mit der Spiegelung.

2.  Warum ist ein racemisches Gemisch optisch inaktiv, eine enantiomerenreine Probe aber nicht? Wie erklärte Pasteur das beim Weinsäuresalz?

3.  Ein Teilchen fliegt mit dem Spin entgegen der Bewegungsrichtung. Welche Helizität hat es? Welche Helizität hat sein Spiegelbild? Die bei der schwachen Wechselwirkung entstehenden Neutrinos haben bei hohen Energien nahezu nur $H=-1$. Was folgt daraus? Warum ist die Helizität eines Teilchens mit Masse keine Eigenschaft, die in jedem Bezugssystem gleich ist, und wie unterscheidet sich davon die Chiralität in der Teilchenphysik?

### CISS und Sauerstoff

1.  Erkläre mit eigenen Worten das Bild von der Spule: Warum hängt die bevorzugte Spinrichtung beim Durchgang durch eine Schraube von der Händigkeit ab? Warum ist das nur ein grobes Bild?

2.  Ein Magnetfeld von $B=0{,}3\,\mathrm{T}$ wirkt auf ein Elektron mit dem Landé-Faktor $g=2$. Gegeben: $\mu_\mathrm{B}=57{,}9\,\mu\mathrm{eV}/\mathrm{T}$ und $k_\mathrm{B}=86{,}2\,\mu\mathrm{eV}/\mathrm{K}$.

    1.  Wie groß ist die Zeeman-Aufspaltung $\Delta E=g\mu_\mathrm{B}B$?

    2.  Wie groß ist $k_\mathrm{B}T$ bei $5\,\mathrm{K}$, und wie verhalten sich die beiden Energien?

    3.  Zwei Spinniveaus im Abstand $\Delta E$ haben im Gleichgewicht die Polarisation $P=\tanh\!\bigl(\Delta E/(2k_\mathrm{B}T)\bigr)$. Berechne $P$.

3.  Nenne die drei Zustände des Triplett-Grundzustands von $\mathrm{O_2}$ in der Schreibweise des Vortrags. Welche Gesamtspinprojektion hat jeder? Was ändert eine chirale Umgebung nach dem Vortrag?

### Rastertunnelmikroskopie und YSR-Zustände

1.  Der Tunnelstrom ist bei $T=0$ und konstanter Tunnelwahrscheinlichkeit $I(V)\propto\int_0^{eV}\rho_\mathrm{t}(E-eV)\,\rho_\mathrm{s}(E)\,\mathrm{d}E$. Leite für konstante Zustandsdichte der Spitze her, dass $\mathrm{d}I/\mathrm{d}V\propto\rho_\mathrm{s}(eV)$ gilt. Nenne die Voraussetzungen und sage, warum sie bei einer supraleitenden Spitze mit YSR-Zuständen nicht erfüllt sind.

2.  Die Gruppe arbeitet bei etwa $5\,\mathrm{K}$ und Spannungen von etwa $1\,\mathrm{mV}$. Berechne $k_\mathrm{B}T$ in $\,\mathrm{meV}$ und das Verhältnis $eV/k_\mathrm{B}T$. Was bedeutet das für die Aussage „nahe am thermischen Gleichgewicht“?

3.  Für einen klassischen Spin gilt $\varepsilon=\Delta\,(1-\kappa^{2})/(1+\kappa^{2})$. Berechne $\varepsilon$ für $\kappa=0$, $\kappa=0{,}5$ und $\kappa=1$ mit der angenommenen Lücke $\Delta=1{,}3\,\mathrm{meV}$. Was bedeutet $\kappa=1$?

4.  Der YSR-Zustand liegt bei $\varepsilon=0{,}78\,\mathrm{meV}$. Mit welcher Wahrscheinlichkeit $1/(e^{\varepsilon/k_\mathrm{B}T}+1)$ ist er bei $5\,\mathrm{K}$ besetzt? Wie ändert sich das bei $2\,\mathrm{K}$? Was folgt für die thermische Replik?

### Messung und Deutung

1.  Der Tunnelstrom ist $I=\tfrac12[(1+\alpha)I^{\uparrow}_{t\to s}+(1-\alpha)I^{\downarrow}_{t\to s}-(1-\alpha)I^{\uparrow}_{s\to t}-(1+\alpha)I^{\downarrow}_{s\to t}]$.

    1.  Wie vereinfacht sich $I$ für $\alpha=1$, $\alpha=-1$ und $\alpha=0$?

    2.  Es sei $I^{\uparrow}_{t\to s}=3$, $I^{\downarrow}_{t\to s}=1$, $I^{\uparrow}_{s\to t}=1$ und $I^{\downarrow}_{s\to t}=2$ (willkürliche Einheiten). Berechne $I$ für $\alpha=0$, $\alpha=0{,}2$ und $\alpha=1$.

2.  Warum liefert das Umkehren der Magnetisierung eines ferromagnetischen Substrats keinen eindeutigen Beweis für CISS? Wie vermeidet die Gruppe das Problem?

3.  Beschreibe das Modell der Gruppe, das erklärt, warum $\alpha$ schon bei $B=0$ endlich ist und sich im Magnetfeld für $M$ und $P$ in entgegengesetzte Richtungen ändert.

4.  Warum wäre eine Spinpolarisation im Gleichgewicht in einem chiralen System „seltsam“? Was sagte Prof. Kröger zu den Onsager-Casimir-Relationen, und warum ist das nach der Fachliteratur eine Vereinfachung?

### Lösungen

#### Zu Aufgabe 1

Chiral sind die Hand, die Schraube mit Rechtsgewinde und die Wendeltreppe: Ihr Spiegelbild (Linksgewinde, gegenläufige Treppe) lässt sich nicht durch Drehen mit ihnen zur Deckung bringen. Nicht chiral sind die Kugel, der Würfel und die einfache Tasse. Sie sind selbst spiegelsymmetrisch, das Spiegelbild fällt mit dem Objekt zusammen.

#### Zu Aufgabe 2

Ein Racemat enthält beide Enantiomere zu gleichen Teilen. Das eine dreht die Polarisationsebene des Lichts nach rechts, das andere gleich stark nach links, die Wirkung hebt sich auf. Eine enantiomerenreine Probe dreht nur in eine Richtung. Pasteur sortierte die linkshändigen und rechtshändigen Kristalle des Salzes mit einer Pinzette. Er erklärte so, dass die optische Inaktivität einer Probe von einem racemischen Gemisch stammt.

#### Zu Aufgabe 3

Der Spin zeigt entgegen der Bewegung, also ist $H=-1$. Das Spiegelbild hat $H=+1$, weil die Spiegelung die Bewegungsrichtung umkehrt, aber nicht den Spin als axialen Vektor. Haben die bei der schwachen Wechselwirkung entstehenden Neutrinos praktisch nur $H=-1$ (Antineutrinos $H=+1$), ist diese Wechselwirkung nicht spiegelsymmetrisch. Das passt zur Paritätsverletzung. Bei einem Teilchen mit Masse kann ein schnellerer Beobachter das Teilchen überholen und sieht dann die Bewegungsrichtung umgekehrt, bei gleichem Spin also das andere Vorzeichen von $H$. Die Helizität ist daher nur für masselose Teilchen eine feste Eigenschaft. Die Chiralität im Sinn der Teilchenphysik ist eine Eigenschaft des Feldes, die in jedem Bezugssystem gleich bleibt. Die schwache Wechselwirkung koppelt an die linkshändige Chiralität. Neutrinos haben Masse, deshalb ist ein massives Neutrino nicht grundsätzlich auf $H=-1$ beschränkt.

#### Zu Aufgabe 4

Das Bild: Ein Strom durch eine Schraube erzeugt wie in einer Spule ein Magnetfeld entlang der Achse. Der Spin muss zu diesem Feld passen, deshalb wird eine Spinrichtung bevorzugt. Bei der anderen Händigkeit läuft der Strom in die andere Richtung um die Achse, und das Feld kehrt sich um. Das Bild ist grob, weil der Mechanismus (Spin-Bahn-Kopplung im Molekül) nicht geklärt ist und die berechneten Felder und Aufspaltungen klein gegenüber der thermischen Energie sind.

#### Zu Aufgabe 5

**(a)** $\Delta E=2\cdot57{,}9\,\mu\mathrm{eV}/\mathrm{T}\cdot0{,}3\,\mathrm{T}\approx34{,}7\,\mu\mathrm{eV}$.

**(b)** $k_\mathrm{B}T=86{,}2\,\mu\mathrm{eV}/\mathrm{K}\cdot5\,\mathrm{K}\approx431\,\mu\mathrm{eV}$. Die Zeeman-Aufspaltung ist nur etwa $8\,\%$ davon.

**(c)** $P=\tanh\!\bigl(34{,}7/(2\cdot431)\bigr)=\tanh(0{,}040)\approx0{,}04$, also etwa $4\,\%$ Polarisation im Gleichgewicht.

#### Zu Aufgabe 6

Die Zustände sind $\alpha\alpha$ mit Gesamtspinprojektion $M_S=+1$, $\beta\beta$ mit $M_S=-1$ und die Kombination $(\alpha\beta+\beta\alpha)$ mit $M_S=0$. Ohne chirales Molekül sind sie entartet. Kommt der Sauerstoff einem chiralen Molekül mit bestimmter Händigkeit nahe, wird die Entartung aufgehoben, und die Elektronen mit Spin down werden stabilisiert. Das senkt die Barrieren der Reaktion.

#### Zu Aufgabe 7

Mit $\rho_\mathrm{t}=\text{konst.}$ ist $I(V)\propto\int_0^{eV}\rho_\mathrm{s}(E)\,\mathrm{d}E$. Die Ableitung nach der oberen Grenze ist der Integrand an dieser Stelle: $\mathrm{d}I/\mathrm{d}V\propto e\,\rho_\mathrm{s}(eV)$. Die Zustandsdichte der Probe liegt bei der Energie $eV$ direkt in der Ableitung. Voraussetzungen sind ein von Energie und Spannung unabhängiges Tunnelmatrixelement, eine konstante Zustandsdichte der Spitze, eine Temperatur klein gegen die Breite der Strukturen und keine inelastischen Beiträge. Bei einer supraleitenden Spitze mit YSR-Zuständen ist die Zustandsdichte der Spitze nicht konstant, sie hat eine Lücke, Kohärenzpeaks und die YSR-Zustände. Dann ist $\mathrm{d}I/\mathrm{d}V$ eine Faltung beider Zustandsdichten, und man liest nicht mehr die Zustandsdichte der Probe ab.

#### Zu Aufgabe 8

$k_\mathrm{B}T=86{,}2\,\mu\mathrm{eV}/\mathrm{K}\cdot5\,\mathrm{K}\approx0{,}43\,\mathrm{meV}$. Für $eV=1\,\mathrm{meV}$ ist $eV/k_\mathrm{B}T\approx2{,}3$. Die Spannung ist damit klein, aber nicht viel kleiner als die thermische Energie. „Nahe am Gleichgewicht“ ist deshalb nur dann eine gute Näherung, wenn die anderen Energieskalen des Kontakts (zum Beispiel die Lücke) deutlich größer sind. Das prüft diese Aufgabe nicht.

#### Zu Aufgabe 9

$\kappa=0$: $\varepsilon=\Delta=1{,}3\,\mathrm{meV}$ (Rand der Lücke). $\kappa=0{,}5$: $\varepsilon=\Delta\cdot0{,}75/1{,}25=0{,}6\,\Delta=0{,}78\,\mathrm{meV}$. $\kappa=1$: $\varepsilon=0$. Bei $\kappa=1$ liegt der Zustand bei der Fermi-Energie, die beiden Zustände bei $\pm\varepsilon$ fallen zusammen. Das ist der Übergang zwischen zwei Grundzuständen des Systems.

#### Zu Aufgabe 10

Bei $5\,\mathrm{K}$ ist $\varepsilon/k_\mathrm{B}T=0{,}78/0{,}431=1{,}81$ und die Wahrscheinlichkeit $1/(e^{1{,}81}+1)\approx0{,}14$. Bei $2\,\mathrm{K}$ ist $k_\mathrm{B}T=0{,}172\,\mathrm{meV}$, das Verhältnis $4{,}53$ und die Wahrscheinlichkeit etwa $0{,}011$. Die thermische Replik ist also bei $5\,\mathrm{K}$ deutlich sichtbar und bei $2\,\mathrm{K}$ um mehr als eine Größenordnung schwächer. Das passt zur Aussage Prof. Krögers, dass tiefere Temperaturen die Auswertung verbessern würden.

#### Zu Aufgabe 11

**(a)** $\alpha=1$: $I=I^{\uparrow}_{t\to s}-I^{\downarrow}_{s\to t}$. $\alpha=-1$: $I=I^{\downarrow}_{t\to s}-I^{\uparrow}_{s\to t}$. $\alpha=0$: $I=\tfrac12[I^{\uparrow}_{t\to s}+I^{\downarrow}_{t\to s}-I^{\uparrow}_{s\to t}-I^{\downarrow}_{s\to t}]$.

**(b)** Allgemein ist $I=\tfrac12(A+\alpha B)$ mit $A=I^{\uparrow}_{t\to s}+I^{\downarrow}_{t\to s}-I^{\uparrow}_{s\to t}-I^{\downarrow}_{s\to t}=3+1-1-2=1$ und $B=I^{\uparrow}_{t\to s}-I^{\downarrow}_{t\to s}+I^{\uparrow}_{s\to t}-I^{\downarrow}_{s\to t}=3-1+1-2=1$. Also $I=0{,}5$ für $\alpha=0$, $I=0{,}6$ für $\alpha=0{,}2$ und $I=1$ für $\alpha=1$.

#### Zu Aufgabe 12

Kehrt man die Magnetisierung des ferromagnetischen Substrats um, ändert sich nach dem Einwand auch das Kontaktpotential der Moleküle, und zwar abhängig vom Enantiomer. Damit ändert sich die Transportbarriere und der Widerstand, und das kann ein CISS-Signal nachahmen. Die Gruppe verwendet deshalb einen supraleitenden Kontakt mit einer Spitze, die eine magnetische Verunreinigung trägt, und misst ohne Magnetisierungsumkehr.

#### Zu Aufgabe 13

Ein Strom fließt durch das Heptahelicen zur Cobaltocen-Spitze. Nach der Rechnung des Theoretikers ist das Molekül dabei an den Enden spinpolarisiert, am Kontakt mit einer Spinrichtung, die von der Händigkeit abhängt. Diese Polarisation wirkt über die magnetische Austauschwechselwirkung als inneres Feld auf das Spin-Dublett-Niveau des Cobaltocens und spaltet es auf. Das untere Niveau wird mit passendem Spin besetzt, und das prägt sich den YSR-Zuständen auf. So entsteht schon bei $B=0$ ein endliches $\alpha$. Ein äußeres Feld ist bei einem Enantiomer dem inneren Feld entgegengerichtet, was die Aufspaltung verkleinert und $\alpha$ senkt ($M$). Beim anderen Enantiomer ist es gleichgerichtet, was die Aufspaltung vergrößert und $\alpha$ erhöht ($P$). Das ist eine mögliche Deutung, kein bestätigter Mechanismus.

#### Zu Aufgabe 14

Eine Spinpolarisation, bei der Spin up auf der einen und Spin down auf der anderen Seite des Moleküls aufgestaut ist, ist selbst ein Nichtgleichgewichtszustand, auch wenn der Strom sehr klein ist. Das widerspricht dem Bild des Gleichgewichts. Prof. Kröger sagte dazu, die Onsager-Casimir-Reziprozitätsrelationen verböten CISS im linearen Transportbereich. Das ist eine Kurzfassung. Die Relationen verknüpfen die Leitfähigkeit bei einem Feld mit der bei umgekehrtem Feld. Für Zwei-Kontakt-Anordnungen folgt daraus nach der Literatur, dass ein mit dem Spintransport verbundener Magnetwiderstand im linearen Bereich bei vollständiger Umkehr von Feld oder Magnetisierung verschwindet. Ein spinpolarisierter Strom eines chiralen Systems ist damit nicht grundsätzlich ausgeschlossen. Entscheidend sind die Messanordnung, die Zahl der Kontakte, magnetische oder nichtmagnetische Elektroden, Relaxation und der Bereich der Spannung. Die Gruppe misst bei sehr kleiner Spannung nahe am Gleichgewicht und beobachtet einen Effekt. Ob und wie das mit der Reziprozität vereinbar ist, bleibt eine offene Frage.

<a id="chap-weitere-uebungen"></a>

## 10 Weitere Übungen, Selbsttests, Wissensfragen und Rechenbeispiele

Dieses Kapitel sammelt eigene Aufgaben, Selbsttests, Wissensfragen und Rechenbeispiele zum Stoff der Stunde. Sie stammen nicht vom Dozenten und sind keine Aufgaben aus bewerteten Übungsblättern. Alle Zahlenwerte sind nachgerechnet. Die Kästen haben dieselben Farben wie im übrigen Text, die cyanfarbenen sind Selbsttests, die grünen Rechenbeispiele und Musterantworten.

### 10.1 Übungsaufgaben

Eigene Übungen. Zum Vortrag gab es keinen Prüfungshinweis.

1.  Ein Strom besteht aus $I_\uparrow=3\,\mathrm{nA}$ und $I_\downarrow=1\,\mathrm{nA}$. Berechne $P$.

2.  Das berechnete elektrische Feld der Folie ist $E=0{,}01$ in atomaren Einheiten ($1\ \mathrm{a.u.}=5{,}142\cdot10^{11}\,\mathrm{V/m}$). Rechne es in $\mathrm{V/nm}$ um und gib die Spannung über $1\,\mathrm{nm}$ an.

3.  Wie groß ist die thermische Besetzung eines YSR-Zustands bei $\varepsilon=1\,\mathrm{meV}$ und $5\,\mathrm K$ nach $1/(e^{\varepsilon/k_\mathrm BT}+1)$?

4.  Für $\kappa=0{,}5$ und $\kappa=1$: Wo liegt der YSR-Zustand relativ zu $\Delta$?

5.  Welche Spannungen gehören zur Hauptresonanz und zur thermischen Replik eines YSR-Zustands?

6.  Warum liegt $\alpha$ weit unter $1$? Nenne die Erklärung des Referenten.

### 10.2 Lösungen

1.  $P=(3-1)/(3+1)=0{,}5$.

2.  $0{,}01\cdot5{,}142\cdot10^{11}\,\mathrm{V/m}=5{,}14\cdot10^9\,\mathrm{V/m}=5{,}14\,\mathrm{V/nm}$. Über $1\,\mathrm{nm}$ also etwa $5\,\mathrm V$ (ein Volt über etwa $0{,}19\,\mathrm{nm}$).

3.  $k_\mathrm BT=0{,}431\,\mathrm{meV}$, $\varepsilon/k_\mathrm BT=2{,}32$, $1/(e^{2{,}32}+1)\approx0{,}089$, also etwa $9\,\%$.

4.  $\kappa=0{,}5$: $\varepsilon=\Delta\cdot0{,}75/1{,}25=0{,}6\,\Delta$. $\kappa=1$: $\varepsilon=0$, mitten in der Lücke. Für $\kappa\to0$ liegt er an der Kante $\varepsilon\to\Delta$.

5.  Hauptresonanz bei $eV=\Delta+\varepsilon$, thermische Replik bei $eV=\Delta-\varepsilon$ (kleinere Spannung).

6.  Die Kontakte sind schwer zu handhaben, die Moleküle liegen dicht, und es gibt nur etwa zehn Spektren je Spitze <span class="zeit">[Aufn. 35:08]</span>. Außerdem ist $\alpha$ ein Fitparameter und die Grenzfälle $\pm1$ sind idealisiert, erwartet waren nur Unterschiede.

### 10.3 Selbsttests mit Musterantworten

**Der CISS-Effekt**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was ist ein Racemat, und warum ist es optisch inaktiv?
>
> 2.  Definiere CISS und $P$. Was ist geklärt, was offen?
>
> **Muster:** (1) Gemisch beider Enantiomere zu gleichen Teilen, die Drehungen der Polarisationsebene heben sich auf. (2) Bevorzugte Spinrichtung beim Transport durch ein chirales Molekül, $P=(I_\uparrow-I_\downarrow)/(I_\uparrow+I_\downarrow)$. Der Effekt ist seit 1999 beobachtet, sein mikroskopischer Ursprung ist offen, das Spulenbild ist nur anschaulich.

**Rastertunnelspektroskopie mit supraleitender Spitze**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Warum beweist die Kennlinienänderung bei Magnetisierungsumkehr nicht CISS?
>
> 2.  Welche zwei Eigenschaften der YSR-Zustände braucht das Experiment? Was ist $\Delta$?
>
> **Muster:** (1) Das Kontaktpotential der Moleküle hängt vom Enantiomer und von der Magnetisierung ab und ändert den Widerstand auch ohne CISS. (2) Ein einzelnes Paar in der Lücke, spinpolarisiert. $\Delta$ ist die BCS-Lücke, die kleinste Anregungsenergie des Supraleiters.

**Offene Fragen**

> [!SELBSTTEST] Selbsttest (zuerst ohne Blick in den Text beantworten)
> 1.  Was misst $\alpha$, und wie lauten die Erwartungen für $M$ und $P$?
>
> 2.  Was ist am Ergebnis bei $B=0$ überraschend, und wie erklärt es die Gruppe? Ist das gesichert?
>
> **Muster:** (1) Fitparameter für die Spinpolarisation des Tunnelstroms, nicht direkt gemessen. $\alpha=\pm1$ sind idealisierte Grenzfälle ($M$, $P$), erwartet waren nur Unterschiede. (2) $\alpha\ne0$ schon ohne Feld, bei beiden positiv. Erklärung: inneres Austauschfeld aus der Polarisation am Molekülende. Nicht bestätigt, nur Idee der Gruppe.

### 10.4 Rechenbeispiele und weitere Ergänzungen

**Rastertunnelspektroskopie mit supraleitender Spitze**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> Für einen klassischen Spin ist $\varepsilon=\Delta\,\frac{1-\kappa^2}{1+\kappa^2}$ mit der Kopplung $\kappa\propto JS$ und der Zustandsdichte im Normalzustand (Konventionen für $\kappa$ uneinheitlich). Für $\kappa\to0$ liegt der Zustand an der Lückenkante $\varepsilon\to\Delta$, für $\kappa=1$ bei null.

**Der Parameter $\alpha$**

> [!ERGAENZUNG] Ergänzung (nicht aus der Vorlesung)
> **Gültigkeit.** Wären die Ströme ohne Gewichtung gleich groß, wäre $\alpha$ genau $P$. Im allgemeinen Fall ist $\alpha$ ein Fitparameter, nicht unmittelbar eine gemessene Polarisation. Für $\alpha=1$ ist $I=I^\uparrow_{t\to s}-I^\downarrow_{s\to t}$ (das Bild von $M$), für $\alpha=-1$ ist $I=I^\downarrow_{t\to s}-I^\uparrow_{s\to t}$.

**Rechenbeispiele**

> [!ERGAENZUNG] Rechenbeispiel (eigene Ergänzung): Größenordnung der Spulenaufspaltung
> Für $B=0{,}3\,\mathrm T$, $g=2$ und $\mu_\mathrm B=57{,}9\,\mu\mathrm{eV}/\mathrm T$ ist $g\mu_\mathrm BB=2\cdot57{,}9\cdot0{,}3\,\mu\mathrm{eV}\approx35\,\mu\mathrm{eV}$. Bei $5\,\mathrm K$ ist $k_\mathrm{B}T=86{,}2\,\mu\mathrm{eV}/\mathrm K\cdot5\,\mathrm K=431\,\mu\mathrm{eV}$. Die Aufspaltung ist etwa zwölfmal kleiner als $k_\mathrm{B}T$.

### 10.5 Wissensfragen mit Antworten

| Frage | Antwort |
|:---|:---|
| Was ist ein Racemat, warum optisch inaktiv? | Beide Enantiomere zu gleichen Teilen, die Drehungen heben sich auf. |
| Definiere CISS und $P$. | Bevorzugte Spinrichtung beim Transport durch ein chirales Molekül, $P=(I_\uparrow-I_\downarrow)/(I_\uparrow+I_\downarrow)$. |
| Was ist geklärt, was offen? | Effekt seit 1999 beobachtet, mikroskopischer Ursprung offen. |
| Warum beweist die Kennlinienänderung bei Magnetisierungsumkehr nicht CISS? | Das Kontaktpotential hängt vom Enantiomer und von der Magnetisierung ab und ändert den Widerstand auch ohne CISS. |
| Welche zwei Eigenschaften der YSR-Zustände braucht das Experiment? | Ein einzelnes Paar in der Lücke, spinpolarisiert. |
| Was misst $\alpha$, was ist überraschend? | Fitparameter der Spinpolarisation des Tunnelstroms. $\alpha\neq0$ schon bei $B=0$, Erklärung (Idee der Gruppe): inneres Austauschfeld, nicht bestätigt. |
