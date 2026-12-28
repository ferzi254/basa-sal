/* «Nərd»: 2 nəfər, uzun və qısa forma. Yerlər hər oyunçunun öz yoluna görə sayılır: 24 — ən uzaq, 1-6 — evi, 0 — çıxarılıb, 25 — vurulub (qısa nərd) */
(function (g) {
  const { XAL } = g.MASA, FORMA = {
    uzun: { ad: 'Uzun nərd', iz: 'Bütün daşlar başda düzülür, vurmaq yoxdur. Başdan bir gedişdə bir daş götürülür.' },
    qisa: { ad: 'Qısa nərd', iz: 'Tək qalan daşı vurmaq olur. Vurulan daş oyuna yenidən girir.' }
  };
  const duzulus = (f) => { const p = Array(26).fill(0); if (f === 'uzun') p[24] = 15; else { p[24] = 2; p[13] = 5; p[8] = 3; p[6] = 5; } return p; };
  const qarsi = (f, d) => (f === 'uzun' ? (d > 12 ? d - 12 : d + 12) : 25 - d); // mənim d yerim rəqibin yolunda neçədir
  const evde = (a) => { for (let d = 7; d < 26; d++) if (a[d]) return false; return true; }, cixar = (q, k) => { const l = q.slice(); l.splice(l.indexOf(k), 1); return l; };
  /* st: { f, a — mənim daşlarım, b — rəqibin, bs — bu gedişdə başdan götürülən, bh — nə qədər olar } */
  function tetbiq(st, d, k) {
    const a = st.a.slice(), y = Math.max(0, d - k); let b = st.b, vur = false; a[d]--; a[y]++;
    if (y && st.f === 'qisa') { const q = qarsi(st.f, y); if (b[q] === 1) { b = b.slice(); b[q] = 0; b[25]++; vur = true; } } return { ...st, a, b, bs: st.bs + (d === 24), vur };
  }
  /* Uzun nərddə rəqibin yolunu dalbadal 6 xana ilə bağlamaq olmaz, əgər onun heç bir daşı bu divarı keçməyibsə */
  function baglayir(st, d, k) {
    const a = st.a.slice(); a[d]--; a[d - k]++; const q = qarsi('uzun', d - k), dolu = (x) => x > 0 && x < 25 && a[qarsi('uzun', x)] > 0; let x = q, y = q; while (dolu(x - 1)) x--; while (dolu(y + 1)) y++;
    if (y - x < 5) return false; for (let i = 0; i < x; i++) if (st.b[i]) return false; return true;
  }
  function birZer(st, k) { // bir zərlə hansı daşları tərpətmək olar
    const { f, a, b } = st, l = [], uzun = f === 'uzun';
    for (let d = a[25] ? 25 : 24; d > (a[25] ? 24 : 0); d--) {
      if (!a[d]) continue; const y = d - k;
      if (y <= 0) { if (!evde(a)) continue; if (y < 0) { let uzaq = false; for (let x = d + 1; x < 7; x++) if (a[x]) uzaq = true; if (uzaq) continue; } l.push(d); continue; }
      const n = b[qarsi(f, y)]; if (uzun ? n || (d === 24 && st.bs >= st.bh) || baglayir(st, d, k) : n > 1) continue; l.push(d);
    }
    return l;
  }
  /* Ən çox neçə zər oynamaq olur */
  function derin(st, q, yad) {
    if (!q.length) return 0; const ac = `${st.a.join()}|${st.b[25]}|${q.join()}|${st.bs}`; if (yad.has(ac)) return yad.get(ac); let en = 0;
    for (const k of new Set(q)) { const r = cixar(q, k); for (const d of birZer(st, k)) { en = Math.max(en, 1 + derin(tetbiq(st, d, k), r, yad)); if (en === q.length) break; } if (en === q.length) break; }
    yad.set(ac, en); return en;
  }
  /* Qanuni gedişlər: iki zərin ikisi də oynana bilirsə, ikisi də oynanmalıdır; yalnız biri olursa, böyüyü */
  function qanuni(st, q, yad = new Map()) {
    const en = derin(st, q, yad); if (!en) return []; let l = []; for (const k of new Set(q)) { const r = cixar(q, k); for (const d of birZer(st, k)) if (1 + derin(tetbiq(st, d, k), r, yad) === en) l.push([d, k]); }
    if (en === 1 && q.length === 2 && q[0] !== q[1]) { const m = Math.max(...l.map((x) => x[1])); l = l.filter((x) => x[1] === m); } return l;
  }
  const hal = (M, i) => ({ f: M.f, a: M.p[i], b: M.p[1 - i], bs: M.bs, bh: M.ilk[i] && M.z && M.z[0] === M.z[1] && [3, 4, 6].includes(M.z[0]) ? 2 : 1 });
  const gedisler = (M, i) => (M.nov === i && M.z ? qanuni(hal(M, i), M.q) : []);

  function basla(M, X, zer) { M.p = [duzulus(M.f), duzulus(M.f)]; M.ilk = [true, true]; M.nov = Math.floor(zer() * 2); M.z = M.son = null; M.q = []; M.bs = 0; M.mars = false; }
  function kec(M) { M.ilk[M.nov] = false; M.nov = 1 - M.nov; M.z = null; M.q = []; M.bs = 0; }
  /* Gediş: 'at' (zər atmaq) və ya [yer, zər] */
  function et(M, X, i, v, zer) {
    if (i !== M.nov) return false;
    if (v === 'at') { if (M.z) return false; const z = () => 1 + Math.floor(zer() * 6); M.z = [z(), z()]; M.q = M.z[0] === M.z[1] ? Array(4).fill(M.z[0]) : M.z.slice(); M.son = { q: i, n: 'at' }; return true; }
    if (!Array.isArray(v) || !gedisler(M, i).some(([d, k]) => d === v[0] && k === v[1])) return false; const s = tetbiq(hal(M, i), v[0], v[1]);
    M.p[i] = s.a; M.p[1 - i] = s.b; M.bs = s.bs; M.q = cixar(M.q, v[1]); M.son = { q: i, n: s.vur ? 'vur' : 'get', d: v[0], y: Math.max(0, v[0] - v[1]) };
    if (s.a[0] === 15) { M.hal = 'son'; M.qalib = [i]; M.mars = !s.b[0]; } else if (!M.q.length) kec(M); return true;
  }
  const oz = (M) => (M.z && !gedisler(M, M.nov).length ? { k: 'kec', ms: 1900, et: () => { M.son = { q: M.nov, n: 'yox', z: M.z }; kec(M); } } : null);

  /* Miray: növbənin bütün mümkün sonlarını qiymətləndirir */
  const yol = (a) => a.reduce((c, n, d) => c + n * d, 0);
  function qiymet({ f, a, b }) {
    let s = a[0] * 3 - yol(a), sira = 0;
    if (f === 'uzun') { for (let d = 24; d; d--) { if (a[d]) { sira++; s += (d > 6 ? 1.6 : 0.4) + (sira > 2 ? 0.8 : 0); if (a[d] > 3 && d > 6) s -= (a[d] - 3) * 0.7; } else sira = 0; } return s - a[24] * 0.9; }
    s += yol(b) + b[25] * 9 - a[25] * 9; const temas = b.some((n, x) => n && x && a.some((m, d) => m && d && 25 - d < x));
    for (let d = 1; d < 25; d++) { if (a[d] >= 2) { sira++; s += temas ? (d < 8 ? 2.6 : 1) + (sira > 2 ? 1.2 : 0) : 0; if (a[d] > 4) s -= (a[d] - 4) * 0.8; } else { sira = 0; if (a[d] === 1 && temas) { let r = 0; for (let x = 1; x < 13; x++) if (b[Math.min(25, 25 - d + x)] && 25 - d + x < 26) r += x < 7 ? 0.32 : 0.08; s -= Math.min(0.9, r) * (25 - d + 5); } } }
    return s;
  }
  function bot(M, X, i, zer = Math.random) {
    if (!M.z) return 'at'; let en = -Infinity, sec = null; const gor = new Set(), yad = new Map();
    const gez = (st, q, ilk) => { const l = q.length ? qanuni(st, q, yad) : []; if (!l.length) { const b = qiymet(st) + zer() * 1.5; if (b > en) { en = b; sec = ilk; } return; }
      for (const [d, k] of l) { const y = tetbiq(st, d, k), r = cixar(q, k), ac = `${y.a.join()}|${y.b.join()}|${r.join()}`; if (gor.has(ac)) continue; gor.add(ac); gez(y, r, ilk || [d, k]); } };
    gez(hal(M, i), M.q, null); return sec;
  }

  /* ---- Ekran: hər kəs öz evini aşağıda sağda görür ---- */
  const EN = 380, HUN = 440, X_ = (d) => { const s = d < 13 ? 12 - d : d - 13; return 10 + s * 28 + 14 + (s > 5 ? 24 : 0); }, ust = (d) => d > 12;
  const NOQTE = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  const zerSvg = (n, x, y, sonuk) => `<g transform="translate(${x} ${y})" ${sonuk ? 'opacity=".35"' : ''}><rect x="-17" y="-17" width="34" height="34" rx="7" fill="#fff" stroke="#2b2114"/>${NOQTE[n].map(([a, b]) => `<circle cx="${a * 9}" cy="${b * 9}" r="3.6" fill="${n === 1 ? '#d81f2a' : '#10292c'}"/>`).join('')}</g>`;
  const RENG = [['#fff6e0', '#c9b68c'], ['#3b1f16', '#8a5a45']];
  function yigin(n, d, k, sec, son, olar) { // bir xanadakı daşlar
    const x = X_(d), ar = n > 6 ? 134 / (n - 1) : 27; let s = ''; for (let j = 0; j < n; j++) { const y = ust(d) ? 24 + j * ar : HUN - 24 - j * ar, uc = j === n - 1; s += `<circle cx="${x}" cy="${y}" r="13" fill="${RENG[k][0]}" stroke="${uc && (sec || olar) ? '#ffc02e' : uc && son ? '#4fd8ff' : RENG[k][1]}" stroke-width="${uc && sec ? 6 : uc && (olar || son) ? 3.5 : 2}"/>`; if (uc && n > 5) s += `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${k ? '#fff' : '#3b1f16'}">${n}</text>`; } return s;
  }
  function lovha(M, men, l, sec) {
    const a = M.p[men], b = M.p[1 - men], hed = new Map(l.filter(([d]) => d === sec).map(([d, k]) => [Math.max(0, d - k), k])), qay = new Set(l.map(([d]) => d)), s = M.son; let o = '';
    for (let d = 1; d < 25; d++) {
      const x = X_(d), u = ust(d), q = qarsi(M.f, d), n = a[d] || b[q], k = a[d] ? men : 1 - men, y0 = u ? 6 : HUN - 6, y1 = u ? 186 : HUN - 186, son = s && s.y && (s.q === men ? s.y === d : s.y === q);
      o += `<path d="M${x - 13} ${y0}h26L${x} ${y1}z" fill="${(d + (u ? 1 : 0)) % 2 ? '#b8763e' : '#f0d3a0'}"/>${n ? yigin(n, d, k, a[d] && d === sec, son, a[d] && qay.has(d) && !sec) : ''}`;
      if (hed.has(d)) o += `<circle class="nhedef" cx="${x}" cy="${n ? (u ? 24 + Math.min(n, 6) * 27 : HUN - 24 - Math.min(n, 6) * 27) : u ? 24 : HUN - 24}" r="12"/>`;
      o += `<rect data-act="o-m" data-v="${d}" x="${x - 14}" y="${u ? 0 : HUN / 2}" width="28" height="${HUN / 2}" fill="transparent" ${hed.has(d) || (a[d] && qay.has(d)) ? 'role="button"' : ''} aria-label="${d}-ci xana${n ? `, ${n} daş` : ''}"/>`;
    }
    [[a[25], men, HUN / 2 + 34], [b[25], 1 - men, HUN / 2 - 34]].forEach(([n, k, y]) => { if (n) o += `<circle cx="${EN / 2}" cy="${y}" r="11.5" fill="${RENG[k][0]}" stroke="${k === men && sec === 25 ? '#ffc02e' : RENG[k][1]}" stroke-width="3"/><text x="${EN / 2}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${k ? '#fff' : '#3b1f16'}">${n}</text>`; });
    const z = M.z || (s && s.z), q = M.q.slice(); if (z) { const l2 = z[0] === z[1] ? Array(4).fill(z[0]) : z, bas = M.nov === men ? 280 : 100; l2.forEach((n, j) => { const ix = q.indexOf(n), var_ = ix >= 0; if (var_) q.splice(ix, 1); o += zerSvg(n, bas + (j - (l2.length - 1) / 2) * 40, HUN / 2, !var_); }); }
    return `<div class="nlovha"><svg viewBox="0 0 ${EN} ${HUN}" role="group" aria-label="Nərd taxtası"><rect width="${EN}" height="${HUN}" rx="12" fill="#6b3a1e"/><rect x="8" y="5" width="172" height="${HUN - 10}" fill="#d9a866"/><rect x="${EN - 180}" y="5" width="172" height="${HUN - 10}" fill="#d9a866"/>${o}</svg></div>`;
  }
  function ekran(M, i, U) {
    const men = i < 0 ? 0 : i, l = gedisler(M, i), nov = M.nov === i, s = M.son, qay = [...new Set(l.map(([d]) => d))]; if (!qay.includes(U.L.s)) U.L.s = qay.length === 1 ? qay[0] : null; const sec = U.L.s, off = l.some(([d, k]) => d === sec && d - k <= 0);
    const ne = s && s.n === 'vur' ? (s.q === i ? 'Vurdun!' : 'Daş vuruldu!') : s && s.n === 'yox' ? `${s.q === i ? 'Gedişin olmadı' : `${U.ad(s.q)} gedə bilmədi`}.` : '';
    return { xeber: `${ne ? `<b>${ne}</b> ` : ''}${!nov ? `${U.ad(M.nov)} ${M.z ? 'gedir' : 'zər atır'}…` : !M.z ? 'Sənin növbən: zər at.' : !l.length ? 'Gediş yoxdur, növbə keçir…' : sec === 25 ? 'Vurulan daşını oyuna sal.' : sec ? 'Hara? Yanan yerə toxun.' : 'Daşını seç.'}`,
      kicik: (x, k) => `çıxıb ${M.p[k][0]}/15`, xal: (x, k) => `<svg viewBox="-15 -15 30 30" width="22" height="22" aria-hidden="true"><circle r="12" fill="${RENG[k][0]}" stroke="${RENG[k][1]}" stroke-width="3"/></svg>`, meydan: lovha(M, men, l, sec),
      alt: nov && !M.z ? '<button class="d esas" data-act="o-m" data-v="at">Zər at</button>' : off ? '<button class="d esas" data-act="o-m" data-v="0">Daşı çıxar</button>' : `<p>${FORMA[M.f].ad}, qalan yol: ${yol(M.p[men])}</p>` };
  }
  function bas(v, M, i, U) {
    if (v === 'at') return U.et('at'); if (M.nov !== i) return U.bildir('İndi növbə səndə deyil.'); if (!M.z) return U.bildir('Əvvəl zər at.'); v = +v; const l = gedisler(M, i), sec = U.L.s;
    const h = l.filter(([d, k]) => d === sec && Math.max(0, d - k) === v).sort((x, y) => x[1] - y[1])[0]; if (h) return U.et(h); if (l.some(([d]) => d === v)) { U.L.s = sec === v ? null : v; return U.yenile(); } if (M.p[i][v]) U.bildir(v === 24 && M.f === 'uzun' && M.bs ? 'Başdan bu gedişdə daha götürmək olmaz.' : 'Bu daş gedə bilmir.');
  }
  const netice = (M, i, U) => { const q = M.qalib[0], u = 1 - q; return { bas: q === i ? `${M.mars ? 'Mars! ' : ''}Uddun! +${XAL}` : `${U.ad(q)} ${M.mars ? 'mars etdi' : 'uddu'}!`, iz: `${U.ozad(u)}: ${M.p[u][0]} daş çıxarılıb, ${15 - M.p[u][0]} daş qalıb.` }; };
  const sesi = (e, M) => (!M.son ? '' : M.son.n === 'at' ? 'zer' : M.son.n === 'vur' ? 'deydi' : M.son.n === 'yox' ? 'kec' : 'das');
  g.MASA.OYUN.nerd = { ad: 'Nərd', iz: 'Uzun və qısa nərd, 2 nəfərlik', FORMA, SAY: [2], basla, et, kim: (M) => [M.nov], oz, bot, ekran, bas, netice, sesi };
  g.NERD = { duzulus, qarsi, qanuni, birZer, tetbiq, baglayir, gedisler, yol };
})(typeof window !== 'undefined' ? window : globalThis);
