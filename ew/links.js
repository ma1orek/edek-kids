(()=>{
 const root=document.documentElement
 function maintain(){
  const lang=root.lang==='pl'?'pl':'en'
  try{localStorage.setItem('edek.lang',lang)}catch{}
  for(const a of document.querySelectorAll('a[href^="/gry/"]')){
   const u=new URL(a.href,location.href)
   u.searchParams.set('lang',lang)
   a.setAttribute('href',u.pathname+u.search+u.hash)
  }
 }
 maintain()
 new MutationObserver(maintain).observe(root,{attributes:true,attributeFilter:['lang']})
 const toggle=document.querySelector('#ew-views')
 if(!toggle)return
 const clips=[...document.querySelectorAll('.game-preview video')]
 const shotPaths={"kanapa": {"pl": "/ew/film/kanapa.jpg", "en": "/ew/film/kanapa.jpg"}, "odlot": {"pl": "/ew/film/odlot.jpg", "en": "/ew/film/odlot.jpg"}, "edek-rush": {"pl": "/ew/pl/edek-rush.jpg", "en": "/ew/en/edek-rush.jpg"}, "bar-mleczny": {"pl": "/ew/film/bar-mleczny.jpg", "en": "/ew/film/bar-mleczny.jpg"}, "mega-myjnia": {"pl": "/ew/film/mega-myjnia.jpg", "en": "/ew/film/mega-myjnia.jpg"}, "fryzjer-edek": {"pl": "/ew/film/fryzjer-edek.jpg", "en": "/ew/film/fryzjer-edek.jpg"}, "laboratorium": {"pl": "/ew/film/laboratorium.jpg", "en": "/ew/film/laboratorium.jpg"}, "balonowe-sumo": {"pl": "/ew/film/balonowe-sumo.jpg", "en": "/ew/film/balonowe-sumo.jpg"}, "edek-geo": {"pl": "/ew/pl/edek-geo.jpg", "en": "/ew/en/edek-geo.jpg"}, "na-rybach": {"pl": "/ew/film/na-rybach.jpg", "en": "/ew/film/na-rybach.jpg"}, "pod-ziemia": {"pl": "/ew/pl/pod-ziemia.jpg", "en": "/ew/en/pod-ziemia.jpg"}, "wodna-arena": {"pl": "/ew/pl/wodna-arena.jpg", "en": "/ew/en/wodna-arena.jpg"}, "edek-stars": {"pl": "/ew/pl/edek-stars.jpg", "en": "/ew/en/edek-stars.jpg"}, "robot-rush": {"pl": "/ew/film/robot-rush.jpg", "en": "/ew/film/robot-rush.jpg"}, "rozmontuj-edka": {"pl": "/ew/film/rozmontuj-edka.jpg", "en": "/ew/film/rozmontuj-edka.jpg"}, "turbo-gol": {"pl": "/ew/film/turbo-gol.jpg", "en": "/ew/film/turbo-gol.jpg"}, "glebia": {"pl": "/ew/film/glebia.jpg", "en": "/ew/film/glebia.jpg"}, "kontra-ges": {"pl": "/ew/film/kontra-ges.jpg", "en": "/ew/film/kontra-ges.jpg"}, "podloga-to-lawa": {"pl": "/ew/film/podloga-to-lawa.jpg", "en": "/ew/film/podloga-to-lawa.jpg"}, "dino-wyprawa": {"pl": "/ew/film/dino-wyprawa.jpg", "en": "/ew/film/dino-wyprawa.jpg"}, "turbo-wozek": {"pl": "/ew/film/turbo-wozek.jpg", "en": "/ew/film/turbo-wozek.jpg"}, "wyspy-przyjazni": {"pl": "/ew/film/wyspy-przyjazni.jpg", "en": "/ew/film/wyspy-przyjazni.jpg"}, "kolorowy-szal": {"pl": "/ew/film/kolorowy-szal.jpg", "en": "/ew/film/kolorowy-szal.jpg"}, "misja-kosmos": {"pl": "/ew/film/misja-kosmos.jpg", "en": "/ew/film/misja-kosmos.jpg"}, "mega-magnes": {"pl": "/ew/film/mega-magnes.jpg", "en": "/ew/film/mega-magnes.jpg"}, "gitara-edka": {"pl": "/ew/film/gitara-edka.jpg", "en": "/ew/film/gitara-edka.jpg"}, "odlotowy-garaz": {"pl": "/ew/film/odlotowy-garaz.jpg", "en": "/ew/film/odlotowy-garaz.jpg"}, "dziki-do-lasu": {"pl": "/ew/film/dziki-do-lasu.jpg", "en": "/ew/film/dziki-do-lasu.jpg"}, "farma-edka": {"pl": "/ew/film/farma-edka.jpg", "en": "/ew/film/farma-edka.jpg"}, "turbo-deska": {"pl": "/ew/film/turbo-deska.jpg", "en": "/ew/film/turbo-deska.jpg"}, "kaucjomat": {"pl": "/ew/film/kaucjomat.jpg", "en": "/ew/film/kaucjomat.jpg"}}
 const stopped=new Set()
 function refresh(){
  const active=toggle.getAttribute('aria-pressed')==='true'
  root.classList.toggle('ew-show-shots',active)
  for(const clip of clips){
   const card=clip.closest('a')
   const slug=new URL(card.href).pathname.split('/')[2]
   const src=shotPaths[slug]?.[root.lang==='pl'?'pl':'en']
   if(!src)continue
   let shot=card.querySelector('.ew-shot')
   if(active){
    if(!shot){
     shot=document.createElement('img')
     shot.alt=''
     shot.loading='lazy'
     shot.className='ew-shot'
     card.appendChild(shot)
    }
    if(!clip.paused)stopped.add(clip)
    clip.pause()
    shot.src=src
   }else if(stopped.has(clip)){
    const r=clip.getBoundingClientRect()
    if(r.top<innerHeight && r.bottom>0 && !document.hidden)clip.play().catch(()=>{})
    stopped.delete(clip)
   }
  }
 }
 toggle.onclick=()=>{
  toggle.setAttribute('aria-pressed',String(toggle.getAttribute('aria-pressed')!=='true'))
  refresh()
 }
 for(const c of clips)c.addEventListener('play',()=>{if(root.classList.contains('ew-show-shots'))c.pause()})
 new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['lang']})
})()