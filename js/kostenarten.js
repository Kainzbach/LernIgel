/* =====================================================================
   Kostenarten üben: je Beispiel zwei Entscheidungen (variabel/fix, Einzel-/Gemeinkosten).
   Eigene Ansicht (#v-ka), kein Taschenrechner. Bestwerte liegen wie bei allen Aufgaben in `best`.
   ===================================================================== */
const KA_ID = /^ka-\d+$/;
const KA_LABEL = { V: 'variable Kosten', F: 'fixe Kosten', EK: 'Einzelkosten', GK: 'Gemeinkosten' };
const kaAns = {}; // Aufgaben-ID -> [{ vf, eg }]
const kaMarks = {}; // Aufgaben-ID -> [{ vf, eg }] mit 'ok' | 'bad' | 'empty' nach dem Abgeben
const kaTask = id => KA_TASKS.find(t => t.id === id);
function kaGet(id) {
  const t = kaTask(id);
  if (!kaAns[id]) kaAns[id] = t.items.map(() => ({ vf: '', eg: '' }));
  return kaAns[id];
}
const kaAnswered = id => !!kaAns[id] && kaAns[id].some(a => a.vf || a.eg);
// Entwurf: nur Aufgaben mit Eintrag
function kaDraft() {
  const d = {};
  Object.keys(kaAns).forEach(id => {
    if (kaAnswered(id)) d[id] = kaAns[id].map(a => [a.vf, a.eg]);
  });
  return d;
}
function kaLoad(d) {
  if (!d || typeof d !== 'object') return;
  Object.keys(d).forEach(id => {
    const t = KA_ID.test(id) && kaTask(id);
    if (!t || !Array.isArray(d[id])) return;
    kaGet(id).forEach((a, i) => {
      const x = d[id][i] || [];
      a.vf = x[0] === 'V' || x[0] === 'F' ? x[0] : '';
      a.eg = x[1] === 'EK' || x[1] === 'GK' ? x[1] : '';
    });
  });
}
// Auswertung: 2 Punkte je Beispiel (einer je Entscheidung), leer = kein Punkt
function kaEvaluate(id) {
  const t = kaTask(id);
  const ans = kaGet(id);
  let pts = 0;
  const marks = t.items.map((it, i) => {
    const m = {};
    [
      ['vf', 1],
      ['eg', 2]
    ].forEach(([g, k]) => {
      const a = ans[i][g];
      m[g] = !a ? 'empty' : a === it[k] ? 'ok' : 'bad';
      if (m[g] === 'ok') pts++;
    });
    return m;
  });
  const max = t.items.length * 2;
  return { pts, max, pct: Math.round((pts / max) * 100), marks };
}
const kaBtn = (g, v, cur) =>
  `<button type="button" class="ka-b${cur === v ? ' on' : ''}" data-g="${g}" data-v="${v}" aria-pressed="${cur === v}">${KA_LABEL[v]}</button>`;
