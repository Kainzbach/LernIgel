/* =====================================================================
   Navigation: Start → Fach → Üben → Bereich → Aufgabe (Adresse mit #/…)
   ===================================================================== */
const AREAS = [
  { id: 'vorwaerts', name: 'Vorwärts', icon: 'arrowR', tasks: FIXED.vorwaerts },
  { id: 'rueckwaerts', name: 'Rückwärts', icon: 'arrowL', tasks: FIXED.rueckwaerts },
  {
    id: 'kennzahlen',
    name: 'Kennzahlen',
    icon: 'pct',
    tasks: [].concat(...KZ_AREAS.map(a => FIXED[a.id])),
    children: KZ_AREAS.map(a => ({
      id: a.id,
      name: a.name,
      icon: 'pct',
      tasks: FIXED[a.id],
      parent: 'kennzahlen'
    }))
  },
  { id: 'komplett', name: 'Komplettaufgaben', icon: 'layers', tasks: FIXED.komplett }
];
// Adressen: Fach (ksk) → Thema (handelskalkulation, kostenarten) → Üben → Bereich → Aufgabe
const HKB = '#/ksk/handelskalkulation',
  HKU = HKB + '/ueben',
  KAB = '#/ksk/kostenarten',
  KAU = KAB + '/ueben';
