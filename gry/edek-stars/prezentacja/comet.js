(()=>{
 const q=s=>document.querySelector(s)
 let turn=0
 const tips=[['Edek ma kometę. Kto jest bliżej bazy?','Edek has the comet. Who is closer to base?'],['Podanie udane! Teraz celuj w błękitne koło.','Pass complete! Now aim for the blue circle.'],['Gol dla niebieskich! Edek ma asystę.','Blue team scores! Edek gets an assist.']]
 const actions=[['Podaj','Pass'],['Rzuć','Throw'],['Jeszcze raz','Try again']]
 function update(){
  const l=Number(document.documentElement.lang==='en')
  q('.field').dataset.turn=turn
  q('#report').textContent=tips[turn][l]
  q('#pass').textContent=actions[turn][l]
 }
 q('#pass').onclick=()=>{turn=(turn+1)%3;update()}

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek Stars • How to play | Edek Kids':'Edek Stars • Jak grać? | Edek Kids'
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
