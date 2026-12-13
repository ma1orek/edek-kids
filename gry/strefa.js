(() => {
 const zone=document.querySelector('#gry.zone')
 if(!zone)return
 const cards=Array.from(zone.querySelectorAll('.game-tile'))
 const filters=Array.from(zone.querySelectorAll('[data-category]'))
 const heading=document.getElementById('category-heading')
 const original=heading.cloneNode(true)
 const matches=(card,key)=>key==='gry'||(card.dataset.categories||'').split(' ').includes(key)
 for(const filter of filters){
  const count=cards.filter(card=>matches(card,filter.dataset.category)).length
  filter.hidden=!count
  if(filter.closest('.zone-nav')){
   const badge=document.createElement('b')
   badge.textContent=String(count)
   filter.append(badge)
  }
 }
 for(const card of cards.filter(el=>el.classList.contains('has-scores'))){
  const image=document.createElement('img')
  image.alt=''
  image.className='zone-thumb'
  image.src=card.querySelector('video').poster
  card.querySelector('.game-heading').prepend(image)
 }
 const row=zone.querySelector('.zone-row')
 const grid=zone.querySelector('.games-grid')
 const quick=document.createElement('nav')
 quick.className='zone-quick'
 quick.hidden=true
 quick.setAttribute('aria-label','Skróty do gier / Game shortcuts')
 quick.innerHTML='<button type="button"><svg class="gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18l-7 9v6l-4 2v-8z"/></svg><span data-l="pl">Filtry</span><span data-l="en" lang="en">Filters</span></button>'
 for(const el of zone.querySelectorAll('.zone-nav .tag-we-dwoje,.zone-nav .tag-rankingi')){
  const shortcut=el.cloneNode(true)
  shortcut.removeAttribute('data-category')
  shortcut.querySelector('b')?.remove()
  quick.append(shortcut)
 }
 zone.append(quick)
 function toFilters(){
  row.scrollIntoView({block:'start',behavior:'instant'})
  row.querySelector('[aria-current]')?.focus({preventScroll:true})
 }
 quick.querySelector('button').onclick=toFilters
 let frame=0
 function checkPosition(){
  if(frame)return
  frame=requestAnimationFrame(()=>{
   frame=0
   quick.hidden=row.getBoundingClientRect().bottom>=0||grid.getBoundingClientRect().bottom<140
  })
 }
 window.addEventListener('scroll',checkPosition,{passive:true})
 window.addEventListener('resize',checkPosition)
 document.addEventListener('click',e=>{
  const link=e.target.closest('.zone-hero-actions a[href^="#"],.zone-quick a')
  if(link&&link.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault()
   toFilters()
  }
 })
 let current='gry'
 function view(initial=false){
  const key=location.hash.slice(1)||'gry'
  const selected=filters.find(el=>el.dataset.category===key&&!el.hidden)
  if(!selected)return
  const ranks=key==='rankingi'
  zone.classList.toggle('show-ranks',ranks)
  for(const filter of filters){
   if(filter===selected)filter.setAttribute('aria-current','true')
   else filter.removeAttribute('aria-current')
  }
  for(const card of cards){
   card.hidden=!matches(card,key)
   if(ranks||card.hidden)card.querySelector('video')?.pause()
  }
  const label=key==='gry'?original:selected
  heading.replaceChildren(...Array.from(label.querySelectorAll('[data-l]'),el=>el.cloneNode(true)))
  if(location.hash&&(initial||current!==key)){
   const delta=row.getBoundingClientRect().top
   if(initial||delta<0||delta>100)row.scrollIntoView({block:'start',behavior:'instant'})
  }
  checkPosition()
  current=key
 }
 window.addEventListener('hashchange',()=>view())
 window.addEventListener('pageshow',e=>{if(e.persisted)view()})
 view(true)
})()
