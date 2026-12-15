# Änderungen

## 1.7.0 (2026-12-15)

Neu:

- Kostenarten › Lernen mit drei Seiten: Einführung (Eiscafé Frozoni, die zwei Fragen, die vier Kostenarten), Einteilung der Kosten (Einzel- und Gemeinkosten, fix und variabel, Zusammenhang) und Stück- und Gesamtkosten (Motorenöl-Beispiel, Diagramme, Fixkostendegression)
- Erklärung zu jeder Beispielzeile beim Darüberfahren oder Antippen, dazu „Gut zu wissen“ zu Wareneinsatz, Abschreibung und Sprungkosten
- Formelblatt Kostenarten in beiden Versionen, mit Vorschau, Vergrößern, Speichern und Drucken
- Kostenarten-Menü mit Lernen und Üben, aufgebaut wie bei der Handelskalkulation

Geändert:

- Meldungen gehen an lernigel@kainzbach.com, auch auf den Formelblättern
- Kostenarten üben: Acht Beispiele nennen jetzt, womit die Kosten steigen, damit „variabel“ eindeutig aus dem Text hervorgeht
- Einzeldatei: Die Formelblätter werden von lernigel.de geladen
- README überarbeitet

## 1.6.2 (2026-12-02)

Neu:

- Lernen › Schema: Knopf „⇅ Drehen“ bei Vorwärts, Rückwärts und Differenz. Das Schema lässt sich von beiden Seiten betrachten. Startansicht: Vorwärts und Differenz von LEP bis LVP, Rückwärts von LVP bis LEP
- Pfad: In „Meine Daten“ unter „Navigation“ wählbar (Zurück oder Pfad). Am PC steht oben der Pfad, jede Ebene ist mit einem Klick erreichbar
- Taschenrechner: Taste „→ Feld“ fügt das Ergebnis in das zuletzt gewählte Eingabefeld ein

Geändert:

- „Melden“ sitzt bei offenem Taschenrechner links daneben und verdeckt „Fertig“ nicht mehr
- Lizenz: Ab dieser Version GPL v3 (bis 1.6.1 MIT)

## 1.6.1 (2026-12-01)

Behoben:

- Bruchstrich in den Kennzahl-Aufgaben: wieder eine dünne Linie statt einer großen Leiste
- Auswertung bei Kennzahl-Aufgaben (Zähler, Nenner, Ergebnis mit ✓ und ✗) war nicht zu sehen, jetzt wieder sichtbar
- Musterweg: Nach „Musterweg zeigen“ erscheinen wieder alle Zeilen mit den Rechnungen
- Taschenrechner: Die Zahlenanzeige hat wieder einen eigenen Hintergrund (Y-Theme und Y-Theme (Weiß))

Geändert:

- Rückwärts-Aufgaben: Die Soll-Liste in der Auswertung läuft in Rechenrichtung, vom Listenverkaufspreis (LVP) bis zum Listeneinkaufspreis (LEP)
- Auswertungsliste: Hinter dem Namen steht nur noch die Abkürzung (z. B. LVP, KR, ZVP), nicht mehrere Schreibweisen
- Dialog „Lösung aufdecken?“: Der Knopf „Aufdecken“ ist ausgegraut, solange er noch gesperrt ist

## 1.6.0 (2026-12-01)

Neu:

- Y-Theme: dunkelgrüne Gestaltung mit Limette als Akzent, ersetzt die bisherige Darstellung „Dunkel“. Neuer Hintergrund mit Kugel, Y und Strahlen (Quer- und Hochformat)
- Y-Theme (Weiß): dieselbe Gestaltung in Weiß und Grün, mit eigenem hellem Hintergrund. Auswahl in „Meine Daten“. Wer „Hell“ hatte, bekommt Y-Theme (Weiß)
- Lernen › Kennzahlen: neuer Reiter „Formelblatt“ mit Vorschau, Vergrößern, Speichern und Drucken
- Formelblätter in beiden Versionen, mit Leo, QR-Code zu lernigel.de und Hinweis, Fehler an support@lernigel.de zu melden

Überarbeitet: (Y-Theme und Y-Theme (Weiß))

