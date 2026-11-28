// Bewaart een schema uit de exacte solver (JSON van tools/exact.py) als tekstbestand in schemas/,
// maar alleen als het geldig is en beter dan wat er al staat.   node tools/bewaar.js <json-bestand>
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'schemas');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1].split('/* =========================================================================\n   Opslag')[0];
const PD = new Function(src + '\nreturn PD;')();
const j = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
if (!j.rounds) { console.log('geen schema in', process.argv[2]); process.exit(0); }
const n = j.n, name = PD.fileName(n, j.velden, j.rondes, j.gelijk), file = path.join(dir, name);
const neu = PD.load(PD.toText(j.rounds), n, j.velden, j.rondes, j.gelijk);
if (!neu) { console.log('ONGELDIG', name); process.exit(1); }
const score = c => c.partnerRep * 1e6 + c.oppRep * 1e3 + c.meetRep;
const old = fs.existsSync(file) ? PD.load(fs.readFileSync(file, 'utf8'), n, j.velden, j.rondes, j.gelijk) : null;
if (old && score(old) <= score(neu)) { console.log('niet beter', name); process.exit(0); }
const mn = Math.min(...neu.played), mx = Math.max(...neu.played), m = neu.plan.m;
fs.writeFileSync(file, `# Padelmix: ${n} spelers, ${m} ${m === 1 ? 'veld' : 'velden'}, ${j.rondes} ${j.rondes === 1 ? 'ronde' : 'rondes'}${neu.plan.trimmed ? ', iedereen evenveel matchen' : ''}\n`
  + `# matchen per speler: ${mn === mx ? mn : mn + ' of ' + mx}\n# herhaalde partners: ${neu.partnerRep} | herhaalde tegenstanders: ${neu.oppRep}\n`
  + `# verschillende mensen ontmoet per speler: ${Math.min(...neu.met)} tot ${Math.max(...neu.met)} (van de ${n - 1})\n# gevonden met de exacte solver (tools/exact.py)\n` + PD.toText(j.rounds));
console.log('bewaard', name, neu.partnerRep, neu.oppRep, neu.meetRep);
