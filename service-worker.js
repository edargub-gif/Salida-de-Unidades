const CACHE_NAME = "salida-de-unidades-v18";
const ASSETS = ["./","./index.html","./manifest.webmanifest","./manifest.json","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null)))); self.clients.claim(); });
self.addEventListener("fetch", e => { if(e.request.method !== "GET") return; e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)).catch(() => caches.match("./index.html"))); });
