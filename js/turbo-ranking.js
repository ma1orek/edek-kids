(() => {
const url='https://merarobotics.com/.netlify/functions/edek-turbo'
function alias(n){
 const adj=['Szybki','Wesoły','Złoty','Cichy','Sprytny','Zwinny','Kosmiczny','Śmiały','Tęczowy','Bystry']
 const names=['Lis','Tygrys','Ryś','Królik','Miś','Jeż','Delfin','Smok','Sokół','Kot']
 return adj[n%10]+' '+names[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(4,'0')
}

function boarName(n){
 const first=['Złoty','Szybki','Bystry','Leśny','Śmiały','Sprytny','Zwinny','Mały','Wesoły','Dzielny']
 const last=['Lis','Jeż','Dzik','Miś','Kot','Smok','Wilk','Królik','Sokół','Ryś']
 return first[n%10]+' '+last[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(2,'0')
}
function scoreboard(game){
const farm=game==='farm',boars=game==='dziki'
const get=id=>document.getElementById((game==='turbo'?'':game+'-')+id)
const endpoint=boars?'https://merarobotics.com/.netlify/functions/edek-dziki':farm?'https://merarobotics.com/.netlify/functions/edek-farma?level=0&league=1':url
const board=get('scores'),list=get('ek-leaders'),status=get('ek-status'),full=get('all-scores'),feed=get('feed')
if(!board)return
let last=[],distance=[],order='boars',inFlight,active=false,fail=false,first=true
const sortButtons=board.querySelectorAll('button[data-order]')
for(const button of sortButtons)button.onclick=()=>{
 order=board.dataset.sort=button.dataset.order
 for(const tab of sortButtons)tab.setAttribute('aria-pressed',String(order===tab.dataset.order))
 render()
 full.scrollTop=0
}
function render(){
 const pl=document.documentElement.lang==='pl',fmt=x=>x.toLocaleString(pl?'pl-PL':'en-GB')
 const info=fail?(pl?'Nie udało się odświeżyć tabeli.':'Unable to update scores.'):first?(pl?'Szukam rekordów…':'Loading scores…'):(pl?'Kto będzie pierwszy? Po przejeździe dodaj swój wynik.':'Be the first! Add your score after your ride.')
 status.textContent=feed.textContent=farm&&!first&&!fail?(pl?'Ukończ poziom i dodaj wynik, żeby otworzyć ligę.':'Win a level and share your score to start the league.'):info
 if(boars&&!fail&&!first)status.textContent=feed.textContent=pl?'Kto pierwszy przegoni dzika? Po biegu dodaj wynik online.':'Who will be first? Share your run online.'
 const expandedRows=order==='metres'?distance:last
 status.hidden=last.length>0&&!fail
 feed.hidden=expandedRows.length>0&&!fail
 if(!fail&&!boars&&last.length&&last.every(x=>window.edekComputerName?.(farm?'farm':'turbo',x))){
  status.hidden=feed.hidden=false
  status.textContent=feed.textContent=pl?'Wyniki pokazowe':'Sample scores'
 }
 let myId=-1
 try{myId=boars?parseInt(JSON.parse(localStorage.getItem('edek.dziki.profile')),10):parseInt(localStorage.getItem(farm?'EdekKids.Farma.Profile1':'EdekKids.Turbo.Badge2'),10)}catch{}
 const own=expandedRows.findIndex(x=>x.badge===myId)
 if(own>=0&&!fail){
  feed.hidden=false
  feed.textContent=(pl?'Twoje miejsce w rankingu to ':'Your place is ')+(own+1)+'.'
 }
 function row(x,i,expanded){
  const li=document.createElement('li')
  function item(tag,str){const el=document.createElement(tag);el.textContent=str;li.append(el)}
  if(x.badge===myId)li.className='mine'
  if(boars){
   item('b',i+1);item('span',x.name||boarName(x.number))
   if(expanded)item('small',fmt(x.metres)+' m')
   else if(last.length<=3){
    const sub=document.createElement('small')
    sub.textContent=fmt(x.metres)+' m';li.lastChild.append(sub)
    li.classList.add('spacious')
   }
   item('strong',fmt(x.boars))
   return li
  }
  const computer=window.edekComputerName?.(farm?'farm':'turbo',x)
  item('b',i+1);item('span',computer?computer+(pl?' · GRACZ':' · PLAYER'):x.nick||alias(x.badge))
  if(expanded)item('small',farm?fmt(x.wins):fmt(x.metres)+' m')
  else if(last.length<=3){
   const sub=document.createElement('small')
   sub.textContent=farm?(pl?'Mapy ':'Maps ')+fmt(x.maps):fmt(x.metres)+' m  ·  '+(pl?'Świat ':'World ')+x.world
   li.lastChild.append(sub)
   li.classList.add('spacious')
  }
  item('strong',farm?(expanded?fmt(x.maps):fmt(x.wins)+(pl?' wygr.':' wins')):fmt(x.score)+(expanded?'':pl?' pkt':' pts'))
  return li
 }
 const preview=last.slice(0,Number(list.dataset.limit)||5)
 list.replaceChildren(...preview.map((x,i)=>row(x,i,false)))
 full.replaceChildren(...expandedRows.map((x,i)=>row(x,i,true)))
}
async function load(){
 if(inFlight)return
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),9000)
 inFlight=true
 try{
  const response=await fetch(endpoint,{signal:c.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'})
  if(!response.ok)throw Error('offline')
  const data=await response.json()
  if(boars){
   const valid=rows=>Array.isArray(rows)&&rows.every(x=>Number.isSafeInteger(x.boars)&&Number.isSafeInteger(x.metres)&&Number.isSafeInteger(x.number))
   if(!valid(data.boars)||!valid(data.metres))throw Error('rows')
   last=data.boars;distance=data.metres
  }else{
   if(!Array.isArray(data.leaders))throw Error('rows')
   const people=data.leaders.filter(r=>!window.edekComputerName?.(farm?'farm':'turbo',r))
   last=(people.length?people:data.leaders).map(r=>farm?{...r,wins:r.totalWins??r.wins}:r)
  }
  fail=false
 }catch{fail=true}finally{first=false;clearTimeout(timer);inFlight=false;render()}
}
get('expand').onclick=()=>{board.showModal();load()}
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)load()},{rootMargin:'240px'}).observe(get('ranking'))
addEventListener('pageshow',e=>{if(e.persisted)load()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(active||board.open))load()})
setInterval(()=>{if(!document.hidden&&(active||board.open))load()},45000)
}
scoreboard('turbo')
scoreboard('farm')
scoreboard('dziki')
})()
