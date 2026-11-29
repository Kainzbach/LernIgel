// Prüft, dass jede Version ab 1.2.0 aus CHANGELOG.md auch im Neuigkeiten-Fenster (js/neuigkeiten.js) steht. Wird von build.js aufgerufen.
const fs = require('fs');
function checkNews() {
  const cl = [...fs.readFileSync('CHANGELOG.md', 'utf8').matchAll(/^## (\d+\.\d+\.\d+)/gm)].map(m => m[1]);
  const js = fs.readFileSync('js/neuigkeiten.js', 'utf8');
  const num = v => v.split('.').reduce((a, x) => a * 1000 + +x, 0);
  return cl.filter(v => num(v) >= num('1.2.0') && !js.includes("v: '" + v + "'")).map(v => `Version ${v} steht im Changelog, aber nicht in js/neuigkeiten.js`);
}
module.exports = checkNews;
if (require.main === module) {
  const f = checkNews();
  console.log(f.length ? 'Neuigkeiten-Prüfung FEHLER:\n' + f.join('\n') : 'Neuigkeiten-Prüfung ok');
  process.exit(f.length ? 1 : 0);
}
