(()=>{
 const q=s=>document.querySelector(s)
 const dash=q('#dash'),meter=q('.timing'),pointer=meter.querySelector('span'),ring=q('.ring')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let active=false,at=.5,stamp=0,frame=0,result=0,lock=false
 function update(){
  const messages=[['Traf w żółte pole','Hit the yellow zone'],['W punkt! +70','Perfect! +70'],['Jeszcze raz!','Try again!']]
  q('#impact').textContent=messages[result][document.documentElement.lang==='pl'?0:1]
 }
 function tick(t){
  if(!active||lock)return
  at=reduced.matches?.5:.5-.49*Math.cos((t-stamp)/440)
  pointer.style.left=at*100+'%'
  if(!reduced.matches)frame=requestAnimationFrame(tick)
 }
 new IntersectionObserver(items=>{
  active=items[0].isIntersecting
  cancelAnimationFrame(frame)
  if(active){stamp=performance.now();tick(stamp)}
 }).observe(meter)
 dash.onclick=()=>{
  if(lock)return
  lock=true;result=at>=.33&&at<=.67?1:2
  ring.dataset.shot=result;update()
  setTimeout(()=>{
   lock=false;delete ring.dataset.shot
   if(active){stamp=performance.now();tick(stamp)}
  },1100)
 }

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Bubble Bump • How to play | Edek Kids':'Balonowe sumo • Jak grać? | Edek Kids'
  for(const a of document.querySelectorAll('.actions a.gold'))a.setAttribute('href','../?lang='+lang)
  update()
 }
 if(!new URLSearchParams(location.search).has('lang')){
  let preset
  try{preset=localStorage.getItem('edek.lang')}catch{}
  if(!preset&&!/^pl\b/i.test(navigator.language)&&document.documentElement.lang==='pl'){
   const u=new URL(location);u.searchParams.set('lang','en')
   history.replaceState(history.state,'',u)
  }
 }
 new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 language()
})()
