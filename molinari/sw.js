// App shell first from the network, from cache when offline. Fonts are cached once.
const C='rutina-molinari-5',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rutina-molinari-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname);
  const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  if(font)e.respondWith(caches.match(e.request,{cacheName:C}).then(r=>r||net()));
  else if(new URL(e.request.url).origin===location.origin)e.respondWith(net().catch(()=>caches.match(e.request,{cacheName:C}).then(r=>r||caches.match('./',{cacheName:C}))));
});
