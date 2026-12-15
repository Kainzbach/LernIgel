/* =====================================================================
   Baustein „Diagramm“ für Lernseiten (jedes Thema kann ihn nutzen).
   Zeichnet ein Koordinatensystem als SVG in den Farben des aktiven Themes
   (alle Farben kommen aus CSS-Variablen, siehe .ln-dia in css/lernen.css).

   lnDia({
     xmax, ymax,            größter Wert der Achsen
     xstep, ystep,          Abstand der Beschriftungen
     xlab, ylab,            Achsentitel
     yfmt,                  optional: Format der y-Beschriftung (v => Text)
     lines: [{ f: x => y | pts: [[x, y], …], von, bis, name, unten, c: 1 | 2 | 3, dash }]
                            (unten: Beschriftung unter statt über der Linie)
     dots:  [{ x, y, c }]   optional: hervorgehobene Punkte
     mini                   true: kleines Diagramm ohne Zahlen (Kostenverläufe)
   })
   ===================================================================== */
function lnDia(o) {
  const W = o.mini ? 200 : 560,
    H = o.mini ? 120 : 300;
  const L = o.mini ? 14 : 62,
    R = o.mini ? 8 : 18,
    T = o.mini ? 8 : 30,
    B = o.mini ? 18 : 44;
  const pw = W - L - R,
    ph = H - T - B;
  const X = x => L + (x / o.xmax) * pw,
    Y = y => T + ph - (Math.min(y, o.ymax * 1.08) / o.ymax) * ph;
  const yfmt = o.yfmt || (v => v.toLocaleString('de-DE'));
  let g = '';
  if (!o.mini) {
    for (let y = 0; y <= o.ymax + 1e-9; y += o.ystep)
      g += `<line class="gr" x1="${L}" x2="${L + pw}" y1="${Y(y)}" y2="${Y(y)}"/><text class="tk" x="${L - 8}" y="${Y(y) + 4}" text-anchor="end">${yfmt(y)}</text>`;
    for (let x = 0; x <= o.xmax + 1e-9; x += o.xstep)
      g += `<line class="gr" x1="${X(x)}" x2="${X(x)}" y1="${T}" y2="${T + ph}"/><text class="tk" x="${X(x)}" y="${T + ph + 17}" text-anchor="middle">${x.toLocaleString('de-DE')}</text>`;
  }
  g += `<path class="ax" d="M${L} ${T - 4}V${T + ph}H${L + pw + 4}"/>`;
  g += `<text class="at" x="${L + pw}" y="${H - 3}" text-anchor="end">${o.xlab}</text>`;
  if (!o.mini) g += `<text class="at" x="4" y="14" text-anchor="start">${o.ylab}</text>`;
  (o.lines || []).forEach(l => {
    let pts = l.pts;
    if (!pts) {
      pts = [];
      const a = l.von == null ? 0 : l.von,
        b = l.bis == null ? o.xmax : l.bis;
      for (let i = 0; i <= 80; i++) {
        const x = a + ((b - a) * i) / 80;
        pts.push([x, l.f(x)]);
      }
    }
    const d = pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('');
    g += `<path class="ln c${l.c || 1}${l.dash ? ' da' : ''}" d="${d}"/>`;
    if (l.name && !o.mini) {
      const p = pts[pts.length - 1];
      g += `<text class="lb c${l.c || 1}" x="${X(p[0]) - 4}" y="${Y(p[1]) + (l.unten ? 19 : -8)}" text-anchor="end">${l.name}</text>`;
    }
  });
  (o.dots || []).forEach(p => (g += `<circle class="dt c${p.c || 1}" cx="${X(p.x)}" cy="${Y(p.y)}" r="4"/>`));
  return `<svg class="ln-dia${o.mini ? ' mini' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.alt || o.ylab || '')}">${g}</svg>`;
}
