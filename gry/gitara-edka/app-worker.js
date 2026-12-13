// Cache only files in this mini-game. The host profile is always handled by the host.
const scope=new URL('./',self.location.href)
const prefix='edek-guitar:'+scope.pathname+':'
const key=prefix+'05bd09a3cdc946-mark3'
const urls=new Set(["index.html","bundle.js","style.css","bank.js","song0.js","song1.js","song2.js","cover.webp","app.webmanifest","pick192.png","pick512.png","edek-world.js","world.css","/img/edek-kids.svg"].map(name=>new URL(name,scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(key)
 await store.addAll(Array.from(urls,url=>new Request(url,{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith(prefix)&&old!==key)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const request=new URL(event.request.url)
 request.hash=''
 if(event.request.mode==='navigate')request.search=''
 if(request.href===scope.href)request.pathname+='index.html'
 if(request.url===scope.origin+'/js/edek-world.js'){
  event.respondWith(fetch(event.request).catch(()=>new Response('',{headers:{'Content-Type':'text/javascript'}})))
  return
 }
 if(!urls.has(request.href))return
 event.respondWith(caches.open(key).then(store=>store.match(request.href)).then(res=>res||fetch(event.request)))
})