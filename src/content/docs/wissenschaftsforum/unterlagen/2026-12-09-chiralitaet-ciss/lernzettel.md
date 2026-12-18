---
title: "Lernzettel zum Vortrag 09.12.2026"
description: "Wenige Seiten für die letzten Tage vor der Klausur: Formeln, Merksätze, typische Fehler."
weight: 3
---

- **Thema:** Chiralitätsinduzierte Spinselektivität in supraleitenden Einzelmolekül-Kontakten
- **Veranstaltung:** Wissenschaftsforum der TU Ilmenau
- **Dokument:** Lernzettel (Kurzfassung zum Wiederholen)
- **Vortrag vom:** 9. Dezember 2026
- **Gehalten von:** Prof. Dr. Jörg Kröger
- **Semester:** Wintersemester 2026/27

**Legende.** Violett: vom Referenten ausdrücklich zum Merken hervorgehoben. Blau: Merksätze. Rot: typische Fehler. Orange: nicht gesichert. Der Vortrag war englisch und gehört zum Wissenschaftsforum. **Es gibt keine Prüfung dazu und keinen Prüfungshinweis**, der Lernzettel dient dem Verstehen und Einordnen. Der Referent hob nur eine Sache ausdrücklich hervor. Es gab Folien und keine Tafel. Das Transkript ist lückenhaft, die Messwerte stammen von den Folien. Herleitungen und Aufgaben stehen im Lernskript und in der Langfassung zum Vortrag vom 9. Dezember 2026.

## 1. Chiralität und CISS

- **Chiral:** nicht durch Drehen und Verschieben mit dem Spiegelbild zur Deckung zu bringen (linke und rechte Hand). Spiegelbildliche Formen: *Enantiomere*. *Racemat:* beide zu gleichen Teilen, optisch inaktiv. *Homochiralität:* nur eine Händigkeit (Aminosäuren). Pasteur trennte händige Kristalle der Weinsäuresalze mit der Pinzette.

- **CISS** (chirality-induced spin selectivity): bevorzugte Übertragung einer Spinrichtung beim Elektronentransport durch ein chirales, insbesondere helikales Molekül, für die Enantiomere entgegengesetzt. Maß: $\displaystyle P=\frac{I_\uparrow-I_\downarrow}{I_\uparrow+I_\downarrow}$, $-1\le P\le1$. Bevorzugt heißt nicht vollständig.

- Gefunden 1999 (Photoelektronenspektroskopie an dünnen Filmen helikaler Moleküle). Der Vortrag betonte, dass der *mikroskopische Ursprung nach 27 Jahren noch nicht geklärt* ist. Das Spulenbild (Elektron in der Schraube, Spin-Bahn-Kopplung) ist nur ein grobes Bild, „überhaupt nicht der endgültige Mechanismus“.

- Anwendung: Sauerstoffreduktion. Der entartete Triplett-Grundzustand von $\mathrm O_2$ wird an einem chiralen Molekül aufgespalten, die Barrieren sinken (Angabe „einer von vier Fällen“, „100 % Effizienz“ in der Aufnahme unklar).

> [!ACHTUNG] Typische Fehler
> *Chiral* hat zwei Bedeutungen: räumliche Form (Chemie) und Chiralität des Feldes (Teilchenphysik). Die Helizität (Spinprojektion auf die Bewegungsrichtung) ist nur für masselose Teilchen vom Bezugssystem unabhängig und fällt dort mit der Chiralität zusammen. Neutrinos haben Masse, „nur linkshändig“ ist eine Vereinfachung: Die schwache Wechselwirkung koppelt an die linkshändige Chiralität.

## 2. Das Experiment

> [!MERKE] Merke
> **Problem der Zwei-Kontakt-Messung:** Kehrt man die Magnetisierung um, ändern sich die Kennlinien. Das wird als CISS gedeutet. Aber das *Kontaktpotential* der Moleküle hängt vom Enantiomer und von der Magnetisierung ab und ändert den Widerstand auch ohne CISS. Die Kennlinienänderung ist deshalb *kein eindeutiger Beweis*. Motivation der Gruppe: CISS messen, *ohne die Magnetisierung umzukehren*.

