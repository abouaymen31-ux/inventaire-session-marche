// Réseau d'abord, copie gardée pour fonctionner sans connexion au marché.
const CACHE = "inventaire-marche-v2", FILES = ["./", "index.html", "firebase.js", "manifest.webmanifest", "icone-192.png", "icone-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("inventaire-marche-") && n !== CACHE).map(n => caches.delete(n))))));
