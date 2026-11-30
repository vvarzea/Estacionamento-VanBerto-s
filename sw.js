const PREFIX='vanberto-estacionamento-';
const CACHE=PREFIX+'v14';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
// apaga só as caches antigas deste jogo (não as dos outros jogos no mesmo site)
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
// primeiro a internet (para as correções chegarem logo); sem internet, usa a cópia guardada
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(CACHE).then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}).catch(()=>c.match(e.request,{ignoreSearch:true}).then(h=>h||Response.error()))));});
