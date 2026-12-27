// من النت الأول، ولو مفيش نت آخر نسخة محفوظة (الأعداد نفسها مشفّرة)
const V = 'mtmez-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icons/icon.svg', './market/reader.html'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.startsWith('mtmez-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(V);
    try{ const r = await fetch(e.request.url, { cache: 'no-cache' }); if(r.ok) c.put(e.request, r.clone()); return r; }
    catch(x){ const h = await c.match(e.request); if(h) return h; throw x; } })());
});
