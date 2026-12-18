// Stratum Anatomy offline cache. Model and engine files are cached after first use, so repeat visits open instantly.
// The page, manifests and course data are always checked against the server, so a new upload shows up straight away.
const CACHE='stratum-v5';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const ks=await caches.keys(); const old=ks.filter(k=>k!==CACHE);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
  if(old.length){ // an older version was running: reload open pages so none keeps using old files
    const cs=await self.clients.matchAll({type:'window'}); for(const c of cs){ try{ c.navigate(c.url); }catch(err){} }
  }
})()));
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return; const u=new URL(r.url);
  if(u.origin===location.origin&&(u.pathname.endsWith('.smz')||u.pathname.includes('/vendor/'))){ // file names change whenever the content changes, so a cached copy is always right
    e.respondWith(caches.open(CACHE).then(async c=>{ const hit=await c.match(r); if(hit)return hit; const n=await fetch(r); if(n.ok)c.put(r,n.clone()); return n; }));
    return;
  }
  if(u.origin===location.origin){ // page, manifests, course data, icons: newest from the server, cached copy only when offline
    e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(n=>{ if(n.ok){ const cp=n.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return n; }).catch(()=>caches.match(r,{ignoreSearch:true})));
    return;
  }
  if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){
    e.respondWith(caches.open(CACHE).then(async c=>{ const hit=await c.match(r); const net=fetch(r).then(n=>{ if(n.ok||n.type==='opaque')c.put(r,n.clone()); return n; }).catch(()=>hit); return hit||net; }));
  }
});