const ICONS = {
  tag: '<path d="M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1.4"/>',
  book: '<path d="M4 5h6a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h7z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrowR: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  arrowL: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  pct: '<path d="M18 5L6 19"/><circle cx="7.5" cy="7.5" r="2.3"/><circle cx="16.5" cy="16.5" r="2.3"/>',
  layers: '<path d="M12 4l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4"/><path d="M4 16l8 4 8-4"/>',
  dots: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.1"/><circle cx="15" cy="15" r="1.1"/><circle cx="12" cy="12" r="1.1"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M9 10.5c0-1.2 1.3-2 3-2s3 .8 3 2-1.3 1.8-3 2-3 .8-3 2 1.3 2 3 2 3-.8 3-2"/>'
};
// Symbole der Orbs (eigener Strichsatz, 24 × 24)
const orbSvg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
// Jede Kopie des Igels bekommt eigene IDs, sonst verweisen Stacheln/Zuschnitt auf eine ausgeblendete Kopie
let igelUid = 0;
const uniqIds = svg => {
  const k = ++igelUid;
  return svg
    .replace(/id="(spine|back|bellyclip)"/g, 'id="$1-' + k + '"')
    .replace(/url\(#(spine|back|bellyclip)\)/g, 'url(#$1-' + k + ')');
};
const leoSvg = () => uniqIds(document.getElementById('tpl-wm').content.querySelector('svg').outerHTML);
const areaOf = id =>
  AREAS.find(a => a.id === id) || [].concat(...AREAS.map(a => a.children || [])).find(a => a.id === id);
const taskIndex = id => ensureTask(id);

/* ---------- Bausteine der Menüseiten ---------- */
const mhead = (title, long) =>
  `<div class="mhead"><div class="brand">LernIgel</div><h2 class="mtitle${long ? ' long' : ''}">${title}</h2></div>`;
const CKSVG = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
// Orb-Leisten: auf dem PC wandert der Bogen mit der Auswahl (orbArc), auf dem Handy bleiben es einfache Leisten
const orbMenu = items =>
  `<nav class="orbs" id="orbs">${items
    .map(
      o =>
        `<a class="orow orbi" href="${o.href}"><span class="orb">${orbSvg(o.icon)}</span><span class="bar"><span class="t">${o.label}</span><span class="ar">›</span></span></a>`
    )
    .join('')}</nav>`;
let orbCleanup = null;
function orbArc() {
  if (orbCleanup) orbCleanup();
  orbCleanup = null;
  const box = $('orbs');
  if (!box) return;
  const rows = [...box.querySelectorAll('.orbi')];
  const n = rows.length;
  const mq = window.matchMedia('(min-width: 1000px)');
  let sel = 0;
  const R = 283,
    MAXS = 150;
  const dx = (i, pitch) => {
    if (n === 1) return 0; // ein einzelner Eintrag steht in der Mitte
    if (n === 2) return 70 + (i === sel ? 40 : 0);
    const p = Math.min(Math.max(sel, 1), n - 2);
    const dy = Math.abs(i - p) * pitch;
    const shift = dy >= R ? R : R - Math.sqrt(R * R - dy * dy);
    return MAXS - Math.min(shift, MAXS);
  };
  function apply() {
    const pitch = n > 1 ? rows[1].offsetTop - rows[0].offsetTop || 80 : 80;
    rows.forEach((r, i) => {
      r.querySelector('.bar').classList.toggle('sel', i === sel);
      r.style.marginLeft = mq.matches && n > 1 ? dx(i, pitch) + 'px' : '';
    });
  }
  const pick = i => {
    sel = i;
    apply();
  };
  rows.forEach((r, i) => {
    r.addEventListener('mouseenter', () => pick(i));
    r.addEventListener('focus', () => pick(i));
  });
  const key = e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const f = rows.indexOf(document.activeElement);
    const t = Math.min(Math.max((f < 0 ? sel : f) + (e.key === 'ArrowDown' ? 1 : -1), 0), n - 1);
    e.preventDefault();
    rows[t].focus();
  };
  box.addEventListener('keydown', key);
  mq.addEventListener('change', apply);
  orbCleanup = () => mq.removeEventListener('change', apply);
  apply();
}

function showMenu(html, extra) {
  const daten = /^#\/daten/.test(location.hash);
  // Lernen und Meine Daten haben wie die Aufgabe einen flachen Hintergrund ohne Y-Grafik
  document.body.className = 'is-menu' + (daten || extra === 'lernen' ? ' flat' : '');
  calcLeave();
  $('v-task').hidden = true;
  $('v-ka').hidden = true;
  $('v-menu').hidden = false;
  $('menu').className = 'menu' + (typeof extra === 'string' ? ' ' + extra : '');
  $('menu').innerHTML = daten && html.includes('</h2>') ? html.replace('</h2>', '</h2>' + igelMenuHtml()) : html;
  const md = $('md-btn');
  if (md) md.hidden = daten;
  orbArc();
  window.scrollTo(0, 0);
}
// Leo auf Meine Daten (Spruch; fünf Tipps schalten Leos Terminal)
function igelMenuHtml() {
  return `<div class="igel-menu" aria-hidden="true"><span class="mini">${leoSvg()}</span><span class="bubble">Drück mich ganz oft!</span></div>`;
}
(function () {
  const a = document.createElement('a');
  a.id = 'md-btn';
  a.href = '#/daten';
  a.className = 'md-btn';
  a.hidden = true;
  a.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/></svg>';
  a.setAttribute('aria-label', 'Meine Daten');
  $('v-menu').appendChild(a);
})();
function showTask() {
  document.body.className = 'is-task';
  $('v-menu').hidden = true;
  $('v-ka').hidden = true;
  $('v-task').hidden = false;
  $('v-task').insertBefore($('igel-talk'), $('v-task').querySelector('main'));
  calcEnter();
  window.scrollTo(0, 0);
}
const hasProgress = () => Object.keys(best).length > 0 || Object.keys(rowsByTask).length > 0;
const saveHint = () =>
  prog.dirty && hasProgress()
    ? '<p class="savehint">Ihr Stand ist noch nicht gesichert. <a href="#/daten">Jetzt sichern</a></p>'
    : '';
// Sicherungsdatei: ein Abschnitt je Fach. Alle bisherigen Themen gehören zum Fach "ksk".
// Abschnitte weiterer Fächer, die diese Seite noch nicht kennt, bleiben unverändert erhalten.
const FREMD_KEY = 'ksk-lernigel-fremd';
function buildExport() {
  let fremd = {};
  try {
    fremd = JSON.parse(localStorage.getItem(FREMD_KEY) || '{}') || {};
  } catch (e) {}
  const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
  return {
    app: 'lernigel',
    v: 3,
    faecher: Object.assign({}, fremd, { ksk: { best, prog: { help: prog.help }, draft } })
  };
}
// Ältere Dateien (Version 1 und 2) haben best/prog/draft auf oberster Ebene und gelten als Fach "ksk"
function applyImport(d) {
  if (!d || d.app !== 'lernigel') return false;
  let ksk = null;
  const fremd = {};
  if (d.faecher && typeof d.faecher === 'object') {
    Object.keys(d.faecher).forEach(k => {
      if (k === 'ksk') ksk = d.faecher.ksk;
      else fremd[k] = d.faecher[k];
    });
  } else {
    ksk = { best: d.best, prog: d.prog, draft: d.draft };
  }
  if (!ksk || typeof ksk.best !== 'object' || ksk.best === null) return false;
  localStorage.setItem(STORE_KEY, JSON.stringify(ksk.best));
  localStorage.setItem(PROG_KEY, JSON.stringify({ help: (ksk.prog && ksk.prog.help) || {}, dirty: false }));
  if (ksk.draft) localStorage.setItem(DRAFT_KEY, JSON.stringify(ksk.draft));
  localStorage.setItem(FREMD_KEY, JSON.stringify(fremd));
  return true;
}
function showData() {
  showMenu(
    `${backHash ? backLink(backHash, 'Zurück') : backLink('#/', 'Start')}${mhead('Meine Daten')}<div class="dt">
    <div class="dtc"><h3>Mein Stand</h3><p>Ihr Stand liegt nur in diesem Browser auf Ihrem Gerät. Sichern Sie ihn als Datei, um ihn auf einem anderen Gerät zu laden oder nach dem Löschen der Browserdaten wiederherzustellen.</p>
    <div class="databox"><button class="rand" id="btn-export">Stand sichern</button><label class="linkbtn" for="file-import">Stand laden …</label><input type="file" id="file-import" accept="application/json,.json" hidden></div>
    <p class="datamsg" id="data-msg">${saveHint() ? 'Ihr Stand ist noch nicht gesichert.' : ''}</p><p class="dtn">Laden ersetzt den Stand auf diesem Gerät.</p></div>
    <div class="dtc"><h3>Einstellungen</h3><div class="dtl"><div class="dtr"><div class="h"><button type="button" class="nm" data-ex="ex-theme" aria-expanded="false">Darstellung</button><select id="sel-theme"><option value="auto">Automatisch</option><option value="dark">Y-Theme</option><option value="white">Y-Theme (Weiß)</option></select></div><p class="ex" id="ex-theme" hidden>Y-Theme, Y-Theme (Weiß) oder nach der Einstellung Ihres Geräts.</p></div><div class="dtr"><div class="h"><button type="button" class="nm" data-ex="ex-nav" aria-expanded="false">Navigation</button><select id="sel-nav"><option value="zurueck">Zurück</option><option value="pfad">Pfad</option></select></div><p class="ex" id="ex-nav" hidden>Zurück-Knopf oder Pfad. Mit dem Pfad springen Sie mit einem Klick auf jede Ebene darüber. Der Pfad erscheint nur am PC (ab 1000 px Breite), nicht in den Aufgaben.</p></div></div></div>
    <div class="dtc dtg" id="dt-term" ${settings.terminal ? '' : 'hidden'}><h3>Leos Terminal</h3><div class="dtl"><div class="dtr"><div class="h"><button type="button" class="nm" data-ex="ex-help" aria-expanded="false">Schema-Hilfe</button><button type="button" class="sw${settings.help ? ' on' : ''}" id="sw-help" role="switch" aria-checked="${!!settings.help}" aria-label="Schema-Hilfe"></button></div><p class="ex" id="ex-help" hidden>Zeigt in jeder Tabelle der Handelskalkulation den Knopf „Schema ausfüllen“. Er trägt die Bezeichnungen des Schemas ein, Vorzeichen und Beträge rechnen Sie selbst. Nur sinnvoll, wenn Sie das Schema schon können.</p></div></div></div>
    <p class="dtn">LernIgel Version ${VERSION}</p></div>`
  );
  // Igel: 5 Tipps in 3 Sekunden schalten Leos Terminal ein oder aus
  let taps = [];
  const igel = document.querySelector('#menu .igel-menu .mini');
  if (igel) {
    igel.style.cursor = 'pointer';
    igel.addEventListener('click', () => {
      const now = Date.now();
      taps = taps.filter(t => now - t < 3000).concat(now);
      if (taps.length >= 5) {
        taps = [];
        settings.terminal = !settings.terminal;
        saveSettings();
        $('dt-term').hidden = !settings.terminal;
        const bub = document.querySelector('#menu .igel-menu .bubble');
        if (bub) bub.textContent = settings.terminal ? 'Leos Terminal ist offen.' : 'Leos Terminal ist zu.';
      }
    });
  }
  $('menu').querySelectorAll('.nm[data-ex]').forEach(btn =>
    btn.addEventListener('click', () => {
      const ex = $(btn.dataset.ex);
      ex.hidden = !ex.hidden;
      btn.setAttribute('aria-expanded', !ex.hidden);
    })
  );
  $('sel-nav').value = settings.nav === 'pfad' ? 'pfad' : 'zurueck';
  $('sel-nav').addEventListener('change', e => {
    settings.nav = e.target.value;
    saveSettings();
    route();
  });
  $('sel-theme').value = settings.theme || 'auto';
  $('sel-theme').addEventListener('change', e => {
    settings.theme = e.target.value;
    saveSettings();
    applyTheme();
  });
  $('sw-help').addEventListener('click', async e => {
    const sw = e.currentTarget;
    const an = !settings.help;
    if (
      an &&
      !(await ask(
        'Schema-Hilfe einschalten? Die Hilfe trägt die Bezeichnungen des Schemas für Sie ein. Schalten Sie sie nur ein, wenn Sie das Schema schon können. Sonst lernen Sie es damit nicht.',
        'Trotzdem einschalten'
      ))
    )
      return;
    settings.help = an;
    saveSettings();
    sw.classList.toggle('on', an);
    sw.setAttribute('aria-checked', an);
  });
  $('btn-export').addEventListener('click', () => {
    saveDraft();
    const data = buildExport();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    a.download = 'lernigel-stand-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    prog.dirty = false;
    saveProg();
    $('data-msg').textContent = 'Gesichert. Die Datei liegt in Ihren Downloads.';
  });
  $('file-import').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        if (!applyImport(JSON.parse(rd.result))) throw 0;
        $('data-msg').textContent = 'Stand geladen. Die Seite lädt neu …';
        setTimeout(() => {
          location.hash = '#/';
          location.reload();
        }, 700);
      } catch (x) {
        $('data-msg').textContent =
          'Diese Datei passt nicht. Bitte wählen Sie eine mit „Stand sichern“ erstellte Datei.';
      }
    };
    rd.readAsText(f);
  });
}
// Igel mit Spruch (klein in der Ecke, nur auf Aufgabenseiten)
const SP_START = [
  'Viel Erfolg!',
  'Ruhig bleiben, Zeile für Zeile.',
  'Die Nebenrechnung nicht vergessen!',
  'Zuerst lesen, dann rechnen.'
];
const SP_TOP = ['Sauber gerechnet!', 'Alles richtig, stark!', 'Das sitzt!'];
const SP_MID = ['Gut gemacht, fast alles richtig.', 'Schauen Sie sich die gelben und roten Stellen an.'];
const SP_LOW = [
  'Nicht schlimm. Der Musterweg hilft, dann versuchen Sie es noch einmal.',
  'Üben macht den Meister. Gleich noch einmal?'
];
let igelTimer = null;
function igelSay(p) {
  const pool = p == null ? SP_START : p === 100 ? SP_TOP : p >= 67 ? SP_MID : SP_LOW;
  const el = $('igel-talk');
  if (!el) return;
  el.querySelector('.bubble').textContent = pool[Math.floor(Math.random() * pool.length)];
  el.classList.add('show');
  clearTimeout(igelTimer);
  igelTimer = setTimeout(() => el.classList.remove('show'), 7000);
}
(function () {
  const d = document.createElement('div');
  d.id = 'igel-talk';
  d.innerHTML =
    '<span class="mini">' +
    uniqIds(document.getElementById('tpl-wm').content.querySelector('svg').outerHTML) +
    '</span><span class="bubble"></span>';
  $('v-task').insertBefore(d, $('v-task').querySelector('main'));
})();
// Pfad (Einstellung „Navigation“): am PC ab 1000 px statt des Zurück-Knopfs, jede Ebene mit einem Klick erreichbar.
// Der Zurück-Knopf bleibt im HTML und übernimmt unter 1000 px (CSS). Aufgabenseiten haben eine eigene Kopfzeile ohne Pfad.
function crumbsHtml() {
  const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const out = [['#/', 'Start']];
  if (p[0] === 'daten') out.push(['#/daten', 'Meine Daten']);
  let h = '#';
  for (let i = 0; i < p.length && p[0] === 'ksk'; i++) {
    h += '/' + p[i];
    const s = p[i];
    let lab = s;
    if (i === 0) lab = 'KSK';
    else if (i === 1) lab = s === 'handelskalkulation' ? 'Handelskalkulation' : s === 'kostenarten' ? 'Kostenarten' : s;
    else if (i === 2) lab = s === 'lernen' ? 'Lernen' : s === 'ueben' ? 'Üben' : s;
    else if (p[2] === 'lernen' && p[1] === 'kostenarten') {
      if (i === 3 && s === 'einteilung' && p[4]) continue;
      if (i === 3) lab = { einfuehrung: 'Einführung', einteilung: 'Einteilung der Kosten', stueckkosten: 'Stück- und Gesamtkosten' }[s] || s;
      if (i === 4 && p[3] === 'einteilung') lab = 'Einteilung: ' + ((KA_TABS.find(t => t[0] === s) || [0, s])[1]);
      if (i === 4 && p[3] === 'stueckkosten') lab = (KA_ST.find(x => x.slug === s) || { name: s }).name;
    } else if (p[2] === 'lernen') {
      if (i === 3 && s === 'schema' && p[4]) continue;
      if (i === 3) lab = { einfuehrung: 'Einführung', schema: 'Schema', kennzahlen: 'Kennzahlen' }[s] || s;
      if (i === 4 && p[3] === 'schema') lab = 'Schema ' + (LN_FORM[s] ? LN_FORM[s].name : s);
      if (i === 4 && p[3] === 'kennzahlen') {
        const k = LN_KZ.find(x => x.slug === s);
        lab = k ? k.name : s;
      }
    } else if (p[2] === 'ueben' && i === 3) {
      const a = areaOf(s);
      if (a && a.parent) out.push([HKU + '/' + a.parent, 'Kennzahlen']);
      lab = a ? a.name : s;
    }
    out.push([h, lab]);
  }
  return out
    .map((c, i) => (i === out.length - 1 ? `<span aria-current="page">${esc(c[1])}</span>` : `<a href="${c[0]}">${esc(c[1])}</a>`))
    .join('<i aria-hidden="true">›</i>');
}
const backLink = (href, text) =>
  `<div class="nav-top"><a class="bar back" href="${href}"><span class="t">‹ ${text}</span></a>` +
  (settings.nav === 'pfad' ? `<nav class="crumbs" aria-label="Pfad">${crumbsHtml()}</nav>` : '') +
  `</div>`;

