const prefix='edek-kids-farma-',version=prefix+'rounds4'
const root=new URL('./',self.registration.scope).href
const urls=['./','manifest.webmanifest','icon192.png','icon512.png','/js/ranking-names.js','/js/wynik.js','/js/ek-rounds.js','/js/ek-tables.js','/ek-board.css','/img/edek-kids.png','plony.jpg'].map(p=>new URL(p,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(version)
 await store.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 let req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==location.origin)return
 u.search='';u.hash=''
 let url=u.href===root+'index.html'?root:u.href
 if(!urls.includes(url))return
 // Return the network stream immediately so the splash can animate while we cache the rest.
 const cache=caches.open(version)
 const online=fetch(req)
 event.waitUntil(online.then(response=>{
  if(response.ok&&(!response.redirected||response.url.startsWith(root))){
   const copy=response.clone()
   return cache.then(store=>store.put(url,copy))
  }
 }).catch(()=>{}))
 event.respondWith((async()=>{
  const response=await online.catch(()=>null)
  if(response?.ok)return response
  return await (await cache).match(url)||response||Response.error()
 })())
})
