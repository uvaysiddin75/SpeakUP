// Приложение открывается быстро и работает без интернета. Меняйте номер версии при каждом обновлении.
const V='speakup-play-1',F=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('speakup-play-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const nav=e.request.mode==='navigate';
  const net=()=>fetch(e.request).then(r=>{if(r.ok&&!u.search){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r});
  e.respondWith(nav?net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))):caches.match(e.request).then(r=>r||net()));
});
