const C='fc27-v10';
const BASE=['./','index.html','https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(BASE.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const own=u.origin===location.origin,asset=/gstatic\.com|githubusercontent\.com|fifauteam\.com|flagcdn\.com|a\.espncdn\.com/.test(u.hostname);if(!own&&!asset)return;
  const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,x)));}return r;});
  const saved=()=>caches.match(q,{ignoreSearch:own}).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):undefined));
  if(!own)return e.respondWith(caches.match(q).then(r=>r||net()));
  /* página: internet primero; si tarda o no hay, la copia guardada */
  const slow=new Promise((_,no)=>setTimeout(no,3500));
  e.respondWith(Promise.race([net(),slow]).catch(()=>saved().then(r=>r||net())));});