/* ---------- Namen der Aufgaben in Listen, Aufgabenkopf und Melden ---------- */
const ZIEL = {
  LEP: 'Listeneinkaufspreis',
  BP: 'Bezugspreis',
  SKP: 'Selbstkostenpreis',
  BVP: 'Barverkaufspreis',
  ZVP: 'Zielverkaufspreis',
  LVP: 'Listenverkaufspreis'
};
// Vorwärts: „Finde den <Ziel>“ mit Weg von → nach. Rückwärts: gesucht ist der Start, der Weg läuft zurück.
function taskInfo(areaId, id, i) {
  const t = TASKS[taskIndex(id)];
  const nr = 'Aufgabe ' + (i + 1);
  if (areaId === 'vorwaerts') return { a: nr, b: 'Finde den ' + ZIEL[t.to], rte: t.from + ' → ' + t.to };
  if (areaId === 'rueckwaerts') return { a: nr, b: 'Finde den ' + ZIEL[t.from], rte: t.to + ' → ' + t.from };
  if (areaId === 'komplett') return { a: t.title, long: true };
  return { a: nr, one: true };
}
function taskLabel(id) {
  for (const a of AREAS)
    for (const x of a.children || [a]) {
      const i = x.tasks.indexOf(id);
      if (i >= 0) return taskInfo(x.id, id, i).a;
    }
  return 'Zufallsaufgabe';
}
// Status kompakt für die Listen
function stShort(id) {
  const s = statusOf(id);
  const m = /Bestwert (\d+) %/.exec(s.text);
  return {
    cls: s.cls === 'draft' ? 'd' : s.cls || 'o',
    text: m ? (s.cls === 'h' ? '↻ ' : '') + m[1] + ' %' : s.text
  };
}
// Rahmenliste mit Zeilen; rows: [{id, a, b, rte, one, long}]
function listFrame(title, rows, help) {
  const html = rows
    .map((r, i) => {
      const st = stShort(r.id);
      return `<button type="button" class="bar tr${r.one ? ' one' : ''}${r.long ? ' long' : ''}" data-id="${r.id}"><span class="n">${i + 1}</span><span class="tx"><span class="a">${esc(r.a)}</span>${r.b ? `<span class="b">${esc(r.b)}</span>` : ''}</span><span class="rt"><span class="s ${st.cls}">${st.text}</span>${r.rte ? `<span class="rte">${r.rte}</span>` : ''}</span></button>`;
    })
    .join('');
  return `<div class="frame"><div class="fh">${esc(title)}<small>${rows.length} Aufgaben</small></div><div class="tl two" style="--rows:${Math.ceil(rows.length / 2)}">${html}</div>${help ? '<div class="ft legend-h">↻ = Lösung aufgedeckt</div>' : ''}</div>`;
}
function listClicks(base) {
  $('menu')
    .querySelectorAll('.tr[data-id]')
    .forEach(b =>
      b.addEventListener('click', () => {
        location.hash = base + '/' + b.dataset.id;
      })
    );
}

