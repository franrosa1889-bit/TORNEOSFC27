const C='fc27-v2';
const BASE=['./','index.html','https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(BASE.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const keep=r=>caches.open(C).then(c=>c.put(r[0],r[1]));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const own=u.origin===location.origin,asset=/gstatic\.com|githubusercontent\.com|fifauteam\.com|flagcdn\.com/.test(u.hostname);if(!own&&!asset)return;
  const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque')keep([q,r.clone()]);return r;});
  e.respondWith(own?net().catch(()=>caches.match(q).then(r=>r||caches.match('index.html'))):caches.match(q).then(r=>r||net()));});
