/* Harp Listener service worker
   - Pre-caches the app shell so it opens offline.
   - Caches the pitchy library from the CDN the first time it loads.
   - Bump CACHE_VERSION whenever you change any file, so phones pick up the update. */
const CACHE_VERSION = 'harp-listener-v66';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './pitchy.js',
];
const CDN_HOSTS = ['cdn.jsdelivr.net'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(APP_SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Our own files: network first (so updates show up), cache as offline fallback.
  if (url.origin === self.location.origin) {
    event.respondWith(
      // 'no-store': skip the browser's HTTP cache too (GitHub Pages lets files be cached ~10 min).
      fetch(req.url, { cache: 'no-store', credentials: 'same-origin' })
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(req, copy)); } return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // CDN libraries (versioned URLs never change): cache first.
  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(req, copy)); return res;
      }))
    );
  }
});
