(()=>{
 const q=s=>document.querySelector(s)
 const choices=[...document.querySelectorAll('[data-kit]')]
 let active=0
 function update(){
  const info=[['Przyciąga nakrętki','Attracts nuts'],['Wyższy skok z krawędzi','Jump higher from an edge'],['Przejazd przez błoto','Roll through mud'],['Drugi skok w powietrzu','Double jump in the air'],['Przytrzymaj skok, żeby szybować','Hold Jump to glide']]
  q('#part').textContent=info[active][document.documentElement.lang==='pl'?0:1]
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
  q('#piece').src='../kit-'+choices[active].dataset.kit+'.webp'
  q('#worker').src='../kit-skin'+(1+active)+'.webp'
 }
 choices.forEach((b,i)=>b.onclick=()=>{active=i;update()})

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek Goes to Pieces • How to play | Edek Kids':'Edek w rozsypce • Jak grać? | Edek Kids'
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
