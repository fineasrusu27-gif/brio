// Primero la red, para tener siempre la última versión; sin conexión, la copia guardada
const C='brio-10',F=['./','style.css','three.min.js','body.js','body3d.js','data.js','foods.js','motion.js','app.js','supabase.js','privacidad.html','condiciones.html','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('brio-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true}).then(async r=>r&&r.redirected?new Response(await r.blob(),{headers:r.headers}):r)||(e.request.mode==='navigate'?await caches.match('./'):null)||Response.error()))});
