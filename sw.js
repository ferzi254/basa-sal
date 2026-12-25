// Oyun internetsiz də açılsın: öz fayllarımız əvvəl şəbəkədən, OCR mühərriki isə yaddaşdan.
const AD = 'basasal-3';
const FAYLLAR = ['./', 'index.html', 'style.css', 'icon.svg', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'manifest.webmanifest', 'manifest-ios.webmanifest', 'js/sozler.js', 'js/cesaret.js', 'js/kok.js', 'js/sekil.js', 'js/ses.js', 'js/elyazi.js', 'js/qr.js', 'js/baglanti.js', 'js/otaq.js', 'js/app.js'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(AD).then((c) => c.addAll(FAYLLAR)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== AD).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const saxla = (r) => { if (r.ok) { const k = r.clone(); caches.open(AD).then((c) => c.put(e.request, k)); } return r; };
  if (u.origin === location.origin) e.respondWith(fetch(e.request).then(saxla).catch(() => caches.match(e.request, { ignoreSearch: true })));
  else if (u.hostname === 'cdn.jsdelivr.net') e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(saxla)));
});