/* ---------- Zufallsaufgaben: Auswahl der Aufgabenarten (wird im Browser gemerkt) ---------- */
const ZUF_KEY = 'ksk-lernigel-zufall';
function zufallLoad() {
  let z = {};
  try {
    z = JSON.parse(localStorage.getItem(ZUF_KEY) || '{}') || {};
  } catch (e) {}
  const kz = z.kz || {};
  return {
    vorwaerts: z.vorwaerts !== false,
    rueckwaerts: z.rueckwaerts !== false,
    komplett: z.komplett !== false,
    kz: KZ_AREAS.map(a => kz[a.id] !== false)
  };
}
function zufallSave(z) {
  const kz = {};
  KZ_AREAS.forEach((a, i) => (kz[a.id] = z.kz[i]));
  try {
    localStorage.setItem(
      ZUF_KEY,
      JSON.stringify({ vorwaerts: z.vorwaerts, rueckwaerts: z.rueckwaerts, komplett: z.komplett, kz })
    );
  } catch (e) {}
}
const zufallOk = z => z.vorwaerts || z.rueckwaerts || z.komplett || z.kz.some(Boolean);
// Adresse der nächsten Zufallsaufgabe nach der gemerkten Auswahl
function zufallHash() {
  const z = zufallLoad();
  const arten = [];
  if (z.vorwaerts) arten.push('vorwaerts');
  if (z.rueckwaerts) arten.push('rueckwaerts');
  if (z.kz.some(Boolean)) arten.push('kennzahlen');
  if (z.komplett) arten.push('komplett');
  if (!arten.length) return HKB;
  const ar = arten[Math.floor(Math.random() * arten.length)];
  const erlaubt = KZ_AREAS.filter((a, i) => z.kz[i]).map(a => a.id);
  return HKU + '/' + ar + '/' + randomTaskId(ar, erlaubt);
}