- Menüs: Start zentriert, Aufklappmenü und Auswahlkreis mit Bogen, Zurück-Knöpfe rund, „Stand sichern“ abgerundet
- Aufgaben: Auswertungsliste, einheitliches Ende der Auswertung (Hinweis vor Erklärung), „halb richtig“ gelb umrandet, Eingabefelder in Y-Farben, Aufdecken-Fenster
- Kostenarten: Aufdecken-Fenster pro Beispiel und Leo wie in der Handelskalkulation
- Lernen und Meine Daten haben wie die Aufgaben einen ruhigen, flachen Hintergrund
- Häkchen in den Auswahlkästchen sind gut sichtbar

Behoben:

- Fehlende Klammer in lernen.css (Layout am Handy)
- Fehlerhafte Farbverweise im Y-Theme

## 1.5.6 (2026-11-30)

- Die in 1.5.5 vergrößerten Titel gelten nur noch für die Menü-Titel direkt unter dem Logo (`.menu > h2`). Überschriften im Inhalt, etwa „Das Ziel“ und „Die vier Stufen“ in der Einführung, haben wieder die alte Größe
- Menü-Titel etwas größer, passen sich der Bildschirmbreite an und brechen nicht mehr um; Logo (Igel und Schriftzug) etwas kleiner

## 1.5.5 (2026-11-29)

- Lernen › Schema: Der Bereich „Beispiele“ unten ist entfallen. Über der Tabelle wählt man „Ohne Beispiel“ (Schema ohne Zahlen, Standard), „Beispiel 1“ oder „Beispiel 2“. Ein Beispiel füllt die Tabelle und die Erklärungen, der Aufgabentext steht darüber. Die Rechnung steht in der Erklärung jeder Zeile
- Lernen › Schema: Die Vertreterprovision ist immer eine Zeile mit Erklärung (auch ohne Wert), mit dem Hinweis „nur angeben, wenn sie vorkommt“
- Lernen › Schema: Die Ergebniszeile (Vorwärts LVP, Rückwärts LEP, Differenz G) ist mit fester, nicht durchsichtiger Farbe hervorgehoben (Hell und Dunkel)
- Lernen › Schema: Der farbige Streifen der Karten am Handy ist ein eigenes Element mit sauberer Rundung. Der Eckenfehler bei der Vertreterprovision ist behoben
- Die Überschriften der Menüseiten sind größer. Die Lernen-Kacheln tragen klein „Lernen“ als Zusatz
- Am PC (ab 1500 px Breite) ist der Igel links unten 1,7-mal größer und klickbar, damit die 5 Tipps in „Meine Daten“ funktionieren

## 1.5.4 (2026-11-29)

- Meine Daten neu geordnet: Karte „Mein Stand“ (Erklärung, Stand sichern, Stand laden, Status), Karte „Einstellungen“ als Liste (Darstellung). Ein Tipp auf den Namen einer Einstellung klappt eine Erklärung auf
- Der Igel in Meine Daten sagt „Drück mich ganz oft!“. 5 Tipps innerhalb von 3 Sekunden blenden die Karte „Leos Terminal“ ein oder aus (wird gespeichert). Darin liegt die Schema-Hilfe als Schalter mit Erklärung
- Die Schema-Hilfe wird nicht mehr nach 5 bearbeiteten Aufgaben freigeschaltet. Der Schalter ist unabhängig von der Karte gespeichert: Wer die Schema-Hilfe an hatte, behält sie, auch wenn Leos Terminal ausgeblendet ist
- Melden: Die Angaben (Stufe Standard) nennen „Schema-Hilfe: an/aus“

## 1.5.3 (2026-11-29)

- Neuigkeiten-Fenster: Der Eintrag für Version 1.4.1 fehlte und ist ergänzt. Wer von 1.4.0 oder früher kommt, sieht ihn jetzt
- Intern: Neue Datei `check-news.js`. Beim Bauen (`node build.js`) wird geprüft, dass jede Version ab 1.2.0 aus dem Changelog auch im Neuigkeiten-Fenster steht. Fehlt eine, bricht der Build ab

## 1.5.2 (2026-11-28)

