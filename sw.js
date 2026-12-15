const scopeKey='mp3-'+self.registration.scope+'-'
const cacheName=scopeKey+'3.1.3'
const files=['./','app.js','bank.js','engine.js','gauss.js','report.js','ai.js','model.js','catalog.js','data.js','logo.svg','style.css','manifest.webmanifest','manifest-sr.webmanifest','vista.svg','apple.png','icon192.png','icon512.png','mask512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload',redirect:'error'})))
 // Static shell only. The new files are ready on the next navigation.
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(scopeKey)&&key!==cacheName)await caches.delete(key)
 await clients.claim()
})()))
self.addEventListener('message',e=>{if(e.data==='apply')self.skipWaiting()})
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 let path=u.href.slice(self.registration.scope.length).split('?')[0]
 if(!path||path==='index.html')path='./'
 if(!files.includes(path))return
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(path))||fetch(e.request)))
})
