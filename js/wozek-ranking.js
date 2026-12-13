(() => {
 const board=document.getElementById('wozek-ek-leaders')
 const status=document.getElementById('wozek-ek-status')
 if(!board||!status)return
 const url='https://merarobotics.com/.netlify/functions/edek-world?slug=turbo-wozek&scope=all'
 const adj='Zwinny Bystry Wesoły Złoty Sprytny Kosmiczny Turbo Odważny Leśny Szybki'.split(' ')
 const animal='Lis Jeż Ryś Smok Tygrys Kot Sokół Delfin Miś Królik'.split(' ')
 const nick=n=>adj[n%10]+' '+animal[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(4,'0')
 let leaders=[],failed=false
 function render(){
  const pl=document.documentElement.lang!=='en'
  status.hidden=leaders.length>0
  status.textContent=failed?(pl?'Nie udało się odświeżyć tabeli.':'Unable to update scores.'):
    (pl?'Kto pierwszy dojedzie do kasy? Ukończ wyścig, a Twój wynik trafi do ligi.':'Who will reach the checkout first? Finish a race to enter the league.')
  board.replaceChildren()
  leaders.forEach(({alias,score},i)=>{
   const li=document.createElement('li')
   if(leaders.length<=3)li.className='spacious'
   for(const [tag,value] of [['b',i+1],['span',nick(alias)],['strong',score.toLocaleString(pl?'pl-PL':'en-GB')]]){
    const el=document.createElement(tag);el.textContent=value;li.append(el)
   }
   board.append(li)
  })
 }
 async function refresh(){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),9000)
  try{
   const r=await fetch(url,{signal:ctl.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'})
   if(!r.ok)throw Error('league')
   const data=await r.json()
   leaders=data.rows.slice(0,Number(board.dataset.limit)||5).filter(r=>Number.isSafeInteger(r.alias)&&Number.isSafeInteger(r.score))
   failed=false
  }catch{leaders=[];failed=true}
  finally{clearTimeout(timer);render()}
 }
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()})
 refresh()
})()
