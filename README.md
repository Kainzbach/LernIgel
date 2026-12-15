# LernIgel

**Kostenlose Lernplattform für die kaufmännische Ausbildung.** Lernen, üben, nachschlagen – direkt im Browser, ohne Konto und ohne Server.

**Live:** https://lernigel.de · **Version:** 1.7.0 (siehe [`CHANGELOG.md`](CHANGELOG.md)) · **Lizenz:** GPL v3

Aktuelles Fach: **Kaufmännische Steuerung und Kontrolle (KSK)** mit den Themen **Handelskalkulation** und **Kostenarten**.

---

## Inhalt

- [Was ist LernIgel?](#was-ist-lernigel)
- [Themen und Inhalte](#themen-und-inhalte)
- [So funktioniert das Üben](#so-funktioniert-das-üben)
- [Bedienung und Einstellungen](#bedienung-und-einstellungen)
- [Fehler melden](#fehler-melden)
- [Wichtig: Übungswerkzeug, keine Prüfung](#wichtig-übungswerkzeug-keine-prüfung)
- [Datenschutz](#datenschutz)
- [Hinweis zur Entstehung (KI)](#hinweis-zur-entstehung-ki)
- [Für Entwickler](#für-entwickler)
- [Mitmachen](#mitmachen)
- [Lizenz](#lizenz)

---

## Was ist LernIgel?

LernIgel hilft Auszubildenden, Prüfungsstoff zu verstehen und sicher anzuwenden. Jedes Thema hat zwei Teile:

- **Lernen** – Erklärungen in einfacher Sprache, Beispiele zum Anfassen und Formelblätter zum Speichern oder Drucken.
- **Üben** – feste und zufällige Aufgaben mit Auswertung Zeile für Zeile und Musterweg.

Begleitet wird man dabei von **Leo**, dem Igel: Er gibt Hinweise, lobt und erinnert an typische Fehler.

Die Seite läuft komplett im Browser. Es gibt kein Konto, keine Anmeldung und keinen Server, der Daten speichert.

## Themen und Inhalte

### Handelskalkulation

**Lernen**

| Seite | Inhalt |
|---|---|
| Einführung | Worum es bei der Kalkulation geht, die vier Stufen, die drei Richtungen und woran man die Richtung in einer Aufgabe erkennt |
| Schema | Das Kalkulationsschema für **Vorwärts**, **Rückwärts** und **Differenz**, mit zwei durchgerechneten Beispielen und einer Erklärung zu jeder Zeile. Mit „⇅ Drehen“ lässt sich das Schema von beiden Seiten betrachten |
| Kennzahlen | Sieben Kennzahlen mit Formel, Erklärung und Beispiel. Im Reiter **Formelblatt**: alle Formeln auf einer Seite (Y-Theme oder Y-Theme (Weiß)) mit Vorschau, Vergrößern, Speichern und Drucken |

**Üben**

| Bereich | Feste Aufgaben | Inhalt |
|---|---|---|
| Vorwärts | 10 | vom Listeneinkaufspreis bis zum Listenverkaufspreis, jeweils bis zu einem Zwischenschritt |
| Rückwärts | 10 | vom Listenverkaufspreis zurück zum Listeneinkaufspreis |
| Komplettaufgaben | 20 | gemischt, mit einer oder zwei Tabellen, Vorrechnung, Kennzahlen und Mitbewerber-Aufgaben |
| Kennzahlen | 70 | je 10 für Kalkulationszuschlag, Kalkulationsfaktor, Handelsspanne, Gewinn in Prozent, Handlungskostenzuschlag, Gewinnzuschlag und durchschnittliche Handelsspanne |

Insgesamt **110 feste Aufgaben**. Zu jedem Bereich und jeder Kennzahl gibt es außerdem **Zufallsaufgaben** in beliebiger Zahl.

### Kostenarten

**Lernen**

| Seite | Inhalt |
|---|---|
| Einführung | Das Eiscafé Frozoni als Beispiel, die zwei Fragen (Wem gehören die Kosten? Was passiert bei mehr Menge?), die vier Kostenarten und woran man sie in einer Aufgabe erkennt |
| Einteilung der Kosten | Reiter **Einzel- und Gemeinkosten**, **Fix und variabel** und **Zusammenhang**: Erklärungen in einfacher Sprache, Beispiele mit Erklärung zu jeder Zeile, dazu Wareneinsatz, Abschreibung und Sprungkosten |
| Stück- und Gesamtkosten | Das Beispiel Motorenöl als Tabelle und in zwei Diagrammen, die sechs Kosten (Kf, Kv, K, kf, kv, k) mit Formel, Rechnung und Verlauf, die Fixkostendegression. Im Reiter **Formelblatt**: alles auf einer Seite zum Speichern oder Drucken |

**Üben:** 10 Aufgaben mit je 10 Beispielen. Zu jedem Beispiel zwei Entscheidungen: **variabel oder fix** und **Einzel- oder Gemeinkosten**. Jedes Beispiel ist so formuliert, dass sich die Antwort aus dem Text ablesen lässt.

## So funktioniert das Üben

**Das Schema selbst aufschreiben.** In der Handelskalkulation gibt es keine fertige Vorlage zum Ausfüllen. Man schreibt das Schema selbst: Bezeichnung, Vorzeichen, Betrag und Reihenfolge – so wie in der Prüfung.

**Aufgabenformen**

- Kalkulationsschema (vorwärts, rückwärts oder beides)
- Kennzahlen mit Zähler, Nenner und Ergebnis
- Vorrechnung für Zwischenwerte
- Antwortfeld für das Endergebnis
- Mitbewerber-Aufgaben: wahlweise mit Tabelle oder über den Kalkulationsfaktor

**Bewertung**

| Teil | Punkte |
|---|---|
| Tabellenzeile | 4 (Bezeichnung, Vorzeichen, Betrag, Reihenfolge) |
| Kennzahl | 3 (Zähler, Nenner, Ergebnis) |
| Vorrechnung | 1 je Wert |

- **Folgefehler** werden nur einmal bestraft: Ein Wert, der aus den eigenen (falschen) Vorwerten richtig weitergerechnet ist, zählt als richtig und wird gelb markiert.
- **Toleranz:** 1 Cent.
- Steht im Zähler nur eine Zahl statt der Rechnung, gibt es dafür keinen Punkt.
- Die Vertreterprovision ist optional, wenn sie in der Aufgabe nicht vorkommt.
- Bei Zufallsaufgaben zählt nur die erste Abgabe.

**Auswertung und Musterweg.** Nach der Abgabe zeigt die Auswertung jede Zeile mit ✓ oder ✗. Zu jeder Aufgabe gibt es einen **Musterweg** mit allen Rechenschritten. Bei festen Aufgaben werden falsche Zeilen erst nach „Aufdecken“ gezeigt – so kann man es zuerst selbst noch einmal versuchen.

## Bedienung und Einstellungen

- **Taschenrechner** – eingebaut, mit Taste „→ Feld“: Das Ergebnis wird in das zuletzt gewählte Eingabefeld übernommen.
- **Automatischer Entwurf** – angefangene Aufgaben bleiben gespeichert.
- **Übersicht** – Bestwert und Stand jeder Aufgabe auf einen Blick.
- **Stand sichern und laden** – als Datei, z. B. zum Wechseln zwischen Handy und PC.
- **Schema-Hilfe** – optional, ab fünf bearbeiteten Aufgaben.
- **Für Handy und PC** gebaut.

Unter **Meine Daten** lässt sich einstellen:

| Einstellung | Auswahl |
|---|---|
| Darstellung | Y-Theme, Y-Theme (Weiß) oder Automatisch (nach Gerät) |
| Navigation | Zurück-Knopf oder Pfad (Pfad nur am PC ab 1000 px Breite, nicht in den Aufgaben) |

## Fehler melden

Unten rechts auf jeder Seite gibt es den Knopf **Melden**. Damit lässt sich ein Fehler oder ein Wunsch schicken:

- per **E-Mail** an lernigel@kainzbach.com,
- als **Issue** hier auf GitHub,
- oder als **kopierter Text** zum Einfügen, wo man möchte.

Seite und Aufgabe werden automatisch eingetragen. Wie viele weitere Angaben mitgehen (z. B. Version, Browser, Darstellung, Geräteangaben), kann man selbst wählen. Von der Seite aus wird nichts gesendet – erst der Klick auf Mail, GitHub oder Kopieren gibt die Meldung weiter.

## Wichtig: Übungswerkzeug, keine Prüfung

LernIgel ist zum **Üben** gedacht, nicht als Prüfungsumgebung. Die Lösungen stehen im Programmcode und sind für jeden lesbar.

Aufgaben und Lösungen können Fehler enthalten. Wenn Sie unsicher sind, prüfen Sie bitte nach – und melden Sie den Fehler gern.

## Datenschutz

- Es werden **keine Daten an einen Server** gesendet.
- Bestwerte, Entwürfe und Einstellungen liegen nur im Browser auf Ihrem Gerät (localStorage).
- Werden die Browserdaten gelöscht, ist der Stand weg – vorher am besten unter „Meine Daten“ sichern.
- Beim **Melden** entscheiden Sie selbst, was gesendet wird. Die Nachricht geht über Ihr eigenes E-Mail-Programm oder Ihr GitHub-Konto.

## Hinweis zur Entstehung (KI)

LernIgel wurde mit Hilfe von künstlicher Intelligenz entwickelt. Programmcode, Aufgabentexte, Musterwege und Gestaltung wurden mit **Claude** (Anthropic) erstellt. Die fachlichen Vorgaben, die Kontrolle der Aufgaben und das Testen kamen vom Betreiber der Seite. Wenn Sie KI-entwickelte Software nicht nutzen möchten, finden Sie den Hinweis hier vorab.

Eine KI kann Fehler machen. Falsche Aufgaben oder Lösungen können Sie über „Melden“ oder die Issues auf GitHub mitteilen.

## Für Entwickler

### Starten und bauen

- **Lokal öffnen:** `index.html` direkt im Browser öffnen. Es sind klassische Skripte, keine Module – die Seite läuft ohne Server.
- **Einzeldatei bauen:** `node build.js` erzeugt `dist/lernigel-einzeldatei.html` (CSS, Skripte und Bilder eingebettet). Vorher laufen automatisch zwei Prüfungen:
  - `check-names.js` – Zeilennamen der Lernen-Seiten gegen das Schema
  - `check-news.js` – jede Version ab 1.2.0 steht im Neuigkeiten-Fenster

### Neue Version

1. Versionsnummer in `js/helpers.js` (`VERSION`) setzen.
2. In `index.html` die Nummer hinter jedem `?v=` mitändern, damit Browser keine alten Dateien behalten.
3. Eintrag in `CHANGELOG.md` und in `js/neuigkeiten.js` ergänzen.
4. `node build.js` ausführen.

### Aufbau

**Gerüst und Gestaltung**

| Datei | Zweck |
|---|---|
| `index.html` | Seitengerüst, Ladereihenfolge der Skripte |
| `css/style.css` | Grundgestaltung |
| `css/nav.css` | Menüs, Hintergrund, Pfad |
| `css/lernen.css` | Lernen-Seiten (Einführung, Schema, Kennzahlen, Formelblatt) |
| `css/y.css` | Y-Theme – alle Farben als Variablen |
| `css/y-white.css` | Y-Theme (Weiß) – nur ein anderer Farbsatz auf derselben Gestaltung |
| `assets/` | Favicon, Hintergründe, Schrift, Formelblätter (PDF und Vorschau) |

Ein **weiteres Theme** ist ein weiterer Farbblock nach dem Muster von `css/y-white.css`.

**Lernseiten** sehen in allen Themen gleich aus: dieselbe Hülle (Überschrift, Kästen, Reiter, Aufklappliste, Erklärung beim Darüberfahren, Leo, Fehler-Hinweis). Braucht ein Thema etwas Eigenes, kommt es als Baustein dazu, der danach allen Themen zur Verfügung steht (zum Beispiel `js/baustein_diagramm.js`).

**Formelblätter:** Das Formelblatt Kostenarten entsteht aus der Vorlage `vorlagen/formelblatt-kostenarten.html`. `python3 vorlagen/formelblatt_kostenarten.py` erzeugt beide Fassungen (PDF und Vorschau) in `assets/`. In der Einzeldatei zeigen die Formelblatt-Links auf lernigel.de.

**Ablauf und Darstellung**

| Datei | Zweck |
|---|---|
| `js/nav.js` | Menüs, Pfad, Übersicht, Meine Daten, Leo-Sprüche |
| `js/state.js`, `js/render.js` | Zustand und Darstellung |
| `js/events.js`, `js/draft.js` | Bedienung, Entwurf speichern |
| `js/calc.js` | Taschenrechner und „→ Feld“ |
| `js/evaluate.js` | Auswertung und Punkte |
| `js/lernen.js` | Handelskalkulation › Lernen |
| `js/ka_lernen.js` | Kostenarten › Lernen |
| `js/baustein_diagramm.js` | Baustein „Diagramm“ für Lernseiten (Koordinatensystem in den Farben des Themes) |
| `js/neuigkeiten.js` | Fenster „Neu in Version …“ (pro Version ein Eintrag) |
| `js/melden.js` | Knopf und Fenster „Melden“ |
| `js/hintergrund.js` | feste Hintergrundhöhe auf Touch-Geräten |

**Fachliche Daten und Aufgaben**

| Datei | Zweck |
|---|---|
| `js/schema.js` | Kalkulationsschema, Zeilennamen, Abkürzungen, Kennzahlen |
| `js/helpers.js` | Rechenregeln, Hilfsfunktionen, Versionsnummer |
| `js/pool.js` | erfundene Firmen und Waren |
| `js/tasks.js` | die fünf Ursprungsaufgaben (dienen als Testfälle) |
| `js/gen_basis.js` | Zufall, Textbausteine, Typlisten |
| `js/gen_vorwaerts.js`, `js/gen_rueckwaerts.js` | Vorwärts- und Rückwärtsaufgaben |
| `js/gen_kz.js` mit `gen_kz_a.js`, `gen_kz_b.js`, `gen_kz_c.js`, `gen_kz_d.js`, `gen_kz_e.js`, `gen_kz_diff.js` | die sieben Kennzahlen-Bereiche |
| `js/gen_komplett_basis.js`, `gen_komplett_ab.js`, `gen_komplett_cd.js`, `gen_komplett_f.js` | Komplettaufgaben |
| `js/gen_musterweg.js` | Musterweg unter der Lösung |
| `js/gen_bau.js` | Aufgabe bauen und prüfen, feste und zufällige Aufgaben |
| `js/gen_kostenarten.js`, `js/kostenarten.js` | Thema Kostenarten (Aufgaben, Ansicht, Auswertung) |

### Aufgaben ergänzen

Neue Aufgabentypen werden als Generatoren in den `js/gen_*.js`-Dateien angelegt (`V(...)`, `R(...)`, `K(...)`, `KO(...)`). Jede Aufgabe entsteht aus einem Startwert, wird beim Erzeugen auf saubere Rundung geprüft und Schritt für Schritt gelöst.

## Mitmachen

Rückmeldungen und Verbesserungsvorschläge sind willkommen – über „Melden“ auf der Seite oder als Issue hier auf GitHub.

Alle Aufgaben sind **eigene, ausgedachte Beispiele**. Bitte reichen Sie keine abgeschriebenen Original-Prüfungsaufgaben oder Aufgaben aus Schulbüchern ein.

## Lizenz

Copyright © 2026 Kainzbach

Ab Version 1.6.2 steht LernIgel unter der **GNU General Public License v3** (GPL v3), siehe [`LICENSE`](LICENSE). Das gilt für alles im Repository: Code, Aufgaben, Texte, Leo, Bilder und Formelblätter.

- Sie dürfen LernIgel **nutzen, verändern und weitergeben**.
- Wer eine (veränderte) Fassung weitergibt, muss sie ebenfalls unter der GPL v3 **mit Quellcode** weitergeben und den Urheber nennen.

**Ausnahme:** Die Schrift Rajdhani steht unter der SIL Open Font License, siehe `assets/fonts/OFL-Rajdhani.txt`.

Versionen bis einschließlich 1.6.1 wurden unter der MIT-Lizenz veröffentlicht.
