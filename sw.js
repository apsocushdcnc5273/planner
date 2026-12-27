const C='planner-v53',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const FONTS='https://fonts.googleapis.com/css2?family=Lalezar&family=Vazirmatn:wght@400;600&display=swap';
// فونت‌ها همان موقع نصب ذخیره می‌شوند؛ اگر نشد، نصب برنامه خراب نمی‌شود
async function fonts(){const c=await caches.open(C),r=await fetch(FONTS,{mode:'cors'});if(!r.ok)return;
const u=[...(await r.clone().text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await c.put(FONTS,r);await c.addAll(u)}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>fonts().catch(()=>{})))});
// old versions are deleted, so offline can only ever open the newest one
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('planner-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(fetch(e.request,e.request.mode=='navigate'?{cache:'no-cache'}:{}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(h=>h||(e.request.mode=='navigate'?c.match('index.html'):h)))))});
