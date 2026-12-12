(() => {
const url='https://merarobotics.com/.netlify/functions/edek-turbo'
function alias(n){
 const adj=['Szybki','Wesoły','Złoty','Cichy','Sprytny','Zwinny','Kosmiczny','Śmiały','Tęczowy','Bystry']
 const names=['Lis','Tygrys','Ryś','Królik','Miś','Jeż','Delfin','Smok','Sokół','Kot']
 return adj[n%10]+' '+names[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(4,'0')
}

function scoreboard(farm){
const get=id=>document.getElementById((farm?'farm-':'')+id)
const endpoint=farm?'https://merarobotics.com/.netlify/functions/edek-farma?level=0&league=1':url
const board=get('scores'),list=get('ek-leaders'),status=get('ek-status'),full=get('all-scores'),feed=get('feed')
let last=[],inFlight,active=false,fail=false,first=true
function render(){
 const pl=document.documentElement.lang==='pl',fmt=x=>x.toLocaleString(pl?'pl-PL':'en-GB')
 const info=fail?(pl?'Nie udało się odświeżyć tabeli.':'Unable to update scores.'):first?(pl?'Szukam rekordów…':'Loading scores…'):(pl?'Kto będzie pierwszy? Po przejeździe dodaj swój wynik.':'Be the first! Add your score after your ride.')
 status.textContent=feed.textContent=farm&&!first&&!fail?(pl?'Ukończ poziom i dodaj wynik, żeby otworzyć ligę.':'Win a level and share your score to start the league.'):info
 status.hidden=feed.hidden=last.length>0&&!fail
 let myId=-1
 try{myId=parseInt(localStorage.getItem(farm?'EdekKids.Farma.Profile1':'EdekKids.Turbo.Badge2'),10)}catch{}
 const own=last.findIndex(x=>x.badge===myId)
 if(own>=0&&!fail){
  feed.hidden=false
  feed.textContent=(pl?'Twoje miejsce w rankingu to ':'Your place is ')+(own+1)+'.'
 }
 function row(x,i,expanded){
  const li=document.createElement('li')
  function item(tag,str){const el=document.createElement(tag);el.textContent=str;li.append(el)}
  if(i===own)li.className='mine'
  const computer=window.edekComputerName?.(farm?'farm':'turbo',x)
  item('b',i+1);item('span',computer||x.nick||alias(x.badge))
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
 const preview=last.slice(0,5)
 const game=farm?'farm':'turbo'
 list.replaceChildren(...preview.map((x,i)=>row(x,i,false)))
 full.replaceChildren(...last.map((x,i)=>row(x,i,true)))
 window.edekRankingNote?.(list,game,preview)
 window.edekRankingNote?.(full,game,last)
}
async function load(){
 if(inFlight)return
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),9000)
 inFlight=true
 try{
  const response=await fetch(endpoint,{signal:c.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'})
  if(!response.ok)throw Error('offline')
  const data=await response.json()
  if(!Array.isArray(data.leaders))throw Error('rows')
  last=data.leaders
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
scoreboard(false)
scoreboard(true)
})()
