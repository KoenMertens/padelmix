// Draai met: node tools/autorondes.js
// Berekent uit de vooraf berekende schema's in schemas/ hoeveel rondes de site standaard voorstelt:
// het grootste aantal rondes waarvoor er (net als voor alle kleinere aantallen) een perfect schema bestaat,
// dus niemand twee keer met dezelfde partner en niemand twee keer tegen dezelfde tegenstander.
// De uitvoer is de tabel AUTO in index.html (per aantal spelers, voor 1 tot 5 velden in gebruik).
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1].split('/* =========================================================================\n   Opslag')[0];
const { PD } = new Function(src + '\nreturn { PD };')();
const dir = path.join(__dirname, '..', 'schemas');

function maxPerfect(n, m) {
  let r = 0;
  while (r < PD.MAXR) {
    const name = PD.fileName(n, m, r + 1, false), f = name && path.join(dir, name);
    if (!f || !fs.existsSync(f)) break;
    const s = PD.load(fs.readFileSync(f, 'utf8'), n, m, r + 1, false);
    if (!s || s.partnerRep || s.oppRep) break;
    r++;
  }
  return r;
}
function table() {
  const t = {};
  for (let n = 4; n <= PD.MAXN; n++) t[n] = Array.from({ length: Math.min(5, Math.floor(n / 4)) }, (_, i) => maxPerfect(n, i + 1));
  return t;
}
module.exports = { table };
if (require.main === module) {
  const t = table();
  console.log('const AUTO = {' + Object.entries(t).map(([n, a]) => `${n}: [${a.join(', ')}]`).join(', ') + '};');
}