/* ---------- Handelskalkulation: Aufklappmenü (immer nur ein Bereich offen) ---------- */
let hkOpen = '';
let hkKzU = false; // Üben › Kennzahlen aufgeklappt
let hkKzZ = false; // Zufallsaufgaben › Kennzahlen aufgeklappt
const l2link = (href, label, pg, extra) =>
  `<div class="sr"><a class="bar l2" href="${href}"><span class="dot"></span><span class="t">${label}</span>${pg ? `<span class="pg">${pg}</span>` : ''}${extra || ''}</a></div>`;
const done = ids => ids.filter(id => best[id] != null).length + ' von ' + ids.length;
function hkHtml() {
  const z = zufallLoad();
  const l1 = (key, icon, label, sub) =>
    `<div class="orow"><span class="orb">${orbSvg(icon)}</span><button type="button" class="bar l1${hkOpen === key ? ' sel' : ''}" data-open="${key}" aria-expanded="${hkOpen === key}"><span class="t">${label}</span><span class="ar">${hkOpen === key ? '▾' : '▸'}</span></button></div>${hkOpen === key ? sub : ''}`;
  const lern =
    '<div class="grp" style="--lb:25px">' +
    l2link(HKB + '/lernen/einfuehrung', 'Einführung') +
    l2link(HKB + '/lernen/schema', 'Schema') +
    l2link(HKB + '/lernen/kennzahlen', 'Kennzahlen') +
    '</div>';
  const kzU =
    '<div class="grp g3" style="--lb:22px">' +
    KZ_AREAS.map(a => {
      const t = FIXED[a.id];
      return `<div class="sr"><a class="bar l3" href="${HKU}/${a.id}"><span class="t">${esc(a.name)}</span><span class="pg">${done(t)}</span></a></div>`;
    }).join('') +
    '</div>';
  const kzIds = [].concat(...KZ_AREAS.map(a => FIXED[a.id]));
  const ueb =
    '<div class="grp" style="--lb:25px">' +
    l2link(HKU + '/vorwaerts', 'Vorwärts', done(FIXED.vorwaerts)) +
    l2link(HKU + '/rueckwaerts', 'Rückwärts', done(FIXED.rueckwaerts)) +
    `<div class="sr"><button type="button" class="bar l2" data-kzu><span class="dot"></span><span class="t">Kennzahlen</span><span class="pg">${done(kzIds)}</span><span class="tg">${hkKzU ? '▾' : '▸'}</span></button></div>` +
    (hkKzU ? kzU : '') +
    l2link(HKU + '/komplett', 'Komplettaufgaben', done(FIXED.komplett)) +
    '</div>';
  const cb = (on, attrs, label, pg, tg) =>
    `<div class="sr"><div class="bar l2"><button type="button" class="cb${on ? ' on' : ''}" role="checkbox" aria-checked="${on}" aria-label="${label}" ${attrs}>${on ? CKSVG : ''}</button><span class="t">${label}</span>${pg ? `<span class="pg">${pg}</span>` : ''}${tg || ''}</div></div>`;
  const kzn = z.kz.filter(Boolean).length;
  const kzAll = kzn === KZ_AREAS.length;
  const kzZ =
    '<div class="grp g3" style="--lb:22px">' +
    KZ_AREAS.map((a, i) => {
      const on = z.kz[i];
      return `<div class="sr"><div class="bar l3"><button type="button" class="cb${on ? ' on' : ''}" role="checkbox" aria-checked="${on}" aria-label="${esc(a.name)}" data-zkz="${i}">${on ? CKSVG : ''}</button><span class="t">${esc(a.name)}</span></div></div>`;
    }).join('') +
    '</div>';
  const ok = zufallOk(z);
  const zuf =
    '<div class="grp" style="--lb:25px">' +
    cb(z.vorwaerts, 'data-z="vorwaerts"', 'Vorwärts') +
    cb(z.rueckwaerts, 'data-z="rueckwaerts"', 'Rückwärts') +
    `<div class="sr"><div class="bar l2"><button type="button" class="cb${kzAll ? ' on' : ''}" role="checkbox" aria-checked="${kzAll}" aria-label="Alle Kennzahlen" data-zkzall>${kzAll ? CKSVG : ''}</button><button type="button" class="t tbtn" data-kzz>Kennzahlen</button><span class="pg">${kzn} von ${KZ_AREAS.length}</span><span class="tg">${hkKzZ ? '▾' : '▸'}</span></div></div>` +
    (hkKzZ ? kzZ : '') +
    cb(z.komplett, 'data-z="komplett"', 'Komplettaufgaben') +
    '</div>' +
    (ok
      ? '<div class="zst"><button type="button" class="bar start sel" data-zstart><span class="pl"></span><span class="t">Aufgabe starten</span></button></div>'
      : '<div class="zst"><div class="bar start off"><span class="t">Nanu? Sie haben noch keine Aufgabenart ausgewählt. Bitte schalten Sie mindestens eine ein.</span></div></div>');
  return (
    `${backLink('#/ksk', 'Thema')}${mhead('Handelskalkulation')}<div class="acc">` +
    l1('lernen', 'bulb', 'Lernen', lern) +
    l1('ueben', 'book', 'Üben', ueb) +
    l1('zufall', 'dice', 'Zufallsaufgaben', zuf) +
    `</div>${saveHint()}`
  );
}
function showHk() {
  showMenu(hkHtml());
  const m = $('menu');
  const again = () => {
    const y = window.scrollY;
    showMenu(hkHtml());
    hkBind();
    window.scrollTo(0, y);
  };
  function hkBind() {
    const mm = $('menu');
    mm.querySelectorAll('[data-open]').forEach(b =>
      b.addEventListener('click', () => {
        hkOpen = hkOpen === b.dataset.open ? '' : b.dataset.open;
        again();
      })
    );
    mm.querySelectorAll('[data-kzu]').forEach(b =>
      b.addEventListener('click', () => {
        hkKzU = !hkKzU;
        again();
      })
    );
    mm.querySelectorAll('[data-kzz]').forEach(b =>
      b.addEventListener('click', () => {
        hkKzZ = !hkKzZ;
        again();
      })
    );
    mm.querySelectorAll('[data-z]').forEach(b =>
      b.addEventListener('click', () => {
        const z = zufallLoad();
        z[b.dataset.z] = !z[b.dataset.z];
        zufallSave(z);
        again();
      })
    );
    mm.querySelectorAll('[data-zkz]').forEach(b =>
      b.addEventListener('click', () => {
        const z = zufallLoad();
        z.kz[+b.dataset.zkz] = !z.kz[+b.dataset.zkz];
        zufallSave(z);
        again();
      })
    );
    mm.querySelectorAll('[data-zkzall]').forEach(b =>
      b.addEventListener('click', () => {
        const z = zufallLoad();
        const an = !z.kz.every(Boolean);
        z.kz = z.kz.map(() => an);
        zufallSave(z);
        again();
      })
    );
    mm.querySelectorAll('[data-zstart]').forEach(b =>
      b.addEventListener('click', () => {
        location.hash = zufallHash();
      })
    );
  }
  hkBind();
  void m;
}

