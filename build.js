// Baut aus index.html + css/ + js/ eine einzelne Datei (dist/lernigel-einzeldatei.html),
// z. B. zum Verschicken per E-Mail. Aufruf: node build.js
const fs = require('fs'), path = require('path');
const nf = require('./check-names')().concat(require('./check-news')());
if (nf.length) { console.error('Prüfung FEHLER:\n' + nf.join('\n')); process.exit(1); }
let html = fs.readFileSync('index.html', 'utf8');
// Schriften und Hintergrundbilder (url(../assets/…) in den CSS-Dateien) werden als Data-URI eingebettet
const MIME = { '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const inlineUrls = css =>
  css.replace(/url\(\.\.\/(assets\/[^)]+)\)/g, (_, f) => 'url(data:' + MIME[path.extname(f)] + ';base64,' + fs.readFileSync(f).toString('base64') + ')');
html = html.replace(/<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?">/g, (_, f) => '<style>\n' + inlineUrls(fs.readFileSync(f, 'utf8')) + '</style>');
let scripts = [];
html = html.replace(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>\n?/g, (_, f) => { scripts.push(fs.readFileSync(f, 'utf8')); return ''; });
// Formelblätter (PDF und Vorschau) sind zu groß zum Einbetten: In der Einzeldatei zeigen die Links auf lernigel.de
scripts = scripts.map(js => js.replace(/'assets\/(formelblatt[^']*)'/g, "'https://lernigel.de/assets/$1'"));
html = html.replace('</body>', '<script>\n' + scripts.join('\n') + '</script>\n</body>');
html = html.replace('assets/favicon.svg', 'data:image/svg+xml;base64,' + fs.readFileSync('assets/favicon.svg').toString('base64'));
html = html.replace(/<meta name="robots"[^>]*>\n?/, '');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync(path.join('dist', 'lernigel-einzeldatei.html'), html);
console.log('dist/lernigel-einzeldatei.html', html.length, 'Bytes');
