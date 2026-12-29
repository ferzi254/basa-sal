/* Profil: ad, rəng, oyunlardan yığılan xal, səviyyə və oyunlar üzrə nəticələr. Yalnız bu telefonda saxlanır, ortaq server yoxdur */
(function (g) {
  const ACAR = 'basa-sal-profil', RENG = ['#1f7a5a', '#2467a8', '#7b46a6', '#b83a2c', '#c8650a', '#a3266a', '#0f6b75', '#3f4a52'], SOZLU = ['soz', 'sinema', 'cesaret', 'ters'];
  const BAZA = { domino: 30, nerd: 30, durak: 20, bura: 20, poker: 40, gemi: 20, ilan: 10 }; // udanın xalı; uduzan üçdə birini alır
  const UNVAN = [[1, 'Təzə oyunçu'], [3, 'Həvəskar'], [5, 'Bacarıqlı'], [8, 'Usta'], [12, 'Qrossmeyster'], [17, 'Əfsanə']];
  const hedd = (s) => 50 * s * (s - 1), seviyye = (x) => Math.floor((1 + Math.sqrt(1 + (4 * Math.max(0, x)) / 50)) / 2), unvan = (s) => UNVAN.filter(([k]) => k <= s).pop()[1]; // hedd: bu səviyyəyə çatmaq üçün cəmi xal
  /* Nikneym: bazanın açar kimi qəbul etmədiyi işarələr atılır. acar: böyük-kiçik hərf, ı/i və boşluq fərqi nikneymi başqa etmir (baza/qaydalar.json-da da belədir) */
  const sade = (t) => { let s = ''; for (const c of String(t || '').replace(/[.$#[\]/\\\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim()) { if (s.length + c.length > 20) break; s += c; } return s.trim(); }, L = g.localStorage; let xeber = null;
  const acar = (t) => t.replaceAll('İ', 'i').replaceAll('ı', 'i').toLowerCase().replaceAll(' ', '_'), BOT = ['miray', 'sona', 'adəm'];
  const NOYER = ACAR + '-no', yer = (n) => (n === 2 ? ACAR + '-2' : ACAR); // bir telefonda iki profil ola bilər
  const say = (x) => (Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);
  function ac(n) { // yaddaşdakı pozulubsa, sıfırdan başlayır; ad əvvəl ayrıca saxlanırdı
    let o = null; try { o = JSON.parse(L.getItem(yer(n)) || 'null'); } catch {} o = o && typeof o === 'object' ? o : {}; const p = { ad: sade(o.ad), reng: say(o.reng) % RENG.length, xal: say(o.xal), oyun: {}, son: String(o.son || '') };
    for (const k of [...Object.keys(BAZA), ...SOZLU]) { const x = o.oyun && o.oyun[k]; if (x) p.oyun[k] = { n: say(x.n), q: say(x.q), x: say(x.x) }; }
    if (!p.ad && n === 1) try { p.ad = sade(L.getItem('basa-sal-ad')); } catch {} return p;
  }
  const ikinci = () => { try { return !!L.getItem(yer(2)); } catch { return false; } }, noYaz = () => { try { L.setItem(NOYER, String(no)); } catch {} };
  let no = 1; try { if (L.getItem(NOYER) === '2' && ikinci()) no = 2; } catch {}
  let P = ac(no); const saxla = () => { try { L.setItem(yer(no), JSON.stringify(P)); } catch {} };
  const hamisi = () => (ikinci() || no === 2 ? [1, 2] : [1]).map((n) => ({ ...(n === no ? P : ac(n)), no: n }));
  function kec(n) { if (n === no || (n === 2 && !ikinci())) return false; no = n === 2 ? 2 : 1; P = ac(no); noYaz(); return true; }
  function elave(ad) { ad = sade(ad); if (!ad || hamisi().length > 1) return false; const r = P.reng; no = 2; P = ac(2); P.ad = ad; P.reng = (r + 1) % RENG.length; saxla(); noYaz(); return true; }
  /* Nikneym bu telefonda boşdurmu: 'bot', proqramın öz oyunçusu; 'oz', o biri profil */
  const tutulub = (ad, teze) => (BOT.includes(acar(ad)) ? 'bot' : hamisi().some((p) => (teze || p.no !== no) && p.ad && acar(p.ad) === acar(ad)) ? 'oz' : '');
  function yaz(id, xal, q) { // xalı yaz və ekrana xəbər ver
    const e = seviyye(P.xal), o = P.oyun[id] = P.oyun[id] || { n: 0, q: 0, x: 0 }; o.n++; o.q += q; o.x += xal; P.xal += xal; saxla(); const s = seviyye(P.xal); if (xeber) xeber({ xal, s, artdi: s > e }); return xal;
  }
  /* Bitən oyun. acar eyni oyunun iki dəfə yazılmasının qarşısını alır; insan — oyunda başqa real oyunçu var; hed — domino neçə xala qədərdir */
  function oyun(id, { uddu, insan, acar, hed }) {
    if (!Object.hasOwn(BAZA, id) || (acar && acar === P.son)) return 0; if (acar) P.son = acar; const b = id === 'domino' && hed ? 15 + Math.round(hed / 10) : BAZA[id];
    return yaz(id, Math.round((uddu ? b : b / 3) * (insan ? 1.5 : 1)), uddu ? 1 : 0);
  }
  /* Söz oyunları və «Tərs səs»: hər tapılan söz 5 xal */
  const soz = (id, n) => (SOZLU.includes(id) && n > 0 ? yaz(id, 5 * n, n) : 0);
  const nisan = (o = 48, ad = P.ad, r = P.reng) => `<span class="nisan" style="--o:${o}px;background:${RENG[r % RENG.length] || RENG[0]}" aria-hidden="true">${[...(ad || '?')][0].toLocaleUpperCase('az').replace(/[&<>"']/g, '?')}</span>`;
  const zolaq = () => { const s = seviyye(P.xal), a = hedd(s), b = hedd(s + 1); return `<span class="xalzolaq" role="img" aria-label="Növbəti səviyyəyə ${b - P.xal} xal"><i style="width:${Math.max(3, (100 * (P.xal - a)) / (b - a))}%"></i></span>`; };
  /* Ana səhifədəki kart */
  const kart = (h) => { const s = seviyye(P.xal); return `<button class="profilkart" ${P.ad ? 'data-act="get" data-v="profil"' : 'data-act="pr-ac"'} aria-label="Profil">${nisan()}<span><b>${P.ad ? h(P.ad) : 'Nikneym yaz və qoşul'}</b><small>Səviyyə ${s}, ${unvan(s)}</small>${zolaq()}</span><i>›</i></button>`; };
  /* Profillərin siyahısı (səhifədə və işarəyə basanda). kilid: otaqdadır, dəyişmək olmaz */
  const profiller = (h, kilid) => { const l = hamisi(); return `<div class="prl">${l.map((p) => `<button data-act="pr-kec" data-v="${p.no}" aria-pressed="${p.no === no}" ${kilid && p.no !== no ? 'disabled' : ''}>${nisan(42, p.ad, p.reng)}<span><b>${p.ad ? h(p.ad) : 'Nikneym yoxdur'}</b><small>Səviyyə ${seviyye(p.xal)}, ${p.xal} xal</small></span>${p.no === no ? '<em>Seçilib</em>' : ''}</button>`).join('')}</div>${kilid && l.length > 1 ? '<p class="izah">Profili dəyişmək üçün əvvəl otaqdan çıx.</p>' : l.length < 2 && P.ad && !kilid ? '<button class="d ikinci pryeni" data-act="pr-yeni">İkinci profil əlavə et</button>' : ''}`; };
  function sehife(h, OY, kilid) {
    const s = seviyye(P.xal), l = OY.SIRA.filter((id) => P.oyun[id]).sort((a, b) => P.oyun[b].x - P.oyun[a].x);
    return `<header class="bas qurbas"><button data-act="get" data-v="oyun">‹ Oyunlar</button><h1>Profil</h1></header><div class="tor">
      <section class="genis profilbas">${nisan(76)}<div><p>Səviyyə <b>${s}</b></p><small>${unvan(s)}</small></div><div class="xalyeri">${zolaq()}<p class="izah"><b>${P.xal}</b> xal, növbəti səviyyəyə ${hedd(s + 1) - P.xal} qalıb</p></div></section>
      <section class="genis"><h2>Profillərin</h2>${profiller(h, kilid)}</section>
      <section><h2>Nikneymin</h2><form class="sira" data-form="profil-ad"><input name="ad" maxlength="20" value="${h(P.ad)}" placeholder="Digər oyunçular bu adı görəcək" aria-label="Nikneymin" autocomplete="off"><button class="d ikinci">Saxla</button></form><p class="adxeta" role="alert" hidden></p><h2 class="ust10">Rəngin</h2><div class="rengler">${RENG.map((r, i) => `<button data-act="profil-reng" data-v="${i}" style="background:${r}" aria-label="${i + 1}-ci rəng" aria-pressed="${i === P.reng}"></button>`).join('')}</div></section>
      <section><h2>Oyunların</h2>${l.length ? `<ul class="poyun">${l.map((id) => { const o = P.oyun[id]; return `<li><span class="oyts" data-oyun="${id}">${OY.hamisi[id].sekil}</span><span><b>${OY.ad(id)}</b><small>${SOZLU.includes(id) ? `${o.q} ${id === 'cesaret' ? 'tapşırıq' : 'söz tapılıb'}` : `${o.n} oyun, ${o.q} qələbə`}</small></span><i>${o.x}</i></li>`; }).join('')}</ul>` : '<p class="izah">Hələ oyun yoxdur. Birinci oyundan sonra nəticələrin burada görünəcək.</p>'}</section>
      <section class="genis"><h2>Xal necə yığılır</h2><p class="izah">Hər bitən oyun xal verir, udanda üç dəfə çox. Dostlarla oynayanda xal bir yarım dəfə artıqdır. Söz oyunlarında hər tapılan söz 5 xaldır. ${g.REYTINQ && g.REYTINQ.varmi ? 'Nikneymin, səviyyən və xalın reytinqdə hamıya görünür.' : 'Profil yalnız bu telefonda saxlanır.'}</p>${g.REYTINQ && g.REYTINQ.varmi ? '<button class="d ikinci ust10" data-act="get" data-v="reytinq">Reytinqə bax</button>' : ''}</section></div>`;
  }
  g.PROFIL = { ad: () => P.ad, reng: () => P.reng, nisan, adYaz: (t) => { t = sade(t); if (t) { P.ad = t; saxla(); } return t; }, rengYaz: (i) => { P.reng = say(i) % RENG.length; saxla(); }, xal: () => P.xal, sv: () => seviyye(P.xal), oyun, soz, kart, sehife, profiller, hamisi, kec, elave, no: () => no, sade, acar, tutulub, hedd, seviyye, unvan, dinle: (f) => { xeber = f; }, BAZA, SOZLU };
})(typeof window !== 'undefined' ? window : globalThis);