**Aufbau:** Rastertunnelspektroskopie im Ultrahochvakuum bei knapp unter $5\,\mathrm K$, Pb(111)-Probe und Pb-Spitze (beide supraleitend), an der Spitze eine magnetische Verunreinigung (Cobaltocen, Spin-Dublett). Das Heptahelicen ($M$, $P$, sieben Ringe) liegt zwischen Spitze und Probe. Gemessen wird $\mathrm dI/\mathrm dV$ (bei supraleitender Spitze eine Faltung beider Zustandsdichten, nicht direkt die Probe).

**Begriffe:** Cooper-Paar (gebundenes Elektronenpaar), BCS-Lücke $\Delta$ (kleinste Anregungsenergie, im reinen Supraleiter keine Zustände zwischen $-\Delta$ und $+\Delta$). Magnetische Verunreinigung (Austauschkopplung $J$) erzeugt in der Lücke Yu-Shiba-Rusinov-Zustände (YSR). Bei Spin $\tfrac12$, $s$-Wellen-Supraleiter und einem Streukanal ein einzelnes Paar. Aus den Amplituden der YSR-Zustände liest man ab, ob CISS wirkt. Thermische Repliken: der besetzte YSR-Zustand tunnelt schon bei $eV=\Delta-\varepsilon$.

> [!WICHTIG] Besonders wichtig
> \(1\) Es gibt ein **einzelnes Paar** gebundener Zustände innerhalb der Energielücke, sie treten wegen der Elektron-Loch-Symmetrie paarweise auf. (2) Diese Zustände sind **spinpolarisiert**. Das wird im Experiment gebraucht.
>
> **Herkunft der Hervorhebung:** Referent, <span class="zeit">[Aufn. 23:21]</span>: „zwei Dinge, die man sich merken soll“. Auf der Folie und gesprochen <span class="zeit">[Aufn. 23:02]</span>, <span class="zeit">[Aufn. 23:30]</span>. Das ist die einzige ausdrückliche Hervorhebung des Vortrags und kein Prüfungshinweis.

## 3. Messung, Deutung und offene Fragen

**Die einzige Formel <span class="zeit">[Aufn. 29:28]</span>** zerlegt den Tunnelstrom in Spinanteile, mit Spitze $t$ und Probe $s$:

$$
I=\tfrac12\bigl[(1+\alpha)I^{\uparrow}_{t\to s}+(1-\alpha)I^{\downarrow}_{t\to s}-(1-\alpha)I^{\uparrow}_{s\to t}-(1+\alpha)I^{\downarrow}_{s\to t}\bigr].
$$

$\alpha$ ist ein Anpassungsparameter für die Spinpolarisation des Tunnelstroms, nicht direkt gemessen. Idealisierte Grenzfälle: $\alpha=1$ ($M$ nur Spin up), $\alpha=-1$ ($P$ nur Spin down), $\alpha=0$ keine Polarisation. Erwartet wurden nur Unterschiede. Kontrolle mit der Cobaltocen-Spitze über Pb(111): $\alpha=0$.

| Mittelwert von $\alpha$ (Folie) |       $B=0$       |     $B\neq0$      |
|:----------------------------------|:-------------------:|:-------------------:|
| $(M)$-\[7\]H                    | $0{,}09\pm0{,}05$ | $0{,}06\pm0{,}03$ |
| $(P)$-\[7\]H                    | $0{,}12\pm0{,}03$ | $0{,}17\pm0{,}05$ |

