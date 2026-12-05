// ============================================
// THE FABRIC COMPANION — Service worker (makes the app work offline)
//
// How updates reach your phone: the app always opens instantly from
// its saved copy, then checks for newer files in the background.
// So after you re-upload, the change shows the NEXT time you open it.
//
// If you add a NEW file to the app, add it to APP_FILES below and
// bump the version number (v3 -> v4) so it gets saved for offline.
// ============================================
const VERSION = 'fabric-companion-v3';

// The app's own files, saved on first visit.
const APP_FILES = [
  './',
  './index.html',
  './styles.css',
  './config.js',
  './fibres.js',
  './rules.js',
  './guides.js',
  './app.js',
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

  // The app's own files: answer instantly from the saved copy (so it works
  // offline), and quietly fetch a fresh copy in the background for next time.
  event.respondWith(
    caches.open(VERSION).then(cache =>
      cache.match(req, { ignoreSearch: true }).then(hit => {
        const fresh = fetch(req).then(res => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        });
        if (hit) {
          event.waitUntil(fresh.catch(() => {}));
          return hit;
        }
        return fresh.catch(() =>
          req.mode === 'navigate' ? cache.match('./index.html') : Response.error()
        );
      })
    )
  );
});
