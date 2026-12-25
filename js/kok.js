/* Azərbaycan dilində kök tapma və «qadağan söz» yoxlaması.
   Sözün kökü şəkilçilər atılaraq tapılır; danışıqda deyilən söz həmin kök + şəkilçi zənciridirsə, qayda pozulub. */
(function (g) {
  const kicik = (t) => String(t).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().normalize('NFC').replace(/̇/g, '');
  const sade = (t) => t.replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u')
    .replace(/ğ/g, 'g').replace(/ş/g, 's').replace(/ç/g, 'c');
  // Türkcə tanıyıcının yazdığı kimi: qapı → kapı, xalça → halça
  const turk = (t) => sade(t).replace(/q/g, 'k').replace(/x/g, 'h');
  const parcala = (t) => kicik(t).match(/\p{L}+/gu) || [];
  const acar = (t) => parcala(t).join(' ');

  const SAIT = /[aəeıioöuü]/;
  const SAITLER = /[aəeıioöuü]/g;

  // A = a/ə, I = ı/i/u/ü
  const AD = 'lAr I nI In nIn A yA nA dA dAn Im m n ImIz mIz InIz nIz sI lI sIz çI cI lI[qğky] dIr kI cA cAsInA cIq cIğaz lA ylA lAş lAn dAş stan xana dar saz kar şünas ydI ymIş ysA yAm Am sAn sInIz Iq yIq pərvər lAmA[qk]'.split(' ');
  const FEIL = 'mA[qkğy] mA mI mAz Ir yIr Ar yAr r dI mIş A[cç]A[qkğy] yAcA[qkğy] Ib yIb An yAn dI[qkğy] ArAq ArA[qk] yArA[qk] Il In Iş dIr t It sIn sInlAr Im yIm Aq A[qk] yA[qk] A yA Am sAn lAr I[qk] IcI yIcI mAlI sA ArkAn IncA yIncA Iş yIş n l ş'.split(' ');
  const yay = (x, sd) => {
    const r = x.replace(/A/g, sd ? '[ae]' : '[aə]').replace(/I/g, sd ? '[iu]' : '[ıiuü]');
    return sd ? sd(r) : r;
  };
  const qur = (sd) => {
    const N = (sd === turk ? [...AD, 'yI'] : AD).map((x) => yay(x, sd)).join('|');
    const V = FEIL.map((x) => yay(x, sd)).join('|');
    return {
      ad: new RegExp(`^(?:${N})*$`),
      hamisi: new RegExp(`^(?:${N}|${V})*$`),
      feil: new RegExp(`^(?:(?:${V})(?:${N}|${V})*)?$`)
    };
  };
  const RX = qur(null), RXS = qur(sade), RXT = qur(turk);

  // Sonluğu şəkilçiyə oxşayan, amma bölünməyən sözlər
  const BOLUNMEZ = new Set('barmaq qaymaq çaxmaq toxmaq qarmaq ilmək oymaq kömək əmək çaqqal kəklik təsəlli sancı xalça dəniz balıq qızıl aslan palto tərcümə zorxana meyxana qardaş tarla qızılbalıq yaylıq qayçı qaranlıq'.split(' '));
  // Fel kökündən yaranan adlar: əlavə qadağan kök
  const FEIL_KOKU = {
    yazıçı: 'yaz', yazı: 'yaz', sürücü: 'sür', satıcı: 'sat', oxucu: 'oxu', qaçış: 'qaç', üzgüçülük: 'üz', üzgüçü: 'üz', oyun: 'oyna',
    oyunçu: 'oyna', soyuducu: 'soyu', paltaryuyan: 'yu', yanğınsöndürən: 'söndür', sevgi: 'sev', qorxu: 'qorx', gələcək: 'gəl', keçmiş: 'keç',
    dayanacaq: 'dayan', gizlənqaç: 'gizlən', uçuş: 'uç', baxış: 'bax', yarış: 'yarış', döyüş: 'döyüş', tapmaca: 'tap', güləş: 'güləş', süpürgə: 'süpür',
    yemək: 'ye', yağış: 'yağ', açar: 'aç', geyim: 'gey', içki: 'iç', satış: 'sat', bilik: 'bil', tozsoran: 'sor', dondurma: 'don'
  };
  // Mürəkkəb sözlərin gizli hissələri
  const HISSE = {
    köpəkbalığı: ['köpək', 'balıq'], qızılbalıq: ['qızıl', 'balıq'], tovuzquşu: ['tovuz', 'quş'], tutuquşu: ['quş'], balqabaq: ['qabaq'], qızılgül: ['gül', 'qızıl'], ayaqqabı: ['ayaq', 'qab'],
    boyunbağı: ['boyun', 'bağ'], çaydan: ['çay'], çayxana: ['çay'], yanğınsöndürən: ['yanğın'], paltaryuyan: ['paltar'], tozsoran: ['toz'],
    gizlənqaç: ['qaç'], içərişəhər: ['içəri', 'şəhər'], kinoteatr: ['kino', 'teatr'], qulaqlıq: ['qulaq'], bağban: ['bağ'], kəndirbaz: ['kəndir'],
    qonaqpərvərlik: ['qonaq'], çilçıraq: ['çıraq'], məlikməmməd: ['məlik', 'məmməd']
  };
  const SAITDUSUMU = new Set('burun ağız boyun alın beyin oğul ağıl çiyin könül qarın sinif şəkil fikir isim ətir ömür sətir eyib nəsil izin səbir qəbir'.split(' '));
  const KOMEKCI = new Set('və ilə və ya üçün bir bu o etmək olmaq da də ki the and of'.split(' '));

  const LUGET = new Set();
  const doldur = (sozler) => sozler.forEach((x) => parcala(x).forEach((p, i) => { if (!i || !/[ıiuü]$/.test(p)) LUGET.add(p); }));
  if (g.SOZLER) { g.SOZLER.KATEQORIYALAR.forEach((k) => doldur(k.sozler)); doldur(g.SOZLER.UMUMI); }

  const GUCLU = [[/(xana)$/, 3], [/(l[ıiuü][qk])$/, 3], [/(ç[ıiuü])$/, 3], [/(s[ıiuü]z)$/, 3], [/(stan)$/, 3], [/(şünas)$/, 3], [/(l[aə]r)$/, 3], [/(c[ıiuü])$/, 4], [/(m[aə])$/, 5]];
  const ZEIF = /(l[ıiuü]|l[aə]|l[aə]n|l[aə]ş|ç[aə]|c[aə]|c[ıiuü]q|daş|dar|saz|kar)$/;

  function soy(t, birlesme) {
    let a = t;
    // «su qabı», «ad günü»: ikinci sözün mənsubiyyət şəkilçisi
    if (birlesme && !LUGET_TEK.has(a)) {
      const m = a.match(/^(.{2,}[aəeıioöuü])s[ıiuü]$/) || a.match(/^(.{2,}[^aəeıioöuü])[ıiuü]$/);
      if (m) a = m[1].replace(/([aəeıioöuü].*[aəeıioöuü])ğ$/, '$1q').replace(/([aəeıioöuü].*[əeiöü])y$/, '$1k');
    }
    for (let i = 0; i < 4; i++) {
      if (BOLUNMEZ.has(a)) break;
      let yeni = null;
      for (const [rx, n] of GUCLU) { const m = a.match(rx); if (m && a.length - m[1].length >= n) { yeni = a.slice(0, -m[1].length); break; } }
      if (!yeni) { const m = a.match(ZEIF); if (m) { const q = a.slice(0, -m[1].length); if (q.length >= 2 && LUGET.has(q)) yeni = q; } }
      if (!yeni) break;
      a = yeni;
    }
    return a;
  }
  // Bazada təkbaşına söz kimi olanlar (birləşmənin içindən gələnlər yox)
  const LUGET_TEK = new Set();
  if (g.SOZLER) [...g.SOZLER.KATEQORIYALAR.flatMap((k) => k.sozler), ...g.SOZLER.UMUMI].forEach((x) => { const p = parcala(x); if (p.length === 1) LUGET_TEK.add(p[0]); });

  /* Sözün qadağan kökləri: [{k:'kitab', n:'ad'|'feil'}] */
  function kokler(soz, elle) {
    const cavab = [];
    const qoy = (k, n) => { if (k && k.length > 1 && !cavab.some((c) => c.k === k && c.n === n)) cavab.push({ k, n }); };
    if (elle && elle.trim()) { parcala(elle).forEach((k) => qoy(k, k.length > 3 ? 'ad' : 'elle')); return cavab; }
    let ps = parcala(soz);
    const esas = ps.filter((p) => !KOMEKCI.has(p));
    if (esas.length) ps = esas;
    ps.forEach((p, i) => {
      const f = p.match(/^(.{2,})m[aə][qk]$/);
      if (f && !BOLUNMEZ.has(p)) {
        qoy(f[1], 'feil');
        const q = soy(f[1], false);
        if (q !== f[1] && q.length > 2) qoy(q, 'ad');
      } else qoy(soy(p, ps.length > 1 && i > 0), 'ad');
      if (FEIL_KOKU[p]) qoy(FEIL_KOKU[p], 'feil');
      (HISSE[p] || []).forEach((h) => qoy(h, 'ad'));
    });
    return cavab;
  }

  function variantlar(k, n) {
    const v = [[k, false]];
    const heca = (k.match(SAITLER) || []).length;
    if (/q$/.test(k) && heca > 1) v.push([k.slice(0, -1) + 'ğ', true]);
    if (/k$/.test(k) && heca > 1) v.push([k.slice(0, -1) + 'y', true]);
    if (n === 'feil' && /^(get|et|güt)$/.test(k)) v.push([k.slice(0, -1) + 'd', true]);
    if (SAITDUSUMU.has(k)) v.push([k.slice(0, -2) + k.slice(-1), true]);
    return v;
  }
  const uygun = (d, k, n, sd) => {
    const R = sd === turk ? RXT : sd ? RXS : RX;
    const rx = n === 'feil' ? R.feil : (n === 'elle' || k.length > 3) ? R.hamisi : R.ad;
    return variantlar(k, n).some(([v, sait]) => {
      if (sd) v = sd(v);
      if (!d.startsWith(v)) return false;
      const q = d.slice(v.length);
      if (sait && !SAIT.test(q[0] || '')) return false;
      return q.length <= 16 && rx.test(q);
    });
  };

  // Deyilən söz lüğətdəki daha uzun, başqa köklü sözdürsə — günahsızdır («at» ↔ «ata»)
  function basqaSoz(d, k, tip) {
    for (let n = d.length; n > k.length; n--) {
      const b = d.slice(0, n);
      for (const L of [b, b.replace(/ğ$/, 'q'), b.replace(/y$/, 'k')]) {
        if (!LUGET.has(L) || !uygun(d, L, 'ad', null)) continue;
        return !kokler(L).some((x) => x.k === k && (x.n === tip || tip === 'elle'));
      }
    }
    return false;
  }

  /* Deyilən mətndə qadağan söz varmı? → [{deyilen, kok}] */
  function yoxla(metn, soz, elle, turkce) {
    const ks = kokler(soz, elle);
    const tam = parcala(soz).filter((p) => !KOMEKCI.has(p));
    const tapilan = [];
    for (const d of parcala(metn)) {
      if (KOMEKCI.has(d) && !tam.includes(d)) continue;
      let h = tam.includes(d) ? { k: d } : null;
      if (!h) h = ks.find(({ k, n }) => uygun(d, k, n, null) && !basqaSoz(d, k, n));
      // diakritikasız yazılmış sözlər («seker» ↔ «şəkər») — yalnız uzun köklərdə
      if (!h) h = ks.find(({ k, n }) => k.length >= 5 && (sade(k) === k || sade(d) === d) && uygun(sade(d), k, n, sade) && !basqaSoz(d, k, n));
      if (!h && turkce) h = ks.find(({ k, n }) => k.length >= 3 && uygun(turk(d), k, n, turk));
      if (h) tapilan.push({ deyilen: d, kok: h.k });
    }
    return tapilan;
  }

  g.KOK = { kicik, acar, parcala, sade, kokler, yoxla, KOMEKCI };
})(typeof window !== 'undefined' ? window : globalThis);
