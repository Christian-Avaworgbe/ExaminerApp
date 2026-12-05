// Offline support for the web/iPhone version. VERSION changes on every bake.
const VERSION = "dev";
const CACHE = "examiner-" + VERSION;
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./tour.mp4"];
// Cache each file on its own so one failure never stops the app working offline.
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, { cache: "reload" }).then(r => { if (r.ok) return c.put(f, r); }).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("content.json")) return; // updates always come from the network
  // Opening the app: always answer from the saved copy first, so it opens with no data.
  if (e.request.mode === "navigate") {
    e.respondWith(caches.match("./index.html").then(r => r || caches.match("./")).then(r => r || fetch(e.request)));
    e.waitUntil(fetch("./index.html", { cache: "no-cache" }).then(res => res.ok && caches.open(CACHE).then(c => c.put("./index.html", res))).catch(() => {}));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match("./index.html"))));
});
