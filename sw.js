const CACHE="amgzrnt-game-v2";
const ASSETS=["./", "./index.html", "./game.html", "./manifest.json", "./game-manifest.json", "./store-icon-192.png", "./store-icon-512.png", "./store-icon-maskable-512.png", "./store-apple-touch-icon.png", "./game-icon-192.png", "./game-icon-512.png", "./game-icon-maskable-512.png", "./game-apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ASSETS.map(a=>c.add(a)))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
  }).catch(()=>caches.match("./index.html"))));
});
