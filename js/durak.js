/* «Durak»: 2-4 nəfər, 36 kart, hərəyə 6. Sadə (atmalı) və keçirməli forma. Masa: M.m = [[atılan, vuran və ya 0], ...], hu — hücum edən, mu — müdafiə edən */
(function (g) {
  const { XAL, qaris, deste, r, s, vurur, duz, kart, desteHtml } = g.MASA, EL = 6, FORMA = {
    sade: { ad: 'Sadə', iz: 'Hücum edənə başqaları da eyni dəyərli kart ata bilər. Kartı axıra qalan durakdır.' },
    kecirmeli: { ad: 'Keçirməli', iz: 'Hələ heç nə vurmamısansa, eyni dəyərli kartla hücumu növbəti oyunçuya keçirə bilərsən.' }
  };
  const novbe = (M, i) => { for (let k = 1; k <= M.l.length; k++) { const j = (i + k) % M.l.length; if (M.l[j].el.length) return j; } return i; }, aciq = (M) => M.m.filter((x) => !x[1]).length;
  function dovr(M, hu) { M.hu = hu; M.mu = novbe(M, hu); M.m = []; M.kc = []; M.al = false; M.hed = Math.min(EL, M.l[M.mu].el.length); }
  function basla(M, X, zer) {
    const d = qaris(deste(6), zer); M.l.forEach((x, i) => { x.el = d.slice(i * EL, i * EL + EL); }); X.d = d.slice(M.l.length * EL); M.kx = X.d[0]; M.kz = s(M.kx); M.b = X.d.length; M.l.forEach((x) => x.el.sort(duz(M.kz))); M.son = null; M.durak = -1;
    const k = M.l.map((x, i) => [Math.min(...x.el.filter((c) => s(c) === M.kz).map(r), 99), i]).sort((a, b) => a[0] - b[0])[0]; dovr(M, k[0] < 99 ? k[1] : Math.floor(zer() * M.l.length)); // ən xırda kozırı olan başlayır
  }
  const atar = (M, i) => (i !== M.mu && M.m.length && M.m.length < M.hed ? M.l[i].el.filter((c) => M.m.some((x) => r(x[0]) === r(c) || (x[1] && r(x[1]) === r(c)))) : []);
  /* Gedişlər: ['h', kart] atmaq, ['v', kart, yer] vurmaq, ['k', kart] keçirmək, ['al'] götürmək, ['b'] daha atmıram */
  function gedisler(M, i) {
    const el = M.l[i].el, l = []; if (!M.m.length) return i === M.hu ? el.map((c) => ['h', c]) : [];
    if (i !== M.mu) { atar(M, i).forEach((c) => l.push(['h', c])); if (l.length && !M.kc.includes(i) && (M.al || !aciq(M))) l.push(['b']); return l; } if (M.al || !aciq(M)) return l;
    M.m.forEach((x, j) => { if (!x[1]) el.forEach((c) => { if (vurur(M.kz, x[0], c)) l.push(['v', c, j]); }); });
    if (M.f === 'kecirmeli' && M.m.every((x) => !x[1])) { const t = novbe(M, i); if (t !== i && M.l[t].el.length > M.m.length && M.m.length < EL) el.forEach((c) => { if (r(c) === r(M.m[0][0])) l.push(['k', c]); }); } l.push(['al']); return l;
  }
  const atanlar = (M) => M.l.flatMap((x, i) => (!M.kc.includes(i) && atar(M, i).length ? [i] : [])), bitib = (M) => M.m.length > 0 && (M.al || !aciq(M)) && !atanlar(M).length;
  const kim = (M) => (!M.m.length ? [M.hu] : !M.al && aciq(M) ? [M.mu] : atanlar(M));
  function et(M, X, i, v) {
    if (!Array.isArray(v) || !gedisler(M, i).some((x) => x.length === v.length && x.every((y, k) => y === v[k]))) return false; const [n, c, j] = v, o = M.l[i]; M.son = { q: i, n }; if (c) o.el = o.el.filter((x) => x !== c);
    if (n === 'h') { M.m = [...M.m, [c, 0]]; M.kc = []; } else if (n === 'v') { M.m = M.m.map((x, k) => (k === j ? [x[0], c] : x)); M.kc = []; } else if (n === 'al') { M.al = true; M.kc = []; } else if (n === 'b') M.kc = [...M.kc, i];
    else { M.m = [...M.m, [c, 0]]; M.kc = []; M.hu = i; M.mu = novbe(M, i); M.hed = Math.min(EL, M.l[M.mu].el.length); } return true;
  }
  function yig(M, X) {
    const n = M.l.length, al = M.al, mu = M.mu, sira = [...Array(n).keys()].map((k) => (M.hu + k) % n).filter((k) => k !== mu); if (al) M.l[mu].el = [...M.l[mu].el, ...M.m.flat().filter(Boolean)]; M.son = { q: mu, n: al ? 'gotur' : 'cixdi' };
    for (const k of [...sira, mu]) { const x = M.l[k]; x.el = x.el.slice(); while (x.el.length < EL && X.d.length) x.el.push(X.d.pop()); x.el.sort(duz(M.kz)); } M.b = X.d.length; M.m = [];
    const l = M.l.flatMap((x, i) => (x.el.length ? [i] : [])); if (l.length < 2) { M.hal = 'son'; M.durak = l.length ? l[0] : -1; M.qalib = [...Array(n).keys()].filter((k) => k !== M.durak); return; } dovr(M, al || !M.l[mu].el.length ? novbe(M, mu) : mu);
  }
  const oz = (M, X) => (bitib(M) ? { k: 'yig', ms: 1300, et: () => yig(M, X) } : null);

  /* Miray: xırda kartı əvvəl verir, kozırı saxlayır, çox baha başa gələndə götürür */
  function bot(M, X, i, zer = Math.random) {
    const l = gedisler(M, i), el = M.l[i].el, bah = (c) => r(c) + (s(c) === M.kz ? 11 : 0), ucuz = (y) => y.sort((a, b) => bah(a[1]) - bah(b[1]))[0], son = M.b === 0; if (!l.length) return null;
    if (!M.m.length) return l.map((x) => [x, bah(x[1]) - (el.filter((c) => r(c) === r(x[1])).length - 1) * 2 + zer() * 1.5]).sort((a, b) => a[1] - b[1])[0][0];
    if (i !== M.mu) { const h = ucuz(l.filter((x) => x[0] === 'h')); return h && bah(h[1]) < (M.al ? 11 : son ? 17 : 13) ? h : l.some((x) => x[0] === 'b') ? ['b'] : null; }
    const k = ucuz(l.filter((x) => x[0] === 'k')); if (k && bah(k[1]) < 19) return k; const yer = M.m.flatMap((x, j) => (x[1] ? [] : [j])), q = el.slice().sort((a, b) => bah(a) - bah(b)), plan = [];
    for (const j of yer.sort((a, b) => bah(M.m[b][0]) - bah(M.m[a][0]))) { const c = q.find((y) => vurur(M.kz, M.m[j][0], y)); if (!c) return ['al']; plan.push(['v', c, j]); q.splice(q.indexOf(c), 1); }
    return !son && M.b > 4 && plan.some((x) => bah(x[1]) > 22) && zer() < 0.7 ? ['al'] : plan[0];
  }

  /* ---- Ekran ---- */
  function ekran(M, i, U) {
    const k = kim(M), l = i >= 0 ? gedisler(M, i) : [], el = i >= 0 ? M.l[i].el : [], S = U.L.s && l.some((x) => x[1] === U.L.s) ? (U.L.s = U.L.s) : (U.L.s = null), hed = S ? l.filter((x) => x[1] === S) : [], mu = M.mu === i, sn = M.son, ol = (c) => l.some((x) => x[1] === c);
    const ne = !M.m.length && sn ? (sn.n === 'gotur' ? `${U.ozad(sn.q)} ${sn.q === i ? 'götürdün' : 'götürdü'}. ` : sn.n === 'cixdi' ? 'Kartlar çıxdı. ' : '') : sn && sn.n === 'k' ? 'Hücum keçirildi! ' : ''; let de;
    if (bitib(M)) de = M.al ? `${U.ozad(M.mu)} kartları ${mu ? 'götürürsən' : 'götürür'}…` : 'Hamısı vuruldu!'; else if (!M.m.length) de = M.hu === i ? `Sənin hücumun: ${U.ad(M.mu)} üçün kart at.` : `${U.ad(M.hu)} hücum edir…`;
    else if (S) de = hed.some((x) => x[0] === 'k') ? 'Vur, ya da hücumu keçir.' : 'Hansını vurursan? Kartına toxun.'; else if (mu) de = M.al ? 'Götürürsən, hələ ata bilərlər…' : aciq(M) ? 'Vur, ya da götür.' : 'Vurdun! Atan var…'; else if (ol(el.find(ol))) de = M.al ? `${U.ad(M.mu)} götürür: ata bilərsən.` : aciq(M) ? `${U.ad(M.mu)} vurur, sən də ata bilərsən.` : 'Yenə at, ya da «Bitdi» bas.'; else de = `${U.ad(k[0] === undefined ? M.mu : k[0])} fikirləşir…`;
    const alt = l.some((x) => x[0] === 'al') ? `${hed.some((x) => x[0] === 'k') ? '<button class="d esas" data-act="o-m" data-v="k">Hücumu keçir</button>' : ''}<button class="d ikinci" data-act="o-m" data-v="al">Götürürəm</button>` : l.some((x) => x[0] === 'b') ? '<button class="d esas" data-act="o-m" data-v="b">Bitdi</button>' : '';
    return { xeber: `${ne ? `<b>${ne}</b>` : ''}${de}`, sonuk: (j) => !M.l[j].el.length && !M.b, kicik: (x, j) => (x.el.length ? `${x.el.length} kart` : M.b ? '0 kart' : 'çıxdı'), xal: (x, j) => (j === M.mu ? 'vurur' : j === M.hu ? 'atır' : ''),
      meydan: `<div class="kmasa">${desteHtml(M.kx, M.b)}<div class="kcut durakm">${M.m.length ? M.m.map(([a, b], j) => { const v = hed.some((x) => x[0] === 'v' && x[2] === j); return `<div class="${b ? 'vuruldu' : ''} ${v ? 'hedef' : ''}" ${v ? `data-act="o-m" data-v="y${j}" role="button"` : ''}>${kart(a)}${b ? kart(b) : ''}</div>`; }).join('') : '<p>Masa boşdur</p>'}</div></div>`,
      el: i >= 0 && el.length ? U.el(el, { sec: S ? [S] : [], olar: l.length ? ol : null }) : i >= 0 ? '<p class="qayda">Kartın qurtardı, durak deyilsən!</p>' : '', alt };
  }
  function bas(v, M, i, U) {
    const l = gedisler(M, i), S = U.L.s; if (v === 'al' || v === 'b') { if (l.some((x) => x[0] === v)) U.et([v]); return; } if (v === 'k') { if (S) U.et(['k', S]); return; } if (v[0] === 'y') { if (S) U.et(['v', S, +v.slice(1)]); return; }
    const c = +v, h = l.filter((x) => x[1] === c); if (!h.length) return U.bildir(M.mu === i && !M.al && aciq(M) ? 'Bu kart vurmur.' : l.length ? 'Yalnız masada olan dəyərdən atmaq olar.' : 'İndi növbə səndə deyil.'); if (h.length === 1) return U.et(h[0]); U.L.s = S === c ? null : c; U.yenile();
  }
  const netice = (M, i, U) => ({ bas: M.durak < 0 ? 'Heç-heçə!' : M.durak === i ? 'Durak oldun!' : i >= 0 && M.l.length === 2 ? `Uddun! +${XAL}` : `${U.ad(M.durak)} durak oldu!`, iz: M.durak < 0 ? 'Hamının kartı birdən qurtardı.' : M.durak === i ? 'Kartların axıra qaldı.' : `Qalanlara +${XAL} xal.`, ic: M.durak < 0 ? '' : `<div class="kqalan">${M.l[M.durak].el.slice(0, 12).map((c) => kart(c)).join('')}</div>` });
  const sesi = (e, M) => (!M.son ? '' : M.son.n === 'gotur' ? 'kec' : M.son.n === 'cixdi' ? 'su' : 'kart');
  g.MASA.OYUN.durak = { ad: 'Durak', iz: 'Sadə və keçirməli, 2-4 nəfər', FORMA, SAY: [2, 3, 4], basla, et, kim, oz, bot, ekran, bas, netice, sesi, sirasiz: (M, i) => atar(M, i).length > 0 };
  g.DURAK = { gedisler, atar, bitib, novbe };
})(typeof window !== 'undefined' ? window : globalThis);
