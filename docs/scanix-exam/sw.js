"use strict";
const CACHE="scanix-exam-v4.0.0";
const ASSETS=["./","./index.html","./app.js","./manifest.webmanifest","./icon.svg","./icon-maskable.svg","./vendor/qrcode.js","./vendor/jsQR.js"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("scanix-exam-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const known=ASSETS.some(p=>new URL(p,scope).pathname===url.pathname);
 if(!known&&event.request.mode!=="navigate")return;
 event.respondWith(fetch(event.request).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(event.request,{ignoreSearch:true})||(event.request.mode==="navigate"?await cache.match("./"):undefined)||Response.error()}));
});