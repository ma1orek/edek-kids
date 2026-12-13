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
 const steps=[...document.querySelectorAll('.step')],modal=q('photo')
 let selected=0
 function photo(ix){
  selected=(ix+steps.length)%steps.length
  const card=steps[selected],pic=card.querySelector('img')
  q('big').src=pic.src
  q('big').alt=pic.alt
  q('label').replaceChildren(card.querySelector('strong').cloneNode(true))
  if(!modal.open)modal.showModal()
 }
 steps.forEach((card,i)=>card.onclick=()=>photo(i))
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
