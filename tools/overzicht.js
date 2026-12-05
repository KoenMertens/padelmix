// Overzicht van alle schema's: perfect, bewezen onmogelijk (met de reden) of beste gevonden.
//   node tools/overzicht.js           schrijft OVERZICHT.md
//   node tools/overzicht.js --open    toont alleen de gevallen die nog niet beslist zijn (voor tools/exact.py)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), dir = path.join(root, 'schemas');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1].split('/* =========================================================================\n   Opslag')[0];
const PD = new Function(src + '\nreturn PD;')();
const proofs = fs.existsSync(path.join(root, 'tools', 'bewijzen.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'tools', 'bewijzen.json'), 'utf8')) : {};
const { full } = require('./audit.js');
const minima = fs.existsSync(path.join(root, 'tools', 'minima.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'tools', 'minima.json'), 'utf8')) : {};
const rows = [], seen = new Set();
for (let n = 4; n <= PD.MAXN; n++) for (let m = 1; m <= Math.min(5, Math.floor(n / 4)); m++) for (let r = 1; r <= PD.MAXR; r++) for (const eq of [false, true]) {
  const name = PD.fileName(n, m, r, eq); if (seen.has(name)) continue; seen.add(name);
  const file = path.join(dir, name); if (!fs.existsSync(file)) continue;
  const c = PD.load(fs.readFileSync(file, 'utf8'), n, m, r, eq), k = Math.max(...c.played);
  let status, why = '';
  if (!c.partnerRep && !c.oppRep) status = 'perfect';
  else if (2 * k > n - 1) { status = 'onmogelijk'; why = `telling: ${k} matchen vragen ${2 * k} tegenstanders, er zijn er ${n - 1}`; }
  else if (proofs[name] === 'ONMOGELIJK') { status = 'onmogelijk'; why = 'bewezen door de exacte solver'; }
  else status = 'open';
  const f = full(n, c), mn = minima[name], lb = Math.max(f.lbO, mn ? mn.bewezen_minimum_tegenstanders : 0, status !== 'perfect' && status !== 'open' ? 1 : 0);
  rows.push({ f, lb, name, n, m, r, eq: !!c.plan.trimmed, k: Math.min(...c.played) === k ? '' + k : Math.min(...c.played) + '-' + k, status, why, c });
}
if (process.argv.includes('--open')) { rows.filter(x => x.status === 'open' && x.r <= (+process.argv[3] || 8)).forEach(x => console.log(x.n, x.m, x.r, x.eq ? 'gelijk' : 'x', x.name, x.c.partnerRep, x.c.oppRep)); process.exit(0); }
const cnt = s => rows.filter(x => x.status === s).length;
let md = `# Overzicht van de schema's\n\nAutomatisch gemaakt met \`node tools/overzicht.js\`. ${rows.length} schema's: **${cnt('perfect')} perfect**, **${cnt('onmogelijk')} bewezen onmogelijk** (daar staat het beste gevonden schema), **${cnt('open')} niet beslist** (beste gevonden schema, niet bewezen dat het beter kan of niet).\n\n`
  + `- **perfect**: niemand speelt twee keer met dezelfde partner of tegen dezelfde tegenstander.\n- **onmogelijk**: een perfect schema bestaat niet; de kolommen tonen de herhalingen in het beste gevonden schema.\n- **open**: geen perfect schema gevonden en ook geen bewijs dat het niet bestaat.\n- *Bewezen minimum*: het kleinste aantal herhaalde tegenstanders dat wiskundig zeker nodig is (telling of exacte solver). Staat er bij een schema "(minimum)", dan kan het bewezen niet beter. Is het schema hoger dan dat getal, dan is niet bewezen of het beter kan.\n- *2x na elkaar rust*: hoe vaak iemand twee rondes na elkaar rust, en hoeveel daarvan onvermijdelijk is omdat per ronde meer dan de helft rust. Eén keer twee rondes na elkaar rusten telt bij het zoeken even zwaar als 2 herhaalde tegenstanders.\n- *Ontmoet*: hoeveel verschillende mensen een speler tegenkomt (als partner of tegenstander), laagste tot hoogste.\n\n`;
for (let n = 4; n <= PD.MAXN; n++) {
  const rs = rows.filter(x => x.n === n); if (!rs.length) continue;
  md += `## ${n} spelers\n\n| Velden | Rondes | Matchen p.p. | Resultaat | Herh. partner | Herh. tegenstander | Bewezen minimum | 2x na elkaar rust | Ontmoet | Bestand |\n|---|---|---|---|---|---|---|---|---|---|\n`;
  rs.forEach(x => { md += `| ${x.m} | ${x.r}${x.eq ? ' (gelijk)' : ''} | ${x.k} | ${x.status === 'perfect' ? '✔ perfect' : x.status === 'onmogelijk' ? '✘ onmogelijk (' + x.why + ')' : '? open'} | ${x.c.partnerRep} | ${x.c.oppRep}${x.c.oppRep && x.c.oppRep === x.lb ? ' (minimum)' : ''} | ${x.lb} | ${x.f.consec}${x.f.consec ? ` (${x.f.lbC} onvermijdelijk)` : ''} | ${Math.min(...x.c.met)}–${Math.max(...x.c.met)} van ${n - 1} | \`${x.name}\` |\n`; });
  md += '\n';
}
fs.writeFileSync(path.join(root, 'OVERZICHT.md'), md);
console.log(`OVERZICHT.md: ${rows.length} schema's, ${cnt('perfect')} perfect, ${cnt('onmogelijk')} onmogelijk, ${cnt('open')} open`);
