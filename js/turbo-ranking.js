(() => {
const url='https://merarobotics.com/.netlify/functions/edek-turbo'
function alias(n){
 const adj=['Szybki','Wesoły','Złoty','Cichy','Sprytny','Zwinny','Kosmiczny','Śmiały','Tęczowy','Bystry']
 const names=['Lis','Tygrys','Ryś','Królik','Miś','Jeż','Delfin','Smok','Sokół','Kot']
 return adj[n%10]+' '+names[Math.floor(n/10)%10]+' '+String(Math.floor(n/100)).padStart(4,'0')
}

const list=document.querySelector('#ek-leaders')
const status=document.querySelector('#ek-status')
function message(pl,en){
  status.hidden=false
  status.querySelector('[data-l=pl]').textContent=pl
  status.querySelector('[data-l=en]').textContent=en
}
async function load(){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000)
  try {
    const response=await fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'})
    if(!response.ok)throw Error('offline')
    const {leaders}=await response.json()
    list.replaceChildren()
    status.hidden=true
    if(!leaders.length)message('Jeszcze nikt nie dodał wyniku. Spróbujesz?','No scores yet. Want to go first?')
    leaders.slice(0,5).forEach(({badge,nick,score},i)=>{
      const row=document.createElement('li'),rank=document.createElement('b'),value=document.createElement('strong')
      rank.textContent=i+1
      value.textContent=score.toLocaleString('pl-PL')
      row.append(rank,document.createTextNode(nick||alias(badge)),value)
      list.append(row)
    })
  }catch{
    if(!list.children.length)message('Nie udało się pobrać wyników. Gra nadal działa.','Scores are unavailable. You can still play.')
  }finally{clearTimeout(timer)}
}
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();load()}
  },{rootMargin:'180px'})
  observer.observe(document.querySelector('#ranking'))
}else load()
window.addEventListener('pageshow',e=>{if(e.persisted)load()})
})()
