/* Səs effektləri, vibrasiya və mikrofonla qadağan söz nəzarəti */
(function (g) {
  let ctx = null, dinleyen = null; // dinleyen — hazırda mikrofonu açıq olan dinləyici
  // iPhone, iPad və Mac Safari: səhifə səs çalanda mikrofon xəbərsiz donur, Azərbaycan dili də yoxdur
  const ALMA = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Apple/.test(navigator.vendor || '') && /Safari/.test(navigator.userAgent));
  const oyat = () => { if (ALMA && dinleyen) return; sesAc(); };
  const sesAc = () => { try { ctx = ctx || new (g.AudioContext || g.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch {} };
  function ton(tezlik, bas, muddet, tip = 'sine', guc = 0.2) {
    if (!ctx) return;
    const o = ctx.createOscillator(), q = ctx.createGain(), t = ctx.currentTime + bas;
    o.type = tip; o.frequency.value = tezlik;
    q.gain.setValueAtTime(0.0001, t); q.gain.exponentialRampToValueAtTime(guc, t + 0.01); q.gain.exponentialRampToValueAtTime(0.0001, t + muddet);
    o.connect(q).connect(ctx.destination); o.start(t); o.stop(t + muddet + 0.02);
  }
  const EFFEKT = {
    faul() { for (let i = 0; i < 3; i++) { ton(150, i * 0.22, 0.18, 'sawtooth', 0.45); ton(158, i * 0.22, 0.18, 'square', 0.3); } },
    tapdi() { ton(660, 0, 0.12, 'triangle', 0.3); ton(990, 0.1, 0.22, 'triangle', 0.3); },
    kec() { ton(330, 0, 0.1, 'triangle', 0.2); },
    saniye() { ton(880, 0, 0.06, 'square', 0.08); },
    bitdi() { [523, 415, 330, 262].forEach((f, i) => ton(f, i * 0.16, 0.3, 'square', 0.18)); },
    tiq() { ton(1500, 0, 0.025, 'square', 0.07); },
    qalib() { [523, 659, 784, 1047].forEach((f, i) => ton(f, i * 0.1, 0.25, 'triangle', 0.28)); }
  };

  const SR = g.SpeechRecognition || g.webkitSpeechRecognition;
  // Azərbaycan dili dəstəklənmirsə, ən yaxın dil — türkcə ilə dinlə. Apple cihazlarında birbaşa türkcədən başla
  // Hər sətir bir açılma yoludur: dil, fasiləsiz dinləmə, səs kanalını tam bağlamaq. Biri alınmasa, növbətisi yoxlanır, işləyən yol yadda qalır
  const YOLLAR = ALMA ? [['tr-TR', true, false], ['tr-TR', false, true], [navigator.language || 'en-US', false, true], ['az-AZ', false, true]] : [['az-AZ', true, false], ['tr-TR', true, false]];
  let dilNo = Math.min(YOLLAR.length - 1, Math.max(0, +localStorage.getItem('basa-sal-mik') || 0)), esidib = false;
  const qeydler = []; let q0 = 0; // yoxlama pəncərəsi üçün: mikrofonda nə baş verdi
  const qeyd = (t) => { qeydler.push(`${((Date.now() - q0) / 1000).toFixed(1)} ${t}`); if (qeydler.length > 24) qeydler.shift(); if (g.SES.izle) g.SES.izle(); };
  /* Safari: səs siqnalı çalınanda mikrofonun kanalı «yalnız səsləndirmə»yə keçməsin */
  const sesNovu = (n) => { try { if (ALMA && navigator.audioSession) navigator.audioSession.type = n; } catch {} };
  /* Dinləyici: `esit(variantlar, kohne, turkce)` — tanınan mətnin bütün variantları və kart açılanda artıq deyilmiş mətn;
     `veziyyet(kod)` — mikrofonun halı */
  function dinleyici(esit, veziyyet) {
    let rec = null, istenir = false, metn = [], kesik = [], qisa = 0, basladi = 0, gozle = null, sabit = null;
    let nobet = null, bos = 0, sakit = false, acNo = 0, bitme = Promise.resolve(); // bos — dalbadal neçə dinləmə heç nə eşitməyib
    const at = () => {
      clearTimeout(gozle); clearTimeout(sabit); clearTimeout(nobet); const r = rec; rec = null; acNo++; if (!r) return;
      bitme = new Promise((ok) => { r.onend = ok; setTimeout(ok, 600); }); // növbəti dinləmə əvvəlki tam bağlanandan sonra açılsın
      try { r.abort(); } catch {}
    };
    /* Təzə dinləmə aç. iPhone birinci ifadədən və ya səhifə səs çalandan sonra xəta vermədən susur: nə mətn gəlir, nə də «bağlandı».
       Ona görə hər yeni sözdə, deyilən ifadə bitəndə və uzun sükutda dinləmə təzələnir */
    function tezele(sebeb, ms = 0, sus = false, hazirla = null) {
      if (!istenir) return;
      qeyd(sebeb); at(); sakit = sus; const no = acNo, sert = bos > 1;
      Promise.all([bitme, hazirla, new Promise((ok) => setTimeout(ok, ms || (ALMA ? 120 : 0)))]).then(async () => {
        if (ALMA && ctx) { const c = ctx; if (sert) ctx = null; await Promise.race([sert ? c.close() : c.state === 'running' ? c.suspend() : 0, new Promise((ok) => setTimeout(ok, 300))]).catch(() => {}); }
        if (istenir && !rec && no === acNo) { basladi = 0; ac(); }
      });
    }
    function ac() {
      const [dil, fasilesiz, bagla] = YOLLAR[dilNo]; qeyd(`yol ${dilNo + 1}: ${dil}`);
      if (ALMA && ctx) { if (bagla) { ctx.close().catch(() => {}); ctx = null; } else if (ctx.state === 'running') ctx.suspend().catch(() => {}); }
      const r = rec = new SR();
      // Brauzer nə açır, nə də xəta verirsə, istifadəçi bunu görsün və toxunub yenidən açsın
      clearTimeout(gozle); gozle = setTimeout(() => { if (r !== rec || !istenir) return; qeyd('cavab yoxdur'); if (esidib && bos < 3) { bos++; tezele('yenidən açılır'); } else veziyyet('gec'); }, esidib ? 2500 : 5000);
      const nobetci = (vaxt, sus) => { clearTimeout(nobet); nobet = setTimeout(() => { if (r !== rec || !istenir) return; if (!sus) bos++; tezele(sus ? 'ifadə bitdi' : 'səs gəlmir', 0, sus); }, vaxt); };
      r.lang = dil; r.continuous = fasilesiz; r.interimResults = true; r.maxAlternatives = 5;
      metn = []; kesik = [];
      r.onstart = r.onaudiostart = () => { if (r !== rec) return; clearTimeout(gozle); if (basladi) return; basladi = Date.now(); qeyd('açıldı'); nobetci(Math.min(14000, (ALMA ? 5000 : 9000) + bos * 2000), false); if (!sakit) veziyyet(bos > 2 ? 'susub' : 'dinleyir'); sakit = false; };
      r.onresult = (e) => {
        if (r !== rec) return;
        clearTimeout(gozle);
        // Hissələrin nömrəsi və mətni sonradan dəyişir, ona görə həmişə bütün mətnə baxılır
        const hisse = [];
        for (const x of Array.from(e.results)) {
          const v = Array.from(x, (a) => a.transcript.trim()).filter(Boolean);
          if (!v.length) continue;
          const son = hisse[hisse.length - 1];
          // Android eyni cümləni uzadıb yeni hissə kimi təkrar göndərir
          if (son && g.KOK.acar(v[0]).startsWith(g.KOK.acar(son[0]))) hisse.pop();
          hisse.push(v);
        }
        if (!hisse.length) return;
        const sonuncu = e.results[e.results.length - 1].isFinal; bos = 0; nobetci(ALMA ? (sonuncu ? 600 : 1800) : (sonuncu ? 1500 : 5000), true);
        if (!esidib) { esidib = true; qeyd('söz tanındı'); localStorage.setItem('basa-sal-mik', dilNo); }
        const n = Math.max(...hisse.map((v) => v.length));
        metn = Array.from({ length: n }, (_, k) => hisse.map((v) => v[k] || v[0]).join(' '));
        // Son söz hələ deyilə bilər: oxşarlıqla müqayisəni danışıq bir az dayananda bütün mətnə tətbiq et
        const turkce = !dil.startsWith('az'), bitib = sonuncu;
        clearTimeout(sabit); esit(metn, kesik, turkce, !bitib);
        if (turkce && !bitib) sabit = setTimeout(() => { if (r === rec) esit(metn, kesik, turkce, false); }, 550);
      };
      r.onerror = (e) => {
        if (r !== rec) return;
        clearTimeout(gozle);
        const x = e.error; qeyd('xəta: ' + x);
        if (ALMA && x === 'service-not-allowed') { istenir = false; veziyyet('xidmet'); }
        else if ((x === 'language-not-supported' || x === 'service-not-allowed') && dilNo < YOLLAR.length - 1) dilNo++; // onend yeni dillə açacaq
        else if (x === 'not-allowed' || x === 'service-not-allowed') { istenir = false; veziyyet('icaze'); }
        else if (x === 'language-not-supported') { istenir = false; veziyyet('dil'); }
        else if (x === 'audio-capture') { istenir = false; veziyyet('mikrofon'); }
        else if (x === 'network') veziyyet('internet');
      };
      // Brauzer dinləməni özü kəsir — dərhal davam etdir, yalnız dalbadal alınmayanda aranı aç
      r.onend = () => {
        if (r !== rec) return;
        clearTimeout(gozle); clearTimeout(nobet); rec = null; qeyd('bağlandı');
        if (!istenir) return;
        qisa = !basladi || Date.now() - basladi < 700 ? qisa + 1 : 0; basladi = 0;
        setTimeout(() => { if (istenir && !rec) ac(); }, qisa > 2 ? Math.min(4000, qisa * 500) : 60);
      };
      try { r.start(); } catch { rec = null; veziyyet('icaze'); }
    }
    const ozum = {
      basla() { if (!SR) return veziyyet('yoxdur'); istenir = true; dinleyen = ozum; bos = 0; sakit = false; q0 = Date.now(); sesNovu('play-and-record'); if (!rec) { basladi = 0; ac(); } },
      dayan() { istenir = false; if (dinleyen === ozum) { dinleyen = null; sesNovu('auto'); } at(); },
      /* İstifadəçi toxunub yenidən açır; indiyədək heç söz tanımayıbsa, növbəti yolu yoxla */
      yenile() {
        if (esidib && ALMA && istenir && navigator.mediaDevices) { // işləyib sonra susub: mikrofonu ayrıca açıb-bağlamaq telefonun səs sistemini oyadır
          bos = 2; return tezele('toxunuldu', 0, false, navigator.mediaDevices.getUserMedia({ audio: true }).then((a) => a.getTracks().forEach((x) => x.stop())).catch(() => {}).then(() => { bos = 0; }));
        }
        at(); if (!esidib) dilNo = (dilNo + 1) % YOLLAR.length; ozum.basla();
      },
      /* Apple: xəbərdarlıq çalınanda mikrofonu bağla, səs bitəndən sonra yenidən aç */
      fasile(ms) { tezele('siqnal', ms); },
      /* Yeni kart: indiyə qədər deyilənlər artıq sayılmır */
      kes() { kesik = metn; if (rec && metn.length) tezele('yeni söz'); }
    };
    return ozum;
  }

  /* Hansı söz ekranda olanda mikrofon nə yazdı: yoxlama pəncərəsində göstərilir, yalnız bu telefonda qalır */
  const eslik = new Map();
  const yazildi = (soz, metn) => { eslik.delete(soz); eslik.set(soz, metn.slice(-70)); if (eslik.size > 12) eslik.delete(eslik.keys().next().value); };

  g.SES = {
    yazildi, yazilanlar: () => [...eslik].map(([a, b]) => `${a} → ${b}`),
    oyat, dinleyici, varmi: !!SR, ALMA, qeydler, yol: () => `${dilNo + 1}/${YOLLAR.length}`,
    cal(ad) { if (g.AYAR && !g.AYAR().ses) return;
      if (ALMA && dinleyen) { if (!['faul', 'bitdi', 'qalib'].includes(ad)) return; dinleyen.fasile(1100); } // xırda siqnallar mikrofonu pozmasın
      sesAc(); try { EFFEKT[ad](); } catch {}
    },
    titre(n) { if (g.AYAR && !g.AYAR().vib) return; try { navigator.vibrate && navigator.vibrate(n); } catch {} }
  };
})(window);
