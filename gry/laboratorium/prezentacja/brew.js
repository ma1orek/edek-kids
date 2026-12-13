(()=>{
 const q=s=>document.querySelector(s)
 const stars=[...document.querySelectorAll('[data-star]')],shell=q('.hatchling'),more=q('.more')
 let count=0,id=0
 function update(){
  const pl=document.documentElement.lang==='pl'
  q('#incubator').textContent=count+'/6 · '+(count===6?(pl?'Złota korona!':'Golden crown!'):count>=3?(pl?'Stworek wykluty!':'It hatched!'):(pl?'Zapal trzy gwiazdki':'Light three stars'))
  shell.src=count>=3?'../assets/flat/'+[0,2,7,10,18][id%5]+'.webp':'../assets/egg.svg'
  q('.award').hidden=count<6
  more.hidden=count<6
 }
 stars.forEach(b=>b.onclick=()=>{
  if(b.getAttribute('aria-pressed')==='true')return
  b.setAttribute('aria-pressed','true');count++
  if(count===3||count===6){
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)shell.animate([{scale:.4,rotate:'-14deg'},{scale:1.13,rotate:'3deg'},{scale:1,rotate:'0deg'}],{duration:480})
  }
  update()
 })
 more.onclick=()=>{count=0;id++;stars.forEach(b=>b.setAttribute('aria-pressed','false'));stars[0].focus({preventScroll:true});update()}

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek’s Critter Lab • How to play | Edek Kids':'Laboratorium Edka • Jak grać? | Edek Kids'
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
