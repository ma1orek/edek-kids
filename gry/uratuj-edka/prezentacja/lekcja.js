(()=>{
 const q=s=>document.querySelector(s)
 const canvas=q('#board'),ctx=canvas.getContext('2d'),stage=q('.stage')
 const zap=q('#zap'),again=q('#again'),hintButton=q('#tip')
 const W=800,H=480,INK=560,G=540
 const hero={x:400,top:262,bottom:396,r:40}
 const art={sky:new Image(),sprites:new Image(),island:new Image()}
 art.sky.src='niebo.jpg';art.sprites.src='trening.webp';art.island.src='wyspa.webp'
 for(const img of Object.values(art))img.onload=()=>draw()
 const rounds=[
  [[330,64,0],[400,52,.18],[470,64,.36]],
  [[110,70,0],[185,48,.22],[255,80,.44],[330,40,.66]],
  [[150,70,0],[275,46,.3],[400,78,.12],[525,46,.42],[650,70,.24]]
 ]
 const guide=[[278,292],[312,240],[355,210],[400,200],[445,210],[488,240],[522,292]]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let index=0,line=[],used=0,drawing=false,pointer=null,phase='draw',bots=[],fx=[],clock=0,last=0,frame=0
 let pulse=null,showHint=false,message=['',''],result='',popped=0,endAt=0
 const text=(pl,en)=>document.documentElement.lang==='en'?en:pl
 const stars=n=>n+' '+(n===1?text('gwiazdka','star'):text('gwiazdki','stars'))
 function say(pl,en){message=[pl,en];q('#result').textContent=text(pl,en)}
 function left(){return Math.max(0,Math.round(100*(1-used/INK)))}
 function meter(){
  q('#ink b').textContent=left()+'%'
  q('#ink i').style.transform='scaleX('+(1-used/INK)+')'
  q('.count').textContent=(index+1)+' / '+rounds.length
 }
 function buttons(){
  zap.disabled=phase!=='fall'||!!pulse
  hintButton.disabled=phase!=='draw'
  hintButton.setAttribute('aria-pressed',String(showHint))
  again.textContent=result==='win'?(index===rounds.length-1?text('Jeszcze raz','Play again'):text('Dalej','Next')):text('Od nowa','Restart')
 }
 function localize(){
  const lang=document.documentElement.lang
  document.title=text('Uratuj Edka! • Jak grać?','Save Edek! • How to play')+' | Edek Kids'
  for(const a of document.querySelectorAll('a[href^="/"]')){
   const url=new URL(a.href);url.searchParams.set('lang',lang);a.href=url.pathname+url.search
  }
  for(const img of document.querySelectorAll('.step img'))img.alt=img.dataset[lang]
  canvas.setAttribute('aria-label',text('Plansza treningowa. Rysuj palcem lub myszą. Z klawiatury: Enter rysuje przykładową kreskę, a potem uruchamia impuls.','Practice board. Draw with your finger or mouse. With a keyboard, Enter draws a sample line, then fires the pulse.'))
  q('#ink span').textContent=text('Atrament','Ink')
  q('#result').textContent=text(...message)
  buttons();meter();draw()
 }
 function reset(){
  line=[];used=0;drawing=false;pointer=null;phase='draw';fx=[];pulse=null;result='';popped=0
  bots=rounds[index].map(([x,y,delay],i)=>({x,y,home:y,delay,vx:0,vy:0,r:27,kind:i%3,state:'wait',spin:0}))
  say('Narysuj kreskę nad głową Edka i puść.','Draw a line above Edek’s head, then let go.')
  buttons();meter();loop()
 }
 function toBoard(e){
  const r=canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]
 }
 function nearHero([x,y],pad){
  const cy=Math.max(hero.top,Math.min(hero.bottom,y))
  return Math.hypot(x-hero.x,y-cy)<hero.r+pad
 }
 function extend(p){
  const end=line[line.length-1],d=Math.hypot(p[0]-end[0],p[1]-end[1])
  if(d<5)return
  if(used>=INK){say('Atrament się skończył. Puść!','Out of ink. Let go!');return}
  const step=Math.min(d,INK-used),k=step/d
  line.push([end[0]+(p[0]-end[0])*k,end[1]+(p[1]-end[1])*k]);used+=step
  meter();draw()
 }
 function begin(p){
  if(phase!=='draw')return false
  if(nearHero(p,14)){say('Zacznij obok Edka, nad jego głową.','Start next to Edek, above his head.');return false}
  line=[p];used=0;drawing=true
  say('Rysuj dalej… Puść, żeby sprawdzić!','Keep drawing… Let go to test it!')
  meter();draw();return true
 }
 function release(){
  drawing=false;pointer=null
  if(used<80){line=[];used=0;meter();say('Narysuj trochę dłuższą kreskę.','Draw a slightly longer line.');draw();return}
  if(line.some(p=>nearHero(p,2))){line=[];used=0;meter();say('Omiń Edka! Rysuj nad jego głową.','Go around Edek! Draw above his head.');draw();return}
  phase='fall';clock=0;showHint=false
  for(const b of bots){
   const t=Math.sqrt(2*Math.max(60,hero.top-b.y)/G)
   b.vx=(hero.x-b.x)/t;b.vy=0
  }
  say('Lecą! Stuknij, gdy będą blisko kreski.','Here they come! Tap when they get close to the line.')
  buttons();loop()
 }
 function fire(){
  if(phase!=='fall'||pulse)return
  pulse={t:0}
  let n=0
  for(const b of bots){
   if(b.state!=='fly')continue
   if(line.some(p=>Math.hypot(p[0]-b.x,p[1]-b.y)<118)){b.state='pop';n++;burst(b.x,b.y,'+30')}
  }
  popped=n
  if(n)say('W punkt! Impuls dał '+30*n+' pkt.','Perfect timing! The pulse scored '+30*n+' pts.')
  else say('Za wcześnie! Impuls jest już zużyty.','Too early! Your pulse is used up.')
  buttons()
 }
 function burst(x,y,label){
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2,s=90+Math.random()*120;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,t:0,life:.6,c:['#fff27a','#7cfaff','#ff8fd2'][i%3]})}
  if(label)fx.push({x,y,vx:0,vy:-70,t:0,life:.9,label})
 }
 function collide(b){
  for(let i=1;i<line.length;i++){
   const [ax,ay]=line[i-1],[bx,by]=line[i],dx=bx-ax,dy=by-ay,len=dx*dx+dy*dy||1
   const t=Math.max(0,Math.min(1,((b.x-ax)*dx+(b.y-ay)*dy)/len))
   const px=ax+dx*t,py=ay+dy*t,ox=b.x-px,oy=b.y-py,dist=Math.hypot(ox,oy),reach=b.r+7
   if(dist<reach&&dist>0){
    const nx=ox/dist,ny=oy/dist,dot=b.vx*nx+b.vy*ny
    b.x=px+nx*reach;b.y=py+ny*reach
    if(dot<0){b.vx-=1.78*dot*nx;b.vy-=1.78*dot*ny;b.spin=7;b.bounced=true}
   }
  }
 }
 function step(dt){
  clock+=dt
  for(const b of bots){
   if(b.state==="wait"&&phase==="fall"&&clock>=b.delay+.25)b.state='fly'
   if(b.state!=='fly')continue
   b.vy+=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.spin*=.96
   collide(b)
   if(phase==='fall'&&Math.hypot(b.x-hero.x,b.y-Math.max(hero.top,Math.min(hero.bottom,b.y)))<b.r+hero.r-6){
    b.state='pop';burst(b.x,b.y);phase='lost';endAt=clock+.75
   }
   if(b.y>H+60||b.x<-80||b.x>W+80)b.state='gone'
  }
  for(const f of fx){f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(!f.label)f.vy+=300*dt}
  fx=fx.filter(f=>f.t<f.life)
  if(pulse)pulse.t+=dt
  if(phase==='fall'&&clock>5)for(const b of bots)if(b.state==='fly'){b.state='pop';burst(b.x,b.y)}
  if(phase==='fall'&&bots.every(b=>b.state==='gone'||b.state==='pop')){phase='won';endAt=clock+.35}
  if((phase==='won'||phase==='lost')&&clock>=endAt&&!result)finish()
 }
 function finish(){
  result=phase==='won'?'win':'lose'
  if(result==='win'){
   const ink=left(),n=ink>=40?3:ink>=20?2:1,last=index===rounds.length-1
   const pl='Edek uratowany! Zapas atramentu: '+ink+'%, czyli '+stars(n)+'.'+(last?' Trzy tarcze gotowe! Teraz zagraj z Edkiem.':'')
   message=[pl,'Edek is safe! '+ink+'% ink left: '+n+' '+(n===1?'star':'stars')+'.'+(last?' Three shields done! Now play with Edek.':'')]
   q('#result').textContent=text(...message)
   burst(hero.x,hero.top-20)
  }else say('Ała! Dron trafił Edka. Narysuj kreskę tak, żeby zasłoniła go od góry.','Ouch! A bot hit Edek. Draw your line so it covers him from above.')
  buttons()
 }
 function sprite(i,x,y,size,rot=0){
  if(!art.sprites.naturalWidth)return
  ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot)
  ctx.drawImage(art.sprites,i*192,0,192,192,-size/2,-size/2,size,size)
  ctx.restore()
 }
 function stroke(points,widths,colors,dash){
  if(points.length<2)return
  ctx.lineCap=ctx.lineJoin='round'
  ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p)
  ctx.setLineDash(dash||[])
  widths.forEach((w,i)=>{ctx.lineWidth=w;ctx.strokeStyle=colors[i];ctx.stroke()})
  ctx.setLineDash([])
 }
 function draw(){
  const s=canvas.width/W
  ctx.setTransform(s,0,0,s,0,0)
  if(art.sky.naturalWidth){const iw=art.sky.naturalWidth,ih=art.sky.naturalHeight,cw=ih*W/H;ctx.drawImage(art.sky,(iw-cw)/2,0,cw,ih,0,0,W,H)}
  else{ctx.fillStyle='#2d8fe6';ctx.fillRect(0,0,W,H)}
  if(art.island.naturalWidth)ctx.drawImage(art.island,hero.x-125,hero.bottom-30,250,167)
  const face=result==='win'?1:phase==='lost'||result==='lose'?2:0
  sprite(face,hero.x,hero.top+62+(face===0?Math.sin(frame/22)*2:0),205)
  if(phase==='draw'&&showHint)stroke(guide,[9,5],['#06397399','#ecffff'],[2,16])
  stroke(line,[26,18,16,11,5],['#3b99ff80','#15295e','#006dff','#00f5ff','#faffff'])
  if(pulse&&pulse.t<.5){
   ctx.globalAlpha=1-pulse.t/.5;stroke(line,[26+140*pulse.t],['#7cfaff']);ctx.globalAlpha=1
  }
  for(const b of bots){
   if(b.state==='gone'||b.state==='pop')continue
   const y=b.state==='wait'?b.home+Math.sin(frame/14+b.x)*4:b.y
   sprite(3+b.kind,b.x,y,70,b.state==='fly'?b.spin*.05:0)
  }
  for(const f of fx){
   const a=1-f.t/f.life
   if(f.label){ctx.globalAlpha=a;ctx.font='900 30px Exo,Nunito,sans-serif';ctx.textAlign='center';ctx.lineWidth=6;ctx.strokeStyle='#0a214c';ctx.strokeText(f.label,f.x,f.y);ctx.fillStyle='#ffe55c';ctx.fillText(f.label,f.x,f.y)}
   else{ctx.globalAlpha=a;ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(f.x,f.y,5,0,7);ctx.fill()}
   ctx.globalAlpha=1
  }
 }
 function loop(){
  if(frame)return
  last=0
  const tick=ms=>{
   const dt=last?Math.min(.04,(ms-last)/1000):0;last=ms
   if(phase==='fall'||phase==='won'||phase==='lost'||fx.length)step(dt)
   frame++;draw()
   const busy=phase!=='draw'&&!result||fx.length||(phase==='draw'&&!reduced.matches&&visible)
   if(busy)requestAnimationFrame(tick);else frame=0
  }
  frame=1;requestAnimationFrame(tick)
 }
 let visible=false
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)loop()}).observe(canvas)
 function fit(){
  const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2)
  canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.width*d*H/W);draw()
 }
 new ResizeObserver(fit).observe(stage)
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0)return
  e.preventDefault()
  if(phase==='fall'){fire();return}
  if(pointer!==null||!begin(toBoard(e)))return
  pointer=e.pointerId;canvas.setPointerCapture(pointer)
 })
 canvas.addEventListener('pointermove',e=>{
  if(pointer!==e.pointerId||!drawing)return
  const list=e.getCoalescedEvents?.()
  for(const ev of list?.length?list:[e])extend(toBoard(ev))
 })
 canvas.addEventListener('pointerup',e=>{if(pointer===e.pointerId){extend(toBoard(e));release()}})
 canvas.addEventListener('pointercancel',e=>{if(pointer===e.pointerId){drawing=false;pointer=null;line=[];used=0;meter();draw()}})
 canvas.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return
  e.preventDefault()
  if(phase==='fall'){fire();return}
  if(phase!=='draw'||drawing)return
  begin(guide[0]);for(const p of guide.slice(1))for(let i=1;i<=6;i++){const a=line[line.length-1];extend([a[0]+(p[0]-a[0])*i/6,a[1]+(p[1]-a[1])*i/6])}
  release()
 })
 zap.onclick=fire
 hintButton.onclick=()=>{
  showHint=!showHint
  if(showHint)say('Poprowadź kreskę po kropkach. Wystarczy jeden łuk.','Trace the dotted line. One arc is enough.')
  buttons();draw()
 }
 again.onclick=()=>{
  if(result==='win')index=(index+1)%rounds.length
  reset()
 }
 let lang=new URLSearchParams(location.search).get('lang')
 if(!['pl','en'].includes(lang))try{lang=localStorage.getItem('edek.lang')}catch{}
 if(!['pl','en'].includes(lang)&&!navigator.language.startsWith('pl')&&document.documentElement.lang!=='en')q('#locale').click()
 new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 reset();localize()
})()
