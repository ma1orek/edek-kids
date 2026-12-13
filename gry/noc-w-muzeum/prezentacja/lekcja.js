(()=>{
 const q=s=>document.querySelector(s)
 const hall=q('.hall'),bot=q('.bot'),beam=q('.beam'),gaze=q('.gaze'),bar=q('.bar'),fill=q('.bar i')
 const walkBtn=q('#walk'),wandBtn=q('#wand'),stars=[...document.querySelectorAll('.hall .star')]
 const START=.08,DOOR=.92,HALF=15
 const input={walk:false,wand:false}
 let x,taken,checkpoint,danger,score,tricks,bonus,watched,misses,stun,safe,won,active
 let torch=-40,target=40,rest=.6,turns=0,last=0,running=false,visible=false,message=['','']
 const text=(pl,en)=>document.documentElement.lang==='en'?en:pl
 function localize(){
  const lang=document.documentElement.lang
  document.title=text('Noc w muzeum • Jak grać?','Museum After Dark • How to play')+' | Edek Kids'
  for(const a of document.querySelectorAll('a[href^="/"]')){
   const url=new URL(a.href);url.searchParams.set('lang',lang);a.href=url.pathname+url.search
  }
  for(const img of document.querySelectorAll('.step img'))img.alt=img.dataset[lang]
  q('#result').textContent=text(...message)
  walkBtn.lastChild.textContent=won?'':' ➜'
  walkBtn.querySelector('[lang=pl]').textContent=won?'Jeszcze raz':'Idź'
  walkBtn.querySelector('[lang=en]').textContent=won?'Play again':'Go'
 }
 function say(pl,en){if(message[0]!==pl){message=[pl,en];localize()}}
 function reset(){
  x=checkpoint=START;taken=0;danger=score=tricks=watched=misses=stun=safe=0;bonus=true;won=active=false
  stars.forEach(s=>s.classList.remove('taken'))
  hall.classList.remove('open','caught')
  say('','')
  draw()
 }
 // Angle from the bear to Edek, 0 = straight down, positive = to the right.
 function toEdek(){return Math.atan2((x-.5)*hall.clientWidth,.61*hall.clientHeight)*180/Math.PI}
 function lit(){return Math.abs(torch-toEdek())<HALF}
 // The bear looks around. Every other look lands on Edek, so the wand is always needed.
 function look(dt,hidden){
  let speed=80
  if(active&&!won&&!stun&&lit()&&!hidden&&!safe){target=toEdek();speed=140;rest=.9}
  const diff=target-torch
  torch+=Math.sign(diff)*Math.min(Math.abs(diff),speed*dt)
  if(Math.abs(diff)<.5){
   rest-=dt
   if(rest<=0){
    turns++
    target=active&&!won&&turns%2?toEdek()+(input.walk?9:0):(Math.random()*2-1)*62
    target=Math.max(-66,Math.min(66,target))
    rest=1+Math.random()*.6
   }
  }
 }
 function update(dt){
  const hidden=input.wand&&active&&!won
  look(dt,hidden)
  if(!active||won)return
  if(stun>0){
   stun-=dt
   if(stun<=0){x=checkpoint;danger=0;safe=1.3;hall.classList.remove('caught')}
   return
  }
  safe=Math.max(0,safe-dt)
  const seen=lit()
  if(input.walk&&!hidden){
   x=Math.min(DOOR,x+dt*.16)
   for(const s of stars){
    const at=Number(s.style.getPropertyValue('--x'))
    if(!s.classList.contains('taken')&&x>=at){
     s.classList.add('taken');taken++;score+=120;checkpoint=at;bonus=true
     if(taken===3){hall.classList.add('open');say('Trzecia gwiazdka! Drzwi otwarte.','Third star! The door is open.')}
     else say('Gwiazdka! +120','Star! +120')
    }
   }
   if(x>=DOOR){
    won=true;score+=100+(misses?0:130)
    say(misses?`Sala zaliczona! Masz ${score} pkt. Spróbuj jeszcze raz bez wpadki.`:`Sala zaliczona bez wpadki! Masz ${score} pkt. Czas na prawdziwe muzeum!`,
        misses?`Hall complete! ${score} pts. Try again without being spotted.`:`Hall complete and unseen! ${score} pts. Time for the real museum!`)
    input.walk=false;walkBtn.classList.remove('on');localize();return
   }
  }
  if(seen&&hidden&&bonus&&tricks<3){
   watched+=dt
   if(watched>.25){watched=0;bonus=false;tricks++;score+=75;say('Miś dał się nabrać! +75','Fooled the bear! +75')}
  }else watched=0
  if(seen&&!hidden&&!safe){
   danger=Math.min(1,danger+dt*(input.walk?1.5:1.15))
   if(danger>.15)say('Przytrzymaj różdżkę!','Hold the wand!')
   if(danger>=1){
    misses++;stun=.9;hall.classList.add('caught')
    say(taken?'Miś cię widzi! Wracasz do ostatniej gwiazdki.':'Miś cię widzi! Wracasz do wejścia.',taken?'The bear spotted you! Back to your last star.':'The bear spotted you! Back to the entrance.')
   }
  }else danger=Math.max(0,danger-dt*(hidden?1.6:.8))
 }
 function draw(){
  const hidden=input.wand&&active&&!won,seen=active&&lit()
  hall.style.setProperty('--x',x.toFixed(4))
  beam.style.rotate=(-torch).toFixed(2)+'deg'
  bot.classList.toggle('hidden',hidden)
  bot.classList.toggle('blink',safe>0||stun>0)
  bar.classList.toggle('on',danger>.02&&!hidden)
  fill.style.scale=danger.toFixed(3)+' 1'
  gaze.textContent=stun>0?'!':seen&&hidden?'…':danger>.05?'?':''
  if(q('.count').dataset.n!==String(taken)){q('.count').dataset.n=taken;q('.count').innerHTML='<b>★</b>'.repeat(taken)+'<i>★</i>'.repeat(3-taken)}
  q('.points').textContent=score
 }
 function frame(now){
  const dt=Math.min(.05,(now-last)/1000||0);last=now
  update(dt);draw()
  if(visible&&!document.hidden)requestAnimationFrame(frame);else running=false
 }
 function run(){if(!running&&visible&&!document.hidden){running=true;last=performance.now();requestAnimationFrame(frame)}}
 function press(flag,on){
  if(on&&flag==='walk'&&won){reset();return}
  if(on&&!active){active=true;say('','')}
  input[flag]=on
  ;(flag==='walk'?walkBtn:wandBtn).classList.toggle('on',on)
 }
 for(const [flag,btn] of [['walk',walkBtn],['wand',wandBtn]]){
  btn.addEventListener('pointerdown',e=>{e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch{}press(flag,true)})
  for(const type of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(type,()=>{if(input[flag])press(flag,false)})
  btn.addEventListener('contextmenu',e=>e.preventDefault())
 }
 const keys={ArrowRight:'walk',KeyD:'walk',Space:'wand'}
 const pick=e=>keys[e.code]||(e.code==='Enter'?(e.target===wandBtn?'wand':e.target===walkBtn?'walk':null):null)
 q('.toy').addEventListener('keydown',e=>{
  const flag=pick(e)
  if(!flag)return
  e.preventDefault()
  if(!e.repeat)press(flag,true)
 })
 q('.toy').addEventListener('keyup',e=>{
  const flag=pick(e)
  if(flag){e.preventDefault();if(input[flag])press(flag,false)}
 })
 const release=()=>{for(const f in input)if(input[f])press(f,false)}
 addEventListener('blur',release)
 document.addEventListener('visibilitychange',()=>{release();run()})
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(hall)
 let lang=new URLSearchParams(location.search).get('lang')
 if(!['pl','en'].includes(lang))try{lang=localStorage.getItem('edek.lang')}catch{}
 if(!['pl','en'].includes(lang)&&!navigator.language.startsWith('pl')&&document.documentElement.lang!=='en')q('#locale').click()
 new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 reset()
 localize()
})()
