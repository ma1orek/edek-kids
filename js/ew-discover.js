// Same discovery rules on the Kids homepage and the full World catalogue.
// Reuse the original nodes so videos, guides and scoreboards follow their games.
(() => {
 const zone=document.querySelector('#gry')
 const grid=zone?.querySelector('.games-grid')
 if(!grid)return
 const full=zone.classList.contains('zone')
 const cards=Array.from(grid.children)
 if(cards.length<2)return
 const slug=card=>card.querySelector('.game-start').pathname.split('/')[2]
 const lookup=new Map(cards.map(c=>[slug(c),c]))
 const back=performance.getEntriesByType('navigation')[0]?.type==='back_forward'
 const key='edek.lastGame'
 const orderKey=full?'edek.catalogOrder':'edek.homeOrder'
 const language=()=>document.documentElement.lang==='en'?'en':'pl'
 const picks=full?Array.from(document.querySelectorAll('.ew-stage .ew-pick')):[]
 function saveOrder(){
  const gameOrder=Array.from(grid.children,slug)
  try{history.replaceState({...history.state,gameOrder},'')}catch{}
  try{sessionStorage.setItem(orderKey,JSON.stringify(gameOrder))}catch{}
 }
 function previousOrder(){
  if(!back)return
  if(Array.isArray(history.state?.gameOrder))return history.state.gameOrder
  try{return JSON.parse(sessionStorage.getItem(orderKey))}catch{}
 }
 function feature(){
  if(!picks.length)return
  // Leave the first rows for the catalogue and centre the two mobile picks.
  const pool=Array.from(grid.children).filter(c=>c.querySelector('.game-poster'))
  const sample=pool.slice(pool.length>=10?6:0)
  picks.forEach((a,i)=>{
   const card=sample[[2,0,1,3][i]]
   if(!card)return
   const poster=card.querySelector('.game-poster[data-l="'+language()+'"]')||card.querySelector('.game-poster')
   a.href='/gry/'+slug(card)+'/?lang='+language()
   a.querySelector('img').src=poster.src
   a.querySelector('b').textContent=label(card)
  })
 }
 const mix=items=>{
  const arr=[...items]
  for(let i=arr.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[arr[i],arr[j]]=[arr[j],arr[i]]
  }
  return arr
 }
 function arrange(repeat=false){
  const visible=cards.filter(c=>!c.hidden)
  let order=mix(cards)
  const previous=repeat?null:previousOrder()
  if(Array.isArray(previous)){
   const remaining=new Set(cards)
   const saved=previous.map(s=>lookup.get(s)).filter(c=>remaining.delete(c))
   order=saved.concat(order.filter(c=>remaining.has(c)))
  }else if(full){
   // Mix genres in the first two rows. Keep all games in the draw.
   const last=repeat?grid.querySelector('.game-tile:not([hidden])'):null
   const genres=new Set(),top=[]
   for(const c of order){
    if(c.hidden||c===last)continue
    const genre=c.dataset.categories?.split(' ')[0]
    if(!genre||genres.has(genre))continue
    genres.add(genre);top.push(c)
    if(top.length===6)break
   }
   order=top.concat(order.filter(c=>!top.includes(c)))
   if(last&&visible.length>1&&order.find(c=>!c.hidden)===last)order.push(...order.splice(order.indexOf(last),1))
  }
  grid.replaceChildren(...order)
  feature()
  saveOrder()
 }
 arrange()
 window.addEventListener('hashchange',saveOrder)
 document.addEventListener('click',event=>{
  const link=event.target.closest('a.game-start,a.game-preview,a.ew-game-online,a.game-duo,a.ew-pick,a.ew-port-link,#ew-online-games>a')
  if(!link||link.origin!==location.origin||!/^\/gry\/[a-z0-9-]+\/$/.test(link.pathname))return
  try{sessionStorage.setItem(key,link.pathname.split('/')[2])}catch{}
  saveOrder()
 },true)
 if(!full)return
 const again=document.querySelector('#last-game')
 const button=document.querySelector('#mix-games')
 const report=document.querySelector('#mix-report')
 function label(card){
  const h=card.querySelector('h3')
  return (h.querySelector('[data-l="'+language()+'"]')||h).textContent.trim()
 }
 function remember(){
  let last
  try{last=lookup.get(sessionStorage.getItem(key))}catch{}
  again.hidden=!last
  if(!last)return
  // Only the catalogue slug is saved, never a room code, nickname or score.
  again.href='/gry/'+slug(last)+'/?lang='+language()
  again.querySelector('b').textContent=label(last)
 }

 remember()
 window.addEventListener('pageshow',remember)
 new MutationObserver(()=>{remember();feature()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 function enabled(){
  button.hidden=grid.querySelectorAll('.game-tile:not([hidden])').length<2
 }
 new MutationObserver(enabled).observe(grid,{subtree:true,attributes:true,attributeFilter:['hidden']})
 enabled()
 button.addEventListener('click',()=>{
  arrange(true)
  report.textContent=(language()==='pl'?'Nowa kolejność. ':'New order. ')+Array.from(grid.children).filter(c=>!c.hidden).slice(0,3).map(label).join(', ')
 })
})()