let backHash = '';
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] !== 'daten') backHash = location.hash;
  document.title = 'LernIgel – Üben für Kaufmännische Steuerung und Kontrolle';
  if (parts[0] === 'daten') {
    showData();
    return;
  }
  if (parts[0] !== 'ksk') {
    showMenu(
      `<div class="leo-top">${leoSvg()}</div><div class="wm">Lern<i>Igel</i></div><p class="sub">Kostenlos üben, ohne Konto</p>${orbMenu([{ href: '#/ksk', icon: 'coin', label: 'Kaufmännische Steuerung und Kontrolle' }])}${saveHint()}<p class="hinweis">Hinweis: LernIgel ist ein Übungsprogramm und kann Fehler enthalten. Verlassen Sie sich nicht allein darauf, und prüfen Sie bei Zweifeln Ihre Unterlagen oder fragen Sie Ihre Lehrkraft.</p>`
    );
    return;
  }
  if (parts.length === 1) {
    showMenu(
      `${backLink('#/', 'Start')}${mhead('Kaufmännische Steuerung und Kontrolle', true)}${orbMenu([
        { href: HKB, icon: 'pct', label: 'Handelskalkulation' },
        { href: KAB, icon: 'tag', label: 'Kostenarten' }
      ])}${saveHint()}`
    );
    return;
  }
  if (parts[1] === 'kostenarten') {
    showKostenarten(parts);
    return;
  }
  if (parts[1] !== 'handelskalkulation') {
    location.replace('#/ksk');
    return;
  }
  if (parts.length === 2) {
    showHk();
    return;
  }
  if (parts[2] === 'lernen') {
    showLernen(parts);
    return;
  }
  // ab hier gilt die bisherige Aufteilung (ksk / ueben / Bereich / Aufgabe) ohne die Themenebene
  parts.splice(1, 1);
  if (parts[1] === 'ueben' && parts.length === 2) {
    hkOpen = 'ueben';
    hkKzU = false;
    showHk();
    return;
  }
  const area = areaOf(parts[2]);
  if (parts[1] !== 'ueben' || !area) {
    location.replace(HKU);
    return;
  }
  if (parts.length === 3 && area.children) {
    hkOpen = 'ueben';
    hkKzU = true;
    showHk();
    return;
  }
  if (parts.length === 3) {
    const rows = area.tasks.map((id, i) => Object.assign({ id }, taskInfo(area.id, id, i)));
    showMenu(
      (area.parent ? backLink(HKU + '/' + area.parent, 'Kennzahlen') : backLink(HKU, 'Üben')) +
        (area.tasks.length
          ? listFrame(area.name, rows, area.tasks.some(id => prog.help[id]))
          : '<p class="sub">Die Aufgaben dieses Bereichs folgen.</p>') +
        saveHint(),
      'wide'
    );
    listClicks(HKU + '/' + area.id);
    return;
  }
  const i = taskIndex(parts[3]);
  if (
    i < 0 ||
    !(
      area.tasks.includes(parts[3]) ||
      parts[3].startsWith('z-' + area.id + '-') ||
      (area.children && parts[3].startsWith('z-kz_'))
    )
  ) {
    location.replace(HKU + '/' + area.id);
    return;
  }
  cur = i;
  curPart = 0;
  showTask();
  igelSay(null);
  const sub = areaOf(TASKS[i].area) || area;
  $('hd-title').textContent = sub.name;
  const lab = taskLabel(TASKS[i].id);
  $('task-head').textContent = lab;
  document.title = 'LernIgel – ' + sub.name + ': ' + lab;
  renderAll();
}
$('btn-back').addEventListener('click', () => {
  const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  location.hash = '#/' + p.slice(0, -1).join('/');
});
window.addEventListener('hashchange', route);
route();
