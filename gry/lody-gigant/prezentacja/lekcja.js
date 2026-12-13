(()=>{
 const q=s=>document.querySelector(s),stage=q('.parlor'),tower=q('.tower'),ring=q('.ring'),ball=q('.ball'),chef=q('.chef'),toss=q('#toss')
 const flavors=[['Truskawka','Strawberry'],['Mięta','Mint'],['Wanilia','Vanilla'],['Czekolada','Chocolate'],['Jagoda','Blueberry'],['Mango','Mango'],['Malina ze śmietanką','Raspberry ripple'],['Guma balonowa','Bubblegum'],['Pistacja','Pistachio']]
 const GOAL=6,STEP=4,MIN=42,MAX=92,CATCH=5,PERFECT=1.7,HAND=[30.5,20.8],TOP=[26.5,40]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let x=66,ring0=66,rx=66,caught=0,thrown=0,flying=false,done=false,start=performance.now(),message=['',''],hold=0
 const text=(pl,en)=>document.documentElement.lang==='en'?en:pl
 const landY=()=>18.7+caught*5.2
 const windy=()=>caught>=3&&!done
 function localize(){
   const lang=document.documentElement.lang
   document.title=text('Lody Gigant • Jak grać?','Mega Scoops • How to play')+' | Edek Kids'
   for(let a of document.querySelectorAll('a[href^="/"]')){
     const url=new URL(a.href);url.searchParams.set('lang',lang);a.href=url.pathname+url.search
   }
   for(let img of document.querySelectorAll('.step img'))img.alt=img.dataset[lang]
   q('#result').textContent=text(...message)
   q('.count').textContent=text('Latarnia','Lighthouse')+' '+caught+' / '+GOAL
   q('.gust').textContent=text('≋ Wiatr','≋ Wind')
   toss.textContent=done?text('Jeszcze raz','Play again'):text('Rzut!','Toss!')
 }
 function say(pl,en){message=[pl,en];localize()}
 function sprite(el,id){el.style.backgroundPosition=(id%3)*50+'% '+Math.floor(id/3)*50+'%'}
 function flash(pl,en,miss){
   const f=document.createElement('b');f.className='flash'+(miss?' miss':'')
   f.textContent=text(pl,en);f.style.setProperty('--fx',Math.min(84,Math.max(30,rx)));f.style.setProperty('--fy',landY()+5)
   stage.append(f);setTimeout(()=>f.remove(),950)
 }
 function placeBall(bx,by){ball.style.setProperty('--bx',bx);ball.style.setProperty('--by',by)}
 function load(){
   const id=thrown%9
   sprite(ball,id);ball.classList.toggle('prize',thrown%4===3)
   chef.classList.remove('whip');placeBall(...HAND);ball.hidden=false
   ring0=50+Math.random()*34
   if(Math.abs(ring0-x)<7)ring0=ring0>71?ring0-14:ring0+14
 }
 function aligned(){return Math.abs(rx-x)<CATCH}
 function frame(now){
   requestAnimationFrame(frame)
   if(!flying){
     rx=windy()?Math.min(90,Math.max(46,ring0+6*Math.sin((now-start)/620))):ring0
     ring.style.setProperty('--rx',rx.toFixed(2));ring.style.setProperty('--ry',landY().toFixed(2))
     ring.classList.toggle('ok',aligned())
   }
   q('.gust').hidden=!windy()
   toss.setAttribute('aria-disabled',String(flying))
 }
 function move(n){
   if(done)return
   x=Math.min(MAX,Math.max(MIN,x+n*STEP));tower.style.setProperty('--x',x)
 }
 function moveTo(clientX){
   if(done)return
   const box=stage.getBoundingClientRect()
   x=Math.min(MAX,Math.max(MIN,(clientX-box.left)/box.width*100));tower.style.setProperty('--x',x.toFixed(2))
 }
 function reset(){
   caught=thrown=0;done=false;flying=false
   tower.querySelectorAll('i').forEach(i=>i.remove())
   x=66;tower.style.setProperty('--x',x)
   say('','');load()
 }
 function land(target){
   flying=false;stage.classList.remove('flying')
   const error=Math.abs(target-x),id=thrown%9,prize=thrown%4===3
   thrown++
   if(error<CATCH){
     const scoop=document.createElement('i');sprite(scoop,id);scoop.style.setProperty('--n',caught)
     if(prize)scoop.classList.add('prize')
     tower.append(scoop);caught++
     ball.hidden=true
     const name=flavors[id]
     if(prize)flash('Złota gałka!','Golden scoop!')
     else if(error<PERFECT)flash('W punkt!','Perfect!')
     else flash('Brawo!','Nice!')
     if(caught>=GOAL){
       done=true
       say('Latarnia zdobyta! W grze czekają jeszcze Dachy, Chmury i Gwiazdy. Zagraj z Edkiem!','Lighthouse reached! Rooftops, Clouds and Stars are waiting in the game. Play with Edek!')
       return
     }
     if(caught===3)say('Trzy gałki! Teraz wieje wiatr, więc obręcz się przesuwa. Rzuć, gdy jest zielona.','Three scoops! Now the wind moves the ring. Toss when it turns green.')
     else say(name[0]+' na wieży! Ustaw rożek pod kolejną obręczą.',name[1]+' is on the tower! Line up the cone with the next ring.')
     setTimeout(load,reduced.matches?0:420)
   }else{
     flash('Pudło!','Missed!',true)
     say('Pudło! Najpierw przesuń rożek pod obręcz, aż zrobi się zielona.','Missed! First move the cone under the ring until it turns green.')
     const from=performance.now()
     const fall=t=>{
       const k=Math.min(1,(t-from)/420)
       placeBall(target+(target>x?6:-6)*k,landY()-k*k*24)
       if(k<1&&!reduced.matches)requestAnimationFrame(fall);else{ball.hidden=true;setTimeout(load,reduced.matches?0:250)}
     }
     requestAnimationFrame(fall)
   }
 }
 function throwScoop(){
   if(done){reset();return}
   if(flying||ball.hidden)return
   flying=true;stage.classList.add('flying')
   const target=rx,y1=landY(),from=performance.now(),time=reduced.matches?1:780
   chef.classList.add('whip')
   const [x0,y0]=TOP,peak=Math.max(y0,y1)+9
   const fly=t=>{
     const k=Math.min(1,(t-from)/time)
     const bx=x0+(target-x0)*k
     const by=(1-k)*(1-k)*y0+2*(1-k)*k*(2*peak-(y0+y1)/2)+k*k*y1
     placeBall(bx,by)
     if(k<1)requestAnimationFrame(fly);else land(target)
   }
   requestAnimationFrame(fly)
 }
 toss.onclick=throwScoop
 for(const b of document.querySelectorAll('.wheel .turn')){
   const n=Number(b.dataset.step),stop=()=>{clearInterval(hold);hold=0}
   b.onpointerdown=e=>{e.preventDefault();move(n);stop();hold=setInterval(()=>move(n),110)}
   b.onpointerup=b.onpointerleave=b.onpointercancel=stop
   b.onclick=e=>{if(e.detail===0)move(n)}
 }
 let dragging=false
 stage.onpointerdown=e=>{dragging=true;moveTo(e.clientX)}
 stage.onpointermove=e=>{if(dragging)moveTo(e.clientX)}
 addEventListener('pointerup',()=>dragging=false)
 addEventListener('pointercancel',()=>dragging=false)
 q('.toy').onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 }
 let lang=new URLSearchParams(location.search).get('lang')
 if(!['pl','en'].includes(lang))try{lang=localStorage.getItem('edek.lang')}catch{}
 if(!['pl','en'].includes(lang)&&!navigator.language.startsWith('pl')&&document.documentElement.lang!=='en')q('#locale').click()
 new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 reset()
 requestAnimationFrame(frame)
})()
