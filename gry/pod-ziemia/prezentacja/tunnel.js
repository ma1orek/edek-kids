(()=>{
 const q=s=>document.querySelector(s)
 let stage=0,miss=false
 const picks=Array.from(document.querySelectorAll('[data-dig]'))
 function update(){
  const pl=document.documentElement.lang==='pl'
  q('.digmap').dataset.stage=stage
  picks.forEach((b,i)=>{
   b.disabled=i<stage;b.textContent=b.disabled?'✓':i+1
   b.setAttribute('aria-label',(pl?'Lumik ':'Glimmer ')+(i+1))
  })
  q('#rescue').textContent=stage===3?(pl?'Cała trójka uratowana! Brama otwarta.':'All three saved! Gate open.'):miss?(pl?'Najpierw bańka numer ':'Start with bubble ')+(stage+1):(pl?'Uratowane Lumiki ':'Glimmers rescued ')+stage+'/3'
  q('#return').disabled=!stage
 }
 picks.forEach((b,i)=>b.onclick=()=>{
  miss=stage!==i
  if(!miss)stage++
  update()
  if(!miss)(picks[stage]||q('#return')).focus({preventScroll:true})
 })
 q('#return').onclick=()=>{stage=0;miss=false;update();picks[0].focus({preventScroll:true})}

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek Digs Deep • How to play | Edek Kids':'Edek pod ziemią • Jak grać? | Edek Kids'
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
