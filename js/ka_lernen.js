/* =====================================================================
   Kostenarten › Lernen
   Gleiche Hülle wie Handelskalkulation › Lernen (Klassen ln-*, Leo, Reiter, Aufklappliste,
   Erklärung beim Darüberfahren). Drei Seiten:
     einfuehrung                 Worum geht es? (Eiscafé Frozoni)
     einteilung/<ez|fv|zus>      Einzel-/Gemeinkosten, fix/variabel, Zusammenhang
     stueckkosten/<slug>         Stück- und Gesamtkosten (Aufklappliste, Diagramme, Formelblatt)
   Regel für alle Beispiele: Aus dem Text muss eindeutig hervorgehen, ob die Kosten fix oder
   variabel und ob sie Einzel- oder Gemeinkosten sind (keine Mischkosten).
   ===================================================================== */
const kaLnBase = () => KAB + '/lernen';
const kaLn = { card: '', st: '', tab: 'kz', pdf: 'y' };
const KA_PDF = {
  y: { name: 'Y-Theme', pdf: 'assets/formelblatt-kostenarten-y.pdf', img: 'assets/formelblatt-kostenarten-y.webp' },
  weiss: { name: 'Y-Theme (Weiß)', pdf: 'assets/formelblatt-kostenarten-weiss.pdf', img: 'assets/formelblatt-kostenarten-weiss.webp' }
};
const kaE = v => fmt(v);

/* ---------- Gemeinsame Teile ---------- */
// Tabelle (PC, Erklärung rechts beim Darüberfahren) und Karten (Handy, Erklärung beim Antippen)
// rows: [{ id, name, cols: [Text, …], info: HTML }]
function kaHoverTable(head, rows) {
  let t = `<table class="ln-t ka-t"><thead><tr><th class="l">${head[0]}</th>${head.slice(1).map(h => `<th class="c">${h}</th>`).join('')}</tr></thead><tbody>`;
  rows.forEach(r => (t += `<tr tabindex="0" data-k="${r.id}" data-kx="1"><td class="l">${r.name}</td>${r.cols.map(c => `<td class="c">${c}</td>`).join('')}</tr>`));
  t += '</tbody></table>';
  let c = '<div class="ln-cards">';
  rows.forEach(r => {
    const o = kaLn.card === r.id;
    c += `<div class="ln-card${o ? ' open' : ''}" data-ln-card="${r.id}"><button class="ln-ch" type="button" aria-expanded="${o}" data-ln="card" data-id="${r.id}"><span class="nm">${r.name}<small class="pc">${r.cols.filter(x => x && x !== '–').join(' · ')}</small></span><span class="chev" aria-hidden="true"></span></button><div class="ln-ex">${r.info}</div></div>`;
  });
  c += '</div>';
  kaLn.rows = Object.assign(kaLn.rows || {}, Object.fromEntries(rows.map(r => [r.id, r.info])));
  return `<p class="ln-hint">Fahren Sie mit der Maus über eine Zeile oder tippen Sie darauf, dann erscheint die Erklärung.</p><div class="ln-split"><div class="ln-tw">${t}</div><div class="ln-side"><div class="ln-bub" id="ln-bub" hidden></div></div></div>${c}`;
}
// Einfache Tabelle, die auch am Handy sichtbar bleibt
const kaTable = (head, rows) =>
  `<div class="ka-tw"><table class="ln-t ka-t ka-plain"><thead><tr>${head.map((h, i) => `<th class="${i ? 'c' : 'l'}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => `<td class="${i ? 'c' : 'l'}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const kaGut = (titel, html) => `<div class="ln-box ka-gut"><h2 class="ln-h2">Gut zu wissen: ${titel}</h2>${html}</div>`;
const kaMerke = html => `<div class="ln-box ka-merke"><b>Merke:</b> ${html}</div>`;
const KA_X = '<span class="ka-x" aria-label="ja">✓</span>';
const KA_O = '<span class="ka-o" aria-label="nein">–</span>';
const kaInfo = (was, warum, tipp) => `<b>Was ist das?</b>${was}<b>Warum so eingeordnet?</b>${warum}${tipp ? `<b>Woran erkenne ich es?</b>${tipp}` : ''}`;

