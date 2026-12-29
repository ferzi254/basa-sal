/* Masa oyunlarının ümumi hissəsi: «Domino», «Nərd», «Bura», «Durak», «Poker». Forma və oyunçu seçimi, boş yerlərdə Miray və dostları, növbə, xal, kartların şəkli.
   Hər oyun OYUN-a öz qaydasını yazır: basla, raund, et (gediş), kim (növbəsi olanlar), oz (öz-özünə baş verən), bot, ekran, bas (toxunuş), netice, sesi.
   R.ms hamıya göndərilir, R.mx (qarışdırılmış dəstə, bazar) yalnız otağı quran telefonda qalır */
(function (g) {
  const XAL = 3, OYUN = Object.create(null), BOT = ['Miray', 'Sona', 'Adəm', 'Nuray', 'Tuncay'];
  const qaris = (l, zer = Math.random) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(zer() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

  /* Kart bir ədəddir: işarə * 20 + dəyər (6-10, 11 valet, 12 dama, 13 kral, 14 tuz) */
  const deste = (alt) => { const l = []; for (let s = 0; s < 4; s++) for (let r = alt; r < 15; r++) l.push(s * 20 + r); return l; }, r_ = (c) => c % 20, s_ = (c) => Math.floor(c / 20);
  const vurur = (kz, h, v) => (s_(h) === s_(v) ? r_(v) > r_(h) : s_(v) === kz), duz = (kz) => (a, b) => (s_(a) === kz) - (s_(b) === kz) || s_(a) - s_(b) || r_(a) - r_(b);
  const ISARE = ['M12 2C9 6 3 9.500 3 14a4.500 4.500 0 0 0 7.800 3C10.600 19.500 9.800 21 8.500 22h7c-1.300-1-2.100-2.500-2.300-5A4.500 4.500 0 0 0 21 14c0-4.500-6-8-9-12z', 'M12 21.300l-1.400-1.300C5.400 15.400 2 12.300 2 8.500 2 5.400 4.400 3 7.500 3c1.700 0 3.400.8 4.500 2.100C13.100 3.800 14.800 3 16.500 3 19.600 3 22 5.400 22 8.500c0 3.800-3.400 6.900-8.600 11.500z', 'M12 1.500l8.500 10.500L12 22.500 3.500 12z', 'M12 2a4.500 4.500 0 0 0-3.900 6.750A4.500 4.500 0 1 0 10.800 16.200C10.600 19 9.800 21 8.500 22h7c-1.300-1-2.100-3-2.300-5.800a4.500 4.500 0 1 0 2.700-7.450A4.500 4.500 0 0 0 12 2z'];
  const HERF = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }, SOZ = { 11: 'valet', 12: 'dama', 13: 'kral', 14: 'tuz' }, IAD = ['pika', 'ürək', 'kərpic', 'xaç'], reng = (s) => (s === 1 || s === 2 ? '#d81f2a' : '#10292c');
  const kartAd = (c) => `${IAD[s_(c)]} ${SOZ[r_(c)] || r_(c)}`, isare = (s, sinif = 'isr') => `<svg class="${sinif}" viewBox="0 0 24 24" role="img" aria-label="${IAD[s]}"><path d="${ISARE[s]}" fill="${reng(s)}"/></svg>`;
  /* Dəstə: üstündə kozır, altında qalan kartlar. Dəstə bitəndə yalnız kozırın işarəsi qalır */
  const desteHtml = (kx, b) => `<div class="kdeste">${b ? `<div>${b > 1 ? kart(0, 'alt') : ''}${kart(kx)}</div>` : isare(s_(kx), 'isr boyuk')}<small>kozır${b ? `<br>dəstədə ${b}` : ''}</small></div>`;
  const kart = (c, sinif = '') => (c > 0 ? `<svg class="kk ${sinif}" viewBox="0 0 60 84" role="img" aria-label="${kartAd(c)}"><rect x=".75" y=".75" width="58.5" height="82.5" rx="8" fill="#fff" stroke="#9fb0b3" stroke-width="1.5"/><text x="${r_(c) === 10 ? 4 : 7}" y="25" font-size="24" font-weight="800" letter-spacing="${r_(c) === 10 ? -2.5 : 0}" fill="${reng(s_(c))}">${HERF[r_(c)] || r_(c)}</text><path transform="translate(6 29) scale(.72)" d="${ISARE[s_(c)]}" fill="${reng(s_(c))}"/><path transform="translate(19 41) scale(1.55)" d="${ISARE[s_(c)]}" fill="${reng(s_(c))}"/></svg>`
    : `<svg class="kk ${sinif}" viewBox="0 0 60 84" role="img" aria-label="Bağlı kart"><rect x=".75" y=".75" width="58.5" height="82.5" rx="8" fill="#fff" stroke="#9fb0b3" stroke-width="1.5"/><rect x="6" y="6" width="48" height="72" rx="5" fill="#b3283a"/><path d="M30 14l16 28-16 28-16-28z" fill="none" stroke="#ffd9a0" stroke-width="3"/><path d="M30 28l8 14-8 14-8-14z" fill="#ffc02e"/></svg>`);

  /* Formanın oyunçu sayları («Pajar» yalnız 4 nəfərlikdir) */
  const saylar = (G, f) => (G.FORMA && G.FORMA[f].say) || G.SAY;

  /* ---- Otağı quran telefon ---- */
  function deyisdi(R) { const M = R.ms; M.n++; if (M.hal === 'son' && !M.yz) { M.yz = true; M.qalib.forEach((i) => { const o = R.oy.find((y) => y.id === M.l[i].id); if (o) o.xal += XAL; }); } return true; }
  function qurulur(R, f, l, zer, hed) { R.msno = (R.msno || 0) + 1; R.mx = {}; R.ms = { oyun: R.ms.oyun, hal: 'gedir', no: R.msno, n: 0, f, nov: 0, qalib: [], l, ...(hed ? { hed } : {}) }; OYUN[R.ms.oyun].basla(R.ms, R.mx, zer); return deyisdi(R); }
  /* Əmrlər. true — vəziyyət dəyişib */
  function emr(R, id, a, v, { sah, on }, zer = Math.random) {
    if (OYUN[a]) { if (!sah || R.hal !== 'lobbi') return false; R.rejim = a; R.hal = 'masa'; R.faul = null; R.mx = null; R.ms = { oyun: a, hal: 'sec', no: R.msno || 0, n: 0 }; return true; }
    const M = R.ms; if (R.hal !== 'masa' || !M) return false; const G = OYUN[M.oyun], i = M.l ? M.l.findIndex((x) => x.id === id) : -1;
    if (a === 'mqur' && sah && M.hal === 'sec' && v && (!G.FORMA || G.FORMA[v.f]) && saylar(G, v.f).includes(v.say) && (v.hed === undefined || (G.HED && G.HED.includes(v.hed))) && Array.isArray(v.l) && v.l.length && v.l.length <= v.say && new Set(v.l).size === v.l.length) {
      const l = v.l.map((x) => on.find((o) => o.id === x)); if (!l.every(Boolean)) return false;
      return qurulur(R, G.FORMA ? v.f : '', [...l.map((o) => ({ id: o.id, ad: o.ad, x: 0 })), ...BOT.slice(0, v.say - l.length).map((ad, k) => ({ id: `miray${k}`, ad, bot: true, x: 0 }))], zer, G.HED && (v.hed || G.FORMA[v.f].hed));
    }
    if (a === 'msec' && sah && M.hal !== 'sec') { R.ms = { oyun: M.oyun, hal: 'sec', no: M.no, n: 0 }; R.mx = null; return true; }
    if (a === 'mdavam' && M.hal === 'raund' && (sah || i >= 0)) { G.raund(M, R.mx, zer); return deyisdi(R); }
    if (a === 'myeni' && M.hal === 'son' && (sah || i >= 0)) return qurulur(R, M.f, M.l.map((x) => ({ id: x.id, ad: x.ad, bot: x.bot, evez: x.evez, x: 0 })), zer, M.hed);
    if (a === 'mevez' && sah && M.l && M.l[v] && !M.l[v].bot && !on.some((o) => o.id === M.l[v].id)) { M.l[v].evez = true; return deyisdi(R); }
    if (a === 'mg' && M.hal === 'gedir' && i >= 0) return G.et(M, R.mx, i, v, zer) ? deyisdi(R) : false;
    return false;
  }
  /* 200 ms-dən bir: öz-özünə baş verənlər, sonra Mirayın gedişi (bir az fikirləşir). true — vəziyyət dəyişib */
  function tik(R, t, E, zer = Math.random) {
    const M = R.ms; if (R.hal !== 'masa' || !M || M.hal !== 'gedir') { E.ms = null; return false; } let d = false;
    M.l.forEach((x) => { if (x.evez && R.oy.some((o) => o.id === x.id && o.on)) { x.evez = false; d = true; } }); // yerinə oynanan qayıtdı
    const G = OYUN[M.oyun], oz = G.oz && G.oz(M, R.mx, zer), i = oz ? -1 : G.kim(M).find((k) => M.l[k].bot || M.l[k].evez); if (i === undefined) { E.ms = null; return d; }
    const k = `${M.no}/${M.n}/${oz ? oz.k : i}`; if (!E.ms || E.ms.k !== k) { E.ms = { k, t: t + (oz ? oz.ms : 900 + zer() * 1100) }; return d; } if (t < E.ms.t) return d; E.ms = null;
    if (oz) oz.et(); else { const y = G.bot(M, R.mx, i, zer); if (y == null || !G.et(M, R.mx, i, y, zer)) { E.ms = { k, t: t + 4000 }; return d; } } return deyisdi(R);
  }

  /* ---- Ekran ---- */
  function qur(d) {
    const { $, h, SES } = d, L = { no: -1, s: null }, secim = {}; let gozle = 0;
    const alt = () => d.menyu();
    const yenile = () => { const D = d.D(); if (D && D.hal === 'masa' && $('#osehne')) d.deyis($('#osehne'), ekran(D)); };
    const yolla = (a, v) => { if (Date.now() - gozle < 1500) return; gozle = Date.now(); L.s = null; SES.oyat(); d.et(a, v); };
    const varmi = (D, x) => x.bot || D.oy.some((o) => o.id === x.id && o.on);
    function U(D) {
      const M = D.ms, i = M.l ? M.l.findIndex((x) => x.id === d.men) : -1;
      return { h, i, L, kart, bildir: d.bildir, yenile, et: (v) => yolla('mg', v), ad: (k) => h(M.l[k].ad), ozad: (k) => (k === i ? 'Sən' : h(M.l[k].ad)),
        /* Əldəki kartlar: sığmayanda bir-birinin üstünə düşür, 9-dan çox olanda iki sıra olur */
        el: (l, { sec = [], olar = null } = {}) => { const s = l.length > 9 ? Math.ceil(l.length / 2) : l.length, c = (x) => `<button data-act="o-m" data-v="${x}" class="${sec.includes(x) ? 'secili' : ''} ${olar && olar(x) ? 'olar' : ''}" aria-pressed="${sec.includes(x)}" ${olar && !olar(x) ? 'aria-disabled="true"' : ''}>${kart(x)}</button>`, sira = (y) => (y.length ? `<div class="mel" style="grid-template-columns:${y.length > 1 ? `repeat(${y.length - 1}, minmax(0, 68px)) ` : ''}62px">${y.map(c).join('')}</div>` : ''); return sira(l.slice(0, s)) + sira(l.slice(s)); } };
    }
    function secimEkran(D) {
      const M = D.ms, G = OYUN[M.oyun]; if (!d.sahib()) return `<div class="gemiler"><h1>${G.ad}</h1><p class="qayda">Otaq sahibi oyunu qurur…</p>${alt()}</div>`;
      const on = D.oy.filter((o) => o.on), q = secim[M.oyun] = secim[M.oyun] || { f: G.FORMA ? Object.keys(G.FORMA)[0] : '', say: G.SAY.includes(on.length) ? on.length : on.length < G.SAY[0] ? G.SAY[0] : G.SAY[G.SAY.length - 1], l: [], yox: [], hed: {} }, SAY = saylar(G, q.f), say = SAY.includes(q.say) ? q.say : SAY[SAY.length - 1], hed = G.HED && (q.hed[q.f] || G.FORMA[q.f].hed);
      q.l = q.l.filter((x) => on.some((o) => o.id === x)); on.forEach((o) => { if (q.l.length < say && !q.l.includes(o.id) && !q.yox.includes(o.id)) q.l.push(o.id); }); q.l = q.l.slice(0, say); const bos = say - q.l.length, b = BOT.slice(0, bos);
      return `<div class="gemiler msecim"><h1>${G.ad}</h1>${G.FORMA ? `<div class="mforma" role="group" aria-label="Oyunun forması">${Object.entries(G.FORMA).map(([k, f]) => `<button data-act="o-mforma" data-v="${k}" aria-pressed="${k === q.f}"><b>${f.ad}</b><small>${f.iz}</small></button>`).join('')}</div>` : `<p class="qayda mqayda">${G.qayda}</p>`}
        ${G.HED ? `<div class="msay" role="group" aria-label="Neçə xala qədər">${G.HED.map((n) => `<button data-act="o-mhed" data-v="${n}" aria-pressed="${n === hed}">${n}<small>xal</small></button>`).join('')}</div>` : ''}
        ${SAY.length > 1 ? `<div class="msay" role="group" aria-label="Neçə nəfər">${SAY.map((n) => `<button data-act="o-msay" data-v="${n}" aria-pressed="${n === say}">${n}${SAY.length < 4 ? ' nəfər' : ''}</button>`).join('')}</div>` : ''}
        ${on.length > say || q.yox.length ? `<p class="qayda">Kim oynayır?</p><div class="gkim">${on.map((o) => `<button class="d ikinci" data-act="o-mkim" data-v="${h(o.id)}" aria-pressed="${q.l.includes(o.id)}">${h(o.ad)}</button>`).join('')}</div>` : ''}
        ${bos ? `<p class="qayda">Boş yer${bos > 1 ? 'lər' : ''}də ${b.length > 1 ? `${b.slice(0, -1).join(', ')} və ${b[b.length - 1]}` : b[0]} oynayacaq.</p>` : ''}<button class="d esas" data-act="o-mbasla" ${q.l.length ? '' : 'disabled'}>Başla</button>${alt()}</div>`;
    }
    function ekran(D) {
      const M = D.ms, G = OYUN[M.oyun]; if (M.hal === 'sec') return secimEkran(D); if (L.no !== M.no) { L.no = M.no; L.s = null; } const u = U(D), sah = d.sahib(), kim = M.hal === 'gedir' ? G.kim(M) : [], yox = kim.find((k) => !M.l[k].evez && !varmi(D, M.l[k]));
      if (M.hal !== 'gedir') {
        const n = G.netice(M, u.i, u), bit = M.hal === 'son';
        return `<div class="gemiler mson"><h1>${n.bas}</h1>${n.iz ? `<p class="qayda" role="status">${n.iz}</p>` : ''}${n.ic || ''}${u.i >= 0 || sah ? `<button class="d esas" data-act="o-et" data-v="${bit ? 'myeni' : 'mdavam'}">${bit ? 'Yenidən oyna' : G.davam || 'Növbəti raund'}</button>` : ''}${sah ? `<button class="d ikinci" data-act="o-et" data-v="msec">${G.FORMA ? 'Forma və oyunçuları dəyiş' : 'Oyunçuları dəyiş'}</button>` : ''}${bit ? `<div class="oxal">${d.xallar()}</div>` : ''}${alt()}</div>`;
      }
      const e = G.ekran(M, u.i, u), st = yox === undefined ? e.xeber : `${u.ad(yox)} otaqda deyil.`;
      return `<div class="masa m-${M.oyun}"><p class="mxeber" role="status">${st}</p>
        <div class="moyuncu say${M.l.length}">${M.l.map((x, k) => `<span class="${kim.includes(k) ? 'nov' : ''} ${e.sonuk && e.sonuk(k) ? 'sonuk' : ''}"><b>${u.ozad(k)}</b><small>${e.kicik(x, k)}</small>${e.xal ? `<i>${e.xal(x, k)}</i>` : ''}</span>`).join('')}</div>
        <div class="mmeydan">${e.meydan}</div>${yox !== undefined && sah ? `<button class="d ikinci" data-act="o-mevez" data-v="${yox}">Yerinə Miray oynasın</button>` : ''}${e.el || ''}<div class="malt">${e.alt || ''}${alt()}</div></div>`;
    }
    function geldi(evvel, D) {
      const M = D.ms, e = evvel && evvel.hal === 'masa' && evvel.ms && evvel.ms.no === M.no && evvel.ms.l ? evvel.ms : null; if (!e || e.n !== M.n) gozle = 0; if (!M.l || (e && e.n === M.n)) return; const G = OYUN[M.oyun], i = M.l.findIndex((x) => x.id === d.men);
      if (e && e.hal === 'gedir' && M.hal !== 'gedir') { L.s = null; setTimeout(() => SES.cal(M.hal === 'son' ? (i < 0 || M.qalib.includes(i) ? 'qalib' : 'bitdi') : 'tapdi'), 300); return; }
      if (e && G.sesi) { const s = G.sesi(e, M, i); if (s) SES.cal(s); } if (M.hal === 'gedir' && G.kim(M).includes(i) && !(e && e.hal === 'gedir' && G.kim(e).includes(i))) SES.titre([60, 50, 60]);
    }
    const secSay = () => { const o = d.D().ms.oyun, q = secim[o], l = saylar(OYUN[o], q.f); return l.includes(q.say) ? q.say : l[l.length - 1]; };
    const act = {
      'o-mforma': (v) => { secim[d.D().ms.oyun].f = v; yenile(); }, 'o-msay': (v) => { const q = secim[d.D().ms.oyun]; q.say = +v; q.yox = []; yenile(); }, 'o-mhed': (v) => { const q = secim[d.D().ms.oyun]; q.hed[q.f] = +v; yenile(); }, 'o-mevez': (v) => d.et('mevez', +v),
      'o-mkim': (v) => { const q = secim[d.D().ms.oyun]; if (q.l.includes(v)) { q.l = q.l.filter((x) => x !== v); q.yox.push(v); } else { q.yox = q.yox.filter((x) => x !== v); if (q.l.length >= secSay()) q.yox.push(q.l.pop()); q.l.push(v); } yenile(); },
      'o-mbasla': () => { const o = d.D().ms.oyun, q = secim[o], G = OYUN[o]; yolla('mqur', { f: q.f, say: secSay(), l: q.l, ...(G.HED ? { hed: q.hed[q.f] || G.FORMA[q.f].hed } : {}) }); },
      'o-m': (v) => { const D = d.D(), M = D && D.ms; if (!M || M.hal !== 'gedir') return; const u = U(D); if (u.i >= 0) OYUN[M.oyun].bas(v, M, u.i, u); }
    };
    return { yenile, geldi, act };
  }
  g.MASA = { XAL, OYUN, ISARE, BOT, qaris, deste, r: r_, s: s_, vurur, duz, kart, kartAd, desteHtml, emr, tik, qur };
})(typeof window !== 'undefined' ? window : globalThis);
