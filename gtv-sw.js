// GTV - gor att spelet startar utan internet nar det ligger pa hemskarmen
const V='gtv-2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!/\/(GTV\.html|GTV-ikon\.png)$/.test(u.pathname))return;
 const k=u.origin+u.pathname;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(s=>s.put(k,c)))}return r}).catch(()=>caches.open(V).then(s=>s.match(k)).then(r=>r||Response.error())))});