/* ---------- Einführung ---------- */
function kaIntroHtml() {
  const vier = [
    ['Einzelkosten', 'Gehören genau zu einer Ware', 'Kosten, die man <b>einer einzelnen Ware oder einem einzelnen Auftrag direkt zuordnen</b> kann. Man weiß genau, für welches Stück das Geld ausgegeben wurde.', 'Die Rohstoffe für eine Kugel Eis: 0,30 €.'],
    ['Gemeinkosten', 'Gehören allen Waren gemeinsam', 'Kosten, die <b>für alle Waren zusammen</b> entstehen. Man kann nicht sagen, wie viel davon auf ein einzelnes Stück fällt. Sie müssen später verteilt werden.', 'Die Pacht für das Eiscafé: Sie gilt für Eis und Kaffee zusammen.'],
    ['Variable Kosten', 'Ändern sich mit der Menge', 'Kosten, die <b>steigen, wenn mehr verkauft wird</b>, und sinken, wenn weniger verkauft wird. Wird nichts verkauft, fallen sie nicht an.', 'Doppelt so viel Eis braucht doppelt so viele Rohstoffe.'],
    ['Fixe Kosten', 'Bleiben gleich, egal wie viel verkauft wird', 'Kosten, die <b>immer gleich hoch sind</b>, ob viel, wenig oder gar nichts verkauft wird. Man nennt sie auch Kosten der Betriebsbereitschaft: Sie entstehen, damit der Betrieb überhaupt arbeiten kann.', 'Die Pacht ist jeden Monat gleich, auch wenn im Winter geschlossen ist.']
  ];
  const fragen = [
    ['Frage 1: Wem gehören die Kosten?', 'Kann ich die Kosten <b>einer einzelnen Ware</b> direkt zuordnen?', '<b>Ja</b> → Einzelkosten<br><b>Nein</b>, sie gehören allen Waren gemeinsam → Gemeinkosten', 'Diese Frage brauchen Sie für die Kalkulation: Einzelkosten rechnet man direkt in den Preis ein, Gemeinkosten werden verteilt.', 'ez', 'Einzel- und Gemeinkosten'],
    ['Frage 2: Was passiert bei mehr Menge?', 'Ändern sich die Kosten, wenn <b>mehr oder weniger verkauft</b> wird?', '<b>Ja</b> → variable Kosten<br><b>Nein</b>, sie bleiben gleich → fixe Kosten', 'Diese Frage brauchen Sie für die Planung: Was kostet es, wenn der Betrieb wächst oder schließt?', 'fv', 'Fix und variabel']
  ];
  return (
    `<div class="ln-page">${backLink(kaLnBase(), 'Lernen')}<h1>Worum geht es bei den Kostenarten?</h1><p class="ln-sub">Kostenarten · Lernen</p>` +
    `<div class="ln-box"><h2 class="ln-h2">Das Ziel</h2>` +
    `<p>Gino Frozoni möchte in seinem Heimatort das <b>Eiscafé Frozoni</b> eröffnen. Er rechnet mit diesen Kosten:</p>` +
    `<ul class="ka-ul"><li>Pacht für die Räume: <b>3.000 € im Monat</b></li><li>sein eigenes Gehalt: <b>2.500 € im Monat</b></li><li>Rohstoffe für eine Kugel Eis: <b>0,30 €</b></li><li>Rohstoffe für eine Tasse Kaffee: <b>0,50 €</b></li></ul>` +
    `<p>Jetzt will er wissen: <b>Zu welchem Preis muss er eine Kugel Eis und eine Tasse Kaffee verkaufen?</b> Dafür reicht es nicht, alle Kosten zusammenzuzählen. Er muss wissen, <b>wem</b> die Kosten gehören und <b>wie sie sich verhalten</b>, wenn er mehr oder weniger verkauft. Genau das ordnen die Kostenarten.</p></div>` +
    `<h2 class="ln-h2 o">Die zwei Fragen</h2><p class="ka-lead">Jede Kostenart beantworten Sie mit zwei Fragen. Sie sind unabhängig voneinander: Jede Kosten haben eine Antwort auf Frage 1 <b>und</b> eine auf Frage 2.</p>` +
    `<div class="ln-three ka-two">${fragen.map(f => `<div class="ln-box ln-rc"><h3>${f[0]}</h3><p>${f[1]}</p><p>${f[2]}</p><p class="fr">${f[3]}</p><a class="ln-btn" href="${kaLnBase()}/einteilung/${f[4]}" data-ln="go">${f[5]} →</a></div>`).join('')}</div>` +
    `<h2 class="ln-h2 o">Die vier Kostenarten</h2><div class="ln-stufen">${vier.map(c => `<div class="ln-box ln-st"><div class="hd"><b class="n">${c[0]}</b><span class="q">${c[1]}</span></div><p>${c[2]}</p><p class="erg">Beim Eiscafé: <b>${c[3]}</b></p></div>`).join('')}</div>` +
    `<div class="ln-box"><h2 class="ln-h2">Gino sortiert seine Kosten</h2>` +
    kaTable(
      ['Kosten', 'Frage 1: Einzel oder Gemein?', 'Frage 2: variabel oder fix?'],
      [
        ['Rohstoffe für eine Kugel Eis (0,30 €)', 'Einzelkosten', 'variabel'],
        ['Rohstoffe für eine Tasse Kaffee (0,50 €)', 'Einzelkosten', 'variabel'],
        ['Pacht für die Räume (3.000 € im Monat)', 'Gemeinkosten', 'fix'],
        ['Ginos Gehalt (2.500 € im Monat)', 'Gemeinkosten', 'fix']
      ]
    ) +
    `<p><b>Und was heißt das für den Preis?</b> Die Rohstoffe kann Gino direkt einrechnen: Eine Kugel Eis muss mindestens 0,30 € kosten, eine Tasse Kaffee mindestens 0,50 €. Pacht und Gehalt gehören zu Eis und Kaffee gemeinsam. Gino muss sie mit einem passenden Schlüssel auf seine Produkte verteilen und auf die Preise aufschlagen. In der Handelskalkulation heißen diese Gemeinkosten <b>Handlungskosten</b>.</p>` +
    `<p><b>Und im Winter?</b> Gino schließt das Eiscafé, weil kaum jemand Eis kauft. Die Rohstoffe fallen weg, denn er verkauft nichts: Sie sind <b>variabel</b>. Pacht und Gehalt muss er weiterzahlen: Sie sind <b>fix</b>.</p></div>` +
    kaMerke('Einzelkosten sind <b>immer variabel</b>. Fixe Kosten sind <b>immer Gemeinkosten</b>. Nur Gemeinkosten können beides sein: fix oder variabel.') +
    `<div class="ln-box"><h2 class="ln-h2">Woran erkenne ich die Kostenart?</h2>` +
    kaTable(
      ['Steht in der Aufgabe', 'Kostenart'],
      [
        ['„für eine einzelne Ware“, „für einen bestimmten Auftrag“, „pro Stück“, „auf Wunsch eines Kunden“', 'Einzelkosten'],
        ['„für den ganzen Betrieb“, „für die Verwaltung“, „für alle Waren“, „allgemein“', 'Gemeinkosten'],
        ['„monatlich“, „jährlich“, „pauschal“, „fällt auch an, wenn nichts verkauft wird“, „läuft durchgehend, Tag und Nacht“', 'fixe Kosten'],
        ['„steigt mit der Menge“, „zusätzlich benötigt“, „je verkauftem Stück“, „Verbrauch“, „wird nur bei Bedarf eingeschaltet“', 'variable Kosten']
      ]
    ) +
    `</div><div class="ln-row"><a class="ln-btn" href="${kaLnBase()}/einteilung/ez" data-ln="go">Weiter: Einteilung der Kosten →</a></div><p class="ln-fehler">${fehlerHinweisHtml()}</p></div>`
  );
}

