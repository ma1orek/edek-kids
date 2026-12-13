(()=>{
 const q=s=>document.querySelector(s)
 const mirror=q('.mirror'),slider=q('#reveal'),choices=[...document.querySelectorAll('[data-picture]')]
 const split=()=>{
  mirror.style.setProperty('--left',slider.value+'%')
  const lang=document.documentElement.lang
  slider.setAttribute('aria-valuetext',lang==='en'?slider.value+'% before, '+(100-slider.value)+'% after':slider.value+'% przed, '+(100-slider.value)+'% po')
 }
 slider.addEventListener('input',split)
 choices.forEach(button=>button.onclick=()=>{
  choices.forEach(el=>el.setAttribute('aria-pressed',String(button===el)))
  q('.after').style.backgroundImage='url("'+button.dataset.picture+'.jpg")'
  if(slider.valueAsNumber>64)slider.value=36
  split()
 })
 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek’s Salon • How to play | Edek Kids':'Edek fryzjer • Jak grać? | Edek Kids'
  for(const a of document.querySelectorAll('.actions a.gold'))a.setAttribute('href','../?lang='+lang)
  split()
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
