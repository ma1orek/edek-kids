(()=>{
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 q('#edek3d')?.addEventListener('click',event=>{
  if(document.body.classList.contains('still-page'))return
  const owner=event.currentTarget.parentNode
  if(owner.querySelector('.hi-star'))return
  for(let i=0;i<13;i++){
   const dot=document.createElement('span')
   const angle=i*Math.PI*2/13,distance=owner.clientWidth*(.11+.074*(i%2))
   dot.className='hi-star'
   Object.assign(dot.style,{left:'77%',top:'26%',background:['#fff','#ff7820','#ffde32','#ec315c'][i%4]})
   owner.append(dot)
   dot.animate([{transform:'scale(.1)'},{transform:'translate('+Math.sin(angle)*distance+'px,'+Math.cos(angle)*distance+'px) rotate(126deg) scale(1)',opacity:1,offset:.7},{transform:'translate('+Math.sin(angle)*distance*1.1+'px,'+(Math.cos(angle)*distance*1.1+16)+'px) rotate(192deg) scale(.5)',opacity:0}],{duration:570+i*18,easing:'ease-out'}).onfinish=()=>dot.remove()
  }
 })
 const menu=q('#hamb')
 function reveal(open){menu.setAttribute('aria-expanded',String(open));q('.mast').classList.toggle('open',open)}
 menu.onclick=()=>reveal(menu.getAttribute('aria-expanded')!=='true')
 document.addEventListener('click',e=>{if(!menu.contains(e.target))reveal(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')reveal(false)})
 function parents(){if(location.hash==='#rodzice'){q('#rodzice').open=true;q('#rodzice').scrollIntoView()}}
 addEventListener('hashchange',parents)
 parents()
 const motion=q('#motion'),player=q('#player'),rail=q('#shorty'),grid=q('.reel-grid')
 let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,shortActive=null,raf=0
 try{reduced=(localStorage.getItem('edek.motion')||String(reduced))==='true'}catch{}
 const playing=()=>!document.hidden&&!q('dialog[open]')
 function preview(el,show){
  if(!el)return
  if(!show||!playing()){el.pause();return}
  if(!el.hasAttribute('src')){
   el.src=el.dataset.src
   el.muted=true
   el.onplaying=()=>el.classList.add('on')
  }
  if(el.paused)el.play().catch(()=>{})
 }
 // A card only acquires a video URL while its preview is selected.
 const previews=all('.game-preview video.race')
 const finePointer=matchMedia('(hover: hover) and (pointer: fine)')
 let active=null,hoverTimer=0
 function cancelHover(){
  clearTimeout(hoverTimer)
  hoverTimer=0
 }
 function label(video){
  const card=video.closest('.game-tile'),button=card.querySelector('.stop')
  const lang=document.documentElement.lang==='pl'?'pl':'en'
  const title=card.querySelector('.game-heading h3 [data-l="'+lang+'"]')||card.querySelector('.game-heading h3')
  const running=active?.video===video
  const action=lang==='pl'?(running?'Zatrzymaj zwiastun':'Odtwórz zwiastun'):(running?'Stop preview':'Play preview')
  button.title=action
  button.setAttribute('aria-label',action+' · '+title.textContent.trim())
  button.classList.toggle('is-playing',running)
 }
 const inView=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.target===active?.video&&!entry.isIntersecting)stopGame()
  }
 })
 function stopGame(){
  cancelHover()
  if(!active)return
  const {video,button}=active
  active=null
  inView.unobserve(video)
  video.classList.remove('on')
  button.removeAttribute('aria-busy')
  video.pause()
  video.muted=true
  video.removeAttribute('src')
  video.load()
  label(video)
 }
 function playGame(video,button,hover){
  if(!playing()||!button.offsetWidth||!video.dataset.src)return
  stopGame()
  const session={video,button,hover}
  active=session
  label(video)
  button.setAttribute('aria-busy','true')
  inView.observe(video)
  video.muted=true
  video.src=video.dataset.clip||video.dataset.src
  video.play().catch(()=>{if(active===session)stopGame()})
 }
 for(const video of previews){
  const cover=video.closest('.cover'),button=cover.querySelector('.stop')
  label(video)
  video.addEventListener('playing',()=>{
   if(active?.video!==video)return
   button.removeAttribute('aria-busy')
   video.classList.add('on')
  })
  video.addEventListener('pause',()=>{if(active?.video===video&&video.paused)stopGame()})
  video.addEventListener('error',()=>{if(active?.video===video&&video.error)stopGame()})
  button.onclick=()=>{
   if(active?.video===video)stopGame()
   else playGame(video,button,false)
  }
  // Require real mouse movement. Scrolling cards under a stationary pointer is free.
  let entered=false
  button.addEventListener('pointermove',e=>{
   if(entered||e.pointerType!=='mouse'||!finePointer.matches||e.buttons)return
   entered=true
   if(reduced||navigator.connection?.saveData||active?.video===video)return
   cancelHover()
   hoverTimer=setTimeout(()=>{
    if(button.matches(':hover')&&!reduced)playGame(video,button,true)
   },350)
  })
  button.addEventListener('pointerdown',cancelHover)
  button.addEventListener('pointerleave',()=>{entered=false;cancelHover()})
  cover.addEventListener('pointerleave',()=>{
   if(active?.video===video&&active.hover&&video.muted)stopGame()
  })
 }
 if(previews.length){
  new MutationObserver(()=>previews.forEach(label)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')stopGame()})
  document.addEventListener('focusin',e=>{if(e.target.closest('dialog[open]'))stopGame()})
  document.addEventListener('toggle',e=>{if(e.target.matches('dialog[open]'))stopGame()},true)
  addEventListener('pagehide',stopGame)
  addEventListener('scroll',cancelHover,{passive:true})
 }
 function animate(){
  document.body.classList.toggle('still-page',reduced)
  motion.setAttribute('aria-pressed',String(reduced))
  motion.querySelector('[data-l=pl]').textContent=reduced?'Włącz animacje':'Zatrzymaj animacje'
  motion.querySelector('[data-l=en]').textContent=reduced?'Play animations':'Pause animations'
  if(reduced||!playing())all('video').forEach(v=>{if(document.hidden||!v.closest('dialog[open]'))v.pause()})
  if(reduced||!playing())stopGame()
  choose()
 }
 motion.onclick=()=>{reduced=!reduced;try{localStorage.setItem('edek.motion',reduced)}catch{}animate()}
 document.addEventListener('visibilitychange',animate)
 addEventListener('pageshow',animate)
 const modal=new MutationObserver(animate)
 for(const d of all('dialog')){
  modal.observe(d,{attributes:true,attributeFilter:['open']})
  d.addEventListener('click',e=>{
   const r=d.getBoundingClientRect()
   if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
  })
  d.querySelector('.close').onclick=()=>d.close()
 }
 let over=null
 function choose(){
  if(!(rail||grid)||raf)return
  raf=requestAnimationFrame(()=>{
   raf=0
   let el=null
   const box=(rail||grid).getBoundingClientRect()
   if(box.top<innerHeight-65&&box.bottom>60&&!reduced&&playing()){
    let best=Infinity
    for(const v of (rail||grid).querySelectorAll('video')){
     const r=v.getBoundingClientRect()
     if(!r.height||r.bottom<55||r.top>innerHeight-65||r.left>innerWidth||r.right<0)continue
     const dist=Math.abs((r.left+r.right-innerWidth)/2)+Math.abs((r.top+r.bottom-innerHeight)/2)
     if(dist<best){best=dist;el=v}
    }
    if(over&&over.offsetWidth&&over.getBoundingClientRect().bottom>0&&over.getBoundingClientRect().top<innerHeight)el=over
   }
   if(el!==shortActive){preview(shortActive,false);shortActive=el}
   if(el)preview(el,true)
  })
 }
 if(player){
  const clips=(window.S||[]).filter(x=>new Date(x[1]+'T17:45:00+01:00')<=Date.now()).reverse()
  const fileSet=new Set(['tecza','deszcz','wulkan','prad','ksiezyc','zeby','kompas'])
  const stage=q('.stage'),source=q('.source'),next=q('.next')
  // Each full episode gets one optional related game. The viewer stays in control.
  const related=new Map([["Bi0IP1QhcvE", ["odlot", "ODLOT", "ODLOT"]],
   ["zp_rqZrSlY0", ["port", "Port", "Harbour"]],
   ["ufY2BESzURE", ["pociag-kolorow", "Pociąg kolorów", "Colour Train"]],
   ["3eO32cL5vV0", ["farma-edka", "Farma Edka", "Edek’s Farm"]],
   ["PtlBtAfurQg", ["misie-u-lekarza", "Misie u lekarza", "Teddy Clinic"]],
   ["0CuVjMuSa6s", ["turbo-snieg", "Turbo Śnieg", "Turbo Snow"]],
   ["Lzm-TZmKNk4", ["misja-kosmos", "Misja Kosmos", "Space Mission"]],
   ["KgvyDd73xjY", ["moje-zoo", "Moje Zoo", "My Zoo"]],
   ["k3DeZb4lhtY", ["kto-tak-robi", "Kto tak robi?", "Animal Sounds"]]])
  const gameLink=q('#player .film-game')
  function relatedGame(key){
   if(!gameLink)return
   const item=related.get(key)
   gameLink.hidden=!item
   if(!item){gameLink.removeAttribute('href');return}
   const [slug,pl,en]=item
   const english=document.documentElement.lang==='en'
   gameLink.href='/gry/'+slug+'/?lang='+(english?'en':'pl')
   gameLink.querySelector('span').textContent=english?'Play · '+en:'Zagraj · '+pl
   gameLink.onclick=()=>{try{sessionStorage.setItem('edek.lastGame',slug)}catch{}}
  }
  let index=0,previous
  function play(el,idx){
   previous=el;index=idx
   const key=el.dataset.film
   const frame=document.createElement('iframe')
   frame.title=el.getAttribute('aria-label')||el.innerText
   frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
   frame.referrerPolicy='strict-origin-when-cross-origin'
   const start=Number(el.dataset.at)||0
   frame.src='https://www.youtube-nocookie.com/embed/'+key+'?autoplay=1&rel=0&playsinline=1'+(start?'&start='+start:'')
   source.href='https://www.youtube.com/watch?v='+key+(start?'&t='+start+'s':'')
   player.classList.toggle('vertical',idx>=0||el.dataset.portrait==='1')
   next.hidden=idx<0
   relatedGame(!player.classList.contains("vertical")&&el.classList.contains("movie")?key:null)
   stage.replaceChildren(frame)
   if(!player.open)player.showModal()
  }
  const cards=()=>all('.reel:not([hidden]), #shorty .short')
  next.onclick=()=>{const group=cards(),n=(index+1)%group.length;play(group[n],n)}
  player.onclose=()=>{stage.replaceChildren();if(previous)previous.focus({preventScroll:true})}
  for(const btn of all('.movie,.seek,.plan-image')){
   const v=btn.querySelector('video')
   btn.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();play(btn,-1)}
   btn.onpointerenter=btn.onfocus=e=>{if(e.pointerType!=='touch'&&!reduced)preview(v,true)}
   btn.onpointerleave=btn.onblur=()=>preview(v,false)
  }
  if(grid){
   for(const [key,date,img,title] of clips){
    if(grid.querySelector('[data-film="'+key+'"]'))continue
    const card=document.createElement('a')
    card.href='https://www.youtube.com/shorts/'+key
    card.dataset.film=key
    card.dataset.type=['dzien_noc','rybki','snieg_pion1','snieg_pion2'].includes(img)?'natura':'dom'
    card.className='reel'
    const thumb=grid.querySelector('.short').cloneNode(true)
    thumb.querySelector('img,video').remove()
    const image=new Image()
    image.alt='';image.src='/img/pion/14/'+img+'.jpg'
    thumb.prepend(image)
    const b=document.createElement('b')
    b.textContent=title
    card.append(thumb,b)
    card.dataset.planned=date
    grid.insertBefore(card,grid.querySelector('.reel:not([data-planned])'))
   }
   cards().forEach(card=>{
    card.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();play(card,cards().indexOf(card))}
    card.onpointerenter=e=>{if(e.pointerType!=='touch'){over=card.querySelector('video');choose()}}
    card.onpointerleave=()=>{over=null;choose()}
   })
   addEventListener('scroll',choose,{passive:true})
   new ResizeObserver(choose).observe(grid)
   document.addEventListener('filtered',()=>{over=null;choose()})
  }
  if(rail){
  clips.forEach(([key,date,img,title],i)=>{
   const card=document.createElement('button')
   card.className='short'
   card.dataset.film=key
   card.setAttribute('aria-label',title)
   const portrait='/img/pion/14/'+img+'.jpg'
   const art=fileSet.has(img)?'<video class="preview" poster="'+portrait+'" muted playsinline loop preload="none" data-src="/klipy/'+img+'.mp4" tabindex="-1" aria-hidden="true"></video>':'<img loading="lazy" src="'+portrait+'" alt="">'
   card.innerHTML=art+'<i><svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 2q0-2 2-1l12 8q1 1 0 2L7 19q-2 1-2-1Z"/></svg></i>'
   card.onclick=()=>play(card,i)
   card.onpointerenter=e=>{if(e.pointerType!=='touch'){over=card.querySelector('video');choose()}}
   card.onpointerleave=()=>{over=null;choose()}
   rail.append(card)
  })
  let arrows=all('.arrows button')
  function scroll(){choose();arrows[0].disabled=rail.scrollLeft<2;arrows[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2}
  arrows.forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:reduced?'instant':'smooth'}))
  rail.addEventListener('scroll',scroll,{passive:true})
  addEventListener('scroll',choose,{passive:true})
  new ResizeObserver(scroll).observe(rail)
  }
 }
 // The search dialog links to entries in this shelf. Only an existing
 // published card can open the same player used by a user tapping that card.
 function openFilm(){
  const match=location.hash.match(/^#film-([a-zA-Z0-9_-]{11})(?:\.(\d+))?$/)
  if(!match||!player)return
  const card=all('.movie[data-film],.reel[data-film],.seek[data-film]').find(el=>
   el.dataset.film===match[1] && Number(el.dataset.at||0)===Number(match[2]||0))
  if(!card)return
  if(card.hidden)q('[data-choice="all"]')?.click()
  history.replaceState(history.state,'',location.pathname+location.search)
  card.click()
 }
 window.addEventListener('hashchange',openFilm)
 openFilm()
 // Match each poster and the scheduled Shorts labels to the current page language.
const reelEnglish={kompas:'How does a compass work?',dzien_noc:'Why do we have day and night?',rybki:'How do fish breathe?',magnes_pion1:'How do magnets work? (1/2)',magnes_pion2:'How do magnets work? (2/2)',snieg_pion1:'Where does snow come from? (1/2)',snieg_pion2:'Where does snow come from? (2/2)',wulkan:'Why do volcanoes erupt?',deszcz:'Where does rain come from?',tecza:'How does a rainbow form?',ksiezyc:'Why does the Moon change shape?',prad:'How does electricity work?',zeby:'Why brush your teeth?'}
function updatePosters(){
 const english=document.documentElement.lang==='en'
 for(const el of all('img[src*="/14/"],video[poster*="/14/"]')){
  const prop=el.tagName==='IMG'?'src':'poster'
  const path=el.getAttribute(prop)
  if(!/\/img\/(?:pion|miniatury)\/14\//.test(path))continue
  const nextPath=path.replace(/\/14\/(?:en\/)?/,english?'/14/en/':'/14/')
  if(nextPath!==path)el.setAttribute(prop,nextPath)
 }
 for(const [id,,slug,title] of window.S||[]){
  const text=english&&reelEnglish[slug]||title
  const button=q('#shorty [data-film="'+id+'"]')
  const label=q('.reel[data-planned][data-film="'+id+'"] b')
  if(button)button.setAttribute('aria-label',text)
  if(label)label.textContent=text
 }
}
updatePosters()
new MutationObserver(updatePosters).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})

 animate()
})()

// Shared search is optional. Keep the menu working if the module is unavailable.
import('/js/szukaj.js?v=1').catch(()=>{})