function kaItemHtml(id, i, withMarks) {
  const it = kaTask(id).items[i];
  const a = kaGet(id)[i];
  const mk = (withMarks && kaMarks[id] && kaMarks[id][i]) || {};
  const reveal = !!(kaRev[id] && kaRev[id][i]);
  // Eine Markierung für das ganze Beispiel (richtig, halb richtig, falsch, leer), damit man nicht sieht, welche Hälfte stimmt
  const nOk = (mk.vf === 'ok') + (mk.eg === 'ok');
  const st = !mk.vf ? '' : nOk === 2 ? 'ok' : nOk === 1 ? 'half' : mk.vf === 'empty' && mk.eg === 'empty' ? 'empty' : 'bad';
  let res = '';
  if (withMarks && kaMarks[id] && kaMarks[id][i]) {
    const wrong = nOk < 2;
    const lbl = nOk === 1 ? '<span class="t-half">½ teilweise richtig (1 von 2 Punkten)</span>' : `<span class="t-bad">${st === 'empty' ? '✗ nicht ausgefüllt' : '✗ nicht richtig'}</span>`;
    res = wrong
      ? `<div class="ka-res">${lbl} ${reveal ? `<span class="muted">Lösung: ${KA_LABEL[it[1]]}, ${KA_LABEL[it[2]]}</span>` : '<button type="button" class="reveal" data-i="' + i + '">aufdecken</button>'}</div>`
      : '<div class="ka-res"><span class="t-ok">✓ richtig</span></div>';
  }
  return `<div class="card ka-item${st ? ' ' + st : ''}" data-i="${i}"><div class="ka-text"><span class="ka-nr">${i + 1}</span><span>${esc(it[0])}</span></div><div class="ka-btns"><div class="ka-grp" data-g="vf"><div class="ka-lab">Variable oder fixe Kosten?</div>${kaBtn('vf', 'V', a.vf)}${kaBtn('vf', 'F', a.vf)}</div><div class="ka-grp" data-g="eg"><div class="ka-lab">Einzel- oder Gemeinkosten?</div>${kaBtn('eg', 'EK', a.eg)}${kaBtn('eg', 'GK', a.eg)}</div></div>${res}</div>`;
}
let kaCur = null;
const kaRev = {}; // aufgedeckte Beispiele je Aufgabe (wie die aufgedeckten Zeilen in der Handelskalkulation)
function kaRender() {
  const id = kaCur;
  const t = kaTask(id);
  $('ka-list').innerHTML = t.items.map((_, i) => kaItemHtml(id, i, true)).join('');
  kaRenderResult();
}
function kaRenderResult() {
  const r = kaLast[kaCur];
  $('ka-result').classList.toggle('show', !!r);
  if (!r) return;
  $('ka-big').textContent = r.pts + ' von ' + r.max + ' Punkten (' + r.pct + ' %)';
  $('ka-note').textContent = grade(r.pct);
  $('ka-bar').style.width = r.pct + '%';
  const falsch = r.pts < r.max;
  $('ka-help').textContent = prog.help[kaCur]
    ? 'Aufgedeckt: Spätere Verbesserungen zählen weiter, werden im Menü aber gelb mit ↻ markiert.'
    : 'Falsche Beispiele zeigen die Lösung erst nach einem Klick auf „aufdecken“. Wenn Sie eine Lösung aufdecken, zählen spätere Verbesserungen weiter, werden aber gelb mit ↻ markiert.';
  $('ka-help').classList.toggle('on', !!prog.help[kaCur]);
  $('ka-help').hidden = !falsch && !prog.help[kaCur];
  $('ka-fehler').innerHTML = fehlerHinweisHtml();
}
const kaLast = {};
function showKaTask(id) {
  kaCur = id;
  document.body.className = 'is-task';
  calcLeave();
  $('v-menu').hidden = true;
  $('v-task').hidden = true;
  $('v-ka').hidden = false;
  // Leo wie in der Handelskalkulation: derselbe Igel zieht in die jeweilige Aufgabenansicht um
  $('v-ka').insertBefore($('igel-talk'), $('v-ka').querySelector('main'));
  igelSay(null);
  $('ka-title').textContent = 'Kostenarten';
  const kaNr = 'Aufgabe ' + (KA_TASKS.findIndex(t => t.id === id) + 1);
  document.title = 'LernIgel – Kostenarten: ' + kaNr;
  $('ka-head').textContent = kaNr;
  kaRender();
  window.scrollTo(0, 0);
}
async function kaClick(e) {
  const rv = e.target.closest('.reveal');
  if (rv && $('ka-list').contains(rv)) {
    // Erste Aufdeckung je Aufgabe: erst warnen, dann aufdecken (wie in der Handelskalkulation)
    if (
      !prog.help[kaCur] &&
      !(await ask(
        'Wenn Sie eine Lösung aufdecken, zählen spätere Verbesserungen weiter. Die Aufgabe wird aber in der Übersicht gelb mit ↻ markiert.',
        'Aufdecken',
        { title: 'Lösung aufdecken?', lock: 1 }
      ))
    )
      return;
    (kaRev[kaCur] = kaRev[kaCur] || {})[+rv.dataset.i] = true;
    prog.help[kaCur] = true;
    prog.dirty = true;
    saveProg();
    kaRender();
    return;
  }
  const b = e.target.closest('.ka-b');
  if (!b) return;
  const i = +b.closest('.ka-item').dataset.i,
    g = b.dataset.g,
    v = b.dataset.v;
  const a = kaGet(kaCur)[i];
  a[g] = a[g] === v ? '' : v;
  // Markierung dieses Beispiels verschwindet, die Gesamtauswertung bleibt bis zum nächsten „Fertig“
  if (kaMarks[kaCur]) delete kaMarks[kaCur][i];
  const card = b.closest('.ka-item');
  card.classList.remove('ok', 'bad', 'empty', 'half');
  const rs = card.querySelector('.ka-res');
  if (rs) rs.remove();
  const grp = b.closest('.ka-grp');
  grp.querySelectorAll('.ka-b').forEach(x => {
    const on = x.dataset.v === a[g];
    x.classList.toggle('on', on);
    x.setAttribute('aria-pressed', on);
  });
  prog.dirty = true;
  saveProg();
}
async function kaCheck() {
  const id = kaCur;
  const msg = kaAnswered(id)
    ? 'Aufgabe jetzt abgeben und auswerten lassen?'
    : 'Es ist noch nichts eingetragen. Trotzdem abgeben?';
  if (!(await ask(msg, 'Abgeben'))) return;
  const r = kaEvaluate(id);
  kaMarks[id] = r.marks;
  kaLast[id] = r;
  if (best[id] == null || r.pct > best[id]) {
    best[id] = r.pct;
    saveBest();
  }
  prog.dirty = true;
  saveProg();
  kaRender();
  igelSay(r.pct);
  $('ka-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
async function kaReset() {
  const id = kaCur;
  if (kaAnswered(id) && !(await ask('Alle Eingaben dieser Aufgabe löschen und neu beginnen?', 'Neu beginnen'))) return;
  delete kaAns[id];
  delete kaMarks[id];
  delete kaLast[id];
  kaRender();
  scheduleSave();
}
$('ka-list').addEventListener('click', kaClick);
$('ka-check').addEventListener('click', kaCheck);
$('ka-reset').addEventListener('click', kaReset);
$('ka-back').addEventListener('click', () => {
  location.hash = KAU;
});
// Menüs: Thema Kostenarten
let kaOpen = '';
function kaMenuHtml() {
  const l1 = (key, icon, label, sub) =>
    `<div class="orow"><span class="orb">${orbSvg(icon)}</span><button type="button" class="bar l1${kaOpen === key ? ' sel' : ''}" data-open="${key}" aria-expanded="${kaOpen === key}"><span class="t">${label}</span><span class="ar">${kaOpen === key ? '▾' : '▸'}</span></button></div>${kaOpen === key ? sub : ''}`;
  const lern =
    '<div class="grp" style="--lb:25px">' +
    l2link(KAB + '/lernen/einfuehrung', 'Einführung') +
    l2link(KAB + '/lernen/einteilung/ez', 'Einteilung der Kosten') +
    l2link(KAB + '/lernen/stueckkosten', 'Stück- und Gesamtkosten') +
    '</div>';
  const ueb = '<div class="grp" style="--lb:25px">' + l2link(KAU, 'Kosten zuordnen', done(KA_TASKS.map(t => t.id))) + '</div>';
  return `${backLink('#/ksk', 'Thema')}${mhead('Kostenarten')}<div class="acc">${l1('lernen', 'bulb', 'Lernen', lern)}${l1('ueben', 'book', 'Üben', ueb)}</div>${saveHint()}`;
}
function showKaMenu() {
  showMenu(kaMenuHtml());
  $('menu').querySelectorAll('[data-open]').forEach(b =>
    b.addEventListener('click', () => {
      kaOpen = kaOpen === b.dataset.open ? '' : b.dataset.open;
      const y = window.scrollY;
      showKaMenu();
      window.scrollTo(0, y);
    })
  );
}
function showKostenarten(parts) {
  if (parts.length === 2) {
    showKaMenu();
    return;
  }
  if (parts[2] === 'lernen') {
    showKaLernen(parts);
    return;
  }
  if (parts[2] !== 'ueben' || parts.length > 4) {
    location.replace(KAB);
    return;
  }
  if (parts.length === 3) {
    const rows = KA_TASKS.map((t, i) => ({ id: t.id, a: 'Aufgabe ' + (i + 1), one: true }));
    showMenu(
      backLink(KAB, 'Kostenarten') + listFrame('Kostenarten', rows, KA_TASKS.some(t => prog.help[t.id])) + saveHint(),
      'wide'
    );
    listClicks(KAU);
    return;
  }
  if (!KA_ID.test(parts[3]) || !kaTask(parts[3])) {
    location.replace(KAU);
    return;
  }
  showKaTask(parts[3]);
}
