/* «Nərd»: uzun və qısa qaydalar, bütöv oyunlar */
require('../js/masa.js'); require('../js/nerd.js'); const oyna = require('./oyna.js'); const N = globalThis.NERD; let r = 0; const say = (ok, m, x = '') => { console.log(ok ? 'ok  ' : 'SƏHV', m, x); if (!ok) r = 1; };
let sad = 5; const zer = () => (sad = (sad * 16807) % 2147483647) / 2147483647, p = (o) => { const l = Array(26).fill(0); for (const k in o) l[k] = o[k]; return l; }, st = (f, a, b, x = {}) => ({ f, a: p(a), b: p(b), bs: 0, bh: 1, ...x }), g = (s, q) => N.qanuni(s, q).map(String).sort().join(' ');
say(N.yol(N.duzulus('qisa')) === 167 && N.yol(N.duzulus('uzun')) === 360, 'başlanğıc düzülüş');
say(g(st('uzun', { 24: 15 }, { 24: 15 }), [3, 5]) === '24,3 24,5', 'uzun: başdan götürmək olur'); say(g(st('uzun', { 24: 14, 21: 1 }, { 24: 15 }, { bs: 1 }), [5]) === '21,5', 'uzun: başdan ikinci daş götürülmür');
say(!g(st('uzun', { 18: 1, 24: 14 }, { 24: 15 }, { bs: 1 }), [6]), 'uzun: rəqibin daşı olan xanaya düşmək olmur');
say(g(st('uzun', { 20: 1, 18: 1, 17: 1, 16: 1, 15: 1, 14: 1, 24: 9 }, { 24: 15 }, { bs: 1 }), [1]).split(' ').includes('20,1') === false, 'uzun: 6 xanalıq divar qurmaq olmaz'); say(g(st('uzun', { 20: 1, 18: 1, 17: 1, 16: 1, 15: 1, 14: 1, 24: 9 }, { 24: 14, 1: 1 }, { bs: 1 }), [1]).split(' ').includes('20,1'), 'uzun: rəqibin daşı keçibsə, olar');
say(g(st('qisa', { 25: 1, 6: 5 }, { 6: 2, 5: 1, 13: 5 }), [6, 5]) === '25,5', 'qısa: əvvəl vurulan daş girir'); { const s = N.tetbiq(st('qisa', { 25: 1 }, { 5: 1 }), 25, 5); say(s.vur && s.b[25] === 1 && !s.b[5], 'qısa: tək daş vurulur'); }
say(g(st('qisa', { 25: 2, 6: 5 }, { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2 }), [6, 5]) === '', 'qısa: ev bağlıdırsa, gediş yoxdur');
say(g(st('qisa', { 6: 1, 3: 2 }, { 24: 1 }), [6, 5]) === '6,6 6,5'.split(' ').sort().join(' ') && g(st('qisa', { 5: 1, 3: 2 }, { 24: 1 }), [6]) === '5,6' && g(st('qisa', { 5: 1, 8: 1 }, { 24: 1 }), [6]) === '8,6', 'daş çıxarmaq: hamısı evdə olanda, ən uzaqdan', g(st('qisa', { 6: 1, 3: 2 }, { 24: 1 }), [6, 5]));
say(g(st('qisa', { 10: 1 }, { 23: 2, 16: 0, 18: 0, 24: 2, 20: 2, 22: 0 }), [3, 6]) === '10,6', 'yalnız bir zər oynanırsa, böyüyü', g(st('qisa', { 10: 1 }, { 23: 2, 24: 2, 20: 2 }), [3, 6]));
for (const f of ['uzun', 'qisa']) { let vur = 0, en = 0, mars = 0; const s = oyna('nerd', f, 2, 120, zer, (M, X, pis) => {
  M.p.forEach((a) => { if (a.reduce((c, n) => c + n, 0) !== 15 || a.some((n) => n < 0)) pis('daş itib'); }); for (let d = 1; d < 25; d++) if (M.p[0][d] && M.p[1][N.qarsi(f, d)]) pis('iki rəng bir xanada'); if (f === 'uzun' && (M.p[0][25] || M.p[1][25])) pis('uzun nərddə vuruldu');
  if (M.son && M.son.n === 'vur') vur++; if (M.z && M.hal === 'gedir') { const t = Date.now(); globalThis.MASA.OYUN.nerd.bot(M, X, M.nov, zer); en = Math.max(en, Date.now() - t); } if (M.hal === 'son') { mars += M.mars; if (M.p[M.qalib[0]][0] !== 15) pis('qalib səhvdir'); } });
  say(s.ok && (f === 'uzun' || vur > 100), f, s.pis || `orta ${s.addim.toFixed(0)} addım, qələbə ${s.udan.join(':')}, mars ${mars}, vurma ${vur}, Miray ən çox ${en} ms fikirləşir`); }
{ const a = Array(26).fill(0), b = Array(26).fill(0); a[24] = 14; a[22] = 1; b[24] = 15; const M = { f: 'uzun', hal: 'gedir', nov: 0, z: [3, 5], q: [3, 5], bs: 0, ilk: [false, false], p: [a, b], son: null, qalib: [] }, G = globalThis.MASA.OYUN.nerd, y = N.yollar(M, 0, 22);
  say([...y.keys()].sort((p, q) => p - q).join() === '14,17,19' && y.get(14).length === 2 && y.get(19).join() === '22,3', 'daş birbaşa son yerinə: bir zərlə və iki zərlə gedilən yerlər', JSON.stringify([...y]));
  const M2 = JSON.parse(JSON.stringify(M)); G.et(M2, {}, 0, [[22, 3], [22, 5]]); say(M2.p[0][19] === 1 && M2.q.join() === '5' && M2.nov === 0, 'ardıcıllığın səhv addımı edilmir, düz addımı qalır');
  say(G.et(M, {}, 0, y.get(14)) && M.p[0][14] === 1 && !M.p[0][22] && M.nov === 1 && !M.z && M.son.d === 22 && M.son.y === 14, 'iki zər bir gedişdə oynanır, növbə keçir'); }
process.exit(r);
