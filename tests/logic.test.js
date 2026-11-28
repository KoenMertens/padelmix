// Draai met: node tests/logic.test.js
// Controleert de loting uit index.html voor 4 tot 20 spelers, 1 tot 5 velden en verschillende aantallen rondes.
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1].split('/* =========================================================================\n   Opslag')[0];
const PD = new Function(src + '\nreturn PD;')();

let seed = 42;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

let cases = 0;
for (let n = 4; n <= 20; n++) for (let courts = 1; courts <= 5; courts++) for (const rounds of [1, 3, 7, 10]) for (const equal of [false, true]) {
  const r = PD.solve(n, courts, rounds, equal, { rnd, iters: 20000, tries: 1 });
  const tag = `n=${n} velden=${courts} rondes=${rounds} gelijk=${equal}`;
  assert(r.ok, 'ongeldig schema: ' + tag);
  assert.strictEqual(r.rounds.length, rounds, tag);
  r.rounds.forEach(x => assert(x.matches.length <= courts, 'te veel velden: ' + tag));
  const mn = Math.min(...r.played), mx = Math.max(...r.played);
  assert(mx - mn <= 1, 'ongelijk aantal matchen: ' + tag);
  if (equal && r.plan.canEqual) assert.strictEqual(mn, mx, 'niet iedereen evenveel: ' + tag);
  assert.strictEqual(r.played.reduce((a, b) => a + b, 0), r.plan.total * 4, tag);
  cases++;
}
console.log(`${cases} combinaties geldig`);

// De twee gevallen uit de oorspronkelijke vraag: 20 spelers op 4 velden zonder enige herhaling.
for (const [rounds, each] of [[9, 7], [10, 8]]) {
  const t0 = Date.now(), r = PD.solve(20, 4, rounds, true, { rnd, budgetMs: 60000 });
  assert(r.ok); assert.deepStrictEqual([...new Set(r.played)], [each]);
  assert.strictEqual(r.partnerRep, 0, `herhaalde partners bij ${rounds} rondes`);
  assert.strictEqual(r.oppRep, 0, `herhaalde tegenstanders bij ${rounds} rondes`);
  console.log(`20 spelers, 4 velden, ${rounds} rondes: ${each} matchen elk, geen herhalingen (${Date.now() - t0} ms)`);
}
console.log('Alle tests geslaagd');