/* ---------- Einteilung ---------- */
const KA_EZ = [
  ['wa', 'Wareneinsatz', 'ez', 'Der Wert der Waren, die verkauft wurden, bewertet zum Einkaufspreis (EP).', 'Für jede verkaufte Ware weiß man genau, was sie im Einkauf gekostet hat. Das Geld gehört also genau zu dieser Ware.', '„verkaufte Waren“, „Einkaufspreis“'],
  ['vv', 'Versandverpackung für einzelne Waren', 'ez', 'Karton, Folie oder Polster, in das eine Ware für den Versand gepackt wird.', 'Die Verpackung gehört zu genau einer Ware. Man kann sie dieser Ware direkt zuordnen.', '„für einzelne Waren“'],
  ['sv', 'Sonderverpackung auf Wunsch eines Kunden', 'ez', 'Eine besondere Verpackung, die ein Kunde ausdrücklich bestellt.', 'Sie entsteht nur für diesen einen Kunden und seinen Auftrag.', '„auf Wunsch eines Kunden“'],
  ['vp', 'Vertreterprovision je vermitteltem Auftrag', 'ez', 'Geld, das ein Handelsvertreter für jeden Auftrag bekommt, den er vermittelt.', 'Die Provision hängt an einem bestimmten Auftrag. Man weiß genau, wofür sie gezahlt wurde.', '„je Auftrag“, „pro Verkauf“'],
  ['fr', 'Fracht für eine bestimmte Warenlieferung', 'ez', 'Transportkosten, um eine Lieferung zum Kunden oder ins Lager zu bringen.', 'Die Fracht gehört zu genau dieser Lieferung und den Waren darin.', '„für eine bestimmte Lieferung“'],
  ['wb', 'Werbekosten für den ganzen Betrieb', 'gk', 'Anzeigen, Plakate oder Online-Werbung für das Unternehmen.', 'Die Werbung soll alle Waren verkaufen helfen. Man kann nicht sagen, welcher Teil auf welche Ware fällt.', '„für den ganzen Betrieb“'],
  ['bb', 'Allgemeiner Bürobedarf', 'gk', 'Stifte, Papier, Ordner für das Büro.', 'Das Büro arbeitet für alle Waren gemeinsam. Der Bürobedarf gehört keiner einzelnen Ware.', '„allgemein“, „Büro“'],
  ['sa', 'Schulung der Auszubildenden', 'gk', 'Kurse und Seminare für die Auszubildenden im Betrieb.', 'Die Auszubildenden arbeiten für den ganzen Betrieb, nicht für eine bestimmte Ware.', '„Schulung“, „Personal“'],
  ['ge', 'Gehälter der Angestellten in der Verwaltung', 'gk', 'Das monatliche Gehalt der Mitarbeiter in Buchhaltung, Einkauf oder Personalabteilung.', 'Die Verwaltung arbeitet für alle Waren gemeinsam.', '„Verwaltung“, „Gehälter“'],
  ['mi', 'Miete für das Verwaltungsgebäude', 'gk', 'Die Miete für die Räume, in denen der Betrieb arbeitet.', 'Die Räume werden für alle Waren genutzt.', '„Miete“, „Gebäude“'],
  ['be', 'Benzinverbrauch des Lieferwagens, der viele Kunden beliefert', 'gk', 'Der Treibstoff für den Lieferwagen.', 'Der Wagen bringt bei einer Fahrt Waren für viele Kunden. Man kann den Benzinverbrauch keiner einzelnen Ware zuordnen.', '„viele Kunden“, „Fuhrpark“']
];
const KA_FV = [
  ['lm', 'Monatsmiete für das Lager', 'f', 'Die Miete, die jeden Monat für das Lager gezahlt wird.', 'Die Miete ist jeden Monat gleich hoch, egal wie viel Ware verkauft wird.', '„monatlich“'],
  ['fv', 'Pauschale Feuerversicherungsprämie', 'f', 'Der Beitrag für die Versicherung gegen Feuer.', 'Eine Pauschale ist ein fester Betrag. Er ändert sich nicht mit der verkauften Menge.', '„pauschal“'],
  ['ws', 'Bewachung des Betriebsgeländes durch den Werkschutz', 'f', 'Ein Wachdienst, der das Gelände schützt.', 'Das Gelände muss immer bewacht werden, auch wenn nichts verkauft wird.', '„fällt auch an, wenn nichts verkauft wird“'],
  ['gp', 'Gehalt der Personalsachbearbeiterin', 'f', 'Das monatliche Gehalt einer Angestellten in der Personalabteilung.', 'Ein Gehalt ist jeden Monat gleich hoch, egal wie viel verkauft wird.', '„Gehalt“'],
  ['ab', 'Abschreibung für Büromöbel', 'f', 'Der Wertverlust der Büromöbel, verteilt auf die Jahre, in denen sie genutzt werden.', 'Die Abschreibung ist jedes Jahr gleich hoch (siehe „Gut zu wissen“ unten). Sie hängt nicht von der verkauften Menge ab.', '„Abschreibung“'],
  ['hz', 'Hypothekenzinsen', 'f', 'Zinsen für einen Kredit, mit dem zum Beispiel ein Gebäude bezahlt wurde.', 'Die Zinsen richten sich nach dem Kredit, nicht nach der verkauften Menge.', '„Zinsen“'],
  ['wa', 'Wareneinsatz', 'v', 'Der Wert der verkauften Waren, bewertet zum Einkaufspreis (EP).', 'Werden mehr Waren verkauft, ist auch der Wareneinsatz höher.', '„verkaufte Waren“'],
  ['al', 'Löhne für Aushilfen, die zusätzlich im Lager benötigt werden', 'v', 'Lohn für Aushilfskräfte, die nur bei viel Arbeit eingesetzt werden.', 'Die Aushilfen werden nur geholt, wenn mehr Ware bewegt wird. Mehr Menge, mehr Lohn.', '„zusätzlich benötigt“'],
  ['pa', 'Provision für den Außendienstmitarbeiter', 'v', 'Geld, das der Außendienst für jeden Verkauf bekommt.', 'Je mehr verkauft wird, desto mehr Provision wird gezahlt.', '„Provision“'],
  ['af', 'Ausgangsfrachten für die Warenzustellung', 'v', 'Transportkosten, um verkaufte Waren zum Kunden zu bringen.', 'Je mehr verkauft wird, desto mehr muss geliefert werden.', '„für die Zustellung“'],
  ['bf', 'Benzinkosten des Fuhrparks', 'v', 'Treibstoff für die Fahrzeuge des Betriebs.', 'Mehr Lieferungen bedeuten mehr Fahrten und mehr Benzin.', '„Verbrauch“']
];
const KA_TABS = [
  ['ez', 'Einzel- und Gemeinkosten'],
  ['fv', 'Fix und variabel'],
  ['zus', 'Zusammenhang']
];
function kaEzHtml() {
  return (
    `<div class="ln-box"><b>So gehen Sie vor:</b><ol><li>Fragen Sie: <b>Für wen</b> wurde das Geld ausgegeben?</li><li>Für <b>genau eine Ware</b> oder <b>einen bestimmten Auftrag</b>: Das sind <b>Einzelkosten</b>.</li><li>Für <b>alle Waren gemeinsam</b> oder den ganzen Betrieb: Das sind <b>Gemeinkosten</b>.</li></ol></div>` +
    `<div class="ln-three ka-two">` +
    `<div class="ln-box ln-rc"><h3>Einzelkosten (direkte Kosten)</h3><p>Einzelkosten kann man einer Ware <b>direkt</b> zurechnen. Man weiß genau, für welches Stück oder welchen Auftrag das Geld ausgegeben wurde.</p><p>Beispiele: Wareneinsatz, Verpackung für einzelne Waren, Transportkosten und Zölle für eine bestimmte Lieferung, Vertreterprovision je Auftrag, Spezialwerkzeug für einen Auftrag.</p><p class="fr">Damit das klappt, muss auf dem Beleg stehen, zu welcher Ware oder welchem Auftrag die Kosten gehören.</p></div>` +
    `<div class="ln-box ln-rc"><h3>Gemeinkosten (indirekte Kosten)</h3><p>Gemeinkosten entstehen <b>für alle Waren gemeinsam</b>. Man kann sie keiner einzelnen Ware direkt zurechnen. Deshalb werden sie über einen Schlüssel oder Zuschlag verteilt.</p><p>Beispiele: Gehälter in Geschäftsleitung und Verwaltung, soziale Abgaben des Arbeitgebers, Miete, Pacht, betriebliche Steuern, Reisekosten, Instandhaltung, Bürobedarf.</p><p class="fr">Gemeinkosten können fix oder variabel sein.</p></div></div>` +
    `<div class="ln-box"><h2 class="ln-h2">Ein Vergleich aus dem Alltag</h2><p>Sie wohnen in einer WG. Die Pizza, die Sie sich bestellen, bezahlen Sie allein: Sie gehört genau Ihnen, wie <b>Einzelkosten</b> genau einer Ware gehören. Die Miete für die Wohnung teilen sich alle: Niemand kann sagen, welcher Teil des Flurs wem gehört. So geht es den <b>Gemeinkosten</b>: Sie werden nach einem Schlüssel aufgeteilt.</p></div>` +
    `<div class="ln-box"><h2 class="ln-h2">Beispiele: Einzel- oder Gemeinkosten?</h2>` +
    kaHoverTable(
      ['Kosten', 'Einzelkosten', 'Gemeinkosten'],
      KA_EZ.map(r => ({ id: 'ez' + r[0], name: r[1], cols: r[2] === 'ez' ? [KA_X, KA_O] : [KA_O, KA_X], info: kaInfo(r[3], r[4], r[5]) }))
    ) +
    `</div>` +
    kaGut('Wareneinsatz', `<p>Der Wareneinsatz ist der Wert der verkauften Waren, bewertet zum Einkaufspreis (EP):</p><div class="ln-fm"><b>Wareneinsatz</b> = verkaufte Menge × Einkaufspreis (EP)</div><p>Beispiel: Gino verkauft an einem Tag 200 Kugeln Eis. Die Rohstoffe kosten 0,30 € je Kugel. Wareneinsatz: 200 × 0,30 € = <b>60,00 €</b>.</p>`) +
    `<div class="ln-row"><a class="ln-btn" href="${kaLnBase()}/einteilung/fv" data-ln="go">Weiter: Fix und variabel →</a></div>`
  );
}
function kaFvHtml() {
  return (
    `<div class="ln-box"><b>So gehen Sie vor:</b><ol><li>Stellen Sie sich vor, der Betrieb verkauft <b>doppelt so viel</b>.</li><li>Steigen die Kosten mit? Dann sind sie <b>variabel</b>.</li><li>Bleiben sie gleich? Dann sind sie <b>fix</b>.</li><li>Prüfen Sie zur Sicherheit: Fallen die Kosten auch an, wenn <b>gar nichts</b> verkauft wird? Dann sind sie fix.</li></ol></div>` +
    `<div class="ln-three ka-two">` +
    `<div class="ln-box ln-rc"><h3>Fixe Kosten</h3><p>Fixe Kosten <b>ändern sich nicht</b>, wenn mehr oder weniger verkauft wird. Sie fallen an, ob und wie viel der Betrieb verkauft. Man nennt sie deshalb auch <b>Kosten der Betriebsbereitschaft</b>: Der Betrieb zahlt sie, damit er überhaupt arbeiten kann.</p><p>Beispiele: Gehälter der Angestellten, Miete, Versicherungen, Bewachung des Betriebs, Grundsteuer, Abschreibungen, Zinsen.</p><p class="fr">Der größte Teil der Gemeinkosten ist fix.</p></div>` +
    `<div class="ln-box ln-rc"><h3>Variable Kosten</h3><p>Variable Kosten <b>ändern sich mit der Menge</b>. Wird mehr verkauft, steigen sie. Wird weniger verkauft, sinken sie. Wird nichts verkauft, fallen sie nicht an.</p><p>Beispiele: Wareneinsatz, Löhne, die nach Leistung bezahlt werden, Verpackung, Provision, Ausgangsfrachten, Treibstoff.</p><p class="fr">Alle Einzelkosten und ein Teil der Gemeinkosten sind variabel.</p></div></div>` +
    `<div class="ln-box"><h2 class="ln-h2">Ein Vergleich aus dem Alltag</h2><p>Ihr Handyvertrag kostet jeden Monat gleich viel, egal ob Sie viel oder wenig telefonieren: <b>fix</b>. Das Benzin für Ihr Auto hängt davon ab, wie viel Sie fahren: <b>variabel</b>.</p></div>` +
    `<div class="ln-box"><h2 class="ln-h2">Beispiele: fix oder variabel?</h2>` +
    kaHoverTable(
      ['Kosten', 'fix', 'variabel'],
      KA_FV.map(r => ({ id: 'fv' + r[0], name: r[1], cols: r[2] === 'f' ? [KA_X, KA_O] : [KA_O, KA_X], info: kaInfo(r[3], r[4], r[5]) }))
    ) +
    `</div>` +
    kaGut('Abschreibung', `<p>Kauft ein Betrieb etwas, das er viele Jahre nutzt (Möbel, Fahrzeuge, Maschinen), verliert es jedes Jahr an Wert. Diesen Wertverlust verteilt man gleichmäßig auf die Jahre der Nutzung. Das heißt <b>Abschreibung</b>. Sie ist jedes Jahr gleich hoch und deshalb <b>fix</b>.</p><div class="ln-fm"><b>Abschreibung</b> = <span class="fr"><span class="n">Anschaffungswert</span><span class="d">Nutzungsdauer</span></span></div><p>Beispiel: Büromöbel kosten 10.000 €. Laut AfA-Tabelle des Finanzamts werden sie 5 Jahre genutzt. Abschreibung: 10.000 € ÷ 5 = <b>2.000 € pro Jahr</b>.</p><p>Wie lange etwas genutzt wird, steht in der <b>AfA-Tabelle</b> des Finanzamts (AfA = Absetzung für Abnutzung).</p>`) +
    kaGut('Sprungkosten', `<p>Fixe Kosten bleiben nur so lange gleich, wie der Betrieb mit seinen Räumen, Maschinen und Mitarbeitern auskommt. Will er mehr verkaufen, als das schafft, braucht er zum Beispiel eine zweite Halle. Dann <b>springen</b> die fixen Kosten auf einen Schlag nach oben und bleiben danach wieder gleich, nur höher.</p><p>Beispiel: Gino verkauft so viel Eis, dass er eine zweite Kühltheke braucht. Ihre Miete ist fix, kommt aber erst ab einer bestimmten Menge dazu.</p><p>In den Aufgaben gilt: Aus dem Text geht immer eindeutig hervor, ob Kosten fix oder variabel sind.</p>`) +
    `<div class="ln-row"><a class="ln-btn" href="${kaLnBase()}/einteilung/zus" data-ln="go">Weiter: Zusammenhang →</a></div>`
  );
}
function kaZusHtml() {
  return (
    `<div class="ln-box"><b>So gehen Sie vor:</b><ol><li>Beantworten Sie zuerst Frage 1: Einzel- oder Gemeinkosten?</li><li>Sind es <b>Einzelkosten</b>, sind Sie fertig: Einzelkosten sind <b>immer variabel</b>.</li><li>Sind es <b>Gemeinkosten</b>, beantworten Sie Frage 2: Bleiben sie gleich (fix) oder ändern sie sich mit der Menge (variabel)?</li></ol></div>` +
    `<div class="ln-box"><h2 class="ln-h2">Die vier Felder</h2><div class="ka-grid">` +
    `<div class="h"></div><div class="h">variabel</div><div class="h">fix</div>` +
    `<div class="h">Einzelkosten</div><div class="f">Wareneinsatz, Verpackung für einzelne Waren, Vertreterprovision je Auftrag</div><div class="f no">gibt es nicht</div>` +
    `<div class="h">Gemeinkosten</div><div class="f">Benzinverbrauch des Lieferwagens, Löhne für zusätzliche Aushilfen im Lager</div><div class="f">Miete, Gehälter, Versicherungen, Abschreibungen, Zinsen</div>` +
    `</div><p class="ka-gnote">Ein Feld bleibt leer: Einzelkosten gehören zu einer bestimmten Ware. Wird diese Ware nicht verkauft, entstehen sie nicht. Deshalb können Einzelkosten nie fix sein.</p></div>` +
    kaMerke('Einzelkosten sind <b>immer variabel</b>. Fixe Kosten sind <b>immer Gemeinkosten</b>. Nur Gemeinkosten können beides sein: fix oder variabel.') +
    `<div class="ln-box"><h2 class="ln-h2">Beispiele: alles zusammen</h2>` +
    kaHoverTable(
      ['Kosten', 'Einzel / Gemein', 'variabel / fix'],
      [
        ['ab', 'Abschreibung', 'Gemeinkosten', 'fix', 'Der Wertverlust von Gegenständen, die viele Jahre genutzt werden.', 'Abschreibungen betreffen Möbel, Fahrzeuge oder Gebäude, die für alle Waren genutzt werden. Sie sind jedes Jahr gleich hoch.'],
        ['vm', 'Verpackungsmaterial für einzelne Waren', 'Einzelkosten', 'variabel', 'Material, in das eine Ware verpackt wird.', 'Es gehört zu genau einer Ware. Einzelkosten sind immer variabel.'],
        ['ge', 'Gehälter', 'Gemeinkosten', 'fix', 'Das monatliche Gehalt der Angestellten.', 'Angestellte arbeiten für alle Waren. Ihr Gehalt ist jeden Monat gleich.'],
        ['wa', 'Wareneinsatz', 'Einzelkosten', 'variabel', 'Der Wert der verkauften Waren zum Einkaufspreis (EP).', 'Gehört genau zu den verkauften Waren und steigt mit der Menge.'],
        ['mi', 'Miete', 'Gemeinkosten', 'fix', 'Die Miete für die Räume des Betriebs.', 'Die Räume dienen allen Waren. Die Miete ist jeden Monat gleich.'],
        ['vp', 'Vertriebsprovision je Auftrag', 'Einzelkosten', 'variabel', 'Provision für jeden vermittelten Verkauf.', 'Gehört zu einem bestimmten Auftrag. Einzelkosten sind immer variabel.'],
        ['st', 'Betriebliche Steuern', 'Gemeinkosten', 'fix', 'Steuern, die der Betrieb zahlt, zum Beispiel die Grundsteuer.', 'Sie betreffen den ganzen Betrieb und hängen nicht von der verkauften Menge ab.']
      ].map(r => ({ id: 'zu' + r[0], name: r[1], cols: [r[2], r[3]], info: kaInfo(r[4], r[5]) }))
    ) +
    `</div><div class="ln-box"><h2 class="ln-h2">Und in der Handelskalkulation?</h2><p>Dort heißen die Gemeinkosten <b>Handlungskosten (HK)</b>. Weil man sie keiner Ware direkt zuordnen kann, schlägt man sie als Prozentsatz auf den Bezugspreis auf: den <b>Handlungskostenzuschlag</b>.</p><div class="ln-row"><a class="ln-btn" href="${HKB}/lernen/einfuehrung">Zur Handelskalkulation →</a></div></div>` +
    `<div class="ln-row"><a class="ln-btn" href="${kaLnBase()}/stueckkosten" data-ln="go">Weiter: Stück- und Gesamtkosten →</a></div>`
  );
}
function kaEinteilungHtml(tab) {
  const tabs = KA_TABS.map(t => `<a class="ln-tab${t[0] === tab ? ' on' : ''}" href="${kaLnBase()}/einteilung/${t[0]}" data-ln="go">${t[1]}</a>`).join('');
  const sub = { ez: 'Frage 1: Kann ich die Kosten einer einzelnen Ware direkt zuordnen?', fv: 'Frage 2: Ändern sich die Kosten, wenn mehr oder weniger verkauft wird?', zus: 'Beide Fragen zusammen: Welche Kombinationen gibt es?' }[tab];
  kaLn.rows = {};
  const body = tab === 'fv' ? kaFvHtml() : tab === 'zus' ? kaZusHtml() : kaEzHtml();
  return `<div class="ln-page">${backLink(kaLnBase(), 'Lernen')}<h1>Einteilung der Kosten</h1><p class="ln-sub">${sub}</p><div class="ln-tabs">${tabs}</div>${body}<p class="ln-fehler">${fehlerHinweisHtml()}</p></div>`;
}

