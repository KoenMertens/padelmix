// Draai met: node tests/logic.test.js
// Controleert de loting uit index.html voor 4 tot 20 spelers, 1 tot 5 velden en verschillende aantallen rondes.
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1].split('/* =========================================================================\n   Opslag')[0];
const { PD, TS } = new Function(src + '\nreturn { PD, TS };')();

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
// De vooraf berekende schema's in schemas/: elk bestand moet bestaan, geldig zijn en bij zijn instelling passen.
const dir = path.join(__dirname, '..', 'schemas');
let files = 0, perfect = 0;
for (let n = 4; n <= PD.MAXN; n++) for (let courts = 1; courts <= 5; courts++) for (let rounds = 1; rounds <= PD.MAXR; rounds++) for (const equal of [false, true]) {
  const name = PD.fileName(n, courts, rounds, equal), tag = `${name} (n=${n} velden=${courts} rondes=${rounds} gelijk=${equal})`;
  assert(name, 'geen bestandsnaam: ' + tag);
  assert(fs.existsSync(path.join(dir, name)), 'schema ontbreekt: ' + tag);
  const txt = fs.readFileSync(path.join(dir, name), 'utf8'), r = PD.load(txt, n, courts, rounds, equal);
  assert(r, 'schema ongeldig: ' + tag);
  assert(Math.max(...r.played) - Math.min(...r.played) <= 1, 'ongelijk aantal matchen: ' + tag);
  if (equal && r.plan.canEqual) assert.strictEqual(Math.min(...r.played), Math.max(...r.played), 'niet iedereen evenveel: ' + tag);
  assert(txt.includes(`# herhaalde partners: ${r.partnerRep} | herhaalde tegenstanders: ${r.oppRep}`), 'kop klopt niet met inhoud: ' + tag);
  files++; if (!r.partnerRep && !r.oppRep) perfect++;
}
fs.readdirSync(dir).forEach(f => assert(/^\d+-\d-\d+(-gelijk)?\.txt$/.test(f), 'vreemd bestand in schemas/: ' + f));
for (const [name, n, rounds, eq] of [['20-4-9-gelijk.txt', 20, 9, true], ['20-4-10.txt', 20, 10, false], ['20-4-7.txt', 20, 7, false], ['16-4-7.txt', 16, 7, false]]) {
  const r = PD.load(fs.readFileSync(path.join(dir, name), 'utf8'), n, 4, rounds, eq);
  assert(r && !r.partnerRep && !r.oppRep, name + ' moet zonder herhalingen zijn');
}
console.log(`${files} instellingen hebben een geldig vooraf berekend schema (${fs.readdirSync(dir).length} bestanden), waarvan ${perfect} zonder enige herhaling`);
// Automatische rondes: de tabel in index.html moet kloppen met de schema's, en met Koens voorbeelden (4 velden).
{
  assert.deepStrictEqual(PD.AUTO, require('../tools/autorondes.js').table(), 'AUTO in index.html wijkt af van schemas/: draai node tools/autorondes.js');
  for (const [n, rounds, each] of [[14, 7, 6], [16, 7, 7], [20, 10, 8]]) {
    assert.strictEqual(PD.autoRounds(n, 4), rounds, `${n} spelers`);
    const pl = PD.plan(n, 4, rounds, false); assert.deepStrictEqual([pl.min, pl.max], [each, each], `${n} spelers: ${each} matchen elk`);
  }
  // 12 spelers op 3 velden: 5 rondes zonder herhaalde tegenstander is bewezen onmogelijk, dus 4.
  assert.strictEqual(PD.autoRounds(12, 4), 4);
  assert.strictEqual(PD.autoRounds(3, 4), null); assert.strictEqual(PD.autoRounds(21, 4), null);
  console.log('Automatische rondes: tabel klopt met de schema\'s');
}
// Meerdere tornooien in één browser: unieke namen, hernoemen, verwijderen, overzetten van de oude opslag.
{
  const mem = new Map(), st = { get length() { return mem.size; }, key: i => [...mem.keys()][i], getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
  st.setItem(TS.LEGACY, JSON.stringify({ title: 'Oud tornooi', players: [{ id: 1, name: 'A' }], draw: null }));
  assert.strictEqual(TS.migrate(st), 'Oud tornooi'); assert.strictEqual(st.getItem(TS.LEGACY), null);
  assert.deepStrictEqual(TS.names(st), ['Oud tornooi']);
  assert.deepStrictEqual(TS.create(st, '  Zomer   2027 ', { players: [] }), { name: 'Zomer 2027' });
  assert.strictEqual(TS.create(st, 'zomer 2027', { players: [] }).error, 'exists');
  assert.strictEqual(TS.create(st, '   ', { players: [] }).error, 'empty');
  assert.strictEqual(TS.find(st, 'ZOMER 2027'), 'Zomer 2027');
  assert.strictEqual(TS.rename(st, 'Zomer 2027', 'oud TORNOOI').error, 'exists');
  assert.deepStrictEqual(TS.rename(st, 'Zomer 2027', 'zomer 2027'), { name: 'zomer 2027' });          // alleen schrijfwijze
  assert.deepStrictEqual(TS.rename(st, 'zomer 2027', 'Winter'), { name: 'Winter' });
  assert.strictEqual(JSON.parse(st.getItem(TS.key('Winter'))).title, 'Winter');
  assert.deepStrictEqual(TS.list(st).map(x => [x.name, x.players]), [['Oud tornooi', 1], ['Winter', 0]]);
  assert.strictEqual(TS.free(st, 'Winter'), 'Winter 2');
  TS.remove(st, 'WINTER'); assert.deepStrictEqual(TS.names(st), ['Oud tornooi']);
  console.log('Tornooien: unieke namen, hernoemen, verwijderen en overzetten in orde');
}
console.log('Alle tests geslaagd');
