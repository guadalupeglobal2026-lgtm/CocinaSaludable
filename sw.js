// Permite abrir la aplicación sin internet; con internet siempre usa la versión más nueva.
const C="mi-menu-6",F=["./","index.html","manifest.json","icono.png","logo.webp","config.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("mi-menu-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("video.mp4")||e.request.url.includes("video.mp4")||e.request.url.includes("video.mp4")||e.request.url.includes("video.mp4")||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}))))});