/* ---------- Stück- und Gesamtkosten ---------- */
const KA_KF = 500,
  KA_KV = 15,
  KA_MENGEN = [50, 100, 150, 200, 250];
const kaD = (v, n) => lnD(v, n == null ? 2 : n);
const kaRow = x => [x, KA_KF, KA_KV * x, KA_KF + KA_KV * x, KA_KF / x, KA_KV, (KA_KF + KA_KV * x) / x];
const kaEur = v => kaD(v) + ' €';
const kaYfmt = v => v.toLocaleString('de-DE') + ' €';
const kaDiaGesamt = () =>
  lnDia({
    xmax: 300, ymax: 5000, xstep: 50, ystep: 1000, xlab: 'Menge in Stück', ylab: 'Gesamtkosten in €', yfmt: kaYfmt, alt: 'Gesamtkosten: Kf waagerecht, Kv und K steigen',
    lines: [
      { f: () => KA_KF, name: 'Kf', c: 3 },
      { f: x => KA_KV * x, name: 'Kv', c: 2, dash: true, unten: true },
      { f: x => KA_KF + KA_KV * x, name: 'K', c: 1 }
    ]
  });
const kaDiaStueck = () =>
  lnDia({
    xmax: 300, ymax: 30, xstep: 50, ystep: 5, xlab: 'Menge in Stück', ylab: 'Stückkosten in €', yfmt: kaYfmt, alt: 'Stückkosten: kf und k sinken, kv waagerecht',
    lines: [
      { f: x => KA_KF / x, von: 17, name: 'kf', c: 3 },
      { f: () => KA_KV, name: 'kv', c: 2, dash: true, unten: true },
      { f: x => KA_KV + KA_KF / x, von: 34, name: 'k', c: 1 }
    ]
  });
