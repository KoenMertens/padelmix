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

const args = process.argv.slice(2), better = args.includes('--beter');
const [part, parts] = (args.find(a => /^\d+\/\d+$/.test(a)) || '1/1').split('/').map(Number);
const score = c => c.partnerRep * 1e6 + c.oppRep * 1e3 + c.meetRep;        // kleiner = beter
const header = (n, m, rounds, eq, c) => {
  const mn = Math.min(...c.played), mx = Math.max(...c.played);
  return `# Padelmix: ${n} spelers, ${m} ${m === 1 ? 'veld' : 'velden'}, ${rounds} ${rounds === 1 ? 'ronde' : 'rondes'}${eq ? ', iedereen evenveel matchen' : ''}\n`
    + `# matchen per speler: ${mn === mx ? mn : mn + ' of ' + mx}\n`
    + `# herhaalde partners: ${c.partnerRep} | herhaalde tegenstanders: ${c.oppRep}\n`
    + `# verschillende mensen ontmoet per speler: ${Math.min(...c.met)} tot ${Math.max(...c.met)} (van de ${n - 1})\n`;
};

const jobs = [];
for (let n = 4; n <= PD.MAXN; n++) for (let m = 1; m <= Math.min(5, Math.floor(n / 4)); m++) for (let r = 1; r <= PD.MAXR; r++) for (const eq of [false, true]) {
  const name = PD.fileName(n, m, r, eq);
  if (name && !jobs.some(j => j.name === name)) jobs.push({ n, m, r, eq, name });
}
let done = 0;
jobs.forEach((j, i) => {
  if (i % parts !== part - 1) return;
  const file = path.join(dir, j.name);
  let old = null;
  if (fs.existsSync(file)) { if (!better) return; old = PD.load(fs.readFileSync(file, 'utf8'), j.n, j.m, j.r, j.eq); }
  const pl = PD.plan(j.n, j.m, j.r, j.eq), iters = Math.min(3000000, Math.max(200000, 70000 * pl.total));
  let best = null;
  for (let t = 0; t < 8; t++) {
    const res = PD.solve(j.n, j.m, j.r, j.eq, { iters, tries: 1, wMeet: 0.2 });
    if (!best || score(res) < score(best)) best = res;
    if (score(best) === 0) break;
  }
  if (old && score(old) <= score(best)) return;
  fs.writeFileSync(file, header(j.n, pl.m, j.r, j.eq && pl.trimmed, best) + PD.toText(best.rounds));
  done++; console.log(j.name, best.partnerRep, best.oppRep, best.meetRep);
});
console.log(`klaar: ${done} bestanden geschreven (${jobs.length} combinaties in totaal)`);
