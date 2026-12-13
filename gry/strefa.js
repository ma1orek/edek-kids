(() => {
 const zone=document.querySelector('#gry.zone')
 const select=document.querySelector('#guide-select')
 if(!zone)return
 const cards=Array.from(zone.querySelectorAll('.game-tile'))
 for(const card of cards.filter(el=>el.classList.contains('has-scores'))){
  const image=document.createElement('img')
  image.alt=''
  image.className='zone-thumb'
  image.src=card.querySelector('video').poster
  card.querySelector('.game-heading').prepend(image)
 }
 function view(){
  const target=location.hash.slice(1)
  const ranks=target==='rankingi'
  zone.classList.toggle('show-ranks',ranks)
  for(const link of zone.querySelectorAll('.zone-nav a')){
   const active=ranks?link.hash==='#rankingi':(target==='jak-grac'||document.getElementById(target)?.matches('.learn'))?link.hash==='#jak-grac':link.hash==='#gry'
   if(active)link.setAttribute('aria-current','true')
   else link.removeAttribute('aria-current')
  }
  for(const card of cards){
   card.hidden=ranks&&!card.classList.contains('has-scores')
   if(ranks)card.querySelector('video').pause()
  }
  if(select)select.value=Array.from(select.options).some(opt=>opt.value===target)?target:''
  if(target&&document.getElementById(target)?.matches('.learn,#jak-grac')){
   document.getElementById(target).scrollIntoView({block:'start',behavior:'instant'})
  }
 }
 if(select)select.onchange=()=>{if(select.value)location.hash=select.value}
 window.addEventListener('hashchange',view)
 window.addEventListener('pageshow',e=>{if(e.persisted)view()})
 view()
})()
