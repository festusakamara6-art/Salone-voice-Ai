const C="salone-7";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["/","/icon-192.png","/icon-512.png"]))));
self.addEventListener("fetch",e=>{if(/\/icon-(192|512)\.png$/.test(e.request.url)){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));return}
if(e.request.mode!=="navigate")return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put("/",k));return r}).catch(()=>caches.match("/")))});
