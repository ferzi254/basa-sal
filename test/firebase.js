/* Sınaq bazası: Firebase Realtime Database-in REST hissəsinin kiçik oxşarı. Qaydaları əsl fayldan (baza/qaydalar.json) oxuyub işlədir. Əsl bazaya qoşulmur */
const fs = require('fs'), path = require('path');
Object.defineProperty(String.prototype, 'matches', { value(r) { return r.test(this); }, configurable: true });
module.exports = function baza(saat = () => Date.now()) {
  const Q = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'baza', 'qaydalar.json'), 'utf8')).rules; let kok = {};
  const al = (o, y) => y.reduce((x, k) => (x && typeof x === 'object' && Object.hasOwn(x, k) ? x[k] : null), o);
  const qoy = (o, y, v) => { if (!y.length) return v; const c = o && typeof o === 'object' ? { ...o } : {}, x = qoy(c[y[0]], y.slice(1), v); if (x === null || x === undefined || (typeof x === 'object' && !Object.keys(x).length)) delete c[y[0]]; else c[y[0]] = x; return c; };
  const sekil = (v) => ({ val: () => (v === undefined ? null : v), exists: () => v !== null && v !== undefined, child: (k) => sekil(al(v, k.split('/'))), isString: () => typeof v === 'string', isNumber: () => typeof v === 'number', isBoolean: () => typeof v === 'boolean' });
  const hesabla = (q, d) => { if (typeof q === 'boolean') return q; try { return new Function(...Object.keys(d), `"use strict"; return (${q.replace(/\.replace\(/g, '.replaceAll(')})`)(...Object.values(d)) === true; } catch { return false; } };
  const in_ = (q, k) => (q ? (Object.hasOwn(q, k) ? [q[k], {}] : (() => { const a = Object.keys(q).find((x) => x[0] === '$'); return a ? [q[a], { [a]: k }] : [null, {}]; })()) : [null, {}]);
  function icaze(nov, y, teze, query) { // yuxarıdan aşağı: hansısa pillədə icazə varsa, keçir
    let q = Q, d = {}; for (let i = 0; i <= y.length; i++) { if (q && q[nov] !== undefined && hesabla(q[nov], { ...d, root: sekil(kok), data: sekil(al(kok, y.slice(0, i))), newData: sekil(al(teze, y.slice(0, i))), now: saat(), query: query || {} })) return true; if (i < y.length) { const [a, b] = in_(q, y[i]); q = a; d = { ...d, ...b }; } } return false;
  }
  function duzdur(y, teze) { // .validate: yol boyu və yazılan hər budaqda
    const bax = (q, p, d, son) => { const v = al(teze, p); if (v === null) return true; if (q && q['.validate'] !== undefined && !hesabla(q['.validate'], { ...d, root: sekil(kok), data: sekil(al(kok, p)), newData: sekil(v), now: saat() })) return false; if (p.length < y.length) { const [a, b] = in_(q, y[p.length]); return bax(a, [...p, y[p.length]], { ...d, ...b }); } return typeof v !== 'object' || Object.keys(v).every((k) => { const [a, b] = in_(q, k); return bax(a, [...p, k], { ...d, ...b }); }); };
    return bax(Q, [], {});
  }
  function sorgu(metod, url, govde) { // → [status, cavab]
    const u = new URL(url, 'http://baza'), y = u.pathname.replace(/^\/|\.json$/g, '').split('/').filter(Boolean).map(decodeURIComponent), p = (k) => (u.searchParams.has(k) ? JSON.parse(u.searchParams.get(k)) : undefined), rədd = [401, { error: 'Permission denied' }];
    if (metod === 'GET') {
      const ob = p('orderBy'), son = p('limitToLast'); if (!icaze('.read', y, kok, { orderByChild: ob, limitToLast: son })) return rədd; const v = al(kok, y); if (!ob || !v) return [200, v];
      return [200, Object.fromEntries(Object.entries(v).filter(([, x]) => p('startAt') === undefined || x[ob] >= p('startAt')).sort((a, b) => a[1][ob] - b[1][ob]).slice(-(son || 1e9)))];
    }
    const v = metod === 'DELETE' ? null : metod === 'PATCH' ? { ...al(kok, y), ...govde } : govde, teze = qoy(kok, y, v); if (!icaze('.write', y, teze) || !duzdur(y, teze)) return rədd; kok = teze; return [u.searchParams.get('print') === 'silent' ? 204 : 200, v];
  }
  return { sorgu, hamisi: () => kok };
};
