(()=>{
 const q=s=>document.querySelector(s)
 const icons=[...document.querySelectorAll('[data-extra]')],more=q('.more'),counter=q('.counter')
 const text=(pl,en)=>document.documentElement.lang==='en'?en:pl
 const dishes=[['Pierogi','Pierogi'],['Naleśnik','Pancake'],['Pomidorowa','Tomato soup']]
 const animals=[['Kot','Cat'],['Królik','Bunny'],['Żabka','Frog']]
 let round=0,order=[1,2,0],correct=0,message='',waiting=false,wrong=-1
 function update(){
  const item=order[Math.min(round,2)]
  q('#food').textContent=text(...dishes[item])
  q('#dish').src='../food'+item+'.webp'
  q('#guest').src='../food'+[3,4,7][item]+'.webp'
  q('#guest').alt=text(...animals[item])
  q('#ticket').textContent=correct+'/3 · '+(message==='all'?text('Wszyscy najedzeni!','Everyone’s full!'):message==='yes'?text('Smacznego!','Yum!'):message==='no'?text('Spróbuj innego dodatku','Try another topping'):text('Dobierz dodatek','Pick a topping'))
  for(const b of icons){
   const n=Number(b.dataset.extra)
   b.classList.toggle('yes',waiting&&item===n)
   b.classList.toggle('no',n===wrong)
   b.setAttribute('aria-disabled',String(waiting||round===3))
  }
  more.hidden=round!==3
 }
 for(const b of icons)b.onclick=()=>{
  if(waiting||round===3)return
  const n=Number(b.dataset.extra)
  if(n!==order[round]){message='no';wrong=n;update();return}
  wrong=-1;waiting=true;correct++;message='yes';counter.classList.add('served');update()
  setTimeout(()=>{
   round++;waiting=false;counter.classList.remove('served')
   message=round===3?'all':''
   update()
   if(round===3 && document.activeElement===b)more.focus({preventScroll:true})
  },800)
 }
 more.onclick=()=>{
  order=[order[1],order[2],order[0]]
  message='';round=correct=0;update();icons[0].focus({preventScroll:true})
 }

 function language(){
  const lang=document.documentElement.lang
  document.title=lang==='en'?'Edek’s Polish Diner • How to play | Edek Kids':'Bar mleczny Edka • Jak grać? | Edek Kids'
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
