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
 q('.grown').addEventListener('click',()=>q('#rodzice').open=true)
 parents()
 const motion=q('#motion'),player=q('#player'),rail=q('#shorty')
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
 const rideControls=all('.race').map(race=>{
  const pause=race.closest('.cover').querySelector('.stop')
  let visible=false,stopped=false
  const apply=()=>preview(race,visible&&!reduced&&!stopped)
  function label(){
   pause.setAttribute('aria-pressed',String(race.paused))
   pause.setAttribute('aria-label',race.paused?'Odtwórz / Play':'Pauza / Pause')
  }
  race.addEventListener('playing',label)
  race.addEventListener('pause',label)
  pause.onclick=()=>{
   if(reduced){if(race.paused)preview(race,true);else race.pause();return}
   stopped=!race.paused;apply()
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;apply()},{threshold:.17}).observe(race)
  label()
  return apply
 })
 function animate(){
  document.body.classList.toggle('still-page',reduced)
  motion.setAttribute('aria-pressed',String(reduced))
  motion.querySelector('[data-l=pl]').textContent=reduced?'Włącz animacje':'Zatrzymaj animacje'
  motion.querySelector('[data-l=en]').textContent=reduced?'Play animations':'Pause animations'
  if(reduced||!playing())all('video').forEach(v=>v.pause())
  rideControls.forEach(apply=>apply());choose()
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
  if(!rail||raf)return
  raf=requestAnimationFrame(()=>{
   raf=0
   let el=null
   const box=rail.getBoundingClientRect()
   if(box.top<innerHeight-65&&box.bottom>60&&!reduced&&playing()){
    let best=Infinity
    for(const v of rail.querySelectorAll('video')){
     const r=v.getBoundingClientRect(),dist=Math.abs((r.left+r.right-innerWidth)/2)
     if(dist<best){best=dist;el=v}
    }
    if(over)el=over
   }
   if(el!==shortActive){preview(shortActive,false);shortActive=el}
   if(el)preview(el,true)
  })
 }
 if(rail){
  const clips=S.filter(x=>new Date(x[1]+'T17:45:00+01:00')<=Date.now()).reverse()
  const fileSet=new Set(['tecza','deszcz','wulkan','prad','ksiezyc','zeby','kompas'])
  const stage=q('.stage'),source=q('.source'),next=q('.next')
  let index=0,previous
  function play(el,idx){
   previous=el;index=idx
   const key=el.dataset.film
   const frame=document.createElement('iframe')
   frame.title=el.getAttribute('aria-label')||el.innerText
   frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
   frame.referrerPolicy='strict-origin-when-cross-origin'
   frame.src='https://www.youtube-nocookie.com/embed/'+key+'?autoplay=1&rel=0&playsinline=1'
   source.href='https://www.youtube.com/watch?v='+key
   player.classList.toggle('vertical',idx>=0)
   next.hidden=idx<0
   stage.replaceChildren(frame)
   if(!player.open)player.showModal()
  }
  next.onclick=()=>{const n=(index+1)%clips.length;play(rail.children[n],n)}
  player.onclose=()=>{stage.replaceChildren();if(previous)previous.focus({preventScroll:true})}
  for(const btn of all('.movie')){
   const v=btn.querySelector('video')
   btn.onclick=()=>play(btn,-1)
   btn.onpointerenter=btn.onfocus=e=>{if(e.pointerType!=='touch'&&!reduced)preview(v,true)}
   btn.onpointerleave=btn.onblur=()=>preview(v,false)
  }
  clips.forEach(([key,date,img,title],i)=>{
   const card=document.createElement('button')
   card.className='short'
   card.dataset.film=key
   card.setAttribute('aria-label',title)
   const portrait='/img/pion/'+img+'.jpg'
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
 animate()
})()
