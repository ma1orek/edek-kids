(()=>{
 const all=selector=>Array.from(document.querySelectorAll(selector))
 const opts=all('[data-choice]')
 for(const btn of opts)btn.addEventListener('click',()=>{
  const filter=btn.dataset.choice
  for(const s of opts)s.setAttribute('aria-pressed',String(btn===s))
  for(const card of all('.shelf > [data-type]')){
   card.hidden=filter!=='all'&&card.dataset.type!==filter
   if(card.hidden)card.querySelector('video')?.pause()
  }
  document.dispatchEvent(new Event('filtered'))
 })
 const mins=all('[data-mins]'),plans=all('[data-plan]')
 function plan(btn){
  for(const s of mins)s.setAttribute('aria-pressed',String(s===btn))
  for(const el of plans)el.hidden=el.dataset.plan!==btn.dataset.mins
 }
 mins.forEach(btn=>btn.onclick=()=>plan(btn))
 if(mins.length)plan(mins[0])
 document.querySelectorAll('video[controls]').forEach(v=>v.addEventListener('play',()=>{
  all('video[controls]').filter(el=>el!==v).forEach(el=>el.pause())
 }))
 document.documentElement.classList.add('can-choose')
})()
