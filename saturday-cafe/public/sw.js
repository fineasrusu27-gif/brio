// Red primero; sin conexión, la última copia. La API nunca se guarda aquí, salvo las fotos.
const C = 'saturday-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('saturday-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), photo = u.pathname.startsWith('/api/photos/');
  if (e.request.method !== 'GET' || u.origin !== location.origin || (u.pathname.startsWith('/api/') && !photo)) return;
  const net = () => fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; });
  e.respondWith(photo ? caches.match(e.request).then(r => r || net()) : net().catch(async () => await caches.match(e.request) || (e.request.mode === 'navigate' && await caches.match('/')) || Response.error()));
});
