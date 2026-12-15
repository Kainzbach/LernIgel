/* =====================================================================
   Neuigkeiten: Beim ersten Öffnen einer neuen Version erscheint einmal ein Fenster mit den Änderungen.
   Wer die Seite zum allerersten Mal öffnet, sieht es nicht. Pro Version einen Eintrag ergänzen (neueste zuerst).
   ===================================================================== */
const NEU_KEY = 'ksk-lernigel-version';
const NEUES = [
  {
    v: '1.7.0',
    punkte: [
      'Neu: Kostenarten › Lernen mit Einführung, Einteilung der Kosten sowie Stück- und Gesamtkosten.',
      'Zu jedem Beispiel gibt es eine Erklärung, dazu Diagramme und das Motorenöl-Beispiel.',
      'Neues Formelblatt für die Kostenarten zum Speichern und Drucken.',
      'Bei einigen Kostenarten-Übungen steht jetzt dabei, womit die Kosten steigen.',
      'Meldungen gehen jetzt an lernigel@kainzbach.com.'
    ]
  },
  {
    v: '1.6.2',
    punkte: [
      'Lernen › Schema: Mit „⇅ Drehen“ sehen Sie das Schema von beiden Seiten. Rückwärts beginnt jetzt oben beim Listenverkaufspreis.',
      'Neu in „Meine Daten“: Navigation mit Zurück-Knopf oder Pfad. Mit dem Pfad springen Sie am PC mit einem Klick auf jede Ebene.',
      'Taschenrechner: Die Taste „→ Feld“ setzt das Ergebnis in das zuletzt gewählte Feld ein.',
      '„Melden“ verdeckt bei offenem Taschenrechner nicht mehr den Knopf „Fertig“.'
    ]
  },
  {
    v: '1.6.1',
    punkte: [
      'Der Bruchstrich in den Kennzahl-Aufgaben ist wieder eine dünne Linie.',
      'Die Auswertung bei Kennzahl-Aufgaben (Zähler, Nenner, Ergebnis) und der Musterweg sind wieder vollständig zu sehen.',
      'Die Zahlenanzeige im Taschenrechner hat wieder einen eigenen Hintergrund.',
      'Bei Rückwärts-Aufgaben läuft die Auswertung vom Listenverkaufspreis bis zum Listeneinkaufspreis. Hinter den Namen steht nur noch die Abkürzung.',
      'Der Knopf „Aufdecken“ ist ausgegraut, solange er noch gesperrt ist.'
    ]
  },
  {
    v: '1.6.0',
    punkte: [
      'Neues Y-Theme in Dunkelgrün mit neuem Hintergrund (Kugel, Y und Strahlen). Es ersetzt die Darstellung „Dunkel“.',
      'Neu: Y-Theme (Weiß), dieselbe Gestaltung in Weiß und Grün. Zu wählen in „Meine Daten“. Wer „Hell“ hatte, bekommt dieses Theme.',
      'Lernen › Kennzahlen hat einen neuen Reiter „Formelblatt“ mit Vorschau. Das Blatt lässt sich vergrößern, speichern und drucken. Es hat jetzt einen QR-Code zu lernigel.de und einen Hinweis, wohin man Fehler melden kann.',
      'Menüs, Aufgaben, Auswertung und Kostenarten sind überarbeitet. Lernen und Meine Daten haben einen ruhigen, flachen Hintergrund.',
      'Die Häkchen in den Auswahlkästchen sind gut sichtbar.'
    ]
  },
  {
    v: '1.5.6',
    punkte: ['Die großen Seitentitel gelten nur noch für die Titel direkt unter dem Logo. Überschriften im Inhalt (z. B. in der Einführung) haben wieder die kleine Größe.', 'Die Titel unter dem Logo sind etwas größer und passen sich der Bildschirmbreite an, ohne umzubrechen. Das Logo ist etwas kleiner.']
  },
  {
    v: '1.5.5',
    punkte: [
      'Lernen › Schema: Die Tabelle zeigt zuerst das Schema ohne Zahlen. Mit „Beispiel 1“ oder „Beispiel 2“ füllt sie sich, und der Aufgabentext steht darüber. Die Tabelle unter den Beispielen entfällt.',
      'Die Vertreterprovision hat jetzt in jedem Beispiel eine Zeile mit Erklärung. Die Ergebniszeile (LVP, LEP, Gewinn) ist fest farbig hervorgehoben und gut lesbar.',
      'Die Überschriften der Seiten sind größer. Auf den Lernen-Kacheln steht „Lernen“ klein darunter.',
      'Am großen Bildschirm ist der Igel größer, und das Antippen in „Meine Daten“ funktioniert auch dort.'
    ]
  },
  {
    v: '1.5.4',
    punkte: [
      'Meine Daten ist neu geordnet: Karte „Mein Stand“ (sichern und laden) und Karte „Einstellungen“. Ein Tipp auf den Namen einer Einstellung zeigt eine Erklärung.',
      'Der Igel in Meine Daten hat eine Überraschung. Wer ihn oft genug antippt, findet sie.',
      'Die Schema-Hilfe wird nicht mehr nach 5 bearbeiteten Aufgaben freigeschaltet. Wer sie schon eingeschaltet hatte, behält sie.'
    ]
  },
  {
    v: '1.5.3',
    punkte: ['Im Fenster „Neu seit Ihrem letzten Besuch“ fehlte die Version 1.4.1. Sie steht jetzt in der Liste.']
  },
  {
    v: '1.5.2',
    punkte: [
      'Die Einführung unter „Lernen“ erklärt jetzt ausführlicher: die vier Stufen mit allen Zeilen, wie man die Tabelle liest und die drei Richtungen (Vorwärts, Rückwärts, Differenz) mit Signalwörtern.',
      'Die Vorzeichen (=, +, −) sind größer und stehen ohne Kreis. Zusätzlich hat jede Zeile einen farbigen Streifen.',
      'Kennzahlen: Der Link „Formelblatt als PDF“ springt zum Kasten, in dem Sie Hell oder Dunkel wählen. „Zurück zur Kennzahl“ bringt Sie an die Stelle zurück.'
    ]
  },
  {
    v: '1.5.1',
    punkte: [
      'Lernen: Die Beispieltabelle lässt sich am Handy nicht mehr seitlich verschieben, und die Euro-Beträge sind größer.',
      'Je ein Vorwärts- und ein Differenz-Beispiel enthalten jetzt eine Vertreterprovision.'
    ]
  },
  {
    v: '1.5.0',
    punkte: [
      'Neu: In der Handelskalkulation gibt es jetzt „Lernen“. Dort sehen Sie das Schema Zeile für Zeile, vorwärts, rückwärts und als Differenz. Zu jeder Zeile steht, was sie bedeutet und wie der Wert entsteht.',
      'Zu jedem Schema gibt es zwei durchgerechnete Beispiele mit allen Schritten.',
      'Die Kennzahlen (z. B. Kalkulationszuschlag, Handelsspanne) sind erklärt mit Formel, Beispielen und Probe.',
      'Das Formelblatt gibt es als PDF zum Ansehen, Drucken und Speichern, in Hell und Dunkel.',
      'Die Kennzahlen im Üben sind jetzt alphabetisch sortiert.'
    ]
  },
  {
    v: '1.4.1',
    punkte: [
      'Melden: Bei Kostenarten stehen in den Eingaben nur noch die beantworteten Beispiele (statt zehn Einträgen mit Strichen).',
      'Melden: Die Browser-Zeile steht jetzt als letzte Angabe, weil sie die längste ist.'
    ]
  },
  {
    v: '1.4.0',
    punkte: [
      'Neu: Der Knopf „Melden“ unten rechts gibt es auf jeder Seite. Damit melden Sie einen Fehler oder teilen einen Wunsch mit, per Mail, als GitHub-Issue oder als kopierten Text.',
      'Sie wählen, wie viele Angaben mitgeschickt werden (Keine, Standard oder Alles). Die Seite und die Aufgabe werden schon eingetragen, und Sie sehen vor dem Senden, was mitgeht.',
      'Der Hinweis unter den Aufgaben öffnet jetzt dieses Fenster („Fehler gefunden? Melden“).'
    ]
  },
  {
    v: '1.3.4',
    punkte: [
      'Kostenarten: Über den Knopf-Paaren steht jetzt, was Sie jeweils wählen („Variable oder fixe Kosten?“ und „Einzel- oder Gemeinkosten?“).',
      'Kostenarten: Jedes Beispiel wird als Ganzes markiert, grün (richtig), rot-grün gestreift (halb richtig) oder rot (falsch). Man sieht nicht mehr, welche Hälfte stimmt.',
      'Der Zurück-Pfeil in den Themen heißt jetzt „Thema“ statt „Fach“.',
      'Neuer Hinweis: Auf der Startseite und unter jeder Auswertung steht, dass Aufgaben und Lösungen Fehler enthalten können. Einen Fehler melden Sie mit einem Klick als Issue auf GitHub, die Aufgabe wird dabei schon eingetragen.'
    ]
  },
  { v: '1.3.3', punkte: ['Die Seite hat eine neue Adresse: lernigel.de'] },
  { v: '1.3.2', punkte: ['Die Seite hat eine neue Adresse: lernigel.kainzbach.com'] },
  {
    v: '1.3.1',
    punkte: ['Handelskalkulation: Unter „Was möchten Sie üben?“ gibt es jetzt einen Zufallsknopf. Er wählt eine Aufgabe aus Vorwärts, Rückwärts und Kennzahlen.']
  },
  {
    v: '1.3.0',
    punkte: [
      'Neu: Kostenarten. Üben Sie, Kosten in variable und fixe Kosten sowie in Einzel- und Gemeinkosten einzuordnen (10 Aufgaben).',
      'Die bisherigen Aufgaben finden Sie jetzt unter „Handelskalkulation“.',
      'Unter „Meine Daten“ sichern und laden Sie alle Themen in einer Datei. Ältere Dateien lassen sich weiter laden.',
      'Dieses Fenster zeigt künftig bei jeder neuen Version, was sich geändert hat.'
    ]
  },
  { v: '1.2.2', punkte: ['Die Seite wurde im Hintergrund aufgeräumt. Sichtbar ändert sich nichts.'] },
  {
    v: '1.2.1',
    punkte: [
      'Kennzahlen: Im Zähler zählt die Rechnung, nicht nur eine Zahl. Fehlt sie, gibt es einen gelben Hinweis „Rechenweg fehlt“.',
      'Auswertung: Die Vorrechnung steht jetzt vor der Tabelle, die Zeile zum Bezugspreis im Antwortfeld ist farbig.'
    ]
  },
  {
    v: '1.2.0',
    punkte: ['Zufallsaufgaben: Unter dem Zufallsknopf sehen Sie Ihre letzten 10 Abgaben als Balken und Punkte.']
  }
];
const verNum = v => v.split('.').reduce((a, x) => a * 1000 + (+x || 0), 0);
function zeigeNeuigkeiten() {
  let last = null;
  try {
    last = localStorage.getItem(NEU_KEY);
    if (last === null) {
      // Wer schon Daten hat, kommt von einer älteren Version (vor diesem Fenster: 1.2.2)
      const alt = Object.keys(best).length > 0 || localStorage.getItem(DRAFT_KEY) || localStorage.getItem(SET_KEY);
      if (!alt) {
        localStorage.setItem(NEU_KEY, VERSION);
        return;
      }
      last = '1.2.2';
    }
  } catch (e) {
    return; // Speicher gesperrt: lieber kein Fenster als bei jedem Besuch
  }
  if (last === VERSION) return;
  const neu = NEUES.filter(n => verNum(n.v) > verNum(last) && verNum(n.v) <= verNum(VERSION));
  const fertig = () => {
    try {
      localStorage.setItem(NEU_KEY, VERSION);
    } catch (e) {}
  };
  if (!neu.length) {
    fertig();
    return;
  }
  $('neu-titel').textContent = neu.length > 1 ? 'Neu seit Ihrem letzten Besuch' : 'Neu in Version ' + neu[0].v;
  $('neu-liste').innerHTML = neu
    .map(
      n =>
        (neu.length > 1 ? `<h3>Version ${esc(n.v)}</h3>` : '') +
        '<ul>' +
        n.punkte.map(p => `<li>${esc(p)}</li>`).join('') +
        '</ul>'
    )
    .join('');
  $('neu').classList.add('show');
  $('neu-ok').focus();
  $('neu-ok').onclick = () => {
    $('neu').classList.remove('show');
    fertig();
  };
}
zeigeNeuigkeiten();