- Lernen › Einführung: Deutlich mehr Theorie: Ziel der Kalkulation, die vier Stufen mit allen Zeilen, Lesen der Tabelle (Zeichen, Prozentspalten, Vertreterprovision), die drei Richtungen als Karten mit Gegeben/Gesucht und Knopf zum Schema, Tabelle mit Signalwörtern
- Lernen: Die Vorzeichen stehen ohne Kreis, größer und in Farbe. Jede Zeile hat links einen farbigen Streifen (= neutral, + grün, − gelb)
- Kennzahlen: „Formelblatt als PDF“ in der Erklärung springt zum Kasten mit der Wahl Hell oder Dunkel, „Zurück zur Kennzahl“ springt zurück. Der Kasten ist am Handy übersichtlicher (zwei Karten mit je zwei Knöpfen)
- Intern: Neue Datei `check-names.js`. Beim Bauen (`node build.js`) wird geprüft, dass die Namen der Zeilen auf den Lernen-Seiten zu den Schreibweisen im Schema passen. Bei Abweichung bricht der Build ab

## 1.5.1 (2026-11-28)

- Lernen: Die Beispieltabelle unter „Beispiele“ scrollt am Handy nicht mehr zur Seite (Spalte „Bezeichnung“ und „Gerechnet“ entfallen dort, Beträge stehen in einer Zeile)
- Lernen: Die Euro-Beträge in den Zeilen am Handy sind größer
- Lernen: Vorwärts Beispiel 2 und Differenz Beispiel 2 enthalten jetzt eine Vertreterprovision (5 %). Vorwärts Beispiel 2 hat dadurch neue Werte (Gewinnzuschlag 8 %, Listenverkaufspreis 612,94 €)

## 1.5.0 (2026-11-28)

- Neu: Handelskalkulation › Lernen mit Einführung, Schema (vorwärts, rückwärts, Differenz) und Kennzahlen. Jede Zeile hat eine Erklärung (am PC beim Darüberfahren, am Handy per Tippen), dazu je zwei aufklappbare Beispiele mit allen Schritten und Tabelle
- Kennzahlen: Kalkulationszuschlag, Kalkulationsfaktor, Handelsspanne, Gewinn in Prozent, Handlungskostenzuschlag, Gewinnzuschlag und durchschnittliche Handelsspanne mit Formel, zwei Beispielen, Probe, Deutung und „Wofür nutzt man es?“
- Formelblatt als PDF (hell und dunkel) zum Ansehen, Drucken und Speichern
- Die Kennzahlen im Üben sind alphabetisch sortiert (Kennungen unverändert)
- Melden erkennt die Lernen-Seiten (Seite, Beispiel, geöffnete Zeile)
- Intern: Neue Dateien `js/lernen.js`, `css/lernen.css`, `assets/formelblatt-hell.pdf`, `assets/formelblatt-dunkel.pdf`

## 1.4.1 (2026-11-27)

- Melden: Bei Kostenarten stehen in den Eingaben nur noch die beantworteten Beispiele (statt zehn Einträgen mit Strichen)
- Melden: Die Browser-Zeile steht jetzt als letzte Angabe, weil sie die längste ist

## 1.4.0 (2026-11-26)

- Neu: Der Knopf „Melden“ (unten rechts, auf jeder Seite; bei offenem Taschenrechner darüber, am Handy beim Tippen ausgeblendet) öffnet ein Fenster, mit dem man einen Fehler oder einen Wunsch melden kann. Die Meldung geht per Mail an support@lernigel.de, als Issue auf GitHub oder als kopierter Text
- Im Fenster wählt man Fehler oder Wunsch und die Menge der Angaben: Keine (nur die Version), Standard (Seite, Aufgabe, eigene Eingaben, Version, Fenstergröße, Hell/Dunkel, Browser, Betriebssystem) oder Alles (zusätzlich Gerätemodell, Sprache, Zeitzone, Bildschirm, Pixeldichte, Touch, Online-Status, Verbindungstyp, Arbeitsspeicher, Prozessorkerne). Gerätemodell, Sprache und Zeitzone sind rot markiert. Bei „Keine“ erscheint ein rotes Fenster, das 2 Sekunden gesperrt ist
- Jede Meldung bekommt eine Kennung (F oder W, Datum, drei Buchstaben, z. B. F261126-KTP). Der Betreff lautet „Fehler: F261126-KTP; v.1.4.0“. Der eigene Text ist auf 1000 Zeichen begrenzt, die Angaben werden nicht gekürzt. Ist ein Mail- oder GitHub-Link zu lang, ist der Knopf ausgegraut und der Text lässt sich kopieren
- Der Hinweis unter den Aufgaben (Handelskalkulation und Kostenarten) verweist nicht mehr auf GitHub, sondern öffnet das Meldefenster („Fehler gefunden? Melden“)
- Intern: Neue Datei `js/melden.js`

