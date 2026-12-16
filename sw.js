/* Service worker di "Stasera? Cosa mangiamo?"
   Rete prima di tutto (così gli aggiornamenti arrivano subito), copia locale se la connessione manca. */
const CACHE = 'stasera-v7';
const SHELL = ['./', './index.html', './catalog.js', './manifest.webmanifest', './privacy.html', './fonts/rubik-latin-400-normal.woff2', './fonts/rubik-latin-700-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Firebase, mappe, font: sempre dalla rete
  if (url.pathname.endsWith('.mp4')) return;  // il video si scarica in streaming, non va in cache
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' })
      .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
