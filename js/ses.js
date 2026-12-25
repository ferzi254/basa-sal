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
  /* Dinləyici: yeni sözləri `esit(metn)` ilə, vəziyyəti `veziyyet(kod)` ilə bildirir */
  function dinleyici(esit, veziyyet) {
    let rec = null, istenir = false, son = { i: -1, n: 0 }, kesik = { i: -1, n: 0 }, sus = 0, qisa = 0, basladi = 0;
    function ac() {
      rec = new SR();
      rec.lang = 'az-AZ'; rec.continuous = true; rec.interimResults = true;
      son = { i: -1, n: 0 }; kesik = { i: -1, n: 0 };
      rec.onstart = () => { basladi = Date.now(); veziyyet('dinleyir'); };
      rec.onresult = (e) => {
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const p = g.KOK.parcala(e.results[i][0].transcript);
          son = { i, n: p.length };
          if (i < kesik.i || Date.now() < sus) continue;
          const yeni = i === kesik.i ? p.slice(kesik.n) : p;
          if (yeni.length) esit(yeni.join(' '));
        }
        if (Date.now() < sus) kesik = { ...son };
      };
      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { istenir = false; veziyyet('icaze'); }
        else if (e.error === 'language-not-supported') { istenir = false; veziyyet('dil'); }
        else if (e.error === 'audio-capture') { istenir = false; veziyyet('mikrofon'); }
        else if (e.error === 'network') veziyyet('internet');
      };
      // Brauzer dinləməni özü kəsir — davam etdir, dalbadal tez kəsilirsə aranı aç
      rec.onend = () => { rec = null; if (!istenir) return; qisa = Date.now() - basladi < 1000 ? qisa + 1 : 0; setTimeout(() => { if (istenir && !rec) ac(); }, Math.min(5000, 150 + qisa * 600)); };
      try { rec.start(); } catch { rec = null; }
    }
    return {
      basla() { if (!SR) return veziyyet('yoxdur'); istenir = true; if (!rec) ac(); },
      dayan() { istenir = false; if (rec) { try { rec.abort(); } catch {} } },
      /* Yeni kart: indiyə qədər deyilənlər artıq sayılmır */
      kes(ms = 0) { kesik = { ...son }; sus = Date.now() + ms; }
    };
  }

  g.SES = {
    oyat, dinleyici, varmi: !!SR,
    cal(ad) { if (g.AYAR && !g.AYAR().ses) return; oyat(); try { EFFEKT[ad](); } catch {} },
    titre(n) { if (g.AYAR && !g.AYAR().vib) return; try { navigator.vibrate && navigator.vibrate(n); } catch {} }
  };
})(window);
