const name='forest-mobile-2'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.add('./')).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;const u=new URL(e.request.url);u.search='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10);e.respondWith(caches.open(name).then(async c=>{let r=await c.match(u.href);if(r)return r;let a=await fetch(e.request);if(a.ok)await c.put(u.href,a.clone()).catch(()=>{});return a}))})
