const prefix='edek-kids-farma-',version=prefix+'0fa9777438f9'
const root=new URL('./',self.registration.scope).href
const urls=['./','manifest.webmanifest','icon192.png','icon512.png'].map(p=>new URL(p,root).href)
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
 event.respondWith((async()=>{
  const store=await caches.open(version)
  try {
   const response=await fetch(req)
   if(response.ok&&(!response.redirected||response.url.startsWith(root))){
    await store.put(url,response.clone()).catch(()=>{})
    return response
   }
   return await store.match(url)||response
  }catch{
   return await store.match(url)||Response.error()
  }
 })())
})
