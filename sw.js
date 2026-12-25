const C='ash-trip',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* show the saved copy at once; fetch a newer one for the next refresh */
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(C)).put(e.request,r.clone());return r});
e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net))});
