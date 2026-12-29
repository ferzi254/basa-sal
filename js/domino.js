/* «Domino»: 2-4 nəfər, beş forma. Seçim, növbə və xal js/masa.js-dədir */
(function (g) {
  const { XAL, qaris } = g.MASA, EL = 7, EN = 7; // əldəki daş, sıranın mərkəzdən uzunluğu (yarım daşla)
  const FORMA = {
    bazar: { ad: 'Bazarlı', hed: 101, qal: 2, iz: 'Daşın düşmürsə, bazardan götürürsən, son 2 daş bazarda qalır. Xalı birinci yığan udur.' },
    bazarsiz: { ad: 'Bazarsız', hed: 101, iz: 'Bazar yoxdur: daşın düşmürsə, növbən keçir. Xalı birinci yığan udur.' },
    keci: { ad: 'Keçi', hed: 101, iz: 'Əlində qalan daşlar sənə yazılır. Xalı birinci yığan «keçi» olur və uduzur.' },
    telefon: { ad: 'Telefon', hed: 200, qal: 1, iz: 'Ucların cəmi 5-ə bölünəndə o qədər xal alırsan. İlk qoşa dörd tərəfə açılır, bazarda 1 daş qalır.' },
    pajar: { ad: 'Pajar', hed: 75, say: [4], iz: '4 nəfərlik, 5-5 başlayır. Rəqəm qoşası yerə qoyulanda açılır. Xalı birinci yığan uduzur.' }
  };
  const dord = (M) => M.f === 'telefon' || M.f === 'pajar', yazan = (M) => M.f === 'keci' || M.f === 'pajar', hedi = (M) => M.hed || FORMA[M.f].hed; // dörd uclu formalar; qalan daşın sahibinə yazıldığı formalar
  const hamisi = () => { const l = []; for (let a = 0; a < 7; a++) for (let b = a; b < 7; b++) l.push([a, b]); return l; };
  const eyni = (a, b) => !!a && !!b && a[0] === b[0] && a[1] === b[1], cemi = (el) => el.reduce((c, t) => c + t[0] + t[1], 0);

  /* Düzülüş z: x — əsas sıra soldan sağa [sol, sağ], o — ilk daşın yeri, s — dörd tərəfə açılan qoşanın yeri (-1 yoxdur), u və d — həmin qoşadan yuxarı və aşağı [iç, çöl].
     «Telefon»da bu, ilk qoyulan qoşadır, «Pajar»da (p) isə iki tərəfinə də birinci daş qoyulan qoşa */
  const bos = (p) => ({ x: [], o: 0, s: -1, u: [], d: [], ...(p ? { p: 1 } : {}) });
  function uclar(z, tel) {
    const n = z.x.length; if (!n) return [{ k: 'r', v: -1 }]; const A = z.x[0], B = z.x[n - 1], l = [{ k: 'l', v: A[0], q: A[0] === A[1] }, { k: 'r', v: B[1], q: B[0] === B[1] }];
    if (tel && z.s > 0 && z.s < n - 1) for (const k of ['u', 'd']) { const e = z[k][z[k].length - 1]; l.push(e ? { k, v: e[1], q: e[0] === e[1] } : { k, v: z.x[z.s][0], bos: true }); }
    return l;
  }
  /* Açıq ucların cəmi: qoşa daş uçdadırsa, iki tərəfi də sayılır */
  const ucCemi = (z) => (z.x.length === 1 ? z.x[0][0] + z.x[0][1] : uclar(z, true).reduce((c, e) => c + (e.bos ? 0 : e.q ? 2 * e.v : e.v), 0));
  /* Daş hansı uclara düşür. İki uc eynidirsə, «Telefon»dan başqa fərqi yoxdur, qısa tərəf seçilir */
  function dusen(z, tel, t) {
    const l = uclar(z, tel).filter((e) => e.v < 0 || t.includes(e.v)); if (!tel && l.length === 2 && l[0].v === l[1].v) return [z.o <= z.x.length - 1 - z.o ? 'l' : 'r'];
    if (tel && z.x.length === 1 && l.length === 2 && l[0].v === l[1].v) return ['r']; return l.map((e) => e.k);
  }
  function qoy(z, t, k) {
    const q = t[0] === t[1]; if (!z.x.length) return { ...z, x: [t.slice()], o: 0, s: q && !z.p ? 0 : -1, u: [], d: [] };
    const y = { ...z, x: z.x.slice(), u: z.u.slice(), d: z.d.slice() }, v = uclar(z, true).find((e) => e.k === k).v, [ic, col] = t[0] === v ? t : [t[1], t[0]];
    if (k === 'r') { y.x.push([ic, col]); if (y.s < 0 && q && !z.p) y.s = y.x.length - 1; } else if (k === 'l') { y.x.unshift([col, ic]); y.o++; if (y.s >= 0) y.s++; else if (q && !z.p) y.s = 0; } else y[k].push([ic, col]);
    if (z.p && y.s < 0) y.s = y.x.findIndex(([a, b], j) => a === b && j > 0 && j < y.x.length - 1);
    return y;
  }
  /* «Pajar»: qoşası yerə qoyulmayan rəqəm bağlıdır, ona yalnız həmin qoşanı əlində saxlayan daş qoya bilir */
  const yerde = (z, v) => [z.x, z.u, z.d].some((l) => l.some(([a, b]) => a === v && b === v)), acix = (M, i, v) => M.f !== 'pajar' || v < 0 || yerde(M.z, v) || (i >= 0 && M.l[i].el.some(([a, b]) => a === v && b === v));
  const bagli = (M) => (M.f === 'pajar' && M.z.x.length ? [...new Set(uclar(M.z, true).map((e) => e.v))].filter((v) => !yerde(M.z, v)) : []);
  const gedisler = (M, i) => { const l = [], u = uclar(M.z, dord(M)); for (const t of M.l[i].el) if (!M.mec || eyni(t, M.mec)) for (const k of dusen(M.z, dord(M), t)) if (acix(M, i, u.find((e) => e.k === k).v)) l.push([t, k]); return l; };
  /* «Pajar»da bir gedişdə birdən qoyula bilən qoşalar, hər biri bir dəfə */
  const qosalar = (M, i) => (M.f !== 'pajar' ? [] : gedisler(M, i).filter(([t], j, l) => t[0] === t[1] && l.findIndex(([x]) => eyni(x, t)) === j));

  /* ---- Qaydalar: js/masa.js çağırır. X.d bazardır, yalnız otağı quran telefonda. M.b — götürülə bilən daşlar, M.bq — axırda bazarda qalan, götürülməyən daşlar ---- */
  const bazarSay = (M, X) => { M.bq = Math.min(FORMA[M.f].qal || 0, X.d.length); M.b = X.d.length - M.bq; };
  function raund(M, X, zer) {
    const d = qaris(hamisi(), zer); M.l.forEach((x, i) => { x.el = d.slice(i * EL, i * EL + EL); }); X.d = M.f === 'bazarsiz' || M.f === 'pajar' ? [] : d.slice(M.l.length * EL);
    bazarSay(M, X); M.z = bos(M.f === 'pajar'); M.hal = 'gedir'; M.mec = M.net = M.son = null;
    if (M.f === 'pajar') { M.mec = [5, 5]; M.nov = M.l.findIndex((x) => x.el.some((t) => eyni(t, M.mec))); return; } // hər raundu 5-5 başlayır
    if (M.udan >= 0) { M.nov = M.udan; return; } // birinci raundda ən kiçik qoşası olan həmin daşla başlayır
    for (const v of [1, 2, 3, 4, 5, 6, 0]) { const i = M.l.findIndex((x) => x.el.some((t) => t[0] === v && t[1] === v)); if (i >= 0) { M.nov = i; M.mec = [v, v]; return; } }
    M.nov = M.l.map((x, i) => [Math.max(...x.el.map((t) => t[0] + t[1])), i]).sort((p, q) => q[0] - p[0])[0][1];
  }
  function basla(M, X, zer) { M.udan = -1; M.keci = -1; M.uduz = []; raund(M, X, zer); }
  function raundSon(M, q, baliq) {
    const s = M.l.map((x) => cemi(x.el)); if (baliq && M.f !== 'pajar') { const az = Math.min(...s), l = s.flatMap((c, i) => (c === az ? [i] : [])); q = l.length === 1 ? l[0] : -1; }
    let p = 0; if (yazan(M)) M.l.forEach((x, i) => { if (i !== q) x.x += s[i]; }); else if (q >= 0) { p = s.reduce((c, y, i) => c + (i === q ? 0 : y), 0); if (M.f === 'telefon') p = Math.round(p / 5) * 5; M.l[q].x += p; }
    M.net = { q, baliq, s, p }; M.udan = q >= 0 ? q : M.nov; M.hal = 'raund';
    const x = M.l.map((y) => y.x), cox = Math.max(...x), en = yazan(M) ? Math.min(...x) : cox; if (cox < hedi(M) || (yazan(M) ? en === cox : x.filter((y) => y === cox).length > 1)) return; // bərabərdirsə, bir raund da
    M.hal = 'son'; M.qalib = x.flatMap((y, i) => (y === en ? [i] : [])); M.keci = M.f === 'keci' ? x.indexOf(cox) : -1; M.uduz = M.f === 'pajar' ? x.flatMap((y, i) => (y >= hedi(M) && y !== en ? [i] : [])) : [];
  }
  const qapali = (M) => !M.b && !M.l.some((_, i) => gedisler(M, i).length);
  function novbeti(M) { if (qapali(M)) raundSon(M, -1, true); else M.nov = (M.nov + 1) % M.l.length; }
  /* Gediş: [daş, tərəf], 'al' (bazardan) və ya «Pajar»da bir neçə qoşa birdən: [[qoşa, tərəf], …] */
  function et(M, X, i, v) {
    if (i !== M.nov) return false; const o = M.l[i], l = gedisler(M, i);
    if (v === 'al') { if (!M.b || l.length) return false; o.el = [...o.el, X.d.pop()]; bazarSay(M, X); M.son = { q: i, n: 'al' }; if (qapali(M)) raundSon(M, -1, true); return true; }
    if (!Array.isArray(v) || !Array.isArray(v[0])) return false; const q = (Array.isArray(v[0][0]) ? v : [v]).map((y) => l.find(([t, k]) => Array.isArray(y) && eyni(t, y[0]) && k === y[1]));
    if (!q.every(Boolean) || (q.length > 1 && (M.f !== 'pajar' || !q.every(([t]) => t[0] === t[1]) || new Set(q.map(([t]) => t[0])).size < q.length))) return false;
    const [t, k] = q[q.length - 1], s0 = M.z.s; for (const [t1, k1] of q) { M.z = qoy(M.z, t1, k1); o.el = o.el.filter((x) => !eyni(x, t1)); } M.mec = null; let p = 0; if (M.f === 'telefon') { const c = ucCemi(M.z); if (c && c % 5 === 0) { p = c; o.x += c; } }
    M.son = { q: i, n: 'qoy', t, k, p, ...(q.length > 1 ? { l: q.map(([x]) => x) } : {}), ...(M.z.p && s0 < 0 && M.z.s >= 0 ? { tel: M.z.x[M.z.s][0] } : {}) }; if (!o.el.length) raundSon(M, i, false); else novbeti(M); return true;
  }
  /* Daşı düşməyən və bazarı boş olan oyunçunun növbəsi özü keçir */
  const oz = (M) => (!M.b && !gedisler(M, M.nov).length ? { k: 'kec', ms: 1500, et: () => { M.son = { q: M.nov, n: 'kec' }; novbeti(M); } } : null);
  /* Mirayın gedişi: yalnız öz əlinə və ortadakı daşlara baxır */
  function bot(M, X, i, zer = Math.random) {
    const l = gedisler(M, i), tel = M.f === 'telefon'; if (!l.length) return M.b ? 'al' : null; if (M.f === 'pajar') return botPajar(M, i, l, zer);
    let en = -Infinity, sec = l[0]; for (const [t, k] of l) { const y = qoy(M.z, t, k), c = tel ? ucCemi(y) : 0, qalan = M.l[i].el.filter((x) => !eyni(x, t)), u = uclar(y, tel).map((e) => e.v), b = (c && c % 5 === 0 ? c * 2 : 0) + (t[0] + t[1]) * 0.6 + (t[0] === t[1] ? 3 : 0) + qalan.filter((x) => u.some((e) => x.includes(e))).length * 1.5 + zer() * 3; if (b > en) { en = b; sec = [t, k]; } }
    return sec;
  }

  /* «Pajar»: ağır daşlardan tez qurtarır, qoşası özündə olan rəqəmi uclarda saxlayır (başqasına bağlıdır), özünə bağlı uc açmağa çalışmır */
  function botPajar(M, i, l, zer) {
    const c = qosalar(M, i), hami = l.map((x) => [x]); if (c.length > 1) hami.push(c); let en = -Infinity, sec = hami[0];
    for (const g_ of hami) {
      const z = g_.reduce((y, [t, k]) => qoy(y, t, k), M.z), qalan = M.l[i].el.filter((x) => !g_.some(([t]) => eyni(t, x))), say = (v) => qalan.filter((x) => x.includes(v)).length;
      const b = g_.reduce((s, [t]) => s + t[0] + t[1], 0) * 0.6 + [...new Set(uclar(z, true).map((e) => e.v))].reduce((s, v) => s + (yerde(z, v) ? say(v) * 1.2 : qalan.some((x) => eyni(x, [v, v])) ? 3 + say(v) : -1), 0) + zer() * 2; if (b > en) { en = b; sec = g_; }
    }
    return sec.length > 1 ? sec : sec[0];
  }

  /* Daşların meydandakı yeri. Vahid yarım daşdır, mərkəz ilk daşdır (dörd uclu formalarda açılan qoşa). Hər qol öz tərəfinə gedir, yer bitəndə dönür: sağ qol aşağı, sol qol yuxarı,
     «Telefon»da aşağı qol sola, yuxarı qol sağa. Beləcə qollar bir-birinin üstünə düşmür. yeni: [{t, uclar}] — seçilən daşlar və qoyula biləcək yerləri */
  const YON = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  function yerler(z, tel, yeni) {
    const cixis = [], hedef = []; if (!z.x.length) return { l: [], h: yeni ? [{ k: 'r', x: 0, y: 0, b: 0, t: yeni[0].t }] : [] };
    const m = tel && z.s >= 0 ? z.s : z.o, M = z.x[m], q = M[0] === M[1]; cixis.push({ x: 0, y: 0, b: q ? 1 : 0, t: M });
    const qol = (k, l, p, s, bas, az) => { // p — əsas yön, s — dönüş yönü
      let [x, y] = [YON[p][0] * bas, YON[p][1] * bas], d = p, son = p; const yerlesdir = (t) => {
        const cut = t[0] === t[1], c = x * YON[p][0] + y * YON[p][1]; let r;
        if (d === s && !cut) { d = (son + 2) % 4; son = d; const [a, b] = [x + YON[s][0] / 2, y + YON[s][1] / 2]; r = { x: a + YON[d][0] / 2, y: b + YON[d][1] / 2, b: d, t }; x = a + YON[d][0] * 1.5; y = b + YON[d][1] * 1.5; return r; }
        if (d !== s && !cut && (d === p ? c + 2 > EN : c - 2 < az)) { const [a, b] = [x + YON[d][0] / 2, y + YON[d][1] / 2]; d = s; r = { x: a + YON[d][0] / 2, y: b + YON[d][1] / 2, b: d, t }; x = a + YON[d][0] * 1.5; y = b + YON[d][1] * 1.5; return r; }
        const u = cut ? 1 : 2; r = { x: x + YON[d][0] * u / 2, y: y + YON[d][1] * u / 2, b: cut ? (d + 1) % 4 : d, t }; x += YON[d][0] * u; y += YON[d][1] * u; return r;
      };
      l.forEach((t) => cixis.push(yerlesdir(t))); const n = yeni && yeni.find((x) => x.uclar.includes(k)); if (n) { const v = uclar(z, tel).find((e) => e.k === k).v; hedef.push({ k, ...yerlesdir(n.t[0] === v ? n.t : [n.t[1], n.t[0]]) }); }
    };
    const az = tel ? 3.5 : -EN, bas = q ? 0.5 : 1; qol('r', z.x.slice(m + 1), 0, 1, bas, az); qol('l', z.x.slice(0, m).reverse().map((t) => [t[1], t[0]]), 2, 3, bas, az);
    if (tel && z.s >= 0) { qol('d', z.d, 1, 2, 1, 3.5); qol('u', z.u, 3, 0, 1, 3.5); }
    return { l: cixis, h: hedef };
  }

  /* ---- Ekran ---- */
  const XAL_YERI = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  const REYG = ['', '#1c6fd1', '#1e8a4c', '#d81f2a', '#7a3fa8', '#c8650a', '#10292c'];
  const nogte = (v, x) => XAL_YERI[v].map(([a, b]) => `<circle cx="${x + b * 5}" cy="${a * 5}" r="2.1" fill="${REYG[v]}"/>`).join('');
  const das = (t) => `<rect x="-19.4" y="-9.4" width="38.8" height="18.8" rx="3.4" fill="#fffaf0" stroke="#2b2114" stroke-width="1"/><path d="M0-7v14" stroke="#b9a98c" stroke-width="1"/>${nogte(t[0], -10)}${nogte(t[1], 10)}`;
  const dasSvg = (t) => `<svg viewBox="-10 -20 20 40" aria-hidden="true"><g transform="rotate(90)">${das(t)}</g></svg>`;

  function masa(M, i, sec) {
    const g_ = sec ? gedisler(M, i) : [], y = yerler(M.z, dord(M), sec ? sec.map((t) => { const u = g_.filter(([x]) => eyni(x, t)).map(([, k]) => k); return { t, uclar: sec.length > 1 ? u.slice(0, 1) : u }; }) : null), l = [...y.l, ...y.h]; if (!l.length) return '<div class="dmasa"></div>';
    let [a, b, c, e] = [-5, -3, 5, 3]; for (const x of l) { const dik = x.b % 2, u = dik ? 0.5 : 1, v = dik ? 1 : 0.5; a = Math.min(a, x.x - u); c = Math.max(c, x.x + u); b = Math.min(b, x.y - v); e = Math.max(e, x.y + v); }
    const s = M.son && M.son.n === 'qoy' ? M.son.l || [M.son.t] : [], yer = (x) => `translate(${x.x * 20} ${x.y * 20}) rotate(${x.b * 90})`;
    return `<div class="dmasa"><svg viewBox="${(a - 0.4) * 20} ${(b - 0.4) * 20} ${(c - a + 0.8) * 20} ${(e - b + 0.8) * 20}" role="img" aria-label="Ortadakı daşlar">${y.l.map((x) => `<g transform="${yer(x)}" ${s.some((t) => eyni(t, x.t) || eyni(t, [x.t[1], x.t[0]])) ? 'class="sonuncu"' : ''}>${das(x.t)}</g>`).join('')}${y.h.map((x) => `<g transform="${yer(x)}" class="dhedef" data-act="o-m" data-v="${x.k}" role="button" aria-label="Bura qoy"><rect x="-24" y="-15" width="48" height="30" fill="transparent"/><g opacity=".45">${das(x.t)}</g><rect x="-19.4" y="-9.4" width="38.8" height="18.8" rx="3.4" fill="none"/></g>`).join('')}</svg></div>`;
  }
  function ekran(M, i, U) {
    const novbem = M.nov === i, l = novbem ? gedisler(M, i) : [], s = M.son, ol = (t) => l.some(([x]) => eyni(x, t)); if (U.L.s && !U.L.s.every(ol)) U.L.s = null; const sec = U.L.s, c = novbem ? qosalar(M, i) : [], cs = sec && c.length > 1 && sec.every((t) => t[0] === t[1]) ? sec.length : 0;
    const bg = bagli(M), mende = (v) => i >= 0 && M.l[i].el.some((t) => eyni(t, [v, v])), qapi = novbem && !l.length && bg.some((v) => !mende(v) && M.l[i].el.some((t) => t.includes(v)));
    const ne = !s ? '' : s.n === 'qoy' ? [s.p ? `${U.ozad(s.q)} +${s.p} xal!` : '', s.l ? `${U.ozad(s.q)}: ${s.l.length} qoşa birdən!` : '', s.tel === undefined ? '' : `${s.tel}-${s.tel} telefon oldu.`].filter(Boolean).join(' ') : s.n === 'al' ? (s.q === i ? 'Bazardan götürdün.' : `${U.ad(s.q)} bazardan götürdü.`) : s.q === i ? 'Növbən keçdi.' : `${U.ad(s.q)} keçdi.`;
    const de = !novbem ? `${U.ad(M.nov)} fikirləşir…` : cs ? 'Başqa qoşanı da seçə bilərsən.' : sec ? 'Hansı tərəfə? Ortada yerini seç.' : l.length ? (M.mec ? `Sən başlayırsan: ${M.mec.join('-')} daşını qoy.` : 'Sənin növbən.') : qapi ? 'Rəqəm bağlıdır, növbən keçir…' : M.b ? 'Daşın düşmür, bazardan götür.' : 'Daşın düşmür, növbən keçir…', n = i >= 0 ? M.l[i].el.length : 0;
    return { xeber: `${ne ? `<b>${ne}</b> ` : ''}${de}`, kicik: (x) => `${x.el.length} daş`, xal: (x) => x.x, meydan: masa(M, i, sec),
      el: i >= 0 ? `<div class="del" style="--w:${n < 8 ? 44 : n < 15 ? 38 : 31}px">${M.l[i].el.map((t) => `<button data-act="o-m" data-v="${t.join('')}" class="${ol(t) ? 'olar' : ''} ${sec && sec.some((x) => eyni(x, t)) ? 'secili' : ''}" aria-label="${t.join('-')} daşı" ${novbem && !ol(t) ? 'aria-disabled="true"' : ''}>${dasSvg(t)}</button>`).join('')}</div>` : '',
      alt: c.length > 1 ? `<button class="d esas" data-act="o-m" data-v="qosa">${cs === 1 ? 'Bir qoşanı qoy' : `${cs || c.length} qoşanı birdən qoy`}</button>` : M.f === 'pajar' ? `<p>${bg.length ? `Bağlı rəqəm: ${bg.map((v) => v + (mende(v) ? ' (qoşası səndədir)' : '')).join(', ')}` : `Pajar, ${hedi(M)} yığan uduzur`}</p>` : novbem && !l.length && M.b ? `<button class="d esas" data-act="o-m" data-v="al">Bazardan götür (${M.b})</button>` : `<p>${FORMA[M.f].ad}${M.f === 'bazarsiz' ? '' : `, bazarda ${M.b + M.bq}${M.bq && !M.b ? ' (götürülmür)' : ''}`}</p>` };
  }
  function bas(v, M, i, U) {
    if (v === 'al') return U.et('al'); const c = M.nov === i ? qosalar(M, i) : [], birden = () => { const q = U.L.s ? c.filter(([t]) => U.L.s.some((x) => eyni(x, t))) : c; if (q.length) U.et(q.length > 1 ? q : q[0]); };
    if (v === 'qosa') return birden(); if (isNaN(v)) { if (U.L.s) { if (U.L.s.length > 1) birden(); else U.et([U.L.s[0], v]); } return; } if (M.nov !== i) return U.bildir('İndi növbə səndə deyil.');
    const t = [+v[0], +v[1]], l = gedisler(M, i).filter(([x]) => eyni(x, t)); if (!l.length) return U.bildir(M.mec ? `Birinci ${M.mec.join('-')} daşı qoyulur.` : bagli(M).filter((x) => t.includes(x)).map((x) => `${x} bağlıdır: ${x}-${x} hələ yerə qoyulmayıb.`)[0] || 'Bu daş düşmür.');
    const s = U.L.s || [], secili = s.some((x) => eyni(x, t)); if (t[0] === t[1] && c.length > 1) { const y = secili ? s.filter((x) => !eyni(x, t)) : [...s.filter((x) => x[0] === x[1]), t]; U.L.s = y.length ? y : null; return U.yenile(); } // qoşalar bir-bir və ya birdən seçilir
    if (l.length === 1) return U.et([t, l[0][1]]); U.L.s = secili ? null : [t]; U.yenile();
  }
  function netice(M, i, U) {
    const N = M.net, bit = M.hal === 'son', q = M.qalib[0], f = FORMA[M.f], adlar = (l) => l.map(U.ad).join(' və ');
    return { bas: bit ? (M.f === 'pajar' ? (M.uduz.includes(i) ? 'Uduzdun!' : M.qalib.includes(i) ? `Uddun! +${XAL}` : `${adlar(M.uduz)} uduzdu!`) : M.f === 'keci' ? (M.keci === i ? 'Keçi oldun!' : `${U.ad(M.keci)} keçi oldu!`) : q === i ? `Uddun! +${XAL}` : `${U.ad(q)} uddu!`) : N.q < 0 ? 'Balıq!' : N.q === i ? 'Raundu uddun!' : `Raundu ${U.ad(N.q)} uddu`,
      iz: `${bit && M.f === 'pajar' ? `${M.uduz.map(U.ozad).join(' və ')}: ${hedi(M)} xala çatdı.` : ''} ${N.baliq ? (M.f === 'pajar' ? 'Heç kimin daşı düşmür.' : N.q < 0 ? 'Heç kimin daşı düşmür, əllər bərabərdir.' : 'Balıq oldu: əlində az xal qalan udur.') : ''} ${yazan(M) ? 'Əldə qalan daşlar sahibinə yazılır.' : N.p ? `${N.q === i ? 'Sənə' : `${U.ad(N.q)}:`} +${N.p} xal.` : ''}`.trim(),
      ic: `<div class="mnetice">${M.l.map((x, k) => `<div class="${(bit ? M.qalib.includes(k) : N.q === k) ? 'udan' : ''}"><b>${U.ozad(k)}</b><span>${x.el.map(dasSvg).join('') || '<small>daşı qurtardı</small>'}</span><i>${x.x}</i></div>`).join('')}</div><p class="qayda">${f.ad}: ${yazan(M) ? `${hedi(M)} yığan uduzur` : `${hedi(M)} xala qədər`}</p>` };
  }
  const sesi = (e, M) => (M.son ? (M.son.n === 'qoy' ? (M.son.p ? 'tapdi' : 'das') : 'kec') : '');
  g.MASA.OYUN.domino = { ad: 'Domino', iz: '5 forma: bazarlı, bazarsız, «Keçi», «Telefon», «Pajar»', FORMA, SAY: [2, 3, 4], HED: [50, 75, 101, 200], basla, raund, et, kim: (M) => [M.nov], oz, bot, ekran, bas, netice, sesi };
  g.DOMINO = { FORMA, EL, hamisi, eyni, cemi, bos, uclar, ucCemi, dusen, qoy, gedisler, qosalar, bagli, yerde, et, oz, bot, yerler };
})(typeof window !== 'undefined' ? window : globalThis);