const kaMini = kind =>
  lnDia({
    mini: true, xmax: 10, ymax: 10, xlab: 'Menge',
    lines: [{ Kf: { f: () => 5.5 }, Kv: { f: x => x * 0.9 }, kf: { f: x => 1.2 + 6 / x, von: 0.65 }, kv: { f: () => 4.5 }, K: { f: x => 3 + x * 0.65 }, k: { f: x => 3 + 6 / x, von: 0.85 } }[kind]]
  });
const KA_ST = [
  {
    slug: 'kf', name: 'Fixe Gesamtkosten (Kf)', was: 'Alle fixen Kosten eines Zeitraums zusammen, zum Beispiel die Miete für das Lager.',
    formel: '<b>Kf</b> = Summe aller fixen Kosten', verlauf: 'Kf', verlaufTxt: 'Die Linie bleibt waagerecht: Kf ist bei jeder Menge gleich hoch.',
    rechnung: ['Die Miete für das Lager beträgt 500 €.', 'Bei 50 Stück: Kf = <b>500,00 €</b>', 'Bei 250 Stück: Kf = <b>500,00 €</b>'],
    merke: 'Fixe Gesamtkosten sind unabhängig von der Menge immer gleich hoch.', bsp: 'Miete, Abschreibung, Versicherung, Kfz-Steuer.'
  },
  {
    slug: 'kv', name: 'Variable Gesamtkosten (Kv)', was: 'Alle variablen Kosten zusammen, zum Beispiel der Einkauf aller verkauften Waren.',
    formel: '<b>Kv</b> = kv × Menge', verlauf: 'Kv', verlaufTxt: 'Die Linie steigt gleichmäßig: doppelte Menge, doppelte Kosten. Man sagt: Kv verläuft <b>proportional</b> zur Menge.',
    rechnung: ['Ein Stück Motorenöl kostet im Einkauf 15 € (kv).', 'Bei 50 Stück: Kv = 15 € × 50 = <b>750,00 €</b>', 'Bei 100 Stück: Kv = 15 € × 100 = <b>1.500,00 €</b>'],
    merke: 'Je höher die Menge, desto höher die variablen Gesamtkosten.', bsp: 'Wareneinsatz, Bezugskosten, Provision, Verpackung.'
  },
  {
    slug: 'k', name: 'Gesamtkosten (K)', was: 'Alle Kosten zusammen: die fixen und die variablen.',
    formel: '<b>K</b> = Kf + Kv', verlauf: 'K', verlaufTxt: 'Die Linie beginnt nicht bei null, sondern bei den fixen Kosten, und steigt dann wie Kv.',
    rechnung: ['Kf = 500 €, kv = 15 € je Stück.', 'Bei 50 Stück: K = 500 € + 750 € = <b>1.250,00 €</b>', 'Bei 200 Stück: K = 500 € + 3.000 € = <b>3.500,00 €</b>'],
    merke: 'Auch wenn nichts verkauft wird, sind die Gesamtkosten nicht null: Die fixen Kosten bleiben.', bsp: ''
  },
  {
    slug: 'kfs', name: 'Fixe Kosten pro Stück (kf)', was: 'Der Anteil der fixen Kosten, der auf ein einzelnes Stück fällt.',
    formel: '<b>kf</b> = <span class="fr"><span class="n">Kf</span><span class="d">Menge</span></span>', verlauf: 'kf', verlaufTxt: 'Die Kurve fällt: Je mehr Stück, desto kleiner der Anteil der fixen Kosten pro Stück.',
    rechnung: ['Kf = 500 €.', 'Bei 50 Stück: kf = 500 € ÷ 50 = <b>10,00 €</b>', 'Bei 250 Stück: kf = 500 € ÷ 250 = <b>2,00 €</b>'],
    merke: 'Je höher die Menge, desto geringer die fixen Kosten pro Stück. Das heißt <b>Fixkostendegression</b> (Gesetz der Massenproduktion).', bsp: ''
  },
  {
    slug: 'kvs', name: 'Variable Kosten pro Stück (kv)', was: 'Die variablen Kosten für ein einzelnes Stück, zum Beispiel sein Einkaufspreis.',
    formel: '<b>kv</b> = <span class="fr"><span class="n">Kv</span><span class="d">Menge</span></span>', verlauf: 'kv', verlaufTxt: 'Die Linie bleibt waagerecht: Jedes Stück kostet gleich viel, egal wie viele es sind.',
    rechnung: ['Bei 50 Stück: kv = 750 € ÷ 50 = <b>15,00 €</b>', 'Bei 250 Stück: kv = 3.750 € ÷ 250 = <b>15,00 €</b>'],
    merke: 'Die variablen Kosten pro Stück sind unabhängig von der Menge gleich hoch.', bsp: ''
  },
  {
    slug: 'ks', name: 'Gesamtkosten pro Stück (k)', was: 'Was ein Stück insgesamt kostet: sein Anteil an den fixen Kosten plus seine variablen Kosten.',
    formel: '<b>k</b> = <span class="fr"><span class="n">K</span><span class="d">Menge</span></span> = kf + kv', verlauf: 'k', verlaufTxt: 'Die Kurve fällt und nähert sich kv an: Bei großen Mengen fallen die fixen Kosten pro Stück kaum noch ins Gewicht.',
    rechnung: ['Bei 50 Stück: k = 1.250 € ÷ 50 = <b>25,00 €</b> (oder 10 € + 15 €)', 'Bei 150 Stück: k = 2.750 € ÷ 150 = <b>18,33 €</b> (oder 3,33 € + 15 €)', 'Bei 250 Stück: k = 4.250 € ÷ 250 = <b>17,00 €</b> (oder 2 € + 15 €)'],
    merke: 'Wer mehr verkauft, kann günstiger anbieten: Die Gesamtkosten pro Stück sinken, weil sich die fixen Kosten auf mehr Stück verteilen.', bsp: ''
  }
];
function kaStBody(s) {
  return (
    `<div class="ln-l">Was ist das?</div><p>${s.was}</p>` +
    `<div class="ln-l">Formel</div><div class="ln-fm">${s.formel}</div>` +
    `<div class="ln-l">Beispiel Motorenöl</div><ol class="ln-steps">${s.rechnung.map(r => `<li><span class="no"></span><span>${r}</span></li>`).join('')}</ol>` +
    `<div class="ln-l">Verlauf</div><div class="ka-vl">${kaMini(s.verlauf)}<p>${s.verlaufTxt}</p></div>` +
    (s.bsp ? `<div class="ln-l">Beispiele</div><p>${s.bsp}</p>` : '') +
    `<div class="ln-l">Merke</div><p>${s.merke}</p>`
  );
}
function kaFbHtml() {
  const v = KA_PDF[kaLn.pdf] || KA_PDF.y;
  return `<div class="ln-box ln-fb"><label for="ka-fbsel"><b>Version</b></label><select id="ka-fbsel" data-ka-sel="pdf">${Object.keys(KA_PDF).map(k => `<option value="${k}"${k === kaLn.pdf ? ' selected' : ''}>${KA_PDF[k].name}</option>`).join('')}</select>` +
    `<button type="button" class="ln-fbp" data-ln="kafbbig" aria-label="Vorschau vergrößern"><img id="ka-fbimg" src="${v.img}" alt="Formelblatt Kostenarten, Vorschau (${v.name})" width="909" height="1287"></button>` +
    `<div class="ln-pdfb"><a id="ka-fbsave" href="${v.pdf}" download>Speichern</a><a id="ka-fbprint" href="${v.pdf}" target="_blank" rel="noopener">Drucken</a></div></div>`;
}
function kaStueckHtml(open) {
  const tab = kaLn.tab;
  const items = KA_ST.map(s => {
    const o = s.slug === open;
    return `<div class="ln-acc${o ? ' open' : ''}"><a class="ln-ah" href="${kaLnBase()}/stueckkosten${o ? '' : '/' + s.slug}" data-ln="go" aria-expanded="${o}"><span>${s.name}</span><span class="chev"></span></a>${o ? `<div class="ln-ab">${kaStBody(s)}</div>` : ''}</div>`;
  }).join('');
  const tbl = kaTable(
    ['Stück', 'Kf', 'Kv', 'K', 'kf', 'kv', 'k'],
    KA_MENGEN.map(x => kaRow(x).map((v, i) => (i ? kaEur(v) : String(v))))
  );
  return (
    `<div class="ln-page">${backLink(kaLnBase(), 'Lernen')}<h1>Stück- und Gesamtkosten</h1><p class="ln-sub">Wie sich fixe und variable Kosten verhalten, wenn die Menge steigt.</p>` +
    `<div class="ln-tabs" role="tablist">${[['kz', 'Kosten'], ['pdf', 'Formelblatt']].map(t => `<button type="button" role="tab" class="ln-tab${tab === t[0] ? ' on' : ''}" aria-selected="${tab === t[0]}" data-ln="katab" data-id="${t[0]}">${t[1]}</button>`).join('')}</div>` +
    `<div id="ka-fb" ${tab === 'pdf' ? '' : 'hidden'}>${kaFbHtml()}</div><div id="ka-kz" ${tab === 'pdf' ? 'hidden' : ''}>` +
    `<div class="ln-box"><h2 class="ln-h2">Das Beispiel: Motorenöl</h2><p>Eine Großhandlung verkauft Motorenöl. Ein Stück kostet sie im Einkauf <b>15 €</b> (Bezugspreis). Für das Lager zahlt sie <b>500 € Miete</b>. Andere Kosten lassen wir weg.</p><p>Die Miete ist <b>fix</b>: Sie bleibt gleich, egal wie viel Öl verkauft wird. Der Einkauf ist <b>variabel</b>: Für jedes Stück fallen 15 € an. Was heißt das für die Kosten bei 50, 100 oder 250 Stück?</p>` +
    `<div class="ka-abk"><span><b>Kf</b> fixe Gesamtkosten</span><span><b>Kv</b> variable Gesamtkosten</span><span><b>K</b> Gesamtkosten</span><span><b>kf, kv, k</b> dasselbe pro Stück</span></div>${tbl}` +
    `<p class="ka-gnote">Große Buchstaben (K) stehen für Gesamtkosten, kleine Buchstaben (k) für Kosten pro Stück.</p></div>` +
    `<div class="ka-dias"><div class="ln-box"><h2 class="ln-h2">Gesamtkosten</h2>${kaDiaGesamt()}<p class="ka-gnote">Kf bleibt waagerecht, Kv steigt gleichmäßig, K liegt genau 500 € über Kv.</p></div>` +
    `<div class="ln-box"><h2 class="ln-h2">Stückkosten</h2>${kaDiaStueck()}<p class="ka-gnote">kv bleibt waagerecht, kf fällt, k fällt und nähert sich kv.</p></div></div>` +
    kaMerke('Je höher die Menge, desto geringer die fixen Kosten pro Stück. Das heißt <b>Fixkostendegression</b> oder <b>Gesetz der Massenproduktion</b>. Deshalb können große Betriebe oft günstiger anbieten.') +
    `<h2 class="ln-h2 o">Die sechs Kosten im Einzelnen</h2><p class="ka-lead">Tippen Sie eine an, dann sehen Sie Formel, Rechnung und Verlauf.</p><div class="ln-accs">${items}</div>` +
    `<div class="ln-row"><a class="ln-btn" href="${KAU}">Jetzt üben →</a><a href="#ka-fb" data-ln="kapdf">Formelblatt als PDF</a></div>` +
    `<p class="ln-fehler">${fehlerHinweisHtml()}</p></div></div>`
  );
}

