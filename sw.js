/* Chuletario — service worker: todo en caché, funciona sin conexión. La versión la pone build.py. */
const CACHE = "chuletario-2dcccf41a0";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
/* Si viene de la v0.14 o anterior (caché «chuletario-v0.x», sin aviso de versión), se activa sola. */
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => caches.keys()).then(ks => { if (ks.some(k => /^chuletario-v\d/.test(k))) return self.skipWaiting(); }));
});
self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate"){ e.respondWith(caches.match("./index.html").then(r => r || fetch(req))); return; }
  e.respondWith(caches.match(req, {ignoreSearch:true}).then(r => r || fetch(req)));
});