## 1.3.4 (2026-11-25)

- Kostenarten: Über jedem Knopf-Paar steht eine Beschriftung („Variable oder fixe Kosten?“, „Einzel- oder Gemeinkosten?“), am PC zusätzlich ein Trennstrich zwischen den Spalten. Der Satz im Aufgabenkopf nennt „je eine Antwort in beiden Gruppen“
- Kostenarten: Jedes Beispiel bekommt eine Markierung für das ganze Beispiel: grün (richtig), rot-grün gestreift (halb richtig, ein Punkt), rot (falsch) oder gestrichelt rot (nicht ausgefüllt). So sieht man nicht, welche Hälfte stimmt
- Der Zurück-Pfeil in Handelskalkulation und Kostenarten heißt „Thema“ statt „Fach“
- Intern: Der Ordner `dist` (gebaute Einzeldatei) gehört nicht ins Repository und wird über `.gitignore` ausgeschlossen
- Neuer Hinweis auf der Startseite (grau) und unter jeder Auswertung (klein, rot): Aufgaben und Lösungen können Fehler enthalten. Der Link „Issue auf GitHub“ öffnet ein neues Issue, in das die aktuelle Aufgabe schon eingetragen ist

## 1.3.3 (2026-11-25)

- Neue Adresse: lernigel.de (bisher lernigel.kainzbach.com). Gespeicherte Daten gehören zur Adresse und müssen über „Meine Daten“ gesichert und auf der neuen Adresse geladen werden

## 1.3.2 (2026-11-25, nicht veröffentlicht, ersetzt durch 1.3.3)

- Neue Adresse: lernigel.kainzbach.com (bisher lernen.kainzbach.com). Gespeicherte Daten gehören zur Adresse und müssen über „Meine Daten“ gesichert und auf der neuen Adresse geladen werden

## 1.3.1 (2026-11-25)

- Handelskalkulation: Unter „Was möchten Sie üben?“ gibt es einen Zufallsknopf, der eine Zufallsaufgabe aus Vorwärts, Rückwärts oder Kennzahlen wählt (ohne Komplett). Es gelten die Regeln der Zufallsaufgaben (zählt nur beim ersten Mal)

## 1.3.0 (2026-11-24)

- Neues Thema „Kostenarten“ unter Kaufmännische Steuerung und Kontrolle: 10 Aufgaben mit je 10 Beispielen. Pro Beispiel wählen Sie „variable Kosten“ oder „fixe Kosten“ und „Einzelkosten“ oder „Gemeinkosten“ (2 Punkte je Beispiel, Bestwert, Entwurf, Aufdecken der Lösung wie in den anderen Aufgaben). Ohne Taschenrechner
- Das bisherige Thema heißt jetzt „Handelskalkulation“ (Üben, später „Teste dich“). Die Adressen heißen `#/ksk/handelskalkulation/ueben/…` und `#/ksk/kostenarten/ueben/…`
- Meine Daten: Die Sicherungsdatei hat einen Abschnitt je Fach (Version 3). Ältere Dateien lassen sich weiter laden, Abschnitte weiterer Fächer bleiben beim Laden und Sichern erhalten
- Beim ersten Öffnen einer neuen Version erscheint einmal ein Fenster „Neu in Version …“ mit den Änderungen (nicht beim allerersten Besuch)
- Die Schema-Hilfe wird nach 5 bearbeiteten Aufgaben der Handelskalkulation freigeschaltet, Kostenarten zählen dafür nicht

## 1.2.2 (2026-11-24)

- Intern aufgeräumt: ungenutzter Code, ungenutzte Gestaltungsregeln und eine nicht verwendete Bilddatei entfernt. Keine sichtbare Änderung

## 1.2.1 (2026-11-24)

