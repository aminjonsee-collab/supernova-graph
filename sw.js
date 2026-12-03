/* Graf Metro offlayn kesh. Versiya har yig'ishda yangilanadi. */
const CACHE = 'graf-metro-1d24043327';
const FILES = [
  "./",
  "assets/css/app.css",
  "assets/css/fonts.css",
  "assets/fonts/overpass-latin-400-italic.woff2",
  "assets/fonts/overpass-latin-400-normal.woff2",
  "assets/fonts/overpass-latin-600-normal.woff2",
  "assets/fonts/overpass-latin-800-normal.woff2",
  "assets/fonts/overpass-latin-ext-400-italic.woff2",
  "assets/fonts/overpass-latin-ext-400-normal.woff2",
  "assets/fonts/overpass-latin-ext-600-normal.woff2",
  "assets/fonts/overpass-latin-ext-800-normal.woff2",
  "assets/fonts/overpass-mono-latin-400-normal.woff2",
  "assets/fonts/overpass-mono-latin-600-normal.woff2",
  "assets/fonts/overpass-mono-latin-ext-400-normal.woff2",
  "assets/fonts/overpass-mono-latin-ext-600-normal.woff2",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon.svg",
  "assets/js/algos.js",
  "assets/js/app.js",
  "assets/js/content.js",
  "assets/js/editor.js",
  "assets/js/graph.js",
  "assets/js/pages.js",
  "assets/js/ui.js",
  "assets/js/viz.js",
  "index.html",
  "manifest.webmanifest"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('graf-metro-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match('./')))
  );
});