/* ---------- Seite anzeigen ---------- */
function showKaLernen(parts) {
  const sec = parts[3];
  let html, titel;
  if (!sec) {
    kaOpen = 'lernen';
    history.replaceState(null, '', KAB);
    route();
    return;
  }
  if (sec === 'einfuehrung') {
    html = kaIntroHtml();
    titel = 'Einführung';
  } else if (sec === 'einteilung') {
    const t = KA_TABS.some(x => x[0] === parts[4]) ? parts[4] : 'ez';
    html = kaEinteilungHtml(t);
    titel = 'Einteilung der Kosten';
  } else if (sec === 'stueckkosten') {
    const s = KA_ST.find(x => x.slug === parts[4]);
    kaLn.st = s ? s.slug : '';
    html = kaStueckHtml(kaLn.st);
    titel = 'Stück- und Gesamtkosten';
  } else {
    location.replace(kaLnBase() + '/einfuehrung');
    return;
  }
  kaLn.card = '';
  showMenu(html, 'lernen');
  const m = $('menu');
  const leo = `<div class="ln-leo" aria-hidden="true">${leoSvg()}</div>`;
  const top = m.querySelector('.nav-top');
  if (top) top.insertAdjacentHTML('afterend', leo);
  else m.insertAdjacentHTML('afterbegin', leo);
  document.title = 'LernIgel – Kostenarten lernen: ' + titel;
}
// Erklärung neben der Tabelle (wird von lnShowBub aufgerufen, wenn die Zeile zu den Kostenarten gehört)
function kaShowBub(row) {
  const bub = $('ln-bub');
  if (!bub || !kaLn.rows) return;
  bub.innerHTML = kaLn.rows[row.dataset.k] || '';
  bub.hidden = false;
  const split = bub.parentNode.parentNode;
  const top = row.getBoundingClientRect().top - split.getBoundingClientRect().top;
  const max = Math.max(0, split.offsetHeight - bub.offsetHeight);
  bub.style.top = Math.min(Math.max(0, top - 20), max) + 'px';
  split.querySelectorAll('tr.on').forEach(x => x.classList.remove('on'));
  row.classList.add('on');
}
function kaFbSet() {
  const v = KA_PDF[kaLn.pdf] || KA_PDF.y;
  $('ka-fbimg').src = v.img;
  $('ka-fbsave').href = v.pdf;
  $('ka-fbprint').href = v.pdf;
}
function kaTab(id) {
  kaLn.tab = id;
  $('ka-fb').hidden = id !== 'pdf';
  $('ka-kz').hidden = id === 'pdf';
  document.querySelectorAll('.ln-tab[data-ln="katab"]').forEach(b => {
    const on = b.dataset.id === id;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
  });
}
document.addEventListener('change', ev => {
  const e = ev.target;
  if (!e.matches || !e.matches('[data-ka-sel="pdf"]')) return;
  kaLn.pdf = e.value;
  kaFbSet();
});
document.addEventListener('click', ev => {
  const t = ev.target.closest && ev.target.closest('[data-ln]');
  if (!t) return;
  const a = t.dataset.ln;
  if (a === 'katab') kaTab(t.dataset.id);
  else if (a === 'kapdf') {
    ev.preventDefault();
    kaTab('pdf');
    window.scrollTo({ top: 0 });
  } else if (a === 'kafbbig') {
    const v = KA_PDF[kaLn.pdf] || KA_PDF.y;
    const o = document.createElement('div');
    o.className = 'ln-ov';
    o.innerHTML = `<button type="button" class="ln-ovx" aria-label="Schließen">✕</button><img src="${v.img}" alt="Formelblatt Kostenarten (${v.name})">`;
    const close = () => {
      o.remove();
      document.removeEventListener('keydown', esc);
    };
    const esc = e => {
      if (e.key === 'Escape') close();
    };
    o.addEventListener('click', e => {
      if (e.target.tagName !== 'IMG') close();
    });
    document.addEventListener('keydown', esc);
    document.body.appendChild(o);
  }
});