- Kennzahlen: Wo der Zähler eine Rechnung sein muss (Zuschlag, Spanne, Gewinn, Kosten- und Gewinnzuschlag u. a.), zählt eine blanke Zahl nicht mehr als Punkt (höchstens 2 von 3). Hinweis in Gelb: „Wert richtig, Rechenweg fehlt“. Nenner und Ergebnis werden weiter einzeln bewertet. Steht nur das Ergebnis da, ist es gelb markiert (1 von 3). Der Kalkulationsfaktor ist ausgenommen
- Auswertung: Die Vorrechnung steht jetzt vor der Tabelle bzw. dem Teil (in „Komplett“: „Vorrechnung zu a)“), wie in der Aufgabe. Punkte unverändert
- Auswertung: Die Zeile „Bezugspreis (Antwortfeld)“ ist farbig (✓ grün, folgerichtig gelb, ✗ rot)
- Gespeicherte Bestwerte bleiben unverändert

## 1.2.0 (2026-11-23)

- Zufallsaufgaben: Unter dem Zufallsknopf steht jetzt „N von 10 richtig“ mit Balken und einer Punktereihe der letzten 10 Abgaben (grün = 100 %, gelb = teilweise, rot = 0 %). Bei mehr als 10 Abgaben folgt eine Zeile „Insgesamt N von M richtig“. Das gilt für alle Bereiche und die Kennzahlen-Untermenüs
- Auf der Seite „Was möchten Sie üben?“ entfällt die graue Kachel „Weitere Themen folgen“
- Gespeicherte Stände bleiben unverändert

## 1.1.3 (2026-11-20)

- Handy: Der Hintergrund der Menüseiten hat auf Touch-Geräten eine feste Höhe und springt nicht mehr, wenn die Adressleiste des Browsers beim Wischen ein- oder ausfährt (die Lösung aus 1.1.2 hat nicht ausgereicht)
- Die Dateien der Seite werden mit der Versionsnummer geladen (`?v=…`), damit Handys nach einem Update nicht alte und neue Dateien mischen

## 1.1.2 (2026-11-20, nicht veröffentlicht, ersetzt durch 1.1.3)

- Handy: Der Hintergrund der Menüseiten springt nicht mehr, wenn die Adressleiste des Browsers beim Wischen ein- oder ausfährt

## 1.1.1 (2026-11-20)

- Heller Modus: Die funkelnden Sterne im Hintergrund haben jetzt einen blauen Rand und Schein und sind auf Hellblau besser zu sehen. Dunkelmodus unverändert

## 1.1.0 (2026-11-20)

- Taschenrechner gibt es nur noch in einer Aufgabe, nicht mehr in Menüs, Übersicht und „Meine Daten“
- Start des Taschenrechners: auf dem Handy und im Hochformat auf dem Tablet (unter 1000 px Breite) immer zu; auf Computer und breiten Tablets offen, sobald die erste Aufgabe einer neuen Sitzung (Browser-Tab) geöffnet wird. Danach bleibt der zuletzt gewählte Zustand in dieser Sitzung, auch beim Neuladen
- Aufgabenseite am Computer: Die rechte Spalte ist nur noch so breit wie ihr Inhalt. Bei breiten Fenstern (ab 1500 px) hat der offene Taschenrechner seinen eigenen Platz rechts daneben und verdeckt keine Felder und Knöpfe mehr

## 1.0.2 (2026-11-19)

Nur Aussehen, keine Änderung an Aufgaben oder Wertung.

- „Meine Daten“: „Darstellung“ und „Schema-Hilfe“ stehen in getrennten Zeilen mit Abstand
- Dunkelmodus: Karte „Meine Daten“, Menüknöpfe, Knopf „Meine Daten“ und Kennzahl-Chips sind jetzt so deckend wie im hellen Modus (vorher fast durchsichtig, der Hintergrund schien durch den Text)

## 1.0.1 (2026-11-19)

Nur Aufräumen, keine Änderung am Verhalten der Seite.

- Die großen Dateien `gen.js` und `gen_kz.js` sind in kleinere Dateien nach Themen aufgeteilt (Vorwärts, Rückwärts, Komplettaufgaben, Kennzahlen A–E, Aufgabe bauen, Musterweg)
- Einheitlich formatiert, Kopfkommentare je Datei
- Geprüft: alle 2.647 Stichproben-Aufgaben und 44 Bildschirmfotos vorher und nachher identisch

## 1.0.0 (2026-11-09)

Erste vollständige Fassung. Vorgänger: 0.1.0 (Prototyp mit 5 Aufgaben).

