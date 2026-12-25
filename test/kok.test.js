// İşə salmaq: node test/kok.test.js
require('../js/sozler.js'); require('../js/ifadeler.js'); require('../js/kok.js');
const { yoxla, kokler } = globalThis.KOK;
const POZUR = [
  ['kitabxana', 'kitab'], ['kitabxana', 'kitablar'], ['kitabxana', 'kitabxanada'], ['kitabxana', 'kitabxanaçı'], ['dənizçi', 'dənizdə'], ['dəniz', 'dənizçi'],
  ['balıq', 'balığı'], ['balıqçı', 'balığın'], ['çörək', 'çörəyi'], ['çörək', 'çörəkçi'], ['uşaqlıq', 'uşağın'], ['burun', 'burnu'], ['ağız', 'ağzında'],
  ['göz', 'gözlük'], ['göz', 'gözümüzlə'], ['at', 'atlar'], ['at', 'atın'], ['yazmaq', 'yazıram'], ['yazmaq', 'yazdım'], ['yazıçı', 'yazır'], ['oxumaq', 'oxuyur'],
  ['qaçmaq', 'qaçırıq'], ['yatmaq', 'yatanda'], ['ad günü', 'gün'], ['ad günü', 'gündə'], ['diş fırçası', 'fırça'], ['diş fırçası', 'dişini'], ['yük maşını', 'maşınlar'],
  ['futbol', 'futbolçu'], ['dostluq', 'dostum'], ['maşın sürmək', 'sürürsən'], ['şəkərbura', 'şəkərbura'], ['alma', 'almanı'], ['alma', 'almalar'], ['dondurma', 'dondurmanı'],
  ['telefon', 'telefonla'], ['KİTAB', 'kitabı'], ['Xəzər dənizi', 'dəniz'], ['soyuducu', 'soyudur'], ['müəllim', 'müəllimə'], ['portagal', 'portağalı'], ['qapıçı', 'qapıda'],
  ['bıçaq', 'bıçağı'], ['göy qurşağı', 'qurşaq'], ['başlamaq', 'başlayır'], ['gülmək', 'gülürsən'], ['ayaqqabı', 'ayağına'], ['qar', 'qarlı'], ['televizor', 'televizora baxırıq']
];
const POZMUR = [
  ['at', 'ata'], ['at', 'atam'], ['göz', 'gözəl'], ['göz', 'gözəldir'], ['alma', 'almaq'], ['ay', 'ayna'], ['ay', 'ayaq'], ['baş', 'başqa'], ['bal', 'balıq'], ['bal', 'balaca'],
  ['ağız', 'ağac'], ['it', 'itki'], ['kitabxana', 'oxuyuruq'], ['dəniz', 'su çoxdur'], ['yemək', 'yeni'], ['yemək', 'yerdə'], ['tar', 'tarix'], ['kart', 'kartof'], ['fil', 'film'],
  ['qar', 'qara'], ['qol', 'qoyun'], ['don', 'donuz'], ['ot', 'otaq'], ['dağ', 'daş'], ['bank', 'banan'], ['nar', 'narıncı'], ['ada', 'adam'], ['ad günü', 'adam'], ['şəhər', 'səhər'], ['at', 'atmaq'], ['qar', 'qardaşım'], ['saç', 'saçmaq'],
  ['diş', 'dilim'], ['robot', 'bu bir maşındır'], ['toy', 'toyuq'], ['üzük', 'üzüm'], ['balıq', 'balaca'], ['barmaq', 'bar'], ['uşaqlıq', 'bu üçün və ilə'], ['ilan', 'ildə']
];
let sehv = 0;
for (const [s, d] of POZUR) if (!yoxla(d, s).length) { sehv++; console.log('TUTULMADI:', s, '←', d, JSON.stringify(kokler(s))); }
for (const [s, d] of POZMUR) { const r = yoxla(d, s); if (r.length) { sehv++; console.log('YANLIŞ XƏBƏRDARLIQ:', s, '←', d, JSON.stringify(r)); } }
// Türkcə tanıyıcı ilə (iPhone): qapı → kapı
for (const [s, d, g] of [['qapı', 'kapıyı', 1], ['balıq', 'balık', 1], ['qırmızı', 'kırmızı', 1], ['xəstəxana', 'hastane', 1], ['kitab', 'kitabı', 1], ['dəniz', 'denizde', 1], ['qapı', 'masa', 0], ['göz', 'gel', 0]])
  if (!!yoxla(d, s, '', true).length !== !!g) { sehv++; console.log('TÜRKCƏ:', s, '←', d); }
// Baza sözləri arasında yalançı uyğunluqlar
const hamisi = globalThis.SOZLER.KATEQORIYALAR.flatMap((k) => k.sozler);
const capraz = [];
if (process.argv.includes('-v')) for (const a of hamisi) for (const b of [...hamisi, ...globalThis.SOZLER.UMUMI]) if (a !== b) { const r = yoxla(b, a); if (r.length) capraz.push(`${a}←${b}`); }
if (process.argv.includes('-v')) { console.log('Çarpaz:', capraz.length, capraz.join(' | ')); console.log(hamisi.map((h) => h + ':' + kokler(h).map((x) => x.k).join('/')).join('  ')); }
console.log(`${POZUR.length + POZMUR.length - sehv}/${POZUR.length + POZMUR.length} keçdi, bazada ${hamisi.length} söz`);
process.exit(sehv ? 1 : 0);
