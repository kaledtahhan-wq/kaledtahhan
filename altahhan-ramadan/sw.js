const CACHE='altahhan-ramadan-v23';
const ASSETS=['./','index.html','manifest.json','assets/moon.webp','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable-512.png','assets/apple-touch-icon.png','assets/favicon-32.png','assets/adhan-sabah.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const action=e.action; // 'stop' | '' (tap on body)
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async cs=>{
  if(action==='stop'){
   // Silence the playing adhan permanently for this prayer, without forcing focus
   cs.forEach(c=>c.postMessage({type:'adhan-action',action}));
   return;
  }
  for(const c of cs){if('focus' in c)return c.focus()}
  return clients.openWindow('./');
 }));
});
