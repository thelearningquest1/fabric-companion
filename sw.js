// ============================================
// THE FABRIC COMPANION — Service worker (makes the app work offline)
//
// How updates reach your phone: when there is a signal, the app always
// loads the latest files from the website and keeps a copy. With no
// signal (or a very slow one) it opens from that saved copy.
//
// If you add a NEW file to the app, add it to APP_FILES below and
// bump the version number (v4 -> v5) so it gets saved for offline.
// ============================================
const VERSION = 'fabric-companion-v16';

// The app's own files, saved on first visit.
const APP_FILES = [
  './',
  './index.html',
  './styles.css',
  './config.js',
  './fibres.js',
  './knowledge.js',
  './rules.js',
  './guides.js',
  './app.js',
  './library-guides.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './fonts/fonts.css',
  './fonts/cormorant-garamond.woff2',
  './fonts/cormorant-garamond-italic.woff2',
  './fonts/inter.woff2'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

// Throw away caches from older versions.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Anything on another website: leave it alone.
  if (url.origin !== self.location.origin) return;

  // Network first: when online, always fetch the latest file from the site
  // (so an upload shows up straight away) and keep a copy for offline use.
  // If there is no signal, or the network takes more than 3 seconds,
  // use the saved copy instead.
  event.respondWith(
    caches.open(VERSION).then(cache => {
      const network = fetch(req, { cache: 'no-cache' }).then(res => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      });
      const saved = () => cache.match(req, { ignoreSearch: true }).then(hit =>
        hit || (req.mode === 'navigate' ? cache.match('./index.html') : undefined));
      const slow = new Promise(resolve => setTimeout(resolve, 3000)).then(saved);
      return Promise.race([network.catch(saved), slow.then(hit => hit || network)])
        .then(res => res || network)
        .catch(() => saved().then(hit => hit || Response.error()));
    })
  );
});
