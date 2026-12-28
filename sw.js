const C='kirana-v01b',A=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kirana-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.url==='https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js'){e.respondWith(caches.match(r.url).then(m=>m||fetch(r.url).then(s=>{if(s.ok){const k=s.clone();caches.open(C).then(c=>c.put(r.url,k))}return s})));return}
if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(s=>{if(s.ok){const k=s.clone();caches.open(C).then(c=>c.put(r,k))}return s}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
