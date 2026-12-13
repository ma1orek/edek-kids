(()=>{
 const q=s=>document.querySelector(s)
 const picks=[...document.querySelectorAll('.parts button')],current=new Set()
 function update(){
  const pl=document.documentElement.lang==='pl',win=current.has('fan')&&current.has('spray')
  q('#pair').textContent=win?(pl?'Woda i wiatr! 155%':'Wind and water! 155%'):current.size===2?(pl?'Spróbuj bez baniek':'Try without bubbles'):(pl?'Wybierz dwie wieże':'Pick two towers')
  q('.map').classList.toggle('protected',win)
  picks.forEach(b=>b.setAttribute('aria-pressed',String(current.has(b.value))))
  const list=[...current]
  document.querySelectorAll('.map i').forEach((el,i)=>el.textContent=({fan:'🌀',bubble:'🫧',spray:'💧'})[list[i]]||'+')
 }
 picks.forEach(b=>b.onclick=()=>{
  if(current.has(b.value))current.delete(b.value)
  else {if(current.size===2)current.clear();current.add(b.value)}
  update()
 })

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek Rush: Tower Defence • How to play | Edek Kids':'Edek Rush: Tower Defence • Jak grać? | Edek Kids'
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
