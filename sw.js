/* Metaprofil 2.1 · prefix inherited for old cache cleanup */
const PREFIX = 'metaprofil-1.1-' + encodeURIComponent(self.registration.scope) + '-';
const CACHE = PREFIX + '575390627e511b34';
const SHELL = ["./", "./index.html", "./app.css", "./catalog.js", "./model.js", "./data.js", "./app.js", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png"];
const local = SHELL.map(p => new URL(p,self.registration.scope).href);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(local.map(u=>new Request(u,{cache:'reload'})))));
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
