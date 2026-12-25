// node test/baglanti.test.mjs — iki tərəf əsl serverlərdən bir-birinə yazır
import '../js/baglanti.js';
const kod = 'TEST' + Math.random().toString(36).slice(2, 8), w = (ms) => new Promise((r) => setTimeout(r, ms));
const A = [], B = []; const s = await BAGLANTI.qos(kod, 'sahib', (m) => A.push(m), () => {}), q = await BAGLANTI.qos(kod, 'qonaq', (m) => B.push(m), () => {}), yad = await BAGLANTI.qos(kod + 'X', 'qonaq', () => A.push('YAD'), () => {});
for (let i = 0; i < 60 && !(s.hazir() && q.hazir()); i++) await w(200);
await w(1500);
q.gonder({ t: 'salam', ad: 'Əli' }); // Oyundan da sıx temp. Aralıqsız yığında emqx yalnız ilk 10 mesajı ötürür (ölçülüb), oyun belə yığın göndərmir
for (let i = 0; i < 20; i++) { s.gonder({ n: i, x: 'ş'.repeat(1500) }); await w(150); }
for (let i = 0; i < 25 && (B.length < 20 || !A.length); i++) await w(200);
await w(800);
const ok = A.length === 1 && A[0].ad === 'Əli' && B.length === 20 && new Set(B.map((m) => m.n)).size === 20; // hər mesaj düz bir dəfə
// İki serverin sürəti fərqlidir, sıra nadir hallarda dəyişə bilər: oyun vəziyyəti nömrəsinə görə köhnəsini atır (js/otaq.js, halGeldi)
const sirali = B.every((m, i) => m.n === i);
console.log('Bağlantı', ok ? 'keçdi' : 'ALINMADI', A.length, B.length, sirali ? 'sıra düzdür' : 'sıra dəyişib: ' + B.map((m) => m.n).join());
[s, q, yad].forEach((x) => x.bagla()); process.exit(ok ? 0 : 1);
