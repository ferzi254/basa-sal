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
  const DILLER = ALMA ? ['tr-TR', 'az-AZ'] : ['az-AZ', 'tr-TR'];
  let dilNo = 0;
  /* Dinləyici: `esit(variantlar, kohne, turkce)` — tanınan mətnin bütün variantları və kart açılanda artıq deyilmiş mətn;
     `veziyyet(kod)` — mikrofonun halı */
  function dinleyici(esit, veziyyet) {
    let rec = null, istenir = false, metn = [], kesik = [], qisa = 0, basladi = 0, gozle = null, islayib = false;
    const at = () => { clearTimeout(gozle); const r = rec; rec = null; if (r) try { r.abort(); } catch {} };
    function ac() {
      if (ALMA && ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
      const r = rec = new SR();
      // Brauzer nə açır, nə də xəta verirsə, istifadəçi bunu görsün və toxunub yenidən açsın
      clearTimeout(gozle); gozle = setTimeout(() => { if (r === rec && istenir) veziyyet('gec'); }, 5000);
      r.lang = DILLER[dilNo]; r.continuous = true; r.interimResults = true; r.maxAlternatives = 5;
      metn = []; kesik = [];
      r.onstart = r.onaudiostart = () => { if (r !== rec) return; clearTimeout(gozle); if (basladi) return; basladi = Date.now(); islayib = true; veziyyet('dinleyir'); };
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
        const n = Math.max(...hisse.map((v) => v.length));
        metn = Array.from({ length: n }, (_, k) => hisse.map((v) => v[k] || v[0]).join(' '));
        esit(metn, kesik, DILLER[dilNo] === 'tr-TR');
      };
      r.onerror = (e) => {
        if (r !== rec) return;
        clearTimeout(gozle);
        const x = e.error;
        if (ALMA && x === 'service-not-allowed') { istenir = false; veziyyet('xidmet'); }
        else if ((x === 'language-not-supported' || x === 'service-not-allowed') && dilNo < DILLER.length - 1) dilNo++; // onend yeni dillə açacaq
        else if (x === 'not-allowed' || x === 'service-not-allowed') { istenir = false; veziyyet('icaze'); }
        else if (x === 'language-not-supported') { istenir = false; veziyyet('dil'); }
        else if (x === 'audio-capture') { istenir = false; veziyyet('mikrofon'); }
        else if (x === 'network') veziyyet('internet');
      };
      // Brauzer dinləməni özü kəsir — dərhal davam etdir, yalnız dalbadal alınmayanda aranı aç
      r.onend = () => {
        if (r !== rec) return;
        clearTimeout(gozle); rec = null;
        if (!istenir) return;
        qisa = !basladi || Date.now() - basladi < 700 ? qisa + 1 : 0; basladi = 0;
        setTimeout(() => { if (istenir && !rec) ac(); }, qisa > 2 ? Math.min(4000, qisa * 500) : 60);
      };
      try { r.start(); } catch { rec = null; veziyyet('icaze'); }
    }
    const ozum = {
      basla() { if (!SR) return veziyyet('yoxdur'); istenir = true; dinleyen = ozum; if (!rec) { basladi = 0; ac(); } },
      dayan() { istenir = false; if (dinleyen === ozum) dinleyen = null; at(); },
      /* İstifadəçi toxunub yenidən açır; indiyədək heç işləməyibsə, o biri dili də yoxla */
      yenile() { at(); if (!islayib) dilNo = (dilNo + 1) % DILLER.length; ozum.basla(); },
      /* Apple: xəbərdarlıq çalınanda mikrofonu bağla, səs bitəndən sonra yenidən aç */
      fasile(ms) { at(); setTimeout(() => { if (istenir && !rec) { basladi = 0; ac(); } }, ms); },
      /* Yeni kart: indiyə qədər deyilənlər artıq sayılmır */
      kes() { kesik = metn; }
    };
    return ozum;
  }

  g.SES = {
    oyat, dinleyici, varmi: !!SR,
    cal(ad) { if (g.AYAR && !g.AYAR().ses) return;
      if (ALMA && dinleyen) { if (!['faul', 'bitdi', 'qalib'].includes(ad)) return; dinleyen.fasile(1100); } // xırda siqnallar mikrofonu pozmasın
      sesAc(); try { EFFEKT[ad](); } catch {}
    },
    titre(n) { if (g.AYAR && !g.AYAR().vib) return; try { navigator.vibrate && navigator.vibrate(n); } catch {} }
  };
})(window);
