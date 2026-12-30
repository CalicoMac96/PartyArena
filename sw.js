
const nameOfCache="party-arena-fee132a532c529e2", files=["Archivio.json","F01.png","F02.png","F03.png","F04.png","F05.png","M01.png","M02.png","M03.png","M04.png","M05.png","MemoryMoon.jpg","MemorySky.jpg","Mina.png","Podio.png","Q01.png","Q02.png","Q03.png","Q04.png","Q05.png","arena.wasm.gz","assets/index-CuOVkn_n.js","assets/index-kKGphwGA.css","assets/worker-CqHAut61.js","conto.wav","corretta.wav","errore.wav","fine.wav","host.html","host.js","index.html","inizio.wav","manifest.webmanifest","scenes/C01.gz","scenes/C02.gz","scenes/C04.gz","scenes/C05.gz","scenes/C06.gz","scenes/C07.gz","scenes/C08.gz","scenes/C09.gz","scenes/C10.gz","scenes/C11.gz","scenes/C12.gz","scenes/C13.gz","scenes/C14.gz","scenes/C15.gz","scenes/C16.gz","scenes/C17.gz","scenes/C18.gz","scenes/F01.gz","scenes/F02.gz","scenes/F03.gz","scenes/F04.gz","scenes/F05.gz","scenes/F06.gz","scenes/F07.gz","scenes/M01.gz","scenes/M02.gz","scenes/M03.gz","scenes/M04.gz","scenes/M05.gz","scenes/M06.gz","scenes/Q01.gz","scenes/Q02.gz","scenes/Q03.gz","scenes/Q04.gz","scenes/Q05.gz","scenes/Q06.gz","scenes/Vera.gz","vittoria.wav"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(nameOfCache)
 await cache.addAll(files.map(f=>new Request('./'+f,{cache:'reload'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('party-arena-')&&key!==nameOfCache)await caches.delete(key)
 await clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(!url.href.startsWith(self.registration.scope)||e.request.method!=='GET')return
 const file=url.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
 if(files.includes(file))e.respondWith(caches.open(nameOfCache).then(async c=>await c.match('./'+file)||fetch(e.request)))
})
