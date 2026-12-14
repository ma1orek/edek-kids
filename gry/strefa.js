(() => {
 const zone=document.querySelector('#gry.zone')
 if(!zone)return
 const cards=Array.from(zone.querySelectorAll('.game-tile'))
 // Dwie uczciwe kategorie zamiast jednej „we dwoje”: pokoje przez internet (lista z ew-online-menu.js)
 // i gra na jednym urządzeniu (kafelki z plakietką „2 osoby · 1 ekran”, „2 graczy · PC” itd.).
 for(const card of cards){
  const tags=new Set((card.dataset.categories||'').split(' ').filter(Boolean))
  tags.delete('we-dwoje')
  if(card.querySelector('.ew-game-online'))tags.add('z-przyjaciolmi')
  if(card.querySelector('.game-duo'))tags.add('jeden-ekran')
  card.dataset.categories=[...tags].join(' ')
 }
 const aliases={'we-dwoje':'jeden-ekran'}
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
  image.loading='lazy'
  image.decoding='async'
  image.src=card.querySelector('.game-poster')?.src||card.querySelector('video').poster
  card.querySelector('.game-heading').prepend(image)
 }
 const row=zone.querySelector('.zone-row')
 const grid=zone.querySelector('.games-grid')
 const quick=document.createElement('nav')
 quick.className='zone-quick'
 quick.hidden=true
 quick.setAttribute('aria-label','Skróty do gier / Game shortcuts')
 quick.innerHTML='<button type="button"><svg class="gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18l-7 9v6l-4 2v-8z"/></svg><span data-l="pl">Filtry</span><span data-l="en" lang="en">Filters</span></button>'
 for(const el of zone.querySelectorAll('.zone-nav .tag-gry,.zone-nav .tag-rankingi')){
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
 // Pasek pod filtrami: ile gier widać i jak wrócić do wszystkich.
 const status=document.createElement('div')
 status.className='zone-status'
 status.hidden=true
 status.setAttribute('role','status')
 status.innerHTML='<p><span data-l="pl">Pokazujemy <b class="zone-shown"></b> z <b class="zone-total"></b> gier</span><span data-l="en" lang="en">Showing <b class="zone-shown"></b> of <b class="zone-total"></b> games</span></p>'+
  '<a href="#gry" class="zone-all"><svg class="gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"/></svg><span data-l="pl">Pokaż wszystkie</span><span data-l="en" lang="en">Show all</span></a>'
 for(const el of status.querySelectorAll('.zone-total'))el.textContent=String(cards.length)
 row.append(status)
 let current='gry', search
 import('/js/szukaj.js?v=1').then(({gameSearch})=>{
  search=gameSearch(zone,cards,()=>view(false,true))
  status.querySelector('.zone-all').addEventListener('click',()=>search.clear())
  new MutationObserver(()=>{search.translate();view(false,true)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  view(false,true)
 }).catch(()=>{})
 function view(initial=false,typing=false){
  let key=location.hash.slice(1)||'gry'
  if(aliases[key]){
   key=aliases[key]
   history.replaceState(history.state,'','#'+key)
  }
  if(!filters.some(el=>el.dataset.category===key&&!el.hidden))key=current
  const selected=filters.find(el=>el.dataset.category===key&&!el.hidden)
  if(!selected)return
  const ranks=key==='rankingi'
  zone.classList.toggle('show-ranks',ranks)
  for(const filter of filters){
   if(filter===selected)filter.setAttribute('aria-current','true')
   else filter.removeAttribute('aria-current')
  }
  for(const card of cards){
   card.hidden=!matches(card,key)||(search?!search.matches(card):false)
   if(ranks||card.hidden)card.querySelector('video')?.pause()
  }
  const label=key==='gry'?original:selected
  const shown=cards.filter(card=>!card.hidden).length
  for(const el of status.querySelectorAll('.zone-shown'))el.textContent=String(shown)
  status.hidden=key==='gry'&&!search?.active()
  search?.checkEmpty(shown)
  zone.classList.toggle('is-filtered',key!=='gry')
  heading.replaceChildren(...Array.from(label.querySelectorAll(':scope > [data-l]'),el=>el.cloneNode(true)))
  if(!typing&&location.hash&&(initial||current!==key)){
   const delta=row.getBoundingClientRect().top
   if(initial||delta<0||delta>100)row.scrollIntoView({block:'start',behavior:'instant'})
  }
  checkPosition()
  current=key
 }
 window.addEventListener('hashchange',()=>view())
 window.addEventListener('pageshow',e=>{if(e.persisted)view()})
 zone.addEventListener('ew:shelf',()=>view(false,true))
 view(true)
})()
