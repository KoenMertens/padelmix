// Rekent alle schema's vooraf uit en bewaart ze als tekst in schemas/.
//   node tools/genereer.js            alles wat nog ontbreekt
//   node tools/genereer.js 1/4        alleen deel 1 van 4 (om op meerdere kernen tegelijk te draaien)
//   node tools/genereer.js --beter    bestaande schema's opnieuw proberen en alleen vervangen als het beter is
// Zoekt eerst op: geen herhaalde partner, geen herhaalde tegenstander; daarna op zoveel mogelijk
// verschillende mensen ontmoeten (een vroegere partner liefst niet ook nog als tegenstander).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'schemas');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1].split('/* =========================================================================\n   Opslag')[0];
const PD = new Function(src + '\nreturn PD;')();

const { stats, lbConsec, lbMaxO } = require('./audit.js');
const args = process.argv.slice(2), better = args.includes('--beter');
const maxR = +(args.find(a => /^r=\d+$/.test(a)) || 'r=' + PD.MAXR).slice(2);
const [part, parts] = (args.find(a => /^\d+\/\d+$/.test(a)) || '1/1').split('/').map(Number);
// Volgorde van belang: partner, tegenstander, twee keer na elkaar rusten, vaakst dezelfde tegenstander, variatie.
const full = (n, c) => { const s = stats(n, c.rounds); return { ...s, lbC: lbConsec(n, c.rounds), lbM: lbMaxO(n, s.played), meetRep: c.meetRep, met: c.met }; };
const score = s => s.pRep * 1e12 + s.oRep * 1e9 + s.consec * 1e6 + s.maxO * 1e4 + s.meetRep;        // kleiner = beter
const atBounds = s => s.pRep <= s.lbP && s.oRep <= s.lbO && s.consec <= s.lbC && s.maxO <= s.lbM;
const header = (n, m, rounds, eq, s) => {
  const mn = Math.min(...s.played), mx = Math.max(...s.played);
  return `# Padelmix: ${n} spelers, ${m} ${m === 1 ? 'veld' : 'velden'}, ${rounds} ${rounds === 1 ? 'ronde' : 'rondes'}${eq ? ', iedereen evenveel matchen' : ''}\n`
    + `# matchen per speler: ${mn === mx ? mn : mn + ' of ' + mx}\n`
    + `# herhaalde partners: ${s.pRep} | herhaalde tegenstanders: ${s.oRep}\n`
    + `# vaakst dezelfde tegenstander: ${s.maxO} keer | twee keer na elkaar rusten: ${s.consec} keer\n`
    + `# verschillende mensen ontmoet per speler: ${Math.min(...s.met)} tot ${Math.max(...s.met)} (van de ${n - 1})\n`;
};

const jobs = [];
for (let n = 4; n <= PD.MAXN; n++) for (let m = 1; m <= Math.min(5, Math.floor(n / 4)); m++) for (let r = 1; r <= maxR; r++) for (const eq of [false, true]) {
  const name = PD.fileName(n, m, r, eq);
  if (name && !jobs.some(j => j.name === name)) jobs.push({ n, m, r, eq, name });
}
let done = 0;
jobs.forEach((j, i) => {
  if (i % parts !== part - 1) return;
  const file = path.join(dir, j.name);
  let old = null;
  if (fs.existsSync(file)) { if (!better) return; const o = PD.load(fs.readFileSync(file, 'utf8'), j.n, j.m, j.r, j.eq); old = o && full(j.n, o); }
  if (old && atBounds(old) && old.meetRep === 0) return;
  const pl = PD.plan(j.n, j.m, j.r, j.eq), iters = Math.min(3000000, Math.max(200000, 70000 * pl.total));
  let best = null, bs = null;
  for (let t = 0; t < 8; t++) {
    const res = PD.solve(j.n, j.m, j.r, j.eq, { iters, tries: 1, wMeet: 0.2 }), s = full(j.n, res);
    if (!bs || score(s) < score(bs)) { best = res; bs = s; }
    if (atBounds(bs) && bs.meetRep === 0) break;
  }
  if (old && score(old) <= score(bs)) return;
  fs.writeFileSync(file, header(j.n, pl.m, j.r, j.eq && pl.trimmed, bs) + PD.toText(best.rounds));
  done++; console.log(j.name, bs.pRep, bs.oRep, 'rust', bs.consec + '/' + bs.lbC, 'max', bs.maxO, bs.meetRep);
});
console.log(`klaar: ${done} bestanden geschreven (${jobs.length} combinaties)`);
