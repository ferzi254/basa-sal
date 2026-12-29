/* Profil: xal, səviyyə, pozulmuş yaddaş, eyni oyunun iki dəfə yazılmaması */
let r = 0; const say = (ok, m, x = '') => { console.log(ok ? 'ok  ' : 'SƏHV', m, x); if (!ok) r = 1; }, yer = new Map();
globalThis.localStorage = { getItem: (k) => (yer.has(k) ? yer.get(k) : null), setItem: (k, v) => yer.set(k, String(v)), removeItem: (k) => yer.delete(k) };
const ac = () => { delete require.cache[require.resolve('../js/profil.js')]; require('../js/profil.js'); return globalThis.PROFIL; };
yer.set('basa-sal-ad', '  Leyla  '); let P = ac(); say(P.ad() === 'Leyla' && P.sv() === 1 && P.xal() === 0, 'köhnə ad profilə keçir');
say([0, 99, 100, 299, 300, 599, 600].map(P.seviyye).join() === '1,1,2,2,3,3,4' && Array.from({ length: 60 }, (_, i) => P.seviyye(P.hedd(i + 1)) === i + 1 && (!i || P.seviyye(P.hedd(i + 1) - 1) === i)).every(Boolean), 'səviyyə hədləri');
const x = []; P.dinle((y) => x.push(y)); say(P.oyun('nerd', { uddu: true, acar: 'a/1' }) === 30 && P.oyun('nerd', { uddu: true, acar: 'a/1' }) === 0 && P.oyun('nerd', { uddu: false, acar: 'a/2' }) === 10, 'udan üç dəfə çox alır, eyni oyun təkrar yazılmır');
say(P.oyun('nerd', { uddu: true, insan: true, acar: 'a/3' }) === 45 && P.oyun('domino', { uddu: true, hed: 50, acar: 'a/4' }) === 20 && P.oyun('domino', { uddu: true, hed: 200, acar: 'a/5' }) === 35, 'dostla 1,5 dəfə, uzun domino daha çox');
say(P.soz('soz', 4) === 20 && P.soz('soz', 0) === 0 && P.soz('nerd', 3) === 0 && P.oyun('yoxdur', { uddu: true }) === 0 && P.oyun('constructor', { uddu: true }) === 0, 'söz oyunu: tapılan söz 5 xal'); say(P.xal() === 160 && P.sv() === 2 && x.length === 6 && x.filter((y) => y.artdi).length === 1, 'xal toplanır, səviyyə bir dəfə artır', P.xal());
P = ac(); say(P.xal() === 160 && P.ad() === 'Leyla' && P.oyun('domino', { uddu: true, acar: 'a/5' }) === 0, 'yaddaşdan qayıdır');
for (const m of ['masa', 'domino', 'nerd', 'bura', 'durak', 'poker', 'oyunlar']) require(`../js/${m}.js`); const h = (t) => String(t).replace(/</g, '&lt;'); P.adYaz('<b>x'); say(!P.sehife(h, globalThis.OYUNLAR).includes('<b>x') && !P.kart(h).includes('<b>x') && P.sehife(h, globalThis.OYUNLAR).includes('3 oyun, 2 qələbə') && P.sehife(h, globalThis.OYUNLAR).includes('4 söz tapılıb'), 'səhifə, ad kod kimi işləmir');
for (const p of ['{', 'null', '[]', '{"xal":-5,"oyun":{"nerd":{"n":"a"}},"reng":99}', '{"xal":1e999,"oyun":5}']) { yer.set('basa-sal-profil', p); P = ac(); if (P.xal() !== 0 || P.sv() !== 1 || !P.kart(h)) { say(false, 'pozulmuş yaddaş', p); } } say(true, 'pozulmuş yaddaşla açılır');
process.exit(r);
