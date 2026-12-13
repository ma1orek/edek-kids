(()=>{
 const q=id=>document.getElementById(id)
 let lang
 try{lang=localStorage.getItem('edek.lang')}catch{}
 function set(l){
  lang=l==='en'?'en':'pl'
  document.documentElement.lang=lang
  q('locale').textContent=lang==='pl'?'EN':'PL'
  q('locale').ariaLabel=lang==='pl'?'English':'Polski'
 }
 set(new URLSearchParams(location.search).get('lang')||lang)
 q('locale').onclick=()=>{
  set(lang==='pl'?'en':'pl')
  try{localStorage.setItem('edek.lang',lang)}catch{}
  const u=new URL(location);u.searchParams.set('lang',lang);history.replaceState(null,'',u)
 }
 q('photo').addEventListener('close',()=>document.body.classList.remove('zoomed'))
 const steps=[...document.querySelectorAll('.step')],modal=q('photo')
 let selected=0
 function photo(ix){
  selected=(ix+steps.length)%steps.length
  const card=steps[selected],pic=card.querySelector('img')
  document.body.classList.add('zoomed')
  q('big').src=pic.src
  q('big').alt=card.querySelector('strong').innerText
  q('caption').replaceChildren(card.querySelector('.tip').cloneNode(true))
  q('label').replaceChildren(card.querySelector('strong').cloneNode(true))
  if(!modal.open)modal.showModal()
 }
 steps.forEach((card,i)=>card.onclick=()=>photo(i))
 let start
 modal.ontouchstart=e=>start=e.touches[0].clientX
 modal.ontouchend=e=>{const delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>58)photo(selected+(delta<0?1:-1))}
 q('back').onclick=()=>photo(selected-1)
 q('next').onclick=()=>photo(selected+1)
 q('close').onclick=()=>modal.close()
 modal.onkeydown=e=>{if(e.key==='ArrowRight')photo(selected+1);if(e.key==='ArrowLeft')photo(selected-1)}
 for(const b of document.querySelectorAll('.answers button'))b.onclick=()=>{
  for(const other of document.querySelectorAll('.answers button'))other.removeAttribute('data-correct')
  b.dataset.correct=b.value
  q('feedback').hidden=false
  q('yes').hidden=b.value!=='yes'
  q('no').hidden=b.value==='yes'
 }
})()

;(()=>{
 const player=document.querySelector('#film video'),chapters=[...document.querySelectorAll('[data-seek]')]
 function mark(){
  const at=chapters.filter(b=>Number(b.dataset.seek)<=player.currentTime).pop()
  for(const b of chapters)b.setAttribute('aria-current',String(b===at))
 }
 for(const button of chapters)button.onclick=()=>{
  const seconds=Number(button.dataset.seek)
  player.currentTime=seconds
  player.play().catch(()=>player.focus())
  if(player.getBoundingClientRect().bottom>innerHeight)player.scrollIntoView({block:'center'})
 }
 player.addEventListener('timeupdate',mark)
})()
