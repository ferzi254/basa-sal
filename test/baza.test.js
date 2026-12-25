// Bazada təkrar varmı? node test/baza.test.js
require('../js/sozler.js'); require('../js/ifadeler.js'); require('../js/cesaret.js'); require('../js/kok.js');
const { SOZLER, CESARET, KOK } = globalThis; let pis = 0;
const tekrar = (ad, l) => { const g = new Set(); for (const t of l) { const a = KOK.acar(t); if (!a || g.has(a)) { pis++; console.log('TƏKRAR', ad, t); } g.add(a); } return g.size; };
SOZLER.KATEQORIYALAR.forEach((k) => tekrar(k.id, k.sozler)); tekrar('kartlar', SOZLER.KARTLAR);
const sin = tekrar('sinema', Object.values(SOZLER.SINEMA).flat());
// Mənaca yaxın sual/tapşırıq: sözlərinin çoxu eynidirsə
const d = tekrar('dogru', CESARET.dogru), c = tekrar('cesaret', CESARET.cesaret);
for (const l of [CESARET.dogru, CESARET.cesaret]) l.forEach((x, i) => l.slice(i + 1).forEach((y) => {
  const X = new Set(KOK.parcala(x)), Y = new Set(KOK.parcala(y)), o = [...X].filter((q) => Y.has(q)).length;
  if (o / Math.min(X.size, Y.size) >= 0.7) { pis++; console.log('OXŞAR', x, '|', y); }
}));
const hamisi = SOZLER.KATEQORIYALAR.flatMap((k) => k.sozler), ferqli = new Set(hamisi.map(KOK.acar)).size;
console.log(`Sözlər: ${ferqli} fərqli (${SOZLER.KATEQORIYALAR.length} mövzu). Sinema: ${Object.entries(SOZLER.SINEMA).map(([k, v]) => k + ' ' + v.length).join(', ')} = ${sin}. Doğru ${d}, cəsarət ${c}.`);
if (process.argv.includes('-v')) { const s = {}; SOZLER.KATEQORIYALAR.forEach((k) => k.sozler.forEach((t) => (s[KOK.acar(t)] ||= []).push(k.id))); console.log(Object.entries(s).filter(([, v]) => v.length > 1).map(([k, v]) => k + ':' + v).join(' | ')); }
process.exit(pis ? 1 : 0);
