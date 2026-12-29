// Service worker — network-first (আগের quiz site-গুলোর মতো), offline fallback cache.
const CACHE = "geo-quiz-v3";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./fonts/baloo-da-2-bengali.woff2", "./fonts/baloo-da-2-latin.woff2", "./fonts/hind-siliguri-400-bengali.woff2", "./fonts/hind-siliguri-400-latin.woff2", "./fonts/hind-siliguri-500-bengali.woff2", "./fonts/hind-siliguri-500-latin.woff2", "./fonts/hind-siliguri-600-bengali.woff2", "./fonts/hind-siliguri-600-latin.woff2", "./fonts/hind-siliguri-700-bengali.woff2", "./fonts/hind-siliguri-700-latin.woff2", "./fonts/noto-sans-bengali-bengali.woff2", "./fonts/noto-sans-bengali-latin.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) {
        const cp = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, cp));
      }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(m => m || caches.match("./index.html")))
  );
});
