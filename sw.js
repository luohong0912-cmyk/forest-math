const cacheName='forest-math-v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.add('./')).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'&&new URL(e.request.url).pathname===new URL(self.registration.scope).pathname)e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match('./'))))})
