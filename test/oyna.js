/* Masa oyunlarının sınağı: otağın əmrləri və saatı ilə bütöv oyunlar, hər yerdə Miray. yoxla(M, X, pis) hər dəyişiklikdən sonra çağırılır */
const S = globalThis.MASA;
module.exports = function (oyun, f, n, sayi, zer, yoxla, insan, hed) { // hed: neçə xala qədər; insan: 1-ci oyunçu bot sayılmır, gedişini sınaq özü göndərir
  const pis = [], G = S.OYUN[oyun], P = (x) => { if (pis.length < 3) pis.push(x); }; let bitib = 0, raund = 0, addim = 0, uzun = 0; const udan = Array(n).fill(0);
  for (let j = 0; j < sayi; j++) {
    const oy = Array.from({ length: n }, (_, i) => ({ id: 'p' + i, ad: 'P' + i, on: true, xal: 0 })), R = { hal: 'lobbi', oy }, E = {}, e = (id, a, v) => S.emr(R, id, a, v, { sah: id === 'p0', on: oy }, zer); let t = 0;
    if (e('p1', oyun)) P('qonaq açdı'); e('p0', oyun); const qurus = { f, say: n, l: oy.map((o) => o.id), ...(hed ? { hed } : {}) }; if (e('p1', 'mqur', qurus) || !e('p0', 'mqur', qurus)) P('qurulmadı'); const botla = () => R.ms.l.forEach((x, i) => { x.bot = !insan || i > 0; }); botla(); yoxla(R.ms, R.mx, P);
    let a = 0; for (; a < 60000 && R.ms.hal !== 'son' && !pis.length; a++) {
      if (R.ms.hal === 'raund') { raund++; e('p0', 'mdavam'); yoxla(R.ms, R.mx, P); continue; }
      if (!G.oz || !G.oz(R.ms, R.mx, zer)) { const k = G.kim(R.ms); if (!k.length) { P('növbə yoxdur'); break; } for (let i = 0; i < n; i++) if (!k.includes(i) && (!G.sirasiz || !G.sirasiz(R.ms, i))) { const c = G.bot(R.ms, R.mx, i, zer); if (c != null && G.et(JSON.parse(JSON.stringify(R.ms)), JSON.parse(JSON.stringify(R.mx)), i, c, zer)) P('növbəsiz gediş'); } }
      if (insan && !(G.oz && G.oz(R.ms, R.mx, zer)) && G.kim(R.ms).includes(0)) { if (!e('p0', 'mg', G.bot(R.ms, R.mx, 0, zer))) { P('insanın gedişi rədd edildi'); break; } addim++; yoxla(R.ms, R.mx, P); continue; } const no = R.ms.n; S.tik(R, (t += 5000), E, zer); if (!S.tik(R, (t += 5000), E, zer) || R.ms.n === no) { P('dayandı: ' + JSON.stringify(R.ms).slice(0, 300)); break; } addim++; yoxla(R.ms, R.mx, P);
    }
    if (R.ms.hal === 'son') { bitib++; uzun = Math.max(uzun, a); R.ms.qalib.forEach((i) => udan[i]++); if (oy.some((o, i) => (o.xal === S.XAL) !== R.ms.qalib.includes(i))) P('xal səhv yazılıb'); if (j % 5 === 0 && (!e('p1', 'myeni') || R.ms.hal !== 'gedir')) P('yenidən başlamadı'); } if (pis.length) break;
  }
  return { ok: !pis.length && bitib === sayi, pis: pis.join(' | '), raund, addim: addim / sayi, uzun, udan };
};
