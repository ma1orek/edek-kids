(()=>{
 const q=s=>document.querySelector(s)
 const picks=[...document.querySelectorAll('[data-lure]')]
 let active=0
 function update(){
  const info=[['Szersze obręcze na perły','Wider rings for collecting pearls'],['Dodatkowe 0,83 sekundy na zacięcie','An extra 0.83 seconds to strike'],['Łagodniejsze szarpnięcia ryby','Softer tugs on your line']]
  q('#choice').textContent=info[active][document.documentElement.lang==='pl'?0:1]
  picks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
  q('#lure').src='../lure-'+active+'.webp'
  q('.reef').dataset.pick=active
 }
 picks.forEach((b,i)=>b.onclick=()=>{active=i;update()})

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Fishing with Edek • How to play | Edek Kids':'Edek na rybach • Jak grać? | Edek Kids'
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