- Start, Fach, Üben und Bereiche: Vorwärts, Rückwärts, Kennzahlen, Komplettaufgaben (10, 10, 70 und 20 feste Aufgaben)
- Zufällige Aufgaben je Bereich: sofort alles sichtbar, es zählt der erste Versuch; Zähler „✓ richtig“ und „N abgegeben“
- Bereiche sind getrennt: Vorwärts und Rückwärts enthalten nur Schema-Aufgaben, Kennzahlen nur Kennzahl-Aufgaben (feste und zufällige). Die Mischung gibt es nur in den Komplettaufgaben
- Kennzahlen mit Untermenü: Kalkulationszuschlag, Kalkulationsfaktor, Handelsspanne, Gewinn in Prozent, Handlungskostenzuschlag, Gewinnzuschlag und durchschnittliche Handelsspanne, je 10 feste Aufgaben und eigener Zufallsknopf (zusätzlich ein Zufallsknopf über alle Kennzahlen)
- Vorrechnung (Bezugskosten-Pauschale, Stückpreis aus der Packung) mit eigenem Rechenfeld
- Komplettaufgaben (20, gemischt, 14 mit einer Tabelle, 6 mit zwei): alle Teile untereinander auf einer Seite, Vorrechnung in der Karte von a), Ersatzwert-Hinweis in grau unter dem Teil, der ihn braucht. Typen: Vorwärts, dann Kennzahlen; Rückwärts, dann Kennzahlen; Selbstkosten, Barverkaufspreis und Gewinn als Differenz; Satz aus Kostenzahlen ermitteln, dann Schema; Packung oder Pauschale mit Teilung am Selbstkostenpreis; zusätzlich Aufgaben mit Preis eines Mitbewerbers (zweite Tabelle mit eigener Rechenkette, rückwärts bis zum Bezugspreis). Ersatzwert als kleiner grauer Hinweis unter dem Abschnitt, Bezug im Folgeteil auf alle vorigen Ergebnisse, Nachkommastellen im Text, angegebene, aber nicht benötigte Werte (Ablenker), wechselnde Begriffe (Kundenskonto/Kundenkonto, Bezugspreis/Einstandspreis)
- Feste Aufgaben: Lösung falscher Zeilen erst nach „aufdecken“; Verbesserung danach gelb mit ↻
- Folgefehler werden nur einmal bestraft; veraltete Folgewerte nach einer Korrektur heißen „veraltet, bitte neu rechnen“
- Musterweg mit Rechenweg, Übersicht mit Entwurf, Bestwert und Farben
- Meine Daten: Stand sichern und laden; Schema-Hilfe nach 5 bearbeiteten Aufgaben (mit Warnhinweis beim Einschalten); „Schema ausfüllen“ von oben nach unten und von unten nach oben; Abkürzung „Meine Daten“ oben rechts im Menü
- Igel auch im Menü und größer in den Aufgaben, breitere Textspalte am Computer, hängender Einzug der Teilaufgaben
- Mitbewerber-Aufgaben: Weg über Tabelle oder Kalkulationsfaktor (Toleranz dort 5 Cent)
- Igel mit Sprüchen, neuer Hintergrund, Favicon
- Toleranz: 1 Cent
- Dunkelmodus (Hell, Dunkel oder Automatisch nach Geräteeinstellung, Auswahl unter „Meine Daten“): Menüs mit dunklem Hintergrund, Aufgabenseiten mit flacher dunkler Fläche
- „Meine Daten“ hat einen Zurück-Knopf zur vorherigen Seite
- Vertreterprovision ist optional, wenn sie in der Aufgabe nicht vorkommt (Zeile weglassen oder mit 0 bzw. „/“ eintragen, beides ist richtig)
- Vorrechnungsfeld auch bei Kennzahl-Aufgaben ohne Tabelle
- Kennzahl-Ergebnis: mehr Nachkommastellen als verlangt zählen als falsch, mit Hinweis
- Kostenrechnung (Handlungskosten): Werte als Tabelle, ohne Zusatzhinweis
- „Gewinn“ und „Handlungskosten“ zählen als Bezeichnung voll
- Differenz-Aufgabe: Gewinn darf auch im normalen Schema zwischen Selbstkostenpreis und Barverkaufspreis stehen

## 0.1.0

Prototyp mit 5 Aufgaben.
