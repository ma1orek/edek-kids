(()=>{
 const q=s=>document.querySelector(s)
 const rings=Array.from(document.querySelectorAll('.pool button'))
 let charge=2
 function update(){
  const pl=document.documentElement.lang==='pl',left=rings.filter(r=>!r.disabled).length
  document.querySelectorAll('#supply i').forEach((el,i)=>el.classList.toggle('empty',i>=charge))
  q('#fill').disabled=charge===2&&!!left
  q('#fill').textContent=!left?(pl?'Jeszcze raz':'Play again'):(pl?'Do fontanny!':'To the fountain!')
  q('#drops').textContent=!left?(pl?'Brawo! Trzy koła w wodzie!':'All three rings in the water!'):!charge?(pl?'Pusto! Uzupełnij wodę w fontannie.':'Empty! Refill at the fountain.'):(pl?'Stuknij w koło. Zapas 💧 × ':'Tap a ring. Water 💧 × ')+charge
  rings.forEach((b,i)=>b.setAttribute('aria-label',(pl?'Koło ':'Ring ')+(i+1)))
 }
 rings.forEach(b=>b.onclick=()=>{
  if(!charge)return
  b.disabled=true;charge--;update()
  if(!charge||rings.every(r=>r.disabled))q('#fill').focus({preventScroll:true})
 })
 q('#fill').onclick=()=>{
  if(rings.every(r=>r.disabled))rings.forEach(b=>b.disabled=false)
  charge=2;update()
  rings.find(r=>!r.disabled)?.focus({preventScroll:true})
 }

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Splash Squad • How to play | Edek Kids':'Wodna arena • Jak grać? | Edek Kids'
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
