(()=>{
 const q=id=>document.getElementById(id)
 const pad=q('try'),cursor=q('cursor'),target=q('target'),result=q('result')
 const label=(el,pl,en)=>{
  const a=document.createElement('span'),b=document.createElement('span')
  a.lang='pl';b.lang='en';a.textContent=pl;b.textContent=en
  el.replaceChildren(a,b)
 }
 const slow=matchMedia('(prefers-reduced-motion: reduce)').matches
 let start=0,frame,active=false,position=0,hits=0,goal=.64
 function step(now){
  const phase=Math.max(0,now-start)/(slow?3100:1580)
  position=1-Math.abs(1-phase%2)
  cursor.style.left=(position*100)+'%'
  frame=requestAnimationFrame(step)
 }
 function reset(){
  cancelAnimationFrame(frame);active=false
  label(pad,'Zacznij trening','Start practice')
 }
 pad.onclick=()=>{
  if(!active){
   if(hits===3)hits=0
   goal=[.64,.42,.76][hits]
   target.style.left=(goal-.14)*100+'%'
   active=true;start=performance.now()
   result.textContent=''
   label(pad,'Skok!','Jump!')
   step(start)
  }else{
   cancelAnimationFrame(frame);active=false
   if(Math.abs(position-goal)<=.14){
    hits++
    if(hits===3)label(result,'Trzy na trzy! Czas na wyścig.','Three in a row! Time to race.')
    else label(result,'W punkt! Seria '+hits+'/3','Perfect! Streak '+hits+'/3')
   }else{
    hits=0;label(result,'Prawie! Celuj w środek zielonego pola.','Close! Aim for the middle of the green zone.')
   }
   label(pad,hits&&hits<3?'Kolejny skok':'Jeszcze raz',hits&&hits<3?'Next jump':'Try again')
  }
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)reset()})
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&active)reset()}).observe(pad)
})()
