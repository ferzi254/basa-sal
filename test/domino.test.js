/* «Domino»: qaydalar, beş forma, 2-4 nəfər, daşların meydanda üst-üstə düşməməsi */
require('../js/masa.js'); require('../js/domino.js'); const oyna = require('./oyna.js'); const O = globalThis.DOMINO; let r = 0; const say = (ok, m, x = '') => { console.log(ok ? 'ok  ' : 'SƏHV', m, x); if (!ok) r = 1; };
let sad = 7; const zer = () => (sad = (sad * 16807) % 2147483647) / 2147483647;
say(O.hamisi().length === 28 && new Set(O.hamisi().map(String)).size === 28, '28 daş');
let z = O.qoy(O.bos(), [3, 5], 'r'); say(O.dusen(z, false, [5, 6]).join() === 'r' && O.dusen(z, false, [1, 3]).join() === 'l' && O.dusen(z, false, [3, 5]).length === 2 && !O.dusen(z, false, [1, 2]).length, 'daş yalnız uyğun uca düşür');
z = O.qoy(z, [1, 3], 'l'); z = O.qoy(z, [5, 5], 'r'); say(JSON.stringify(z.x) === '[[1,3],[3,5],[5,5]]' && z.o === 1 && z.s === 2, 'daş uyğun tərəfi ilə çevrilir');
say(O.ucCemi(O.qoy(O.bos(), [5, 5], 'r')) === 10 && O.ucCemi(z) === 11 && O.ucCemi(O.qoy(O.bos(), [2, 3], 'r')) === 5, '«Telefon»: ucların cəmi, qoşa ikiqat');
let t = O.qoy(O.bos(), [5, 5], 'r'); t = O.qoy(t, [0, 5], 'r'); say(O.uclar(t, true).length === 2, '«Telefon»: bir tərəf boşdursa, qoşa hələ açılmır'); t = O.qoy(t, [1, 5], 'l'); say(O.uclar(t, true).map((e) => e.k).join('') === 'lrud' && O.ucCemi(t) === 1 && O.uclar(t, false).length === 2, '«Telefon»: qoşa dörd tərəfə açılır, başqa formalarda yox'); t = O.qoy(t, [4, 5], 'u'); say(O.ucCemi(t) === 5 && t.u[0].join() === '5,4', '«Telefon»: yuxarı qol');
/* «Pajar»: qoşası yerə qoyulmayan rəqəm, birinci dolan qoşanın telefon olması, birdən bir neçə qoşa */
const pj = (l, z) => ({ f: 'pajar', hal: 'gedir', nov: 0, b: 0, mec: null, z, son: null, net: null, udan: -1, uduz: [], hed: 75, l: l.map((el, i) => ({ id: 'p' + i, ad: 'P' + i, el, x: 0 })) }), duz = (...x) => x.reduce((y, [d, k]) => O.qoy(y, d, k), O.bos(true));
let p = duz([[5, 5], 'r'], [[5, 3], 'r']); say(p.s === -1 && O.uclar(p, true).length === 2, '«Pajar»: bir tərəfi boş qoşa telefon deyil');
let M = pj([[[3, 1], [2, 5]], [[3, 3], [3, 0]], [[0, 0]], [[1, 1]]], p); say(O.gedisler(M, 0).map(String).join('|') === '2,5,l' && O.gedisler(M, 1).map(String).join('|') === '3,3,r|3,0,r' && O.bagli(M).join() === '3', '«Pajar»: 3-3 qoyulmayıb, 3-ə yalnız onu saxlayan qoya bilir');
p = O.qoy(p, [3, 3], 'r'); M.z = p; say(p.s === -1 && O.gedisler(M, 0).map(String).join('|') === '3,1,r|2,5,l' && !O.bagli(M).length, '«Pajar»: 3-3 qoyulandan sonra 3 hamıya açılır');
let p2 = O.qoy(p, [3, 1], 'r'); say(p2.x[p2.s].join() === '3,3' && O.uclar(p2, true).map((e) => e.k + e.v).join() === 'l5,r1,u3,d3', '«Pajar»: iki tərəfi birinci dolan qoşa telefon olur, 5-5 yox'); p2 = O.qoy(p2, [5, 2], 'l'); say(p2.x[p2.s].join() === '3,3' && O.uclar(p2, true).length === 4, '«Pajar»: telefon yalnız bir dənədir'); p2 = O.qoy(p2, [3, 0], 'u'); say(p2.u[0].join() === '3,0', '«Pajar»: telefonun başına daş qoyulur');
M = pj([[[2, 2], [1, 1], [0, 0], [6, 4]], [[4, 2]], [[6, 6]], [[6, 5]]], p2); say(O.qosalar(M, 0).length === 3, '«Pajar»: üç qoşa birdən qoyula bilir'); const pis = (v) => !O.et(JSON.parse(JSON.stringify(M)), { d: [] }, 0, v);
say(pis([[[2, 2], 'l'], [[2, 2], 'l']]) && pis([[[2, 2], 'l'], [[6, 4], 'd']]) && pis([[[2, 2], 'r'], [[1, 1], 'r']]) && pis([[[2, 2], 'l'], null]) && pis([]) && pis([[]]), '«Pajar»: səhv birgə gediş qəbul edilmir');
say(O.et(M, { d: [] }, 0, O.qosalar(M, 0)) && M.l[0].el.length === 1 && M.son.l.length === 3 && M.z.x.length + M.z.u.length === 9 && M.nov !== 0, '«Pajar»: üç qoşa bir gedişdə');
M = pj([[[6, 4]], [[4, 4]], [[6, 6]], [[6, 1]]], duz([[5, 5], 'r'])); M.l[0].x = 70; M.nov = 3; const kec = O.oz(M); say(!!kec, '«Pajar»: daşı düşməyənin növbəsi keçir'); kec.et(); say(M.hal === 'son' && M.net.baliq && M.l.map((x) => x.x).join() === '80,8,12,7' && M.uduz.join() === '0' && M.qalib.join() === '3', '«Pajar»: bağlananda hər kəs öz qalanını yazır, həddə çatan uduzur');
// Bütöv oyunlar: Miray hamının yerinə oynayır, hər addımda qaydalar yoxlanır
const qutu = (y) => { const dik = y.b % 2, u = dik ? 0.5 : 1, v = dik ? 1 : 0.5; return [y.x - u, y.y - v, y.x + u, y.y + v]; };
const yazan = (f) => f === 'keci' || f === 'pajar', oyunlar = Object.keys(O.FORMA).flatMap((f) => (O.FORMA[f].say || [2, 3, 4]).flatMap((n) => (n === 4 ? [50, 75, 101, 200] : [undefined]).map((hed) => [f, n, hed])));
for (const [f, n, hed] of oyunlar) {
  let bal = 0, xalli = 0, en = 0, ev = null, cox = 0, tel = 0, qaldi = 0; const had = hed || O.FORMA[f].hed, qal = n === 4 ? 0 : O.FORMA[f].qal || 0, s = oyna('domino', f, n, hed && f !== 'pajar' ? 20 : 60, zer, (M, X, pis) => {
    if (M.hed !== had) pis('xal həddi səhvdir: ' + M.hed); if (M.net && M.net !== ev) { ev = M.net; bal += !!M.net.baliq; if (f === 'pajar' && M.net.s.some((c, k) => M.l[k].x < c)) pis('qalan yazılmayıb'); if (M.net.baliq && X.d.length !== qal) pis('bazarda ' + X.d.length + ' daş qalıb'); }
    if (X.d.length < qal || M.b !== X.d.length - qal) pis('bazardan artıq daş götürülüb'); if (M.son && M.son.n === 'kec') { qaldi++; if (X.d.length !== qal) pis('bazar bitməmiş növbə keçdi'); }
    const d = [...M.z.x, ...M.z.u, ...M.z.d, ...M.l.flatMap((x) => x.el), ...X.d].map((q) => [...q].sort().join('')); if (new Set(d).size !== d.length || (f !== 'bazarsiz' && d.length !== 28)) pis('daş itib');
    if (M.z.x.some((q, k) => k && M.z.x[k - 1][1] !== q[0])) pis('uclar uyğun deyil'); if (M.son && M.son.p) { xalli++; if (O.ucCemi(M.z) % 5 || M.son.p !== O.ucCemi(M.z)) pis('səhv xal'); }
    if (f === 'pajar') {
      if (M.z.x.length === 1 && M.z.x[0].join() !== '5,5') pis('5-5 başlamadı'); if (!M.z.x.length && !M.l[M.nov].el.some((q) => q.join() === '5,5')) pis('5-5 olmayan başlayır'); const a = M.son; cox += !!(a && a.l); tel += !!(a && a.tel !== undefined);
      if (a && a.n === 'qoy' && !a.l && a.t[0] !== a.t[1]) { const { x, u, d: d_ } = M.z, v = a.k === 'r' ? x[x.length - 1][0] : a.k === 'l' ? x[0][1] : (a.k === 'u' ? u : d_).slice(-1)[0][0]; if (!O.yerde(M.z, v) && !M.l[a.q].el.some((q) => q[0] === v && q[1] === v)) pis('bağlı rəqəmə qoyuldu'); }
      const ic = M.z.x.findIndex((q, k) => k && k < M.z.x.length - 1 && q[0] === q[1]); if ((ic < 0) !== (M.z.s < 0) || (M.z.s >= 0 && M.z.x[M.z.s][0] !== M.z.x[M.z.s][1])) pis('telefon səhvdir');
    }
    const q = O.yerler(M.z, f === 'telefon' || f === 'pajar', null).l.map(qutu); en = Math.max(en, ...q.flat().map(Math.abs)); for (let a = 0; a < q.length; a++) for (let b = a + 1; b < q.length; b++) if (Math.min(q[a][2], q[b][2]) - Math.max(q[a][0], q[b][0]) > 0.01 && Math.min(q[a][3], q[b][3]) - Math.max(q[a][1], q[b][1]) > 0.01) return pis('üst-üstə: ' + JSON.stringify(M.z));
    if (M.hal === 'son') { const x = M.l.map((r_) => r_.x); if (Math.max(...x) < had || !M.qalib.every((k) => x[k] === (yazan(f) ? Math.min(...x) : Math.max(...x))) || (f === 'pajar' && (!M.uduz.length || M.uduz.some((k) => x[k] < had || M.qalib.includes(k))))) pis('qalib səhvdir'); }
  }, false, hed);
  say(s.ok && (f !== 'telefon' || xalli > 40) && (f !== 'pajar' || (cox > 5 && tel > 60)) && (!qal || qaldi > 0), `${O.FORMA[f].ad}, ${n} nəfər, ${had} xal`, s.pis || `oyunda ${(s.raund / (hed && f !== 'pajar' ? 20 : 60) + 1).toFixed(1)} raund, balıq ${Math.round((100 * bal) / (s.raund + (hed && f !== 'pajar' ? 20 : 60)))}%, meydan ±${en}${f === 'pajar' ? `, birdən qoşa ${cox}` : ''}`);
}
process.exit(r);
