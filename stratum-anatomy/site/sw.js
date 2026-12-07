// Stratum Anatomy offline cache: models are cached after first use, so repeat visits open instantly.
const CACHE='stratum-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return; const u=new URL(r.url);
  if(u.pathname.endsWith('.mesh.gz')){ // file names carry a version, so the cached copy is always right
    e.respondWith(caches.open(CACHE).then(async c=>{ const hit=await c.match(r); if(hit)return hit; const n=await fetch(r); if(n.ok)c.put(r,n.clone()); return n; }));
    return;
  }
  if(u.origin===location.origin){ // page and manifests: newest when online, cached copy when offline
    e.respondWith(fetch(r).then(n=>{ if(n.ok){ const cp=n.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return n; }).catch(()=>caches.match(r,{ignoreSearch:true})));
    return;
  }
  if(u.host==='cdn.jsdelivr.net'||u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){ // libraries and fonts: cached, refreshed in background
    e.respondWith(caches.open(CACHE).then(async c=>{ const hit=await c.match(r); const net=fetch(r).then(n=>{ if(n.ok||n.type==='opaque')c.put(r,n.clone()); return n; }).catch(()=>hit); return hit||net; }));
  }
});
