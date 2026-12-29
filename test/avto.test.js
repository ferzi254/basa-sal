/* Otaqda (onlayn) növbəsi çatan adam 10 saniyə oynamasa, gedişi proqram edir. Otaqsız oyunda və «Poker»də belə deyil */
for (const m of ['masa', 'domino', 'nerd', 'bura', 'durak', 'poker']) require(`../js/${m}.js`);
const S = globalThis.MASA; let sad = 5, r = 0; const zer = () => (sad = (sad * 16807) % 2147483647) / 2147483647, say = (ok, m, x = '') => { console.log(ok ? 'ok  ' : 'SƏHV', m, x); if (!ok) r = 1; };
for (const [oyun, olmali] of [['domino', true], ['nerd', true], ['bura', true], ['durak', true], ['poker', false]]) {
  const oy = [0, 1].map((i) => ({ id: 'p' + i, ad: 'P' + i, on: true, xal: 0 })), R = { hal: 'lobbi', oy }, E = {}, G = S.OYUN[oyun], e = (id, a, v) => S.emr(R, id, a, v, { sah: id === 'p0', on: oy }, zer);
  e('p0', oyun); e('p0', 'mqur', { f: G.FORMA ? Object.keys(G.FORMA)[0] : '', say: 2, l: ['p0', 'p1'] }); if (R.ms.hal !== 'gedir') { say(false, oyun + ': qurulmadı'); continue; }
  let t = 1000; const n0 = R.ms.n; for (let k = 0; k < 200; k++) S.tik(R, (t += 200), E, zer, 0); say(R.ms.n === n0, `${oyun}: otaqsız oyunda adamın yerinə oynanmır`);
  let ilk = 0; for (let k = 0; k < 80 && !ilk; k++) { S.tik(R, (t += 200), E, zer, S.AVTO); if (R.ms.n !== n0) ilk = k * 200; }
  say(olmali ? ilk >= 9800 && ilk <= 10400 : ilk === 0, olmali ? `${oyun}: otaqda 10 saniyədən sonra gediş özü edilir` : `${oyun}: avto-gediş yoxdur`, ilk + ' ms');
  if (!olmali) continue; let gedis = 0; for (let k = 0; k < 4000 && R.ms.hal === 'gedir'; k++) { const n = R.ms.n; S.tik(R, (t += 200), E, zer, S.AVTO); if (R.ms.n !== n) gedis++; if (R.ms.hal === 'raund') e('p0', 'mdavam'); }
  say(gedis > 5, `${oyun}: heç kim toxunmasa da oyun dayanmır`, `${gedis} gediş`);
}
process.exit(r);
