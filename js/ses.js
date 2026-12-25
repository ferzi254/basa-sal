/* Səs effektləri, vibrasiya və mikrofonla qadağan söz nəzarəti */
(function (g) {
  let ctx = null;
  const oyat = () => { try { ctx = ctx || new (g.AudioContext || g.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch {} };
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
  // Azərbaycan dili dəstəklənmirsə (məsələn, iPhone), ən yaxın dil — türkcə ilə dinlə
  const DILLER = ['az-AZ', 'tr-TR'];
  let dilNo = 0;
  /* Dinləyici: `esit(variantlar, kohne, turkce)` — tanınan mətnin bütün variantları və kart açılanda artıq deyilmiş mətn;
     `veziyyet(kod)` — mikrofonun halı */
  function dinleyici(esit, veziyyet) {
    let rec = null, istenir = false, metn = [], kesik = [], qisa = 0, basladi = 0;
    function ac() {
      const r = rec = new SR();
      r.lang = DILLER[dilNo]; r.continuous = true; r.interimResults = true; r.maxAlternatives = 5;
      metn = []; kesik = [];
      r.onstart = () => { basladi = Date.now(); veziyyet('dinleyir'); };
      r.onresult = (e) => {
        if (r !== rec) return;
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
        esit(metn, kesik, dilNo > 0);
      };
      r.onerror = (e) => {
        const x = e.error;
        if ((x === 'language-not-supported' || x === 'service-not-allowed') && dilNo < DILLER.length - 1) dilNo++; // onend yeni dillə açacaq
        else if (x === 'not-allowed' || x === 'service-not-allowed') { istenir = false; veziyyet('icaze'); }
        else if (x === 'language-not-supported') { istenir = false; veziyyet('dil'); }
        else if (x === 'audio-capture') { istenir = false; veziyyet('mikrofon'); }
        else if (x === 'network') veziyyet('internet');
      };
      // Brauzer dinləməni özü kəsir — dərhal davam etdir, yalnız dalbadal alınmayanda aranı aç
      r.onend = () => {
        if (r === rec) rec = null;
        if (!istenir || rec) return;
        qisa = !basladi || Date.now() - basladi < 700 ? qisa + 1 : 0; basladi = 0;
        setTimeout(() => { if (istenir && !rec) ac(); }, qisa > 2 ? Math.min(4000, qisa * 500) : 60);
      };
      try { r.start(); } catch { rec = null; veziyyet('icaze'); }
    }
    return {
      basla() { if (!SR) return veziyyet('yoxdur'); istenir = true; if (!rec) ac(); },
      dayan() { istenir = false; if (rec) { try { rec.abort(); } catch {} } },
      /* Yeni kart: indiyə qədər deyilənlər artıq sayılmır */
      kes() { kesik = metn; }
    };
  }

  g.SES = {
    oyat, dinleyici, varmi: !!SR,
    cal(ad) { if (g.AYAR && !g.AYAR().ses) return; oyat(); try { EFFEKT[ad](); } catch {} },
    titre(n) { if (g.AYAR && !g.AYAR().vib) return; try { navigator.vibrate && navigator.vibrate(n); } catch {} }
  };
})(window);