Das Heptahelicen ordnet sich in enantiomerenreinen Domänen an. **Überraschend:** Schon bei $B=0$ ist $\alpha$ endlich, bei beiden positiv und ähnlich. Im Feld wird $\alpha$ beim $M$ kleiner, beim $P$ größer (nach dem Referenten signifikant, nicht von mir überprüft). $\alpha$ liegt weit von $\pm1$ entfernt (schwer handhabbare Kontakte, nur etwa zehn Spektren je Spitze).

> [!MERKE] Merke
> **Messung und Deutung trennen.** Die Deutung ist die *Idee der Gruppe*, kein bestätigter Mechanismus: Die Spinpolarisation am Molekülende erzeugt über die Austauschwechselwirkung ein inneres Feld, das das Cobaltocen-Dublett aufspaltet und den YSR-Zuständen aufgeprägt wird, daher $\alpha\neq0$ schon bei $B=0$. Ein äußeres Feld ist beim einen Enantiomer dem inneren entgegengerichtet ($\alpha$ sinkt), beim anderen gleichgerichtet ($\alpha$ steigt). Schlussfolgerungen: Zugang zu CISS ohne Magnetisierungsumkehr, CISS auf der Ebene eines einzelnen Enantiomers.

> [!UNSICHER] Noch nicht sicher
> *Nicht gesichert:* Die Folie nennt $\pm$, aber nicht, ob es Standardabweichungen oder Fehler des Mittelwerts sind, und die Signifikanz ist nicht nachgerechnet. Welche Veröffentlichung die Daten enthält, ist unbekannt. Zum Jahn-Teller-Effekt beim adsorbierten Cobaltocen sagte der Referent „I don’t know“.

**Offene Fragen** (vom Referenten genannt): Braucht CISS ein Nichtgleichgewicht? Die Gruppe misst bei sehr kleinen Spannungen um $1\,\mathrm{mV}$ (Energie $e\cdot V\approx1\,\mathrm{meV}$). Ist eine Gleichgewichts-Spinpolarisation in chiraler Materie erlaubt? Der Referent sagte, die Onsager-Casimir-Relationen verböten CISS im linearen Transport.

> [!ACHTUNG] Typische Fehler
> Das ist eine Kurzfassung. Nach der Literatur betrifft die Einschränkung vor allem Magnetwiderstände in Zwei-Kontakt-Messungen bei linearer Antwort und vollständiger Umkehr von Feld oder Magnetisierung. Sie schließt nicht grundsätzlich aus, dass ein chirales System einen spinpolarisierten Strom erzeugt. Was gilt, hängt von der Messanordnung ab, die Frage ist umstritten. „Nahe am Gleichgewicht“ ist zu prüfen: $1\,\mathrm{mV}$ entspricht $1\,\mathrm{meV}\approx2{,}3\,k_\mathrm{B}T$ bei $5\,\mathrm K$.

## 4. Wissensfragen

| Frage | Antwort |
|:---|:---|
| Was ist ein Racemat, warum optisch inaktiv? | Beide Enantiomere zu gleichen Teilen, die Drehungen heben sich auf. |
| Definiere CISS und $P$. | Bevorzugte Spinrichtung beim Transport durch ein chirales Molekül, $P=(I_\uparrow-I_\downarrow)/(I_\uparrow+I_\downarrow)$. |
| Was ist geklärt, was offen? | Effekt seit 1999 beobachtet, mikroskopischer Ursprung offen. |
| Warum beweist die Kennlinienänderung bei Magnetisierungsumkehr nicht CISS? | Das Kontaktpotential hängt vom Enantiomer und von der Magnetisierung ab und ändert den Widerstand auch ohne CISS. |
| Welche zwei Eigenschaften der YSR-Zustände braucht das Experiment? | Ein einzelnes Paar in der Lücke, spinpolarisiert. |
| Was misst $\alpha$, was ist überraschend? | Fitparameter der Spinpolarisation des Tunnelstroms. $\alpha\neq0$ schon bei $B=0$, Erklärung (Idee der Gruppe): inneres Austauschfeld, nicht bestätigt. |
