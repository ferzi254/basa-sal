/* «Mafiya»: 5-10 nəfər. Aparıcı proqramın özüdür: rolları paylayır, gecəni və gündüzü idarə edir, səsləri sayır. Adam çatmayanda yerlərdə Miray və dostları oynayır.
   Rollar: m mafiya, h həkim, k komissar, s dinc sakin. Fazalar (M.faz): rol → gece → seher → gunduz → ses → hokm → gece …
   Hər oyunçu: rol, sag (sağdır), aciq (rolu hamıya açılıb), gc (gecə seçimi), ses (səsi: nömrə, -1 bitərəf, null hələ verməyib), bil (komissarın yoxladıqları),
   sb (şübhə xalı: səsvermələrin nəticəsindən yığılır, hamı görür), sonx (həkimin dünən qoruduğu), dedi (gündüz danışıb), dn (bu gün neçə dəfə danışıb), kc (səsverməyə hazırdır), hz (rolunu görüb).
   Rollar otağın vəziyyətində gedir, ekranda isə hər kəs yalnız özünə aid olanı görür (kart oyunlarında əldəki kartlar kimi) */
(function (g) {
  const { XAL, qaris } = g.MASA, ROL = { m: 'Mafiya', h: 'Həkim', k: 'Komissar', s: 'Dinc sakin' };
  const IZAH = { m: 'Gecə birini seçib oyundan çıxarırsan. Gündüz özünü dinc sakin kimi göstər.', h: 'Hər gecə bir nəfəri qoruyursan, özünü də. Eyni adamı dalbadal iki gecə qorumaq olmur.', k: 'Hər gecə bir nəfəri yoxlayırsan: mafiyadır, yoxsa yox.', s: 'Gecə yatırsan. Gündüz mafiyanı tapıb səs verirsən.' };
  /* Adamı gözləmə müddəti (ms): hər dəyişiklikdən sonra yenidən sayılır. Yalnız botlar qalanda aparıcı ləngimir */
  const VAXT = { rol: 20000, gece: 35000, gunduz: 60000, ses: 35000 }, mafSay = (n) => (n < 6 ? 1 : 2), botdur = (x) => !!(x.bot || x.evez);
  const nomreler = (M, f) => M.l.flatMap((x, i) => (f(x, i) ? [i] : [])), saglar = (M) => nomreler(M, (x) => x.sag);

  function basla(M, X, zer) {
    const n = M.l.length, r = qaris([...Array(mafSay(n)).fill('m'), 'h', 'k', ...Array(n - mafSay(n) - 2).fill('s')], zer);
    M.l.forEach((x, i) => { Object.assign(x, { rol: r[i], sag: true, aciq: false, gc: null, ses: null, bil: {}, sonx: -1, dedi: false, dn: 0, kc: false, sb: 0, hz: botdur(x) }); });
    M.faz = 'rol'; M.gun = 0; M.xb = null; M.soz = []; M.iddia = -1; M.uddu = '';
  }
  /* Gecə i oyunçusu j-ni seçə bilərmi: mafiya öz adamını, həkim dünən qoruduğunu, komissar özünü və artıq yoxladığını seçmir */
  const gecOlar = (M, i, j) => { const o = M.l[i], x = M.l[j]; return !!x && x.sag && (o.rol === 'm' ? x.rol !== 'm' : o.rol === 'h' ? j !== o.sonx : o.rol === 'k' ? j !== i && !(j in o.bil) : false); };
  const gecIsi = (M, i) => M.l[i].sag && M.l[i].rol !== 's' && M.l[i].gc === null && M.l.some((_, j) => gecOlar(M, i, j));
  /* İndi kimin işi var */
  const kim = (M) => (M.faz === 'rol' ? nomreler(M, (x) => !x.hz) : M.faz === 'gece' ? nomreler(M, (x, i) => gecIsi(M, i)) : M.faz === 'gunduz' ? nomreler(M, (x) => x.sag && (botdur(x) ? !x.dedi : !x.kc)) : M.faz === 'ses' ? nomreler(M, (x) => x.sag && x.ses === null) : []);

  function qalibYoxla(M) {
    const m = nomreler(M, (x) => x.sag && x.rol === 'm').length, s = saglar(M).length - m; if (m && m < s) return false;
    M.uddu = m ? 'm' : 's'; M.qalib = nomreler(M, (x) => (x.rol === 'm') === !!m); M.l.forEach((x) => { x.aciq = true; }); M.hal = 'son'; return true;
  }
  function geceBasla(M) { M.gun++; M.faz = 'gece'; M.soz = []; M.l.forEach((x) => { x.gc = null; x.ses = null; }); }
  /* Gecənin nəticəsi: mafiyanın çoxunun seçdiyi (bərabərdirsə, birinci mafiyanın seçdiyi) adam çıxır, əgər həkim onu qorumayıbsa */
  function seherAc(M) {
    const maf = nomreler(M, (x) => x.sag && x.rol === 'm' && x.gc !== null).map((i) => M.l[i].gc), say = (j) => maf.filter((y) => y === j).length, hedef = maf.length ? maf.slice().sort((a, b) => say(b) - say(a) || maf.indexOf(a) - maf.indexOf(b))[0] : -1;
    let xilas = -1; M.l.forEach((x) => { if (!x.sag) return; if (x.rol === 'h') { xilas = x.gc === null ? -1 : x.gc; x.sonx = xilas; } if (x.rol === 'k' && x.gc !== null) x.bil[x.gc] = M.l[x.gc].rol === 'm'; });
    const olen = hedef >= 0 && hedef !== xilas ? hedef : -1; if (olen >= 0) { M.l[olen].sag = false; M.l[olen].aciq = true; }
    M.xb = { n: 'gece', kim: olen, xilas: hedef >= 0 && hedef === xilas, hucum: hedef >= 0 }; M.faz = 'seher';
  }
  function gunduzBasla(M) { M.faz = 'gunduz'; M.soz = []; M.l.forEach((x) => { x.dedi = false; x.dn = 0; x.kc = false; x.ses = null; }); }
  /* Səslərin sayılması: ən çox səs alan çıxır. Bərabərlikdə və ya cəmi bir səs toplananda heç kim çıxmır */
  function hokmVer(M) {
    const say = M.l.map((_, j) => M.l.filter((x) => x.sag && x.ses === j).length), en = Math.max(...say), l = say.flatMap((c, j) => (c === en ? [j] : [])), cixan = en > (saglar(M).length > 2 ? 1 : 0) && l.length === 1 ? l[0] : -1;
    if (cixan >= 0) { // çıxanın rolu açılır: günahsıza səs verənlər şübhəli, mafiyaya səs verənlər etibarlı görünür
      const maf = M.l[cixan].rol === 'm'; M.l.forEach((x, j) => { if (j === cixan || !x.sag || x.ses === null) return; x.sb += x.ses === cixan ? (maf ? -1.5 : 1) : maf ? 0.7 : 0; }); M.l[cixan].sag = false; M.l[cixan].aciq = true;
    }
    M.xb = { n: 'ses', kim: cixan, beraber: en > 0 && l.length > 1, say }; M.faz = 'hokm';
  }
  /* Gediş: ['hz'] rolumu gördüm; ['g', kim] gecə seçimi; ['d', kim, növ, variant] gündüz deyilən söz (s şübhə, k «komissaram, mafiyadır», t «komissaram, təmizdir», o özünü müdafiə);
     ['kec'] səsverməyə hazıram; ['s', kim və ya -1] səs */
  function et(M, X, i, v) {
    if (!Array.isArray(v)) return false; const o = M.l[i], [n, j, nov, vr] = v, sagdir = Number.isInteger(j) && j >= 0 && j < M.l.length && M.l[j].sag;
    if (n === 'hz') { if (M.faz !== 'rol' || o.hz) return false; o.hz = true; return true; } if (!o.sag) return false;
    if (n === 'g') { if (M.faz !== 'gece' || o.gc !== null || !Number.isInteger(j) || !gecOlar(M, i, j)) return false; o.gc = j; return true; }
    if (n === 'd') {
      if (M.faz !== 'gunduz' || o.dn >= 4 || !['s', 'k', 't', 'o'].includes(nov) || !Number.isInteger(vr) || vr < 0 || vr > 9 || (nov === 'o' ? j !== -1 : !sagdir || j === i)) return false;
      o.dn++; o.dedi = true; M.soz = [...M.soz, { q: i, j, n: nov, v: vr }].slice(-14); if (nov === 'k' || nov === 't') M.iddia = i; return true;
    }
    if (n === 'kec') { if (M.faz !== 'gunduz' || o.kc) return false; o.kc = true; return true; }
    if (n === 's') { if (M.faz !== 'ses' || o.ses !== null || !(j === -1 || (sagdir && j !== i))) return false; o.ses = j; return true; }
    return false;
  }
  /* Aparıcı. Botun işi varsa, əvvəl o edir; iş yalnız adamlarda qalanda vaxt sayılır, heç kimdə qalmayanda dərhal davam edir */
  function oz(M) {
    const l = kim(M), f = M.faz; if (l.some((i) => botdur(M.l[i]))) return null; const gozle = l.length > 0;
    if (f === 'rol') return { k: 'rol' + gozle, ms: gozle ? VAXT.rol : 1200, et: () => geceBasla(M) };
    if (f === 'gece') return { k: 'gece' + M.gun + gozle, ms: gozle ? VAXT.gece : 1800, et: () => seherAc(M) };
    if (f === 'seher') return { k: 'seher' + M.gun, ms: 4500, et: () => { if (!qalibYoxla(M)) gunduzBasla(M); } };
    if (f === 'gunduz') return { k: 'gunduz' + M.gun + gozle, ms: gozle ? VAXT.gunduz : 1500, et: () => { M.faz = 'ses'; M.l.forEach((x) => { x.ses = null; }); } };
    if (f === 'ses') return { k: 'ses' + M.gun + gozle, ms: gozle ? VAXT.ses : 1500, et: () => hokmVer(M) };
    return { k: 'hokm' + M.gun, ms: 4500, et: () => { if (!qalibYoxla(M)) geceBasla(M); } };
  }

  /* Botlar: yalnız öz rolunun bildiyini bilir. Komissar tapdığını gündüz deyir, mafiya günahsızı günahlandırır, şəhər deyilənlərə və səslərə baxır */
  function bot(M, X, i, zer = Math.random) {
    const o = M.l[i]; if (!kim(M).includes(i)) return null; const sag = saglar(M).filter((j) => j !== i), sec = (l) => l[Math.floor(zer() * l.length)], mafiya = o.rol === 'm';
    if (M.faz === 'rol') return ['hz'];
    if (M.faz === 'gece') {
      const l = M.l.flatMap((_, j) => (gecOlar(M, i, j) ? [j] : [])), yoldas = mafiya && M.l.find((x, j) => j !== i && x.sag && x.rol === 'm' && x.gc !== null);
      if (yoldas && zer() < 0.8) return ['g', yoldas.gc]; return ['g', o.rol !== 'k' && l.includes(M.iddia) && zer() < (mafiya ? 0.7 : 0.5) ? M.iddia : sec(l)]; // komissaram deyən mafiyanın hədəfi, həkimin qoruduğudur
    }
    if (M.faz === 'gunduz') {
      const tapdi = o.rol === 'k' ? sag.find((j) => o.bil[j] === true) : undefined; if (tapdi !== undefined) return ['d', tapdi, 'k', Math.floor(zer() * 3)];
      const l = sag.filter((j) => !(mafiya && M.l[j].rol === 'm') && !(o.rol === 'k' && o.bil[j] === false)), deyilen = M.soz.filter((x) => (x.n === 's' || x.n === 'k') && l.includes(x.j)).map((x) => x.j), temiz = o.rol === 'k' ? sag.find((j) => o.bil[j] === false) : undefined;
      if (M.soz.some((x) => x.j === i && x.n !== 't') && zer() < 0.6) return ['d', -1, 'o', Math.floor(zer() * 4)]; if (temiz !== undefined && zer() < 0.25) return ['d', temiz, 't', Math.floor(zer() * 2)];
      return l.length ? ['d', deyilen.length && zer() < 0.5 ? sec(deyilen) : sec(l), 's', Math.floor(zer() * 6)] : ['d', -1, 'o', Math.floor(zer() * 4)];
    }
    let en = -Infinity, hedef = -1; // səsvermə
    for (const j of sag) {
      let b = zer() * 2; for (const s of M.soz) if (s.j === j && s.q !== i) b += s.n === 'k' ? 4 : s.n === 's' ? 1.2 : s.n === 't' ? -3 : 0; b += M.l.filter((x) => x.sag && x.ses === j).length * 0.8 + M.l[j].sb * 1.3;
      if (o.rol === 'k' && j in o.bil) b += o.bil[j] ? 100 : -100; if (mafiya) b += M.l[j].rol === 'm' ? -100 : j === M.iddia ? 3 : 0; if (b > en) { en = b; hedef = j; }
    }
    return ['s', hedef];
  }

  /* ---- Ekran ---- */
  const SOZ = { s: ['{ad} mənə şübhəli gəlir.', '{ad} bu gün çox sakitdir, nəsə gizlədir.', 'Gecə ayaq səsi eşitdim. Məncə, {ad} idi.', '{ad} gözünü qaçırır, fikir verin.', 'Mənim səsim {ad} üçün hazırdır.', '{ad} dünən də özünü qəribə aparırdı.'],
    k: ['Mən komissaram: {ad} mafiyadır, yoxlamışam!', 'Komissar mənəm. {ad} mafiyadır, mənə inanın!', 'Gecə {ad} haqqında yoxlama apardım: mafiyadır.'], t: ['Mən komissaram: {ad} təmizdir.', '{ad} dinc sakindir, yoxlamışam.'],
    o: ['Mən dinc sakinəm, vallah.', 'Mənə niyə baxırsınız? Mən heç nə etməmişəm.', 'Məndən şübhələnən özü mafiyadır.', 'Gecə yatmışdım, şahidim yastığımdır.'] };
  const SEHNE = { rol: '<path d="M14 22h36l-4-12q-1-4-6-4H24q-5 0-6 4z" fill="#10181a"/><rect x="8" y="21" width="48" height="6" rx="3" fill="#10181a"/><rect x="17" y="15" width="30" height="4" fill="#d81f2a"/><path d="M19 38q6.500-7 13 0q6.500-7 13 0q-6.500 6-13 1.500q-6.500 4.500-13-1.500z" fill="#10181a"/>',
    gece: '<circle cx="32" cy="26" r="17" fill="#ffe9a8"/><circle cx="40" cy="20" r="15" fill="var(--masa)"/><path d="M12 14l1.500 3.500 3.500 1.500-3.500 1.500L12 24l-1.500-3.500L7 19l3.500-1.500zM50 34l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1z" fill="#fff"/>',
    gunduz: '<circle cx="32" cy="26" r="11" fill="#ffc02e"/><path d="M32 6v6M32 40v6M12 26h6M46 26h6M18 12l4.200 4.200M41.800 35.800L46 40M46 12l-4.200 4.200M22.200 35.800L18 40" stroke="#ffc02e" stroke-width="4" stroke-linecap="round"/>',
    ses: '<rect x="13" y="22" width="38" height="22" rx="4" fill="#fff"/><rect x="23" y="20" width="18" height="5" rx="2" fill="#10181a"/><path d="M27 6h10l3 12H24z" fill="#ffc02e"/><path d="M24 33l5 5 10-10" stroke="#1e8a4c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' };
  function ekran(M, i, U) {
    const men = i >= 0 ? M.l[i] : null, sag = !!men && men.sag, olu = !!men && !men.sag, l = kim(M), mende = l.includes(i), f = M.faz, ad = (j) => U.ad(j), xb = M.xb;
    const S = Number.isInteger(U.L.s) && M.l[U.L.s] && M.l[U.L.s].sag ? U.L.s : (U.L.s = null), gorur = (j) => M.l[j].aciq || j === i || olu || (!!men && men.rol === 'm' && M.l[j].rol === 'm');
    const secile = (j) => sag && M.l[j].sag && (f === 'gece' ? mende && gecOlar(M, i, j) : f === 'gunduz' ? j !== i && men.dn < 4 : f === 'ses' ? mende && j !== i : false);
    const kart = (x, j) => {
      const r = gorur(j) ? x.rol : '', sesi = f === 'ses' || f === 'hokm' ? M.l.filter((y) => y.ses === j).length : 0, hedef = f === 'gece' && sag && men.rol === 'm' ? M.l.filter((y) => y.sag && y.rol === 'm' && y.gc === j).length : 0, bilir = sag && men.rol === 'k' && j in men.bil ? (men.bil[j] ? 'mafiyadır' : 'təmizdir') : '';
      const hal = !x.sag ? `${ROL[x.rol]} idi` : r && j !== i ? ROL[r] : bilir || ((f === 'ses' || f === 'hokm') && x.ses !== null ? (x.ses < 0 ? 'bitərəf' : `→ ${ad(x.ses)}`) : f === 'ses' ? 'düşünür…' : j === i ? 'sən' : '');
      return `<button class="mfo${x.sag ? '' : ' olu'}${S === j ? ' secili' : ''}${secile(j) ? ' olar' : ''}${r ? ' r-' + r : ''}${bilir ? (men.bil[j] ? ' b-m' : ' b-t') : ''}" data-act="o-m" data-v="p${j}" ${secile(j) ? '' : 'aria-disabled="true"'} aria-pressed="${S === j}">${g.PROFIL && g.PROFIL.uz ? g.PROFIL.uz(x.sk, x.ad, 44) : ''}<b>${U.ozad(j)}</b><small>${hal}</small>${sesi ? `<i>${sesi}</i>` : ''}${hedef ? '<em>hədəf</em>' : ''}</button>`;
    };
    const yoldas = men && men.rol === 'm' ? nomreler(M, (x, j) => j !== i && x.rol === 'm').map(ad) : [], gozle = l.length && !l.some((j) => botdur(M.l[j]));
    const saat = gozle && VAXT[f] ? `<i class="msaat" data-son="${U.L.t0 + VAXT[f]}" data-uz="${VAXT[f]}" ${mende ? 'data-men="1"' : ''} aria-hidden="true"><b></b></i>` : '';
    const gecem = sag && men.gc !== null ? (men.rol === 'k' ? `Yoxladığın ${ad(men.gc)}: ${men.bil[men.gc] ? 'mafiyadır!' : 'təmizdir.'}` : men.rol === 'h' ? `Bu gecə ${men.gc === i ? 'özünü' : ad(men.gc)} qorudun.` : '') : '';
    let xeber, alt = '';
    if (f === 'rol') { xeber = 'Rollar paylandı. Rolunu heç kimə göstərmə.'; alt = mende ? '<button class="d esas" data-act="o-m" data-v="hz">Rolumu gördüm, hazıram</button>' : '<p>Hamı hazır olanda gecə başlayır…</p>'; }
    else if (f === 'gece') {
      xeber = `<b>${M.gun}-ci gecə.</b> ${!mende ? (sag && men.rol !== 's' && men.gc !== null ? 'Seçimin qəbul olundu, səhəri gözlə…' : 'Şəhər yatır, mafiya oyaqdır…') : men.rol === 'm' ? 'Mafiya oyanır: kimi oyundan çıxarırsan?' : men.rol === 'h' ? 'Həkim oyanır: bu gecə kimi qoruyursan?' : 'Komissar oyanır: kimi yoxlayırsan?'}`;
      alt = mende ? (S === null ? '<p>Oyunçunun üstünə toxun.</p>' : `<button class="d esas" data-act="o-m" data-v="tesdiq">${men.rol === 'm' ? `${ad(S)} oyundan çıxsın` : men.rol === 'h' ? (S === i ? 'Özümü qoruyuram' : `${ad(S)} qorunsun`) : `${ad(S)} yoxlanılsın`}</button>`) : '';
    } else if (f === 'seher') xeber = `<b>Səhər açıldı.</b> ${xb.kim >= 0 ? `Bu gecə ${ad(xb.kim)} oyundan çıxarıldı. O, ${ROL[M.l[xb.kim].rol].toLowerCase()} idi.` : xb.xilas ? 'Mafiya gəlmişdi, amma həkim vaxtında çatdı: heç kim çıxmadı.' : 'Gecə sakit keçdi, heç kim çıxmadı.'}${gecem ? ` <b>${gecem}</b>` : ''}`;
    else if (f === 'gunduz') {
      xeber = `<b>${M.gun}-ci gün.</b> Müzakirə edin: mafiya kimdir? Yazışmada və ya səslə danışın.`;
      alt = sag ? `${S !== null ? `<div class="mfiki"><button class="d ikinci" data-act="o-m" data-v="sub">${ad(S)}: şübhələnirəm</button><button class="d ikinci" data-act="o-m" data-v="kom">Komissaram: o, mafiyadır!</button></div>` : men.dn < 4 ? '<p>Kimdənsə şübhələnirsənsə, üstünə toxun.</p>' : ''}${men.kc ? '<p>Səsverməyə hazırsan, qalanları gözlə…</p>' : '<button class="d esas" data-act="o-m" data-v="kec">Səsverməyə keçək</button>'}` : '';
    } else if (f === 'ses') {
      xeber = `<b>Səsvermə.</b> ${mende ? 'Kimi şəhərdən çıxarırsan?' : sag ? 'Səsini verdin, qalanları gözlə…' : 'Şəhər səs verir…'}`;
      alt = mende ? `${S === null ? '' : `<button class="d esas" data-act="o-m" data-v="tesdiq">Səsim: ${ad(S)}</button>`}<button class="d ikinci" data-act="o-m" data-v="biteref">Bitərəfəm</button>` : '';
    } else xeber = `<b>Səslər sayıldı.</b> ${xb.kim >= 0 ? `${ad(xb.kim)} şəhərdən çıxarıldı. O, ${ROL[M.l[xb.kim].rol].toLowerCase()} idi.` : xb.beraber ? 'Səslər bərabər oldu, heç kim çıxarılmadı.' : 'Səs çatmadı, heç kim çıxarılmadı.'}`;
    const rolum = men ? (f === 'rol' ? `<div class="mfkart r-${men.rol}"><small>Sənin rolun</small><b>${ROL[men.rol]}</b><p>${IZAH[men.rol]}</p>${yoldas.length ? `<p>Mafiya yoldaşın: <b>${yoldas.join(', ')}</b></p>` : ''}</div>`
      : `<p class="mfrol r-${men.rol}">${olu ? 'Oyundan çıxmısan, izləyirsən. ' : ''}Rolun: <b>${ROL[men.rol]}</b>${yoldas.length ? `, yoldaşın: ${yoldas.join(', ')}` : ''}${f !== 'seher' && gecem ? `<br>${gecem}` : ''}</p>`) : '<p class="mfrol">Sən izləyirsən.</p>';
    const soz = (f === 'gunduz' || f === 'ses' || f === 'hokm') && M.soz.length ? `<ul class="mfsoz" aria-live="polite">${M.soz.slice(-6).map((x) => `<li${x.n === 'k' ? ' class="k"' : ''}><b>${U.ozad(x.q)}:</b> ${(SOZ[x.n][x.v % SOZ[x.n].length]).replace('{ad}', () => (x.j === i ? 'Sən' : x.j >= 0 ? ad(x.j) : ''))}</li>`).join('')}</ul>` : '';
    return { xeber: xeber + saat, meydan: `<div class="mfmasa f-${f}"><svg class="mfsehne" viewBox="0 0 64 48" aria-hidden="true">${SEHNE[f === 'seher' ? 'gunduz' : f === 'hokm' ? 'ses' : f]}</svg>${rolum}<div class="mfler say${M.l.length}">${M.l.map(kart).join('')}</div>${soz}</div>`, alt };
  }
  function bas(v, M, i, U) {
    const o = M.l[i], S = U.L.s, f = M.faz; if (v === 'hz') return U.et(['hz']); if (!o.sag) return U.bildir('Sən oyundan çıxmısan, izləyirsən.');
    if (v[0] === 'p') {
      const j = +v.slice(1), x = M.l[j]; if (!x || !x.sag) return; const mende = kim(M).includes(i);
      if (f === 'gece') { if (!mende) return U.bildir(o.rol === 's' ? 'Gecə dinc sakinlər yatır.' : 'Seçimini etmisən.'); if (!gecOlar(M, i, j)) return U.bildir(o.rol === 'm' ? 'O, sənin yoldaşındır.' : o.rol === 'h' ? 'Eyni adamı dalbadal iki gecə qorumaq olmur.' : j === i ? 'Özünü yoxlamağa ehtiyac yoxdur.' : 'Onu artıq yoxlamısan.'); }
      else if (f === 'gunduz') { if (j === i) return; if (o.dn >= 4) return U.bildir('Bu gün çox danışdın, səsverməni gözlə.'); } else if (f === 'ses') { if (!mende) return U.bildir('Səsini vermisən.'); if (j === i) return U.bildir('Özünə səs vermək olmur.'); } else return;
      U.L.s = S === j ? null : j; return U.yenile();
    }
    if (v === 'kec') return U.et(['kec']); if (v === 'biteref') return U.et(['s', -1]); if (!Number.isInteger(S)) return U.bildir('Əvvəl oyunçunun üstünə toxun.');
    if (v === 'tesdiq') return U.et(f === 'gece' ? ['g', S] : ['s', S]); if (v === 'sub') return U.et(['d', S, 's', 0]); if (v === 'kom') return U.et(['d', S, 'k', 0]);
  }
  function netice(M, i, U) {
    const maf = M.uddu === 'm', menim = i >= 0 && M.qalib.includes(i);
    return { bas: `${maf ? 'Mafiya uddu!' : 'Şəhər uddu!'}${menim ? ` +${XAL}` : ''}`, iz: maf ? 'Mafiya şəhərdəkilərin sayına çatdı və şəhəri ələ keçirdi.' : 'Bütün mafiya tapılıb şəhərdən çıxarıldı.',
      ic: `<div class="mnetice">${M.l.map((x, k) => `<div class="${M.qalib.includes(k) ? 'udan' : ''}"><b>${U.ozad(k)}</b><span><small>${x.sag ? 'sağ qaldı' : 'oyundan çıxdı'}</small></span><i class="mfr r-${x.rol}">${ROL[x.rol]}</i></div>`).join('')}</div>` };
  }
  const sesi = (e, M) => (e.faz === M.faz ? 'tiq' : M.faz === 'gece' ? 'su' : M.faz === 'seher' || M.faz === 'hokm' ? (M.xb && M.xb.kim >= 0 ? 'deydi' : 'tapdi') : M.faz === 'ses' ? 'saniye' : 'kec');
  g.MASA.OYUN.mafia = { ad: 'Mafiya', iz: 'Aparıcı proqramdır: gecə mafiya, gündüz səsvermə. 5-10 nəfər', SAY: [5, 6, 7, 8, 9, 10], avtosuz: true, ozmeydan: true,
    qayda: 'Proqram aparıcıdır və rolları gizli paylayır: mafiya, həkim, komissar, dinc sakinlər. Gecə mafiya birini oyundan çıxarır, həkim birini qoruyur, komissar birini yoxlayır. Gündüz hamı müzakirə edir və səs verir: ən çox səs alan şəhərdən çıxır. Bütün mafiya tapılsa, şəhər udur; mafiya şəhərdəkilərin sayına çatsa, mafiya udur.',
    basla, et, kim, oz, bot, ekran, bas, netice, sesi };
  g.MAFIA = { ROL, VAXT, mafSay, kim, gecOlar, seherAc, hokmVer, qalibYoxla };
})(typeof window !== 'undefined' ? window : globalThis);
