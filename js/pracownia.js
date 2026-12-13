// Small, unranked demonstrations of the controls, one for each illustrated guide.
(()=>{
'use strict'
const box=document.querySelector('.toy')
if(!box)return
const get=s=>box.querySelector(s),all=s=>[...box.querySelectorAll(s)]
const result=document.querySelector('#result')
const media=document.querySelector('video')
let context
function say(pl,eng){
 result.replaceChildren()
 for(const [lang,text] of [['pl',pl],['en',eng]]){
  const node=document.createElement('span')
  node.lang=lang;node.textContent=text;result.append(node)
 }
}
function note(hz,duration=.19,pluck=false){
 if(!window.AudioContext||!hz)return
 try{
  context??=new AudioContext()
  if(context.state==='suspended')context.resume().catch(()=>{})
  const t=context.currentTime
  for(const [multiple,volume] of pluck?[[1,.12],[2,.043],[3,.022],[4,.01],[5,.007]]:[[1,.054]]){
   const tone=context.createOscillator(),gain=context.createGain()
   tone.frequency.value=multiple*hz
   gain.gain.setValueAtTime(.0001,t)
   gain.gain.linearRampToValueAtTime(volume,t+.008)
   gain.gain.exponentialRampToValueAtTime(.0001,t+duration/Math.sqrt(multiple))
   tone.connect(gain);gain.connect(context.destination)
   tone.start(t);tone.stop(t+duration+.01)
  }
 }catch{}
}
const chime=()=>{note(523);setTimeout(()=>note(659),102);setTimeout(()=>note(784,.4),215)}
const hit=b=>{b.classList.add('ok');b.setAttribute('aria-pressed','true')}
const ok=b=>b.classList.contains('ok')
const done=(pl,eng)=>{
 box.classList.add('done')
 say(pl,eng)
 chime()
}
const clear=()=>{
 box.classList.remove('done')
 all('.ok,.chosen,.match').forEach(b=>{b.classList.remove('ok','chosen','match');b.removeAttribute('aria-pressed')})
 result.replaceChildren()
}
const lessons={
 farm(){
  const fruit=all('.fruit')
  let first=-1
  const swap=()=>{
   for(const attr of ['data-fruit','aria-label']){
    const v=fruit[4].getAttribute(attr)
    fruit[4].setAttribute(attr,fruit[7].getAttribute(attr))
    fruit[7].setAttribute(attr,v)
   }
  }
  fruit.forEach((f,i)=>f.onclick=()=>{
   if(box.classList.contains('done')){swap();clear()}
   if(first>=0){
    fruit[first].classList.remove('chosen')
    if((i===4&&first===7)||(i===7&&first===4)){
     swap()
     fruit.slice(3,6).forEach(b=>b.classList.add('match'))
     done('Trzy jabłka! W wiosce wyrósł młyn.','Three apples! A windmill has appeared in the village.')
     first=-1;return
    }
    first=-1
    say('Spróbuj środkowej gruszki i jabłka tuż pod nią.','Try the centre pear and the apple right below it.')
   }else{
    first=i;f.classList.add('chosen');note(392)
    say('Teraz wybierz sąsiedni owoc.','Now choose the neighbouring fruit.')
   }
  })
 },
 dino(){
  const audio=get('audio'),finder=get('.finder')
  const ids=['triceratops','brachiosaurus','tyrannosaurus-rex']
  media.addEventListener('play',()=>audio.pause())
  all('.shutter').forEach((b,i)=>b.onclick=()=>{
   media.pause();audio.pause()
   hit(b);finder.classList.remove('flash');void finder.offsetWidth;finder.classList.add('flash')
   const n=all('.shutter.ok').length,name=b.dataset.dino
   get('.finder b').textContent=n+' / 3'
   say(name+(n===3?' · Album pełny!':' · Zdjęcie w atlasie!'),name+(n===3?' · Album complete!':' · Added to the album!'))
   audio.hidden=false;audio.src='../glos/'+ids[i]+'.mp3'
   audio.play().catch(()=>{})
  })
 },
 ocean(){
  const gates=all('.reef button'),lumi=get('.lumi')
  let next=0
  gates[0].classList.add('lit')
  gates.forEach((b,i)=>b.onclick=()=>{
   if(next===8){clear();next=0;gates[0].classList.add('lit')}
   if(i!==next)return say('Teraz brama '+(next+1)+'.','Look for gate '+(next+1)+'.')
   hit(b);b.classList.remove('lit')
   lumi.style.left=b.style.left;lumi.style.top=b.style.top
   note(261.6*2**([0,2,4,5,7,9,11,12][i]/12))
   if(++next===8)return done('Osiem bram! Lumi jest już z mamą.','Eight gates! Lumi is back with her mum.')
   gates[next].classList.add('lit');say(next+' / 8 · Płyń dalej!',next+' / 8 · Keep swimming!')
  })
 },
 rock(){
  const pads=all('.strings button'),riff=all('.riff b'),listen=get('.audition')
  const keys='DFJK',freq=[164.81,196,220,293.66]
  let i=0,timer
  const cue=()=>riff.forEach((v,n)=>{v.classList.toggle('lit',n===i);v.classList.toggle('ok',n<i)})
  const play=k=>{
   const j=keys.indexOf(k)
   if(j===-1)return
   note(freq[j],.93,true)
   pads[j].classList.add('lit');setTimeout(()=>pads[j].classList.remove('lit'),195)
  }
  const press=k=>{
   clearTimeout(timer)
   if(i===riff.length||i<0){i=0;clear()}
   play(k)
   if(k===riff[i].textContent){
    i++
    if(i===riff.length){say('Cały riff! Teraz spróbuj szybciej.','Full riff! Try a little faster now.');box.classList.add('done')}
    else say(i+' / 8',i+' / 8')
   }else say('Teraz zagraj '+riff[i].textContent+'.','Play '+riff[i].textContent+' next.')
   cue()
  }
  cue()
  pads.forEach(b=>b.onclick=()=>press(b.dataset.str))
  window.addEventListener('keydown',e=>{
   const k=e.key.toUpperCase()
   if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!keys.includes(k)||e.target.closest('input,textarea,video,dialog')||window.EKBoard?.visible)return
   const frame=box.getBoundingClientRect()
   if(frame.top<innerHeight&&frame.bottom>0)press(k)
  })
  listen.onclick=()=>{
   media.pause();clear();clearTimeout(timer);i=-1
   let at=0
   function beat(){
    if(document.hidden||at===riff.length){i=0;cue();return}
    riff.forEach((v,n)=>v.classList.toggle('lit',n===at))
    play(riff[at++].textContent);timer=setTimeout(beat,405)
   }
   beat()
  }
  media.addEventListener('play',()=>{clearTimeout(timer);i=0;cue()})
 },


 garage(){
  const parts=all('.part'),tiles=all('.car i')
  const tips=[['Koła przydadzą się do lądowania.','Wheels make the landing smoother.'],['Napęd rozpędzi auto na rampie.','The engine gets you up the ramp.'],['Skrzydła pomogą szybować nad wodą.','Wings help you glide over the water.']]
  parts.forEach((b,i)=>b.onclick=()=>{
   if(box.classList.contains('done'))clear()
   hit(b)
   if(i===0){hit(tiles[0]);hit(tiles[1])}else hit(tiles[i+1])
   if(parts.every(ok))return done('Masz komplet. Czas na rampę!','All parts fitted. Time for the ramp!')
   note(271+100*i)
   say(...tips[i])
  })
 },
 city(){
  const tips=[['Wybierz wolny pas. Przesuń palcem w bok lub użyj strzałek.','Find an open lane. Swipe sideways or use the arrow keys.'],['Trzymaj się blisko rodzinki. Razem daje aż 3 punkty.','Run close to the family. Together they’re worth 3 points.'],['W drodze do lasu omijaj auta. Przeskakuj niskie przeszkody spacją lub dotknięciem trasy.','Dodge the cars on the way to the forest. Tap the road or press Space to clear low obstacles.']]
  const pins=all('.pin')
  pins.forEach((b,i)=>b.onclick=()=>{
   pins.forEach(v=>{v.classList.toggle('lit',v===b);v.setAttribute('aria-pressed',String(v===b))})
   note([311,392,523][i])
   say(...tips[i])
   if(i===1)get('audio')?.play().catch(()=>{})
  })
 },
 board(){
  const battery=all('.battery i'),drops=all('.drops button')
  const draw=n=>{battery.forEach((b,i)=>b.classList.toggle('ok',i<n));get('.drops b').textContent=n===14?'3×':'1×'}
  draw(10)
  drops.forEach(b=>b.onclick=()=>{
   if(box.classList.contains('done'))clear()
   if(ok(b))return
   hit(b)
   const n=10+drops.filter(ok).length
   draw(n)
   if(n===14)return done('Turbo! Każdy punkt liczy się potrójnie.','Turbo! Every point is worth three.')
   note((n-7)*104);say(n+' / 14',n+' / 14')
  })
 },
 cart(){
  const b=get('.push')
  let start=null,frame,value
  function step(){
   const p=(performance.now()-start)/1400
   value=100*Math.abs((p+1)%2-1)
   box.style.setProperty('--meter',value)
   frame=requestAnimationFrame(step)
  }
  function press(){
   if(start!==null)return
   clear();start=performance.now();step();note(196)
  }
  function release(){
   if(start===null)return
   cancelAnimationFrame(frame);start=null
   if(value>=60&&value<=86)done('Idealny drift. Wózek przyspiesza!','Perfect drift. Here comes the boost!')
   else say('Puść, kiedy kreska znajdzie się na żółtym polu.','Release when the line reaches the yellow zone.')
  }
  b.onpointerdown=e=>{if(e.isPrimary){b.setPointerCapture(e.pointerId);press()}}
  b.oncontextmenu=e=>e.preventDefault()
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=release
  b.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();press()}}
  b.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();release()}}
  b.onblur=release
 },
 magnet(){
  const scraps=all('.scrap')
  scraps.forEach((b,i)=>b.onclick=()=>{
   if(box.classList.contains('done'))clear()
   if(i===1)return say('Skrzynka jest drewniana. Szukaj metalu.','That crate is wooden. Look for metal.')
   hit(b);note(i?659:493)
   if(ok(scraps[0])&&ok(scraps[2]))say('Masz obie części. Czas na dostawę!','You got both parts. Time to deliver!')
   else say('Jeszcze jedna część.','One more part.')
  })
  get('.deliver').onclick=()=>{
   if(ok(scraps[0])&&ok(scraps[2]))done('Pierwsza dostawa! W grze cztery wystarczą na rakietę.','First delivery! In the game, four are enough for a rocket.')
   else say('Przyciągnij najpierw obie metalowe części.','Collect both metal parts first.')
  }
 },
 king(){
  const cans=all('.can')
  cans.forEach((b,i)=>b.onclick=()=>{
   if(box.classList.contains('done'))clear()
   if(ok(b))return
   const dest=get('.slot').getBoundingClientRect(),boxRect=b.getBoundingClientRect()
   b.style.setProperty('--dx',(dest.x+dest.width/2-boxRect.x-boxRect.width/2)+'px')
   hit(b)
   const value=33+cans.filter(ok).length
   get('.return b').textContent=value+' / 36'
   if(value===36)return done('Korona jest twoja!','The crown is yours!')
   note(300+(value-33)*93)
   say('Oddano '+value+' z 36.','Returned '+value+' out of 36.')
  })
 },
 goose(){
  const puddles=all('.pond button')
  puddles.forEach(b=>b.onclick=()=>{
   if(box.classList.contains('done'))clear()
   if(ok(b))return
   hit(b)
   const n=puddles.filter(ok).length
   get('.hat').style.top=22-n*2+'%'
   if(n===6)return done('Chlup! Kapelusz wrócił do Edka.','Splash! Edek has his hat back.')
   note(240+50*n,.14);setTimeout(()=>note(430+65*n,.09),52)
   say('Chlup! '+n+' / 6','Splash! '+n+' / 6')
  })
 },
 lava(){
  let timer=0,until=0,index=0
  const scene=get('.caldera'),clock=get('.caldera b'),isles=all('.isles button')
  function stop(){
   clearInterval(timer);timer=0;scene.classList.remove('cold')
  }
  function tick(){
   const t=Math.max(0,Math.ceil((until-performance.now())/1000))
   clock.textContent=t+' s'
   if(!t){stop();say('Mróz minął. Dotknij śnieżynki i spróbuj jeszcze raz!','The ice melted. Tap the snowflake to try again!')}
  }
  get('.frost').onclick=()=>{
   stop();clear();scene.classList.add('cold');until=performance.now()+5000;index=0
   say('Skacz po wyspach 1, 2, 3!','Jump across islands 1, 2, 3!')
   tick();timer=setInterval(tick,120);note(880)
  }
  isles.forEach((b,i)=>b.onclick=()=>{
   if(timer)tick()
   if(!timer)return say('Najpierw dotknij śnieżynki.','Tap the snowflake first.')
   if(i!==index)return say('Teraz wyspa '+(index+1)+'!','Now island '+(index+1)+'!')
   hit(b);index++;note(295+100*i)
   if(index===3){stop();clock.textContent='3 / 3';done('Po drugiej stronie! Edek jest bezpieczny.','Across the lava! Edek is safe.')}
  })
 }
}
lessons[document.body.id]?.()
})()
