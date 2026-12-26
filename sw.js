// open from the saved copy at once, then fetch any update for next time
const C='block-quest-2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;
if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||/fonts\.(googleapis|gstatic)\.com/.test(u)))return;
e.respondWith(caches.open(C).then(async c=>{const old=await c.match(e.request,{ignoreSearch:u.startsWith(self.location.origin)});
const net=fetch(u.startsWith(self.location.origin)?new Request(u,{cache:'no-cache'}):e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
