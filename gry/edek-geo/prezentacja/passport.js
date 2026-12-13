(()=>{
 const q=s=>document.querySelector(s)
 const cities=Array.from(document.querySelectorAll('[data-city]'))
 const prompts=[
  ['Szukaj w Niderlandach, na północ od Belgii.','Look in the Netherlands, north of Belgium.'],
  ['Brawo! To jeden z kanałów Amsterdamu.','You got it! That’s a canal in Amsterdam.'],
  ['Podpowiedź: to miasto leży w Europie.','Hint: this city is in Europe.'],
  ['Wybierz nazwę miasta na pocztówce.','Pick the city on the postcard.']
 ]
 let choice=3
 function update(){
  q('.postcard').dataset.win=choice===1
  q('#clue').textContent=prompts[choice][Number(document.documentElement.lang==='en')]
  cities.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===choice)))
 }
 cities.forEach((b,i)=>b.onclick=()=>{choice=i;update()})

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek Geo • How to play | Edek Kids':'Edek Geo • Jak grać? | Edek Kids'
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
