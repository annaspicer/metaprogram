/* Metaprofil 1.2 */
const PREFIX = 'metaprofil-1.1-' + encodeURIComponent(self.registration.scope) + '-';
const CACHE = PREFIX + 'ec490adc97301d';
const SHELL = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const local = SHELL.map(p => new URL(p,self.registration.scope).href);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(local.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX) && k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req=e.request;
  if(req.method!=='GET') return;
  const u=new URL(req.url);
  u.search=''; u.hash='';
  if(!local.includes(u.href)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit=await c.match(u.href);
    if(hit) return hit;
    return fetch(req);
  }));
});
