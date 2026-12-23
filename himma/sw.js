// يبقي صفحة البرنامج على الجهاز لتفتح إن انقطعت الشبكة. الأحدث أولًا، والمحفوظ عند الانقطاع
const NAME = 'himma-page';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then((c) => c.add('./'))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const c = await caches.open(NAME), old = await c.match('./');
    const net = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then((r) => { if (r.ok) c.put('./', r.clone()); return r; });
    if (!old) return net;
    net.catch(() => {});
    return Promise.race([net.then((r) => (r.ok ? r : old), () => old), new Promise((ok) => setTimeout(ok, 5000, old))]).then((r) => r.clone());
  })());
});
