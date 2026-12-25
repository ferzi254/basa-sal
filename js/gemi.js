/* «Gəmi döyüşü» mini oyunu. Qaydaları otağı quran telefon yoxlayır; gəmilərin yeri (R.gx) başqa telefonlara göndərilmir */
(function (g) {
  const N = 8, FILO = [3, 3, 2, 2, 1, 1, 1], XAL = 3, BOS = '.'.repeat(N * N);
  const qonsu = (x) => { const s = Math.floor(x / N), u = x % N, l = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (s + a >= 0 && s + a < N && u + b >= 0 && u + b < N) l.push((s + a) * N + u + b); return l; };
  /* Gəminin xanaları: başlanğıc, uzunluq, istiqamət. Lövhədən çıxırsa, null */
  const xanalar = (x, n, dik) => { const s = Math.floor(x / N), u = x % N; return x < 0 || x >= N * N || (dik ? s : u) + n > N ? null : Array.from({ length: n }, (_, i) => x + i * (dik ? N : 1)); };
  const sigir = (gemi, basqa) => { const dolu = new Set(basqa.filter(Boolean).flat()); return !!gemi && !gemi.some((x) => qonsu(x).some((y) => dolu.has(y))); };
  /* Düzülüş qaydaya uyğundurmu: sayı, ölçüsü düz, xanaları ardıcıl, gəmilər bir-birinə toxunmur */
  function duzgun(l) {
    if (!Array.isArray(l) || l.length !== FILO.length) return false;
    return l.every((k, i) => Array.isArray(k) && k.length === FILO[i] && Number.isInteger(k[0]) && k[0] >= 0 && [false, true].some((d) => { const y = xanalar(k[0], FILO[i], d); return y && y.every((x, j) => x === k[j]); }) && sigir(k, l.filter((_, j) => j !== i).filter(Array.isArray)));
  }
  function tesadufi() {
    for (;;) { const l = []; for (const n of FILO) { const ola = []; for (let x = 0; x < N * N; x++) for (const d of n > 1 ? [false, true] : [false]) { const k = xanalar(x, n, d); if (sigir(k, l)) ola.push(k); } if (!ola.length) break; l.push(ola[Math.floor(Math.random() * ola.length)]); } if (l.length === FILO.length) return l; }
  }
  /* Bir atış: v — lövhənin açıq hissəsi (. naməlum, o boş, x yaralı, # batmış) */
  function vur(gemiler, v, x) {
    const a = v.split(''), k = gemiler.find((l) => l.includes(x)); if (!k) { a[x] = 'o'; return { v: a.join(''), n: 'bos', g: [x] }; }
    a[x] = 'x'; if (!k.every((y) => a[y] === 'x')) return { v: a.join(''), n: 'vur', g: [x] };
    k.forEach((y) => qonsu(y).forEach((z) => { if (a[z] === '.') a[z] = 'o'; })); k.forEach((y) => { a[y] = '#'; }); // batan geminin ətrafı boşdur
    return { v: a.join(''), n: 'bat', g: k };
  }
  const batan = (gemiler, v) => gemiler.filter((k) => v[k[0]] === '#').map((k) => k.length);

  /* Sahibin telefonunda əmrlər. true qaytarırsa, vəziyyət dəyişib */
  function emr(R, id, a, v, { sah, on, bildir }) {
    const M = R.gm, i = M && M.l ? M.l.findIndex((x) => x.id === id) : -1, var_ = (y) => on.some((o) => o.id === y);
    const bas = (l, nov) => { R.gno = (R.gno || 0) + 1; R.rejim = R.hal = 'gemi'; R.faul = null; R.gx = [null, null]; R.gm = { hal: 'duz', no: R.gno, l: l.map((y) => ({ id: y, hazir: false, v: BOS, bat: [] })), nov, son: null, qalib: -1 }; return true; };
    if (a === 'gemi' && sah && R.hal === 'lobbi') {
      if (on.length < 2) { bildir('Oyun üçün ən azı 2 nəfər qoşulmalıdır.'); return false; }
      if (on.length === 2) return bas(on.map((o) => o.id), Math.floor(Math.random() * 2));
      R.rejim = R.hal = 'gemi'; R.gm = { hal: 'kim', no: 0 }; return true;
    }
    if (R.hal !== 'gemi' || !M) return false;
    if (a === 'gemikim' && sah && M.hal === 'kim' && Array.isArray(v) && v.length === 2 && v[0] !== v[1] && v.every(var_)) return bas(v, Math.floor(Math.random() * 2));
    if (a === 'gemibasqa' && sah && M.hal !== 'kim') { R.gm = { hal: 'kim', no: M.no }; R.gx = null; return true; }
    if (a === 'gemihazir' && i >= 0 && M.hal === 'duz' && duzgun(v)) { R.gx[i] = v.map((k) => k.slice()); M.l[i].hazir = true; if (M.l.every((x) => x.hazir)) M.hal = 'gedir'; return true; }
    if (a === 'gemideyis' && i >= 0 && M.hal === 'duz' && M.l[i].hazir) { M.l[i].hazir = false; R.gx[i] = null; return true; }
    const bitir = (q) => { M.hal = 'son'; M.qalib = q; M.l.forEach((x, k) => { x.g = R.gx[k]; }); const o = R.oy.find((x) => x.id === M.l[q].id); if (o) o.xal += XAL; return true; };
    if (a === 'gemivur' && M.hal === 'gedir' && i === M.nov && Number.isInteger(v)) {
      const q = 1 - i, y = M.l[q]; if (y.v[v] !== '.') return false;
      const s = vur(R.gx[q], y.v, v); y.v = s.v; y.bat = batan(R.gx[q], s.v); M.son = { no: ((M.son && M.son.no) || 0) + 1, q, x: v, n: s.n, g: s.g };
      if (y.bat.length === FILO.length) return bitir(i);
      if (s.n === 'bos') M.nov = q; return true;
    }
    if (a === 'gemiteslim' && M.hal === 'gedir' && i >= 0) { M.teslim = true; return bitir(1 - i); }
    if (a === 'gemiyeni' && M.hal === 'son' && (sah || i >= 0)) { if (!M.l.every((x) => var_(x.id))) { if (sah) bildir('Oyunçulardan biri otaqda deyil.'); return false; } return bas(M.l.map((x) => x.id), 1 - M.qalib); } // uduzan başlayır
    return false;
  }

  /* Ekran: hamıda. d — otağın köməkçiləri */
  function qur(d) {
    const YER = 'basa-sal-gemi', { $, h, SES } = d;
    let duz = null, gozle = null, secilen = []; // duz: öz düzülüşüm; gozle: göndərilən atış
    const oxu = () => { try { return JSON.parse(localStorage.getItem(YER) || 'null'); } catch { return null; } };
    const yadda = () => { try { localStorage.setItem(YER, JSON.stringify(duz)); } catch {} };
    const acar = (D) => `${D.ep}/${D.gm.no}`, sirada = () => duz.g.findIndex((k) => !k);
    function hazirla(D) { if (duz && duz.acar === acar(D)) return; const x = oxu(); duz = x && x.acar === acar(D) ? x : { acar: acar(D), g: FILO.map(() => null), sec: 0, dik: false }; gozle = null; }
    const dikdir = (k) => k.length > 1 && k[1] - k[0] === N;
    function lovha(v, gemiler, { act = '', son = null, sinif = '', sec = -1, ad = '' } = {}) {
      const yer = new Map(); (gemiler || []).forEach((k, i) => k && k.forEach((x, j) => yer.set(x, { i, j, n: k.length, dik: dikdir(k) })));
      const batmis = new Set([...v].flatMap((c, x) => (c === '#' ? [x] : [])));
      const bir = (x) => {
        const y = yer.get(x), c = v[x], yeni = son && son.g.includes(x); let s = '';
        if (y) s += ` gemi${y.dik ? ' dik' : ''}${y.j === 0 ? ' bas' : ''}${y.j === y.n - 1 ? ' son' : ''}${y.i === sec ? ' sec' : ''}`;
        s += c === 'o' ? ' bosh' : c === 'x' ? ' vur' : batmis.has(x) ? ' bat' : ''; if (yeni) s += ` yeni ${son.n}`;
        const ad_ = `${'ABCDEFGH'[x % N]}${Math.floor(x / N) + 1}${c === 'o' ? ', boş' : c === 'x' ? ', yaralı' : c === '#' ? ', batıb' : ''}`;
        return act ? `<button class="x${s}" data-act="${act}" data-v="${x}" aria-label="${ad_}" ${c !== '.' && act === 'o-gemivur' ? 'disabled' : ''}><i></i></button>` : `<span class="x${s}"><i></i></span>`;
      };
      return `<div class="lovha ${sinif}" ${act ? 'role="group"' : 'role="img"'} aria-label="${h(ad)}">${Array.from({ length: N * N }, (_, x) => bir(x)).join('')}</div>`;
    }
    const filo = (bat, ad) => { const q = [...bat]; return `<div class="filo" role="img" aria-label="${ad}: ${FILO.length - bat.length} gəmi qalıb">${FILO.map((n) => { const i = q.indexOf(n); if (i >= 0) q.splice(i, 1); return `<span class="${i >= 0 ? 'bat' : ''}">${'<i></i>'.repeat(n)}</span>`; }).join('')}</div>`; };
    const alt = () => (d.sahib() ? '<button class="link" data-act="o-et" data-v="lobbi">Otağın menyusu</button>' : '<button class="link" data-act="o-cix">Otaqdan çıx</button>');

    function ekran(D) {
      const M = D.gm, i = M.l ? M.l.findIndex((x) => x.id === d.men) : -1, adi = (k) => d.adi(M.l[k].id); let ic;
      if (M.hal === 'kim') {
        const on = D.oy.filter((o) => o.on); secilen = secilen.filter((x) => on.some((o) => o.id === x));
        ic = d.sahib() ? `<h1>Kim döyüşür?</h1><p class="qayda">İki nəfər seçin, qalanlar izləyəcək.</p><div class="gkim">${on.map((o) => `<button class="d ikinci" data-act="o-gemisec" data-v="${h(o.id)}" aria-pressed="${secilen.includes(o.id)}">${h(o.ad)}</button>`).join('')}</div><button class="d esas" data-act="o-gemibasla" ${secilen.length === 2 ? '' : 'disabled'}>Başla</button>` : '<h1>Gəmi döyüşü</h1><p class="qayda">Otaq sahibi iki oyunçu seçir…</p>';
        return `<div class="gemiler">${ic}${alt()}</div>`;
      }
      if (M.hal === 'duz' && i < 0) ic = `<h1>Gəmilər düzülür</h1><p class="qayda">${M.l.map((x, k) => `${adi(k)}: ${x.hazir ? 'hazırdır' : 'düzür…'}`).join('<br>')}</p>`;
      else if (M.hal === 'duz') {
        hazirla(D); const hazir = M.l[i].hazir, qal = duz.g.filter((k) => !k).length;
        if (hazir) ic = `<h1>Gəmilərin hazırdır</h1><p class="qayda">${adi(1 - i)} hələ düzür…</p>${lovha(BOS, duz.g, { ad: 'Mənim gəmilərim' })}<button class="link" data-act="o-et" data-v="gemideyis">Yerlərini dəyiş</button>`;
        else ic = `<h1>Gəmilərini düz</h1><p class="qayda">${qal ? 'Gəmini seç, xanaya toxun. Gəmilər toxunmasın.' : 'Yerini dəyişmək üçün gəmiyə toxun.'}</p>
          <div class="tersane">${FILO.map((n, k) => `<button data-act="o-gemial" data-v="${k}" class="${duz.g[k] ? 'qoyulub' : ''}" aria-pressed="${duz.sec === k}" aria-label="${n} xanalıq gəmi${duz.g[k] ? ', qoyulub' : ''}">${'<i></i>'.repeat(n)}</button>`).join('')}</div>
          ${lovha(BOS, duz.g, { act: 'o-gemiqoy', sec: duz.sec, ad: 'Mənim gəmilərim' })}
          <div class="gduyme"><button class="d ikinci" data-act="o-gemicevir">Çevir: ${duz.dik ? 'şaquli' : 'üfüqi'}</button><button class="d ikinci" data-act="o-gemitesaduf">Təsadüfi düz</button></div>
          <button class="d esas" data-act="o-gemihazir" ${qal ? 'disabled' : ''}>${qal ? `${qal} gəmi qalıb` : 'Hazıram'}</button>`;
      } else if (i < 0) { // izləyən: iki lövhə, gəmilərin yeri göstərilmir
        ic = `<h1>${M.hal === 'son' ? `${adi(M.qalib)} uddu!` : `${adi(M.nov)} vurur`}</h1><div class="gizle">${M.l.map((x, k) => `<div><p>${adi(k)}</p>${lovha(x.v, x.g, { son: M.son && M.son.q === k ? M.son : null, ad: adi(k) })}${filo(x.bat, adi(k))}</div>`).join('')}</div>`;
      } else {
        hazirla(D); const q = 1 - i, men_ = M.l[i], o = M.l[q], novbem = M.hal === 'gedir' && M.nov === i, s = M.son, bit = M.hal === 'son';
        const yox = !bit && !D.oy.some((x) => x.id === o.id && x.on);
        const xeber = yox ? `${adi(q)} otaqda deyil. Qayıdanda oyun davam edəcək.` : bit ? (M.teslim ? (M.qalib === i ? `${adi(q)} təslim oldu.` : 'Təslim oldun.') : M.qalib === i ? 'Bütün gəmilərini batırdın.' : 'Bütün gəmilərin batdı.')
          : !s ? (novbem ? 'Bir xanaya toxun.' : 'Birinci o başlayır.') : s.q === q ? (s.n === 'bat' ? 'Batırdın! Davam et.' : s.n === 'vur' ? 'Dəydi! Gəminin qalanını tap.' : 'Boşa getdi, növbə keçdi.') : s.n === 'bat' ? 'Bir gəmini batırdı.' : s.n === 'vur' ? 'Gəmin yaralandı.' : 'O boşa atdı.';
        ic = `<h1>${bit ? (M.qalib === i ? `Uddun! +${XAL}` : 'Uduzdun') : novbem ? 'Sənin növbən: vur!' : `${adi(M.nov)} vurur…`}</h1><p class="qayda" role="status">${xeber}</p>
          <div class="gbas"><b>${adi(q)}</b>${filo(o.bat, adi(q))}</div>${lovha(o.v, o.g, { act: bit ? '' : 'o-gemivur', son: s && s.q === q ? s : null, sinif: novbem || bit ? '' : 'gozleyir', ad: `${adi(q)} lövhəsi` })}
          <div class="gbas"><b>Mənim gəmilərim</b>${filo(men_.bat, 'Mənim')}</div>${lovha(men_.v, duz.g.every(Boolean) ? duz.g : men_.g, { son: s && s.q === i ? s : null, sinif: 'kicik', ad: 'Mənim gəmilərim' })}`;
      }
      if (M.hal === 'son') { const duyme = `${i >= 0 || d.sahib() ? '<button class="d esas" data-act="o-et" data-v="gemiyeni">Yenidən oyna</button>' : ''}${d.sahib() && D.oy.filter((o) => o.on).length > 2 ? '<button class="d ikinci" data-act="o-et" data-v="gemibasqa">Başqa oyunçular</button>' : ''}`; ic = (i < 0 ? ic.replace('</h1>', '</h1>' + duyme) : ic.replace('</p>', '</p>' + duyme)) + `<div class="oxal">${d.xallar()}</div>`; }
      return `<div class="gemiler">${ic}${M.hal === 'gedir' && i >= 0 ? '<button class="link" data-act="o-gemiteslim">Təslim ol</button>' : ''}${alt()}</div>`;
    }
    const yenile = () => { const D = d.D(); if (D && D.hal === 'gemi' && $('#osehne')) d.deyis($('#osehne'), ekran(D)); };
    /* Yeni atışın səsi və vibrasiyası */
    function geldi(evvel, D) {
      const M = D.gm, e = evvel && evvel.hal === 'gemi' && evvel.gm && evvel.gm.no === M.no ? evvel.gm : null; if (gozle && (!e || M.hal !== 'gedir' || (M.son && M.son.no !== gozle.no))) gozle = null;
      if (!e) return; const s = M.son, i = M.l ? M.l.findIndex((x) => x.id === d.men) : -1;
      if (s && (!e.son || e.son.no !== s.no)) { SES.cal({ bos: 'su', vur: 'deydi', bat: 'partlayis' }[s.n]); if (s.n !== 'bos') SES.titre(s.n === 'bat' ? [120, 60, 260] : 90); }
      if (M.hal === 'son' && e.hal !== 'son') setTimeout(() => SES.cal(i >= 0 && M.qalib !== i ? 'bitdi' : 'qalib'), 700);
      else if (M.hal === 'gedir' && M.nov === i && (e.hal !== 'gedir' || e.nov !== i)) SES.titre([60, 50, 60]);
    }
    function vurGonder() { gozle.vaxt = Date.now(); d.et('gemivur', gozle.x); }
    function tik() { const D = d.D(); if (gozle && D && D.hal === 'gemi' && Date.now() - gozle.vaxt > 2500) vurGonder(); } // yolda itən atış
    function qoy(x) {
      const l = duz.g, i = l.findIndex((k) => k && k.includes(x));
      if (i >= 0) { if (duz.sec === i) return cevir(); duz.sec = i; duz.dik = l[i].length > 1 ? dikdir(l[i]) : duz.dik; return yenile(); }
      if (duz.sec < 0) return; const k = yerTap(x, duz.sec, duz.dik); if (!k) return d.bildir('Bura sığmır. Gəmilər bir-birinə toxunmasın.');
      const teze = !l[duz.sec]; l[duz.sec] = k; if (teze) duz.sec = sirada(); yadda(); yenile();
    }
    /* Toxunulan xana gəminin içində qalmaqla uyğun gələn ilk yer */
    function yerTap(x, i, dik) { const basqa = duz.g.filter((_, j) => j !== i), n = FILO[i], ad = dik ? N : 1, u = dik ? Math.floor(x / N) : x % N; for (let a = 0; a < n && a <= u; a++) { const k = xanalar(x - a * ad, n, dik); if (sigir(k, basqa)) return k; } return null; }
    function cevir() {
      const k = duz.sec >= 0 && duz.g[duz.sec]; if (k && k.length > 1) { const y = yerTap(k[0], duz.sec, !dikdir(k)); if (!y) return d.bildir('Burada çevrilmir, yer yoxdur.'); duz.g[duz.sec] = y; duz.dik = dikdir(y); yadda(); } else duz.dik = !duz.dik;
      yenile();
    }
    const act = {
      'o-gemisec': (v) => { secilen = secilen.includes(v) ? secilen.filter((x) => x !== v) : [...secilen, v].slice(-2); yenile(); }, 'o-gemibasla': () => d.et('gemikim', secilen),
      'o-gemial': (v) => { duz.sec = +v; const k = duz.g[+v]; if (k && k.length > 1) duz.dik = dikdir(k); yenile(); }, 'o-gemiqoy': (v) => qoy(+v), 'o-gemicevir': cevir,
      'o-gemitesaduf': () => { duz.g = tesadufi(); duz.sec = -1; yadda(); yenile(); }, 'o-gemihazir': () => { SES.oyat(); duz.sec = -1; yadda(); if (duzgun(duz.g)) d.et('gemihazir', duz.g); },
      'o-gemivur': (v) => { const D = d.D(), M = D && D.gm; if (!M || M.hal !== 'gedir' || gozle) return; if (M.l[M.nov].id !== d.men) return d.bildir('İndi növbə qarşı tərəfdədir.'); SES.oyat(); const b = $(`#osehne [data-act=o-gemivur][data-v="${+v}"]`); gozle = { x: +v, no: M.son ? M.son.no : 0 }; if (b) b.classList.add('atilir'); vurGonder(); },
      'o-gemiteslim': async () => { if (await d.sor('Təslim olursunuz? Qarşı tərəf udacaq.', 'Təslim ol')) d.et('gemiteslim'); }
    };
    return { yenile, geldi, tik, act };
  }
  g.GEMI = { N, FILO, XAL, BOS, duzgun, tesadufi, vur, xanalar, sigir, emr, qur };
})(typeof window !== 'undefined' ? window : globalThis);
