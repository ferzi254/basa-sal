// node test/sekil.test.mjs — şəkildən oxumanın brauzersiz yoxlanan hissəsi
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
globalThis.window = globalThis;
for (const f of ['sozler', 'ifadeler', 'kok', 'sekil']) (0, eval)(readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8'));
const { duzelt, sozler, rejimTap } = globalThis.SEKIL, d = (t, e) => duzelt({ t, e });

// əmin oxunan, bazada olmayan söz dəyişmir
for (const t of ['nomrə', 'Vüqar', 'qaynaq', 'kitabı']) assert.equal(d(t, 90).t, t);
// şübhəli söz lüğətlə düzəlir, amma sarı (e < 70) qalır
assert.equal(d('pisik', 40).t, 'pişik'); assert.ok(d('pisik', 40).e < 70);
assert.equal(d('badıncan', 50).t, 'badımcan');
assert.equal(d('TISBAGA', 50).t, 'TISBAĞA');
// başqa söz ola bilərsə toxunulmur
assert.equal(d('əlaqə', 60).t, 'əlaqə'); assert.equal(d('pişiklər', 50).t, 'pişiklər');

const S = [[{ t: 'qırmızı', e: 90 }, { t: 'qələm', e: 60 }], [{ t: 'ALMA', e: 95 }], [{ t: 'nar', e: 30 }]];
assert.equal(rejimTap(S), 'setir');
assert.deepEqual(sozler(S, 'setir'), [{ t: 'qırmızı qələm', e: 60, sec: true }, { t: 'alma', e: 95, sec: true }, { t: 'nar', e: 30, sec: false }]);
assert.equal(sozler(S, 'soz').length, 4);
console.log('sekil: hamısı keçdi');
