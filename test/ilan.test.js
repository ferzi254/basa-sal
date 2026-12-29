/* «İlan»: qaydalar və gecikən internet */
require('../js/ilan.js'); const I = globalThis.ILAN; let r = 0; const say = (ok, m, x = '') => { console.log(ok ? 'ok  ' : 'SƏHV', m, x); if (!ok) r = 1; };
const st = (a, b, y = []) => ({ n: 0, r: 1, i: [{ b: a, d: 0, x: 0, z: -1 }, { b, d: 2, x: 0, z: -1 }], y: [...y, [297, 0], [298, 0], [299, 0]].slice(0, 3), s: null, k: ['', ''] }), c = (s, u) => s * 15 + u;
const A = [c(10, 5), c(11, 5), c(12, 5)], B = [c(3, 9), c(2, 9), c(1, 9)];
let e = I.yeni(5); say(e.i[0].b.every((x, k) => I.geri(x) === e.i[1].b[k]) && e.y.length === 3, 'ilanlar öz tərəfindən, simmetrik başlayır');
e = I.addim(st(A, B, [[c(9, 5), 1]]), []); say(e.i[0].b.length === 4 && e.i[0].x === 1 && e.i[1].x === 0 && e.y.length === 3, 'yem yeyən böyüyür, xal alır, yeni yem çıxır');
e = I.addim(st(A, B), [2, 0]); say(e.i[0].d === 0 && e.i[1].d === 2, 'geriyə dönmək olmur');
e = I.addim(st([c(0, 5), c(1, 5), c(2, 5)], B), []); say(e.i[0].b[0] === c(19, 5) && e.s === null, 'kənardan çıxan qarşı tərəfdən girir');
e = I.addim(st([c(10, 5), c(10, 4), c(11, 4), c(11, 5), c(11, 6), c(10, 6), c(9, 6)], B), [1]); say(e.s === 1 && e.k[0] === 'oz', 'özünə dəyən uduzur');
e = I.addim(st([c(10, 5), c(11, 5), c(12, 5)], [c(9, 6), c(9, 5), c(9, 4), c(9, 3)]), [undefined, 1]); say(e.s === 1 && e.k[0] === 'reqib' && !e.k[1], 'rəqibin gövdəsinə dəyən uduzur');
e = I.addim(st(A, [c(8, 5), c(7, 5), c(6, 5)]), []); say(e.s === -1, 'baş-başa, xal bərabərdir: heç-heçə'); e = I.addim(st([c(10, 5), c(11, 5), c(12, 5)], [c(9, 5), c(8, 5), c(7, 5)]), []); say(e.s === -1, 'bir-birinin içindən keçmək olmur');
// Miray: heç vaxt geri dönmür, yem yığır. İki Miray bir-biri ilə oynayanda təxminən 600 oyundan birində dövrə vurub bitmir (adamla oynayanda belə hal yoxdur), ona görə 100 oyunda 2-yə qədər keçir
{ let pis = 0, yem = 0, uzun = 0; for (let j = 0; j < 100; j++) { let e = I.yeni(j * 7919 + 3); while (e.s === null && e.n < 4000) { const y = [0, 1].map((k) => I.agil(e, k)); y.forEach((d, k) => { if (![0, 1, 2, 3].includes(d) || d === (e.i[k].d + 2) % 4) pis++; }); e = I.addim(e, y); } if (e.s === null) uzun++; yem += e.i[0].x + e.i[1].x; } say(!pis && uzun <= 2 && yem > 600, 'Mirayın ilanı qaydaya uyğun gedir, yem yığır', `oyunda orta ${yem / 100} yem`); }
{ const H = I.hakim(1, 5, 0); let q = 0; for (let t = 0, son = -1; t < 400000 && !H.tik(t); t += 40) { const g = H.gor(t); if (g.s === null && g.n !== son) { son = g.n; const y = I.agil(g, 1); if (y !== g.i[1].d) { if (!H.donus(1, [[H.a[1] + 1, g.n + 1, y]], t)) q++; else if (H.gor(t + 0).n === g.n && I.addim(H.gor(t), H.g.filter((x) => x[1] === g.n + 1).reduce((d, x) => { d[x[0]] = x[2]; return d; }, [])).i[1].d !== y) q++; } } } say(!q && H.esas.n > 5, 'Mirayın dönüşü elə növbəti addımda olur', `${H.a[1]} dönüş`); }
// Joystik: barmağın yolu → seçilən yönlər
const cek = (yol, d = null) => { const k = { x: 0, y: 0, d }, l = []; let [x, y] = [0, 0]; for (const [u, v] of yol) { const n = Math.ceil(Math.hypot(u, v) / 3); for (let j = 0; j < n; j++) { x += u / n; y += v / n; I.cubuq(k, x, y); if (k.d !== null && k.d !== l.at(-1)) l.push(k.d); } } return l.join(''); };
say(cek([[40, 0]]) === '1' && cek([[-40, 0]]) === '3' && cek([[0, -40]]) === '0' && cek([[0, 40]]) === '2', 'joystik dörd tərəfi tanıyır');
say(cek([[6, 0], [-6, 0], [0, 6]]) === '', 'joystik: barmağın titrəməsi dönüş deyil'); say(cek([[150, 0], [0, -36], [-36, 0], [0, 36]]) === '1032', 'joystik: uzağa çəkəndən sonra da 36 piksellik hərəkət dönüşə bəs edir');
say(cek([[16, 0], [0, -16], [-16, 0], [0, 16], [16, 0]]) === '10321' && cek([[90, 0], [0, 16]]) === '12' && cek([[90, 0], [-22, 0]]) === '13', 'joystik: 16 piksellik qısa hərəkət dönüşə bəs edir, barmağı qaldırmaq lazım deyil');
say(cek([[30, 0], [-30, -30]]) === '10' && cek([[0, -30], [30, 30]]) === '01' && cek([[30, 0], [-12, -30], [-30, 6]]) === '103', 'joystik: başlığı sağdan yuxarıya çəpinə aparanda yalnız bir dönüş olur');
{ const k = { x: 0, y: 0, d: null }; I.cubuq(k, 40, 0); const y1 = k.d; for (let j = 0; j < 50; j++) I.cubuq(k, 40, 0); say(y1 === 1 && k.d === 1, 'joystik: başlıq bir tərəfdə durduqca yön qalır (dönüş itmir, təkrar yoxlanır)'); }
say(cek([[30, 4], [28, -5]]) === '1' && cek([[3, 30], [-4, 26]]) === '2', 'joystik: düz sürüşdürəndə barmağın yana əyilməsi yönü dəyişmir');
{ const k = { x: 0, y: 0, d: null }, l = new Set(); for (let j = 0; j < 200; j++) { I.cubuq(k, 20 + (j % 2 ? 1.5 : -1.5), -20 + (j % 3 ? 1.5 : -1.5)); l.add(k.d); } say(l.size === 1, 'joystik: çəpinə tutanda yön titrəmir'); }
// Gecikən internet: iki oyunçu, paketlər 60–450 ms gec, 10%-i itir, sırası pozulur. Heç bir dönüş itməməli, hamıda eyni nəticə olmalıdır
function oyna(toxum, gec, itki) {
  let z = toxum; const t_ = () => { z = (z * 16807) % 2147483647; return z / 2147483647; }, H = I.hakim(1, toxum, 0), P = [I.oyuncu(1, 0), I.oyuncu(1, 1)], yol = []; let don = 0, surus = 0, sonY = 0, sonD = 0, ferq = 0; const yaz = []; const at = (t, f, k) => { if (k === 0) f(t); else if (t_() > itki) yol.push([t + gec * (0.15 + t_() * 0.85), f]); };
  for (let t = 0; t < 240000; t += 20) {
    yol.filter((x) => x[0] <= t).forEach((x) => x[1](t)); for (let i = yol.length - 1; i >= 0; i--) if (yol[i][0] <= t) yol.splice(i, 1);
    const yolla = () => { const p = JSON.stringify(H.paket(t)); sonY = t; at(t, (q) => P[0].paket(JSON.parse(p), q), 0); at(t, (q) => P[1].paket(JSON.parse(p), q), 1); };
    const gonder = (k) => { const l = JSON.stringify(P[k].g); at(t, (q) => { H.donus(k, JSON.parse(l), q); }, k); };
    if (H.tik(t)) return { s: H.esas, don, H, yaz, n: H.esas.n };
    if (t - sonY >= 300 || H.g.length !== surus) { surus = H.g.length; yolla(); }
    for (const k of [0, 1]) { const v = P[k].gor(t); if (!v || v.st.s !== null || v.st.n < 0) continue; const me = v.st.i[k], o = v.st.i[1 - k]; // sadə ağıllı oyunçu: öz ekranında toqquşmayan yolu seçir
      if (P[k].n_ === v.st.n) continue; P[k].n_ = v.st.n; const bos = (y) => { let b = me.b[0], s = 0; const dolu = new Set([...me.b, ...o.b]); for (; s < 8; s++) { let S = Math.floor(b / 15), U = b % 15; if (y === 0) S--; else if (y === 1) U++; else if (y === 2) S++; else U--; b = ((S + 20) % 20) * 15 + ((U + 15) % 15); if (dolu.has(b)) break; } return s; };
      const l = [me.d, (me.d + 1) % 4, (me.d + 3) % 4].map((y) => [bos(y) + (y === me.d ? 0.5 : 0) + t_() * 1.5, y]).sort((a, b) => b[0] - a[0]); if (l[0][1] !== me.d && P[k].don(l[0][1], t)) { don++; yaz.push([k, P[k].g.at(-1)[0], P[k].g.at(-1)[1]]); gonder(k); } }
    if (t - sonD > 350) { sonD = t; for (const k of [0, 1]) if (P[k].g.length) gonder(k); }
  }
  return { s: H.esas, don, H, yaz, n: H.esas.n };
}
for (const [ad, gec, itki] of [['yaxşı', 80, 0], ['orta', 300, 0.05], ['pis', 600, 0.1]]) { let ox = [0, 0, 0], don = 0, qeb = 0, n = 0; for (let k = 1; k <= 30; k++) { const o = oyna(k * 7919, gec, itki); don += o.don; qeb += o.H.a[0] + o.H.a[1]; n += o.n; ox[o.s.s === null ? 2 : o.s.s < 0 ? 2 : o.s.s]++; } say(qeb >= don - 45, `${ad} internet (${gec} ms, itki ${itki * 100}%): dönüşlər itmir`, `${qeb}/${don}, uduş ${ox.join(':')}, orta ${Math.round(n / 30)} addım`); }
/* Joystik bir tərəfdə tutulanda eyni dönüş növbəyə təkrar düşmür: sonrakı dönüş gecikmir (oyunun öz döngüsü kimi: 40 ms-dən bir yön yoxlanır, sahib qəbul edir) */
{ let t = 1e6; const h = I.hakim(1, 12345, t), o = I.oyuncu(1, 0), yay = () => o.paket(JSON.parse(JSON.stringify(h.paket(t))), t), yon = () => o.gor(t).st.i[0].d; yay(); let d = null, son = 0, cox = 0;
  const get = (ms) => { for (let k = 0; k < ms / 40; k++) { t += 40; if (d !== null && o.don(d, t) && h.donus(0, o.g, t)) yay(); h.tik(t); cox = Math.max(cox, h.g.filter((x) => x[0] === 0).length); if (t - son > 300) { son = t; yay(); } } };
  get(3400); const iz = []; for (const y of [1, 0, 0, 3, 2, 1, 0]) { d = y; get(1200); iz.push(yon()); } d = 2; get(600); iz.push(yon()); d = 3; get(440); iz.push(yon());
  say(iz.join('') === '100321003' && cox <= 2, 'joystik tutulub saxlananda dönüşlər yığılmır, hər yeni dönüş ən çoxu iki addıma icra olunur', iz.join('') + ', növbədə ən çox ' + cox); }
process.exit(r);
