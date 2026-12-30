const CACHE="cyber-academy-v174";
const ASSETS=["./","./index.html","./styles.css","./app.js?v=122","./deep-theory.js?v=48","./question-expansion.js?v=32","./architecture-theory.js?v=3","./visual-learning.js?v=3","./visual-learning-core.js?v=12","./lab-platforms.js?v=14","./lab-catalog.js?v=3","./manifest.webmanifest"];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("message",event=>{
 if(event.data && event.data.type==="SKIP_WAITING")self.skipWaiting();
});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
const isAppAsset=/\/(index\.html|app\.js|styles\.css|sw\.js|deep-theory\.js|architecture-theory\.js|visual-learning\.js|visual-learning-core\.js|question-expansion\.js|lab-platforms\.js|lab-catalog\.js)$/.test(url.pathname) || url.pathname.endsWith("/CyberAcademy/");
 if(isAppAsset){
  event.respondWith(fetch(event.request,{cache:"no-store"}).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
   return response;
  }).catch(()=>caches.match(event.request).then(cached=>cached||caches.match("./index.html"))));
 }else{
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
   return response;
  }).catch(()=>caches.match("./index.html"))));
 }
});
