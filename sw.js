const VER = "snake-arena-v4";
const FAYLLAR = ["./", "./index.html", "./manifest.webmanifest", "./ikon-192.png", "./ikon-512.png", "./maskable-512.png", "./apple-touch-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VER).then(c => c.addAll(FAYLLAR)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VER).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const k = r.clone(); caches.open(VER).then(c => c.put(e.request, k)); }
    return r;
  }).catch(() => caches.match("./index.html"))));
});
