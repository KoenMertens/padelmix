// Bewaart een schema uit de exacte solvers (JSON van tools/exact.py of tools/exact_min.py) als tekstbestand
// in schemas/, maar alleen als het geldig is en beter dan wat er al staat.   node tools/bewaar.js <json-bestand>
const fs = require('fs'), path = require('path');
const { PD, full, score, header } = require('./audit.js');
const dir = path.join(__dirname, '..', 'schemas');
const j = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
if (!j.rounds) { console.log('geen schema in', process.argv[2]); process.exit(0); }
const n = j.n, name = PD.fileName(n, j.velden, j.rondes, j.gelijk), file = path.join(dir, name);
const neu = PD.load(PD.toText(j.rounds), n, j.velden, j.rondes, j.gelijk);
if (!neu) { console.log('ONGELDIG', name); process.exit(1); }
const ns = full(n, neu), old = fs.existsSync(file) ? PD.load(fs.readFileSync(file, 'utf8'), n, j.velden, j.rondes, j.gelijk) : null;
if (old && score(full(n, old)) <= score(ns)) { console.log('niet beter', name); process.exit(0); }
fs.writeFileSync(file, header(n, neu.plan.m, j.rondes, !!neu.plan.trimmed, ns) + '# gevonden met de exacte solver\n' + PD.toText(neu.rounds));
console.log('bewaard', name, ns.pRep, ns.oRep, 'rust', ns.consec, 'max', ns.maxO);
