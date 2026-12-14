/* EDEK World • wspolny ekran startu wszystkich gier.
   Jedyna grafika to niezmieniony /ew/globe.webp. Bez CDN, bez Web Speech.
   Uzycie: <script src="/ew/ew-start.js" data-loader="#loading"></script> na poczatku <head>.
   Atrybuty (opcjonalne):
     data-loader  selektor dawnego ekranu ladowania gry; gdy zniknie, gra jest gotowa
     data-ready   selektor elementu, ktorego pojawienie sie oznacza gotowa gre
     data-manual  gra sama wola EWStart.finish(); automatyczne wykrywanie wylaczone
   API: EWStart.progress(0..1), await EWStart.finish(), EWStart.remove(), EWStart.show(),
        EWStart.replay(), EWStart.chord(ctx, output). */
(()=>{
 if(window.EWStart)return
 const script=document.currentScript,cfg=(script&&script.dataset)||{}
 const TAU=Math.PI*2,cos=Math.cos,sin=Math.sin,clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const store=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch{}}
 let seed=84731
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const el=document.createElement('div')
 el.id='ew-launch';el.setAttribute('role','status');el.setAttribute('aria-live','polite')
 for(const [k,v] of [['position','fixed'],['inset','0'],['z-index','2147483645'],['background','#030826'],['overflow','hidden'],['isolation','isolate'],['touch-action','none'],['margin','0'],['padding','0'],['display','block'],['opacity','1'],['visibility','visible'],['transform','none']])el.style.setProperty(k,v,'important')
 const shadow=el.attachShadow({mode:'open'})
 shadow.innerHTML='<style>:host{margin:0;padding:0}canvas{position:absolute;inset:0;display:block;width:100%;height:100%}p{position:absolute;bottom:10%;width:100%;margin:0;color:#e4faff;text-shadow:0 1px 5px #031537;text-align:center;font:700 clamp(13px,1.9vmin,18px) system-ui,sans-serif;letter-spacing:.045em;pointer-events:none}</style><canvas></canvas><p></p>'
 const canvas=shadow.querySelector('canvas'),c=canvas.getContext('2d',{alpha:false}),note=shadow.querySelector('p')
 const tex=new Image();tex.decoding='async';tex.src='/ew/globe.webp'
 const bg=document.createElement('canvas'),g=bg.getContext('2d')
 const dust=Array.from({length:390},(_,i)=>({a:rand()*TAU,r:Math.pow(rand(),.68)*1.46,s:rand(),phase:rand()*TAU,h:i%4}))
 // Dawny ekran gry chowamy natychmiast w chwili gotowosci, zeby nie przeswitywal przy odslonie.
 const css=document.createElement('style')
 css.id='ew-start-css';css.textContent='[data-ew-hidden]{visibility:hidden!important;opacity:0!important;transition:none!important;animation:none!important;pointer-events:none!important}'
 let w,h,r,cx,cy,ratio,start=0,last=0,ended=true,closing=-1,ready=false,manual=false,raf=0,resolve,finishPromise,progress=.03,bar=0,timeout,quick=false,offset=0,first=true
 const colors=['#27eaff','#ffd45f','#81a5ff','#ffffff']
 function aura(ctx,x,y,radius,fill,alpha=1){
  const grad=ctx.createRadialGradient(x,y,0,x,y,radius)
  grad.addColorStop(0,fill);grad.addColorStop(1,fill+'00')
  ctx.globalAlpha=alpha;ctx.fillStyle=grad;ctx.fillRect(x-radius,y-radius,2*radius,2*radius);ctx.globalAlpha=1
 }
 function resize(){
  ratio=Math.min(devicePixelRatio||1,1.75,Math.sqrt(1760000/Math.max(1,innerWidth*innerHeight)))
  w=Math.max(1,innerWidth);h=Math.max(1,innerHeight);cx=w*.5;cy=h*.453;r=Math.min(.325*w,.287*h)
  canvas.width=bg.width=Math.round(w*ratio);canvas.height=bg.height=Math.round(h*ratio)
  for(const ctx of [g,c])ctx.setTransform(ratio,0,0,ratio,0,0)
  seed=192231
  const scene=g.createLinearGradient(0,0,w*.34,h)
  scene.addColorStop(0,'#020720');scene.addColorStop(.43,'#071447');scene.addColorStop(1,'#0c0937')
  g.fillStyle=scene;g.fillRect(0,0,w,h)
  g.globalCompositeOperation='lighter'
  aura(g,cx*.53,cy*.93,Math.max(w,h)*.54,'#072c91',.57)
  aura(g,w*.82,h*.72,w*.52,'#481c9f',.37)
  aura(g,cx,cy,r*1.95,'#027ecc',.74)
  g.save();g.translate(cx,cy);g.rotate(-.27)
  for(let i=0;i<140;i++){
   let x=(rand()-.5)*w*1.41,y=(rand()+rand()-1)*h*.38
   aura(g,x,y,(.04+rand()*.32)*h,rand()>.42?'#0c65cb':'#8850ff',.015+.044*rand())
  }
  g.restore()
  for(let i=0;i<1500;i++){
   let x=rand()*w,y=rand()*h,size=.2+Math.pow(rand(),5)*1.26
   g.fillStyle=colors[i%4];g.globalAlpha=.13+rand()*.67;g.fillRect(x,y,size,size)
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over'
 }
 function twinkle(x,y,size,color,alpha=1,angle=0){
  if(alpha<.005||size<=0)return
  c.save();c.translate(x,y);c.rotate(angle)
  aura(c,0,0,size*1.8,color,.32*alpha)
  c.globalAlpha=alpha;c.fillStyle='#fff'
  c.beginPath();c.moveTo(0,-size)
  for(let i=0;i<4;i++){c.quadraticCurveTo(size*.045,-size*.045,size,0);c.rotate(Math.PI/2)}
  c.fill();c.restore()
 }
 function orbit(theta,slope,scale,tilt){
  let depth=sin(theta)*.83,k=1/(1-.15*depth),x=cos(theta)*r*scale*k,y=sin(theta)*r*scale*tilt*k
  return [cx+x*cos(slope)-y*sin(slope),cy+x*sin(slope)+y*cos(slope)]
 }
 function comet(t,index,fade,zoom){
  const warm=index===0,col=warm?'#ffb321':'#16dcff'
  let theta=(warm?-.26:2.16)+(warm?1:-1)*((t-1.76)*2.12-2.95*(1-smooth(t/1.76)))
  const size=(warm?1.67:1.55)*zoom,slant=warm?-.29:.24,tilt=warm?.425:.565
  c.lineCap='round'
  for(let j=40;j>0;j--){
   const f=j/40,a=theta-f*2.85*(warm?1:-1)
   const [x,y]=orbit(a,slant,size,tilt),[xx,yy]=orbit(a+(warm?1:-1)*.075,slant,size,tilt)
   c.globalAlpha=fade*(1-f)**1.62;c.strokeStyle=col;c.lineWidth=r*(.006+.012*(1-f))
   c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke()
   c.lineWidth=r*.004;c.strokeStyle='#fffadd';c.stroke()
  }
  c.globalAlpha=1
  const [x,y]=orbit(theta,slant,size,tilt)
  aura(c,x,y,.26*r,col,.78*fade);twinkle(x,y,.119*r,col,fade,t*.92)
  return [x,y]
 }
 function draw(time,out=0,amount=bar){
  let t=reduced?2.16:time
  const entry=smooth(t/1.05),punch=Math.exp(-((t-1.54)**2)/.048)
  const fly=smooth(out),glow=.64+.11*sin(2*t)
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(bg,0,0,w,h)
  c.globalCompositeOperation='lighter'
  for(let j=0;j<20;j++){
   let a=j*TAU/20+t*.058,d=.8+.36*sin(j*42+t*.54)
   c.save();c.translate(cx,cy);c.rotate(a)
   const grad=c.createLinearGradient(0,0,2.4*r*d,0)
   grad.addColorStop(0,'#32ccff');grad.addColorStop(1,'#145dff00')
   c.fillStyle=grad;c.globalAlpha=(.15+.16*punch)*entry
   c.beginPath();c.moveTo(0,0);c.lineTo(3*r*d,-.12*r);c.lineTo(3*r*d,.31*r);c.fill();c.restore()
  }
  const span=Math.hypot(w,h)*.56,warp=.45*(1-entry)+fly*1.42+.19*punch
  for(const p of dust){
   let a=p.a+.018*t*(1+p.h*.26),z=(p.r+t*(.004+p.s*.008))%1.42,dist=z*span*(.57+entry*.43+fly*1.68),dx=cos(a),dy=sin(a)*.87
   const x=cx+dx*dist,y=cy+dy*dist
   if(x<-20||y<-20||x>w+20||y>h+20)continue
   let size=(.32+p.s**4*1.54)*(.6+z)
   c.globalAlpha=(.44+.36*sin(p.phase+2*t))*(.41+.58*z);c.fillStyle=colors[p.h];c.fillRect(x,y,size,size)
   if(warp>.006){
    c.globalAlpha*=.7;c.lineWidth=size*.7;c.strokeStyle=colors[p.h];c.beginPath();c.moveTo(x,y);c.lineTo(x-dx*dist*warp*.34,y-dy*dist*warp*.34);c.stroke()
   }
   if(p.s>.925)twinkle(x,y,r*(.019+.019*sin(t*2+p.phase)),colors[p.h],.82,t*.06)
  }
  c.globalAlpha=1
  aura(c,cx,cy,1.74*r,'#145dff',glow)
  aura(c,cx,cy,r*1.36,'#37f3ff',.54*entry+.36*punch)
  const spin=smooth((t-.05)/.9),zoom=(.18+.82*spin)*(1+.25*(1-entry)+.035*sin(t*1.8))+fly*1.8
  const trail=clamp(t*3)*(.24+.76*(1-smooth((t-1.7)/1)))
  comet(t,1,trail*.81,zoom);comet(t,0,trail,zoom)
  for(let j=0;j<2;j++){
   const k=(t*.36+j*.5)%1,alpha=(1-k)**2*.52*entry
   c.strokeStyle=j?'#58e9ff':'#8c8fff';c.lineWidth=1.8;c.globalAlpha=alpha
   c.beginPath();c.arc(cx,cy,r*(.98+k*1.26),0,TAU);c.stroke()
  }
  c.globalAlpha=1
  const scale=(.027+1.01*(1-Math.pow(1-smooth((t-.08)/1.01),2.1))+.08*Math.exp(-((t-.83)**2)/.031)-.037*smooth((t-1.13)/.45))*(1+.015*sin(t*2.27)+fly*.35)
  const roll=-.48*(1-spin)+.029*sin(t*1.64),dy=r*.022*sin(t*2)
  if(tex.complete&&tex.naturalWidth){
   const width=r*2.33*scale,height=width*tex.naturalHeight/tex.naturalWidth
   c.save();c.translate(cx,cy+dy);c.rotate(roll)
   c.globalCompositeOperation='source-over';c.globalAlpha=clamp(t*3.4);c.drawImage(tex,-width/2,-height/2,width,height)
   c.globalCompositeOperation='lighter'
   const glint=(t-1.46)%3.1
   const flash=glint>=0?Math.exp(-(glint**2)/.09):punch
   twinkle(width*.407,-height*.037,r*(.042+.27*flash),'#ffb51d',.94,t*.41)
   twinkle(-width*.295,-height*.217,r*.099,'#a4faff',.5+.49*sin(3.2*t),.17)
   twinkle(width*.205,height*.243,r*.081,'#fff78a',.61+.38*cos(t*4.52),.48)
   if(flash>.08){c.save();c.translate(width*.407,-height*.037);c.scale(1,.035);aura(c,0,0,w*.39,'#ffb04e',flash*.68);c.restore()}
   c.restore()
  }
  const by=cy+r*1.195+Math.max(0,(h*.825-(cy+r*1.195))*.49),bw=Math.min(w*.47,h*.322),x=cx-bw*.5
  c.globalCompositeOperation='source-over';c.lineCap='round';c.lineWidth=5
  c.beginPath();c.moveTo(x,by);c.lineTo(x+bw,by);c.strokeStyle='#020c31aa';c.stroke()
  const color=c.createLinearGradient(x,by,x+bw,by);color.addColorStop(0,'#32aaff');color.addColorStop(.58,'#49fff2');color.addColorStop(1,'#ffdf55')
  let head=x+bw*amount
  c.beginPath();c.moveTo(x,by);c.lineTo(head,by);c.strokeStyle=color;c.stroke()
  c.globalCompositeOperation='lighter';twinkle(head,by,9,'#52e5ff',.91)
  note.style.top=(by+14)+'px';note.style.bottom='auto'
  if(out>0){
   const radius=fly*Math.hypot(w,h)*.58
   aura(c,cx,cy,r*2.1,'#54caff',.29*sin(out*Math.PI))
   c.strokeStyle='#cdfcff';c.lineWidth=5;c.beginPath();c.arc(cx,cy,radius,0,TAU);c.stroke()
   const mask='radial-gradient(circle at 50% 45.3%,transparent '+Math.max(0,radius-3)+'px,black '+(radius+1)+'px)'
   el.style.maskImage=mask;el.style.webkitMaskImage=mask
  }else el.style.maskImage=el.style.webkitMaskImage=''
 }

 /* ---------- prawdziwy postep: pobrania fetch i XHR w czasie startu ---------- */
 const loads=[]
 let tracking=false
 const origFetch=window.fetch
 function record(){const rec={loaded:0,total:0,done:false,at:performance.now()};if(tracking)loads.push(rec);return rec}
 function netRatio(){
  // Bajty pobrane / bajty oczekiwane. Bez Content-Length (np. chunked) zakladamy jeszcze 2 MB
  // na kazde trwajace pobranie, a do calosci zawsze 1 MB zapasu na pliki, ktore gra dopiero zamowi.
  let a=0,b=1<<20
  for(const q of loads){
   const loaded=q.total?Math.min(q.loaded,q.total):q.loaded
   if(q.done){const n=Math.max(loaded,q.total&&q.loaded>=q.total?q.total:loaded);a+=n;b+=n}
   else{a+=loaded;b+=q.total||loaded+(2<<20)}
  }
  return loads.length?a/b:0
 }
 function pending(now){return loads.some(q=>!q.done&&now-q.at<4000)}
 if(origFetch)window.fetch=function(input,init){
  const p=origFetch.apply(this,arguments)
  if(!tracking)return p
  const rec=record()
  return p.then(res=>{
   rec.at=performance.now()
   try{
    if(!res.body||res.type==='opaque'||res.status<200||res.status>299||!window.TransformStream){rec.done=true;return res}
    rec.total=+res.headers.get('content-length')||0
    const counted=res.body.pipeThrough(new TransformStream({transform(chunk,ctl){rec.loaded+=chunk.byteLength;rec.at=performance.now();ctl.enqueue(chunk)},flush(){rec.done=true}}))
    const out=new Response(counted,{status:res.status,statusText:res.statusText,headers:res.headers})
    for(const k of ['url','redirected','type'])try{Object.defineProperty(out,k,{value:res[k]})}catch{}
    return out
   }catch{rec.done=true;return res}
  },e=>{rec.done=true;throw e})
 }
 const XHR=window.XMLHttpRequest&&XMLHttpRequest.prototype,origSend=XHR&&XHR.send
 if(origSend)XHR.send=function(){
  if(tracking){
   const rec=record()
   const fin=()=>{rec.done=true}
   this.addEventListener('progress',e=>{rec.loaded=e.loaded;rec.at=performance.now();if(e.lengthComputable)rec.total=e.total})
   this.addEventListener('loadend',fin)
  }
  return origSend.apply(this,arguments)
 }
 function untrack(){tracking=false;loads.length=0}

 /* ---------- wykrywanie gotowosci gry bez zmiany jej kodu ---------- */
 const LOADER=cfg.loader||'#loading,#load,#loader,body.loading,#splash,.loading,.loader'
 const ERR=/nie uda|błąd|error|could not|couldn.t|failed/i
 let watch=0,seen=false,ok=false,hiddenEl=null,domAt=0,loadedAt=0,stableAt=0
 function shown(e){
  if(!e||!e.isConnected||e.hidden)return false
  const cs=getComputedStyle(e)
  if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.5)return false
  const b=e.getBoundingClientRect()
  return b.width>1&&b.height>1
 }
 function hint(e){
  // Gry, ktore pokazuja wlasny procent lub pasek, przekazuja go dalej.
  let best=0
  const m=(e.textContent||'').match(/(\d{1,3}(?:[.,]\d+)?)\s?%/)
  if(m)best=parseFloat(m[1].replace(',','.'))/100
  for(const n of e.querySelectorAll('progress,[style]')){
   if(n.tagName==='PROGRESS'&&n.max){best=Math.max(best,n.value/n.max);continue}
   const s=n.getAttribute('style')||''
   let k=s.match(/(?:^|;)\s*width\s*:\s*([\d.]+)%/)||s.match(/--[\w-]*(?:p|progress|load)[\w-]*\s*:\s*([\d.]+)(%?)/)
   if(k)best=Math.max(best,parseFloat(k[1])/(k[2]===''&&parseFloat(k[1])<=1?1:100))
   k=s.match(/scaleX\(\s*([\d.]+)\s*\)/);if(k)best=Math.max(best,parseFloat(k[1]))
  }
  return clamp(best)
 }
 function check(){
  if(ended||ready||ok)return stopWatch()
  const now=performance.now()
  if(!domAt&&document.readyState!=='loading')domAt=now
  if(!loadedAt&&document.readyState==='complete')loadedAt=now
  progress=Math.max(progress,Math.min(.94,.05+.89*netRatio()))
  const e=document.querySelector(LOADER)
  if(e&&e!==document.body){
   progress=Math.max(progress,Math.min(.94,hint(e)))
   if(seen&&e.isConnected&&ERR.test(e.textContent||'')&&!/[0-9]%/.test(e.textContent||'')){
    // Gra pokazala komunikat bledu w swoim ekranie: odslaniamy go od razu.
    return gone(true)
   }
  }
  let done=false
  if(cfg.ready){
   const q=document.querySelector(cfg.ready)
   done=!!q&&shown(q)
  }else if(shown(e)){seen=true;hiddenEl=e===document.body?null:e}
  else if(seen)done=true
  else if(domAt&&now-domAt>2500&&loadedAt&&!pending(now)&&document.querySelector('canvas')){
   // Brak dawnego ekranu: gotowe po zaladowaniu strony i ciszy w sieci.
   if(!stableAt)stableAt=now;done=now-stableAt>600
  }else stableAt=0
  if(done)gone(false)
 }
 function gone(failed){
  ok=true;stopWatch()
  if(hiddenEl&&hiddenEl.isConnected&&!failed){hiddenEl.setAttribute('data-ew-hidden','');const e=hiddenEl;setTimeout(()=>e.removeAttribute('data-ew-hidden'),2600)}
  if(failed){quick=true;finish();return}
  // Odslona dopiero po pierwszej klatce wyrenderowanej przez gre.
  requestAnimationFrame(()=>requestAnimationFrame(()=>finish()))
 }
 function stopWatch(){clearInterval(watch);watch=0}

 /* ---------- dzwiek: ten sam motyw co w EDEK Miasto ---------- */
 let sound=null
 function muted(){
  try{
   if(/(^|[?&])(mute|muted)=1/.test(location.search))return true
   for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i)
    if(!/mute|sound|audio/i.test(k)||/party\.|profile/i.test(k))continue
    const v=String(localStorage.getItem(k)).toLowerCase()
    if(/mute/i.test(k)&&/^(1|true|on|yes)$/.test(v))return true
    if(!/mute/i.test(k)&&/^(0|false|off|no|muted|mute)$/.test(v))return true
   }
  }catch{}
  return false
 }
 function autoSound(){
  if(muted()||reduced)return
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  let ctx,played=false
  try{ctx=new AC()}catch{return}
  const events=['pointerdown','touchend','keydown','click']
  const off=()=>{for(const ev of events)removeEventListener(ev,tap,true)}
  const close=()=>{try{ctx.close().catch(()=>{})}catch{}}
  const go=()=>{
   if(played||ctx.state!=='running')return
   const at=(performance.now()-start)*.001+offset
   off()
   if(ended||closing>=0){close();return}
   played=true
   // Po odblokowaniu w trakcie animacji gramy od biezacego miejsca, a po kulminacji sam akord koncowy.
   try{chord(ctx,ctx.destination,at>1.3?1.42:Math.max(0,at))}catch{}
   setTimeout(close,3600)
  }
  function tap(){try{ctx.resume().then(go,()=>{})}catch{}}
  sound={stop(){off();if(!played)close()}}
  if(ctx.state==='running')go()
  else{
   for(const ev of events)addEventListener(ev,tap,{capture:true,passive:true})
   try{const p=ctx.resume();p&&p.then(go,()=>{})}catch{}
  }
 }
 // Cztery wznoszace sie nuty z EDEK Miasto. Tylko Web Audio, bez mowy.
 function chord(ctx,out=ctx.destination,elapsed=0){
  const tone=(freq,on,len,amp,end=freq,type='sine')=>{
   if(on<elapsed-.01)return
   const t=ctx.currentTime+Math.max(0,on-elapsed)
   const o=ctx.createOscillator(),g=ctx.createGain()
   o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+Math.min(.032,len*.15));g.gain.exponentialRampToValueAtTime(.0001,t+len)
   o.connect(g).connect(out);o.start(t);o.stop(t+len+.01)
  }
  tone(106,.07,.87,.057,468,'triangle')
  tone(217,.2,.65,.028,900)
  ;[392,523.25,659.25,784].forEach((f,i)=>{
   const at=[.35,.54,.73,.92][i]
   tone(f,at,.84,.105);tone(f*2.002,at,.55,.044);tone(f,at+.225,.58,.021)
  })
  for(let f of [130.81,261.63,523.25,659.25,784,1046.5])tone(f,1.435,1.52,.092)
  tone(2093,1.46,.81,.051);tone(2637,1.527,.58,.024);tone(3136,1.614,.63,.03)
  tone(403,2.104,.62,.05,110,'triangle')
 }

 /* ---------- przebieg ---------- */
 let stillSince=0,lastProgress=0
 function remove(){
  cancelAnimationFrame(raf);clearTimeout(timeout);stopWatch();el.remove();removeEventListener('resize',resize)
  if(!ended&&first){store('ew.start.seen','1');first=false}
  ended=true;untrack();sound&&sound.stop();sound=null
  resolve?.()
 }
 function step(now){
  if(manual||ended)return
  const t=(now-start)*.001+offset,dt=clamp((now-last)*.001);last=now
  if(ready)progress=1
  bar+=(Math.max(progress,.14*(1-Math.exp(-t*1.6)))-bar)*(1-Math.exp(-dt*(quick?14:5.2)))
  if(ready&&closing<0&&t>(reduced||quick?.1:2.05)&&bar>.964)closing=now
  const out=closing<0?0:clamp((now-closing)/(reduced?30:quick?320:510))
  draw(t,out)
  if(out===1)return remove()
  raf=requestAnimationFrame(step)
 }
 function guard(){
  // Awaryjne zdjecie ekranu: brak postepu przez 25 s albo 90 s od startu.
  clearTimeout(timeout)
  timeout=setTimeout(()=>{
   const now=performance.now()
   if(Math.abs(progress-lastProgress)>.002||pending(now)){lastProgress=progress;stillSince=now}
   if(now-stillSince>25000||now-start>90000)return remove()
   guard()
  },1000)
 }
 function lang(){
  let l=new URLSearchParams(location.search).get('lang')
  if(!l)try{l=localStorage.getItem('edek.lang')}catch{}
  return (l||document.documentElement.lang||'pl').slice(0,2).toLowerCase()==='en'?'en':'pl'
 }
 function show(auto=false){
  cancelAnimationFrame(raf);clearTimeout(timeout);stopWatch()
  start=last=stillSince=performance.now();ended=ready=manual=ok=seen=false;closing=-1;progress=.03;bar=0;lastProgress=0;hiddenEl=null;domAt=loadedAt=stableAt=0
  quick=auto&&!!store('ew.start.seen');offset=quick?2.2:0
  if(quick){bar=.2;progress=.25}
  finishPromise=new Promise(r=>resolve=r)
  const pl=lang()!=='en'
  el.setAttribute('aria-label',pl?'Ładowanie EDEK World':'Loading EDEK World')
  note.textContent=pl?'Ładowanie świata…':'Loading world…'
  if(!css.isConnected)(document.head||document.documentElement).appendChild(css)
  document.documentElement.appendChild(el);resize();addEventListener('resize',resize)
  if(auto){
   tracking=true
   if(!('manual' in cfg))watch=setInterval(check,100)
   if(!quick)autoSound()
  }
  step(start);guard()
 }
 function finish(){ready=true;stopWatch();return finishPromise}
 window.EWStart={show:()=>show(false),chord,progress(n){progress=Math.max(progress,clamp(+n||0))},finish,remove,
  replay(){show(false);progress=.92;return this.finish()},get active(){return !ended},
  get state(){return {active:!ended,ready,quick,progress:+progress.toFixed(3),bar:+bar.toFixed(3),requests:loads.length,net:+netRatio().toFixed(3)}}}
 if(location.hostname==='127.0.0.1'&&location.search.includes('film=1'))window.ewFrame=(t,u,p)=>{manual=true;clearTimeout(timeout);cancelAnimationFrame(raf);stopWatch();draw(t,u,p)}
 addEventListener('pageshow',e=>{if(e.persisted&&!ended)remove()})
 show(true)
})()
