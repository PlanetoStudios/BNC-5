// Service worker do Brand New Criminal 5: guarda o jogo para abrir sem internet.
// Quando mudar algum arquivo do jogo, aumente o número da VERSAO.
const VERSAO='bnc5-v1';
const ARQUIVOS=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','bungee.woff2','rubik-500.woff2','rubik-700.woff2','rubik-900.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bnc5-')&&k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // a página tenta a rede primeiro, para pegar atualização; sem internet, usa a cópia guardada
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(VERSAO).then(k=>k.put('index.html',c))}return r}).catch(()=>caches.open(VERSAO).then(k=>k.match('index.html'))));
    return;
  }
  e.respondWith(caches.open(VERSAO).then(k=>k.match(e.request)).then(r=>r||fetch(e.request)));
});
