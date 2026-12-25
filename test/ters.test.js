/* «Tərs səs»: səs kiçildilib açılanda pozulmasın, tərsi iki dəfə çevriləndə özü alınsın */
require('../js/ters.js'); const T = globalThis.TERS; let r = 0; const say = (ok, m, x = '') => { console.log(ok ? 'ok  ' : 'SƏHV', m, x); if (!ok) r = 1; };
const n = T.TEZLIK * 3, p = new Float32Array(n); for (let i = 0; i < n; i++) { const t = i / T.TEZLIK; p[i] = 0.5 * Math.sin(2 * Math.PI * (180 + 60 * Math.sin(5 * t)) * t) * (0.5 + 0.5 * Math.sin(9 * t)) + 0.15 * Math.sin(2 * Math.PI * 1900 * t); }
const q = T.boyut(T.b64ac(T.b64(T.kicilt(p)))); let s = 0, f = 0; for (let i = 0; i < n; i++) { s += p[i] ** 2; f += (p[i] - q[i]) ** 2; }
const db = 10 * Math.log10(s / f); say(db > 20, 'səs keyfiyyəti', db.toFixed(1) + ' dB'); say(T.cevir(T.cevir(p)).every((x, i) => x === p[i]) && T.cevir(p)[0] === p[n - 1], 'tərsinə çevirmə');
const u = T.b64(T.kicilt(new Float32Array(T.TEZLIK * T.MAX))).length; say(u < 70000, 'ən uzun yazının ölçüsü', Math.round(u / 1024) + ' KB');
const k = new Float32Array(48000 * 4); for (let i = 48000; i < 48000 * 2; i++) k[i] = 0.1 * Math.sin(i / 20); const d = T.duzelt(k, 48000), san = d.length / T.TEZLIK; say(san > 1 && san < 1.4 && Math.max(...d) > 0.75, 'sükut atılır, səs güclənir', san.toFixed(2) + ' s'); say(T.duzelt(new Float32Array(48000), 48000) === null, 'səssiz yazı qəbul edilmir');
say(new Set(T.CUMLE).size === T.CUMLE.length && T.CUMLE.every((x) => x.trim() === x && x.length > 8 && x.length < 42), 'cümlələr', T.CUMLE.length); process.exit(r);
