const CACHE='elias-puzzle-pwa-v1';
const ASSETS=['./game-v10-pwa.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('elias-puzzle-pwa-')&&key!==CACHE)await caches.delete(key);}await self.clients.claim();})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(!ASSETS.some(a=>new URL(a,self.registration.scope).href===url.href))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(event.request);return hit||fetch(event.request);})());});
