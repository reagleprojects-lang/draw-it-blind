const prefix='draw-it-blind-';
const cacheName=prefix+'shell-v1';
const home=new URL('./',self.location.href).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(cacheName).then(c=>c.addAll([home,'./frog-icon.png','./icon-192.png','./reagle-projects-logo.jpg','./manifest.webmanifest'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!u.href.startsWith(home))return;
 if(r.mode==='navigate'){
   e.respondWith(fetch(r).catch(()=>caches.match(home)));return;
 }
 const assets=['frog-icon.png','icon-192.png','reagle-projects-logo.jpg','manifest.webmanifest'];
 if(assets.some(f=>u.href===new URL(f,home).href))e.respondWith(fetch(r).catch(()=>caches.match(r)));
});
