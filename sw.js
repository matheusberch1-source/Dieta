/* Zeca sem internet: abre a cópia guardada na hora. Quem procura versão nova é o iphone.js. */
const CAIXA = "zeca", BASE = ["app.html", "manifest.webmanifest", "iphone-180.png", "iphone-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CAIXA).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || u.search) return;
  const nome = u.pathname.slice(new URL(self.registration.scope).pathname.length); if (!BASE.includes(nome)) return;
  e.respondWith(caches.open(CAIXA).then(async c => (await c.match(u.origin + u.pathname)) || fetch(e.request).then(r => { if (r.ok) c.put(u.origin + u.pathname, r.clone()); return r; })));
});
