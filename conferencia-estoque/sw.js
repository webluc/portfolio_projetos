// Cache simples para o app abrir mesmo com internet fraca no estoque.
const CACHE = 'conferencia-estoque-v2';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const sameOrigin = url.origin === location.origin;
  if (!sameOrigin && !/cdnjs\.cloudflare\.com|unpkg\.com|cdn\.jsdelivr\.net/.test(url.host)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (sameOrigin) { // rede primeiro (pega atualizações), cache se offline
      try { const r = await fetch(e.request); if (r.ok) cache.put(e.request, r.clone()); return r; }
      catch (err) { const c = await cache.match(e.request); if (c) return c; throw err; }
    }
    const c = await cache.match(e.request); if (c) return c; // bibliotecas versionadas: cache primeiro
    const r = await fetch(e.request); if (r.ok) cache.put(e.request, r.clone()); return r;
  })());
});
