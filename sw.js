/* Erst Netz, dann Speicher: neue Fassungen erscheinen sofort, ohne Internet läuft die letzte weiter. */
const CACHE = 'buddhismus-v14';
const TON = 'buddhismus-audio';
const DATEIEN = ['/', '/manifest.json', '/css/style.css', '/js/art.js', '/js/content.js', '/js/karten.js', '/js/meditationen.js', '/js/training.js', '/js/figur.js', '/js/bewegung.js', '/js/natur.js', '/js/chanten.js', '/js/krishna.js', '/js/weisheiten.js', '/js/mantras.js', '/js/thangka.js', '/js/ayurveda.js', '/js/zeiten.js', '/js/funde.js', '/js/sprache.js', '/js/en-oberflaeche.js', '/js/en-kurs.js', '/js/en-ueben.js', '/js/en-chanten.js', '/js/app.js', '/icons/icon.svg', '/icons/icon-192.png',
  '/fonts/alegreya-latin-ext-wght-italic.woff2',
  '/fonts/alegreya-latin-ext-wght-normal.woff2',
  '/fonts/alegreya-latin-wght-italic.woff2',
  '/fonts/alegreya-latin-wght-normal.woff2',
  '/fonts/alegreya-sans-latin-400-normal.woff2',
  '/fonts/alegreya-sans-latin-700-normal.woff2',
  '/fonts/alegreya-sans-latin-ext-400-normal.woff2',
  '/fonts/alegreya-sans-latin-ext-700-normal.woff2',
  '/fonts/kurs-tibet.woff2',
  '/fonts/yatra-one-devanagari-400-normal.woff2',
  '/fonts/yatra-one-latin-400-normal.woff2',
  '/fonts/yatra-one-latin-ext-400-normal.woff2',
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE && n !== TON).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const ausSpeicher = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('/') : Response.error()));
  if (u.pathname.startsWith('/fonts/')) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); return; }
  /* Aufnahmen bleiben gespeichert, sobald sie einmal gehört wurden. Neue Fassungen kommen über ?v=. */
  if (u.pathname.startsWith('/audio/')) { e.respondWith(caches.open(TON).then(c => c.match(e.request).then(r => r || fetch(e.request).then(a => { if (a.status === 200) c.put(e.request, a.clone()); return a; })))); return; }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, k))); } return r; }).catch(ausSpeicher));
});
