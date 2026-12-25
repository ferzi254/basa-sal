/* Şəkildən söz oxutma (Tesseract, Azərbaycan dili). Mühərrik ilk dəfə internetdən yüklənir, sonra yaddaşda qalır. */
(function (g) {
  const UNVAN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  let yukleme = null, isci = null, isciDil = '', xeber = () => {};

  const skript = () => yukleme || (yukleme = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = UNVAN; s.crossOrigin = 'anonymous'; s.onload = ok;
    s.onerror = () => { yukleme = null; s.remove(); no(new Error('internet')); };
    document.head.append(s);
  }));

  async function hazirla(fayl) {
    const b = await createImageBitmap(fayl);
    const uzun = Math.max(b.width, b.height);
    const m = uzun < 1400 ? Math.min(3, 1800 / uzun) : uzun > 2600 ? 2600 / uzun : 1;
    const k = document.createElement('canvas');
    k.width = Math.round(b.width * m); k.height = Math.round(b.height * m);
    const c = k.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#fff'; c.fillRect(0, 0, k.width, k.height);
    c.imageSmoothingQuality = 'high'; c.drawImage(b, 0, 0, k.width, k.height);
    // boz + kontrast; tünd fonda açıq yazıdırsa tərsinə çevir
    const im = c.getImageData(0, 0, k.width, k.height), d = im.data, h = new Uint32Array(256);
    for (let i = 0; i < d.length; i += 4) { const v = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8; d[i] = v; h[v]++; }
    const n = d.length / 4; let a = 0, z = 255, t = 0, orta = 0;
    for (let i = 0; i < 256; i++) orta += h[i] * i / n;
    for (t = 0; a < 254 && (t += h[a]) < n * 0.01;) a++;
    for (t = 0; z > a + 1 && (t += h[z]) < n * 0.01;) z--;
    const ters = orta < 110;
    for (let i = 0; i < d.length; i += 4) { let v = Math.max(0, Math.min(255, (d[i] - a) * 255 / (z - a))); if (ters) v = 255 - v; d[i] = d[i + 1] = d[i + 2] = v; }
    c.putImageData(im, 0, 0);
    return k;
  }

  /* → [[{t, e}]] : sətirlər, hər sətirdə sözlər və etibarlılıq (0–100) */
  async function oxu(fayl, dil, irelileyis) {
    xeber = irelileyis || (() => {});
    await skript();
    if (!isci || isciDil !== dil) {
      if (isci) await isci.terminate();
      isci = await g.Tesseract.createWorker(dil.split('+'), 1, { logger: (m) => xeber(m.status === 'recognizing text' ? 'oxu' : 'yukle', m.progress || 0) });
      isciDil = dil;
    }
    const { data } = await isci.recognize(await hazirla(fayl));
    return data.lines.map((l) => l.words.map((w) => ({ t: w.text, e: w.confidence })));
  }

  const temiz = (t) => t.replace(/[^\p{L}\s'’-]/gu, ' ').replace(/(^|\s)['’-]+|['’-]+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  const bicim = (t) => { const k = g.KOK.kicik(t); return t === t.toUpperCase() || t.slice(1) !== k.slice(1) ? k : t; };

  /* Oxunan sətirlərdən təmiz söz siyahısı. rejim: 'setir' | 'soz' */
  function sozler(setirler, rejim) {
    const gorulen = new Set(), cavab = [];
    const qoy = (t, e) => {
      t = temiz(t); const a = g.KOK.acar(t);
      if (a.replace(/ /g, '').length < 2 || gorulen.has(a) || g.KOK.KOMEKCI.has(a)) return;
      gorulen.add(a); cavab.push({ t: t.split(' ').map(bicim).join(' '), e: Math.round(e), sec: e >= 45 });
    };
    for (const s of setirler) {
      const ss = s.filter((w) => temiz(w.t));
      if (!ss.length) continue;
      if (rejim === 'setir') qoy(ss.map((w) => w.t).join(' '), Math.min(...ss.map((w) => w.e)));
      else ss.forEach((w) => qoy(w.t, w.e));
    }
    return cavab;
  }
  // Siyahıdırsa sətir-sətir, mətndirsə söz-söz
  const rejimTap = (setirler) => { const d = setirler.filter((s) => s.length); return d.length && d.reduce((a, s) => a + s.length, 0) / d.length <= 2.2 ? 'setir' : 'soz'; };

  g.SEKIL = { oxu, sozler, rejimTap };
})(window);
