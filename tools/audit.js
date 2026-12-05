// Controleert elk schema in schemas/ (standaard tot 7 rondes): herhalingen tegenover de wiskundige ondergrens,
// hoe vaak hetzelfde paar tegenover elkaar staat, en rust (twee keer na elkaar, eerlijke verdeling).
//   node tools/audit.js [maxRondes] [--json]
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'schemas');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1].split('/* =========================================================================\n   Opslag')[0];
const PD = new Function(src + '\nreturn PD;')();
const maxR = +process.argv[2] || 7, out = [], seen = new Set();
function stats(n, rounds) {
  const O = {}, P = {}, key = (x, y) => x < y ? x + '-' + y : y + '-' + x, inc = (M, x, y) => M[key(x, y)] = (M[key(x, y)] || 0) + 1;
  const played = Array(n).fill(0), rests = Array(n).fill(0); let consec = 0;
  rounds.forEach((r, i) => {
    r.matches.forEach(([a, b, c, d]) => { [a, b, c, d].forEach(p => played[p]++); inc(P, a, b); inc(P, c, d); inc(O, a, c); inc(O, a, d); inc(O, b, c); inc(O, b, d); });
    r.rest.forEach(p => { rests[p]++; if (i && rounds[i - 1].rest.includes(p)) consec++; });
  });
  const rep = M => Object.values(M).reduce((s, c) => s + Math.max(0, c - 1), 0);
  // ondergrens: speler met k matchen heeft 2k tegenstander-plaatsen en maar n-1 anderen
  const lbO = Math.ceil(played.reduce((s, k) => s + Math.max(0, 2 * k - (n - 1)), 0) / 2), lbP = Math.ceil(played.reduce((s, k) => s + Math.max(0, k - (n - 1)), 0) / 2);
  // rust twee keer na elkaar is onvermijdelijk als er per ronde meer dan de helft rust
  return { pRep: rep(P), oRep: rep(O), maxO: Math.max(0, ...Object.values(O)), maxP: Math.max(0, ...Object.values(P)), lbO, lbP, consec, restSpread: Math.max(...rests) - Math.min(...rests), playSpread: Math.max(...played) - Math.min(...played), played };
}
// ondergrens voor twee keer na elkaar rusten: per overgang wie niet anders kan
const lbConsec = (n, rounds) => rounds.slice(1).reduce((s, r, i) => s + Math.max(0, r.rest.length + rounds[i].rest.length - n), 0);
const lbMaxO = (n, played) => Math.max(...played.map(k => Math.ceil(2 * k / (n - 1))));
// Hoe goed is een schema? Kleiner = beter. Een herhaalde partner is het ergst; twee keer na elkaar rusten telt
// als 2 herhaalde tegenstanders; daarna hoe vaak hetzelfde paar tegenover elkaar staat, en dan de variatie.
const full = (n, c) => { const s = stats(n, c.rounds); return { ...s, lbC: lbConsec(n, c.rounds), lbM: lbMaxO(n, s.played), meetRep: c.meetRep, met: c.met }; };
const score = s => s.pRep * 1e9 + (s.oRep + 2 * s.consec) * 1e5 + s.maxO * 1e3 + s.meetRep;
const atBounds = s => s.pRep <= s.lbP && s.oRep <= s.lbO && s.consec <= s.lbC && s.maxO <= s.lbM;
const header = (n, m, rounds, eq, s) => {
  const mn = Math.min(...s.played), mx = Math.max(...s.played);
  return `# Padelmix: ${n} spelers, ${m} ${m === 1 ? 'veld' : 'velden'}, ${rounds} ${rounds === 1 ? 'ronde' : 'rondes'}${eq ? ', iedereen evenveel matchen' : ''}\n`
    + `# matchen per speler: ${mn === mx ? mn : mn + ' of ' + mx}\n`
    + `# herhaalde partners: ${s.pRep} | herhaalde tegenstanders: ${s.oRep}\n`
    + `# vaakst dezelfde tegenstander: ${s.maxO} keer | twee keer na elkaar rusten: ${s.consec} keer\n`
    + `# verschillende mensen ontmoet per speler: ${Math.min(...s.met)} tot ${Math.max(...s.met)} (van de ${n - 1})\n`;
};

module.exports = { PD, stats, lbConsec, lbMaxO, full, score, atBounds, header };
if (require.main === module) main();
function main() {
for (let n = 4; n <= PD.MAXN; n++) for (let m = 1; m <= Math.min(5, Math.floor(n / 4)); m++) for (let r = 1; r <= maxR; r++) for (const eq of [false, true]) {
  const name = PD.fileName(n, m, r, eq); if (seen.has(name)) continue; seen.add(name);
  const c = PD.load(fs.readFileSync(path.join(dir, name), 'utf8'), n, m, r, eq);
  if (!c) { out.push({ name, n, m, r, eq, invalid: true }); continue; }
  const pl = c.plan, restN = n - 4 * pl.m;
  const st = stats(n, c.rounds);
  out.push({ name, n, m, r, eq: !!pl.trimmed, restN, lbC: lbConsec(n, c.rounds), lbM: lbMaxO(n, st.played), ...st });
}
if (process.argv.includes('--json')) console.log(JSON.stringify(out));
else {
  const f = (t, a) => console.log(`${t}: ${a.length}` + (a.length ? '  ' + a.slice(0, 40).map(x => x.name.replace('.txt', '') + (x.info ? '(' + x.info + ')' : '')).join(' ') : ''));
  console.log(out.length + ' schema\'s tot ' + maxR + ' rondes');
  f('ongeldig', out.filter(x => x.invalid));
  f('herhaalde partner', out.filter(x => x.pRep > x.lbP).map(x => ({ ...x, info: x.pRep })));
  f('tegenstander boven ondergrens', out.filter(x => x.oRep > x.lbO).map(x => ({ ...x, info: x.oRep + '>' + x.lbO })));
  f('zelfde tegenstander vaker dan de ondergrens', out.filter(x => x.maxO > x.lbM).map(x => ({ ...x, info: x.maxO + '>' + x.lbM })));
  f('twee keer na elkaar rusten boven de ondergrens', out.filter(x => x.consec > x.lbC).map(x => ({ ...x, info: x.consec + '>' + x.lbC })));
  f('twee keer na elkaar rusten, onvermijdelijk', out.filter(x => x.consec && x.consec === x.lbC));
  f('rust ongelijk verdeeld (>1)', out.filter(x => x.restSpread > 1).map(x => ({ ...x, info: x.restSpread })));
  f('matchen ongelijk (>1)', out.filter(x => x.playSpread > 1));
}
}
