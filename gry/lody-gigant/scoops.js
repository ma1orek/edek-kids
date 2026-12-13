(() => {
'use strict'
const $=s=>document.getElementById(s), PI=Math.PI, TAU=2*PI
const {round,floor,min,max,sin,cos,abs,exp,sqrt}=Math
const clip=(x,l=0,h=1)=>max(l,min(h,x)), mix=(a,b,t)=>a+(b-a)*t, smooth=t=>(t=clip(t),t*t*(3-2*t))
function randomFrom(seed){
 return ()=>{let q=seed=(seed+0x6d2b79f5)|0;q=Math.imul(q^(q>>>15),q|1);q^=q+Math.imul(q^(q>>>7),q|61);return ((q^(q>>>14))>>>0)/4294967296}
}
const query=new URLSearchParams(location.search)
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,v){try{localStorage.setItem(key,v)}catch{}}
const lang=[query.get('lang'),read('edek.lang')].find(l=>l==='pl'||l==='en')||(/^pl\b/i.test(navigator.language)?'pl':'en')
const pl=lang==='pl', tr=(a,b)=>pl?a:b
document.documentElement.lang=lang
document.title=tr('Lody Gigant','Mega Scoops')+' | Edek Kids'
const flavors=tr(['Truskawka','Mięta','Wanilia','Czekolada','Jagoda','Mango','Malina ze śmietanką','Guma balonowa','Pistacja'],['Strawberry','Mint','Vanilla','Chocolate','Blueberry','Mango','Raspberry ripple','Bubblegum','Pistachio'])
const pointName=tr('pkt','pts')
const scoopsText=n=>n+' '+(pl?(n===1?'gałka':(n%10>=2&&n%10<=4&&floor(n/10)!==1)?'gałki':'gałek'):n===1?'scoop':'scoops')
const supplied=/^-?\d{1,15}$/.test(query.get('seed')||'')?Number(query.get('seed')):null
const newSeed=()=>supplied??floor(Math.random()*1e9)
const prefix='edek.megaScoops.v2.'
let best=+read(prefix+'score')||0,high=+read(prefix+'height')||0,book=+read(prefix+'tastes')||0
const canvas=$('scene'),ctx=canvas.getContext('2d',{alpha:false})
let W=0,H=0,dpr=1,now=0,mode='menu',paused=false,ready=false,art={},session=null,duel=null,modal='',pointer=null
let usingTouch=navigator.maxTouchPoints>0,buttons=new Set(),shake=0,fx=[],tip='',tipLeft=0,tipHue='',result=null
const inRound=()=>mode==='play'
const blocked=()=>{const sdk=window.EdekWorld;return !!(typeof sdk?.isOpen==='function'?sdk.isOpen():sdk?.isOpen)}
function sdkCall(name,...args){
 try{const response=window.EdekWorld?.[name]?.(...args);response?.catch?.(()=>{});return response}catch{}
}
const palette=['#ff5187','#44e9b5','#ffd444','#55ccff','#a477ff','#fff3de']
const bakery=[[0.4516, 0.7115, 0.0556, 0.4546], [0.464, 0.7125, 0.0627, 0.4462], [0.4752, 0.7103, 0.0651, 0.4375], [0.4855, 0.7044, 0.061, 0.4292], [0.4954, 0.6941, 0.0501, 0.4223], [0.5051, 0.6791, 0.0337, 0.4175], [0.5147, 0.6594, 0.0141, 0.4154], [0.5245, 0.6351, -0.006, 0.4152], [0.5347, 0.6066, -0.0241, 0.4159], [0.5456, 0.5744, -0.0382, 0.4156], [0.557, 0.5391, -0.0468, 0.4129], [0.5685, 0.5013, -0.0498, 0.4072], [0.5788, 0.4616, -0.0482, 0.3988], [0.5864, 0.4206, -0.0439, 0.3896], [0.5896, 0.379, -0.0382, 0.3817], [0.5862, 0.3374, -0.0315, 0.3767], [0.5745, 0.2968, -0.0241, 0.375], [0.5517, 0.2665, -0.0183, 0.3756], [0.525, 0.2401, -0.0139, 0.3775], [0.4948, 0.218, -0.0122, 0.3796], [0.4615, 0.1994, -0.0144, 0.3812], [0.4256, 0.1833, -0.0206, 0.3822], [0.3874, 0.1685, -0.0304, 0.3824], [0.3467, 0.1547, -0.0431, 0.3821], [0.586, 0.3051, -0.03, 0.3838], [0.5827, 0.3011, -0.0392, 0.3808], [0.5779, 0.2972, -0.046, 0.378], [0.5719, 0.2937, -0.0501, 0.3762], [0.5653, 0.291, -0.0521, 0.376], [0.5591, 0.2893, -0.053, 0.3778], [0.554, 0.2889, -0.0538, 0.3814], [0.5508, 0.2896, -0.0552, 0.386], [0.5579, 0.3113, -0.0325, 0.4], [0.561, 0.3272, -0.0369, 0.4153], [0.5667, 0.3431, -0.0416, 0.4295], [0.5747, 0.359, -0.0451, 0.4426]]
let rig=null
const wideScene=()=>W/H>=1.12
const ease=t=>1-(1-clip(t))**3
const livery=['#ff447b','#74eecf','#ffd469','#ba6944','#c192fb','#ffa728','#ff7488','#49cafa','#acdf53']


// The server seed determines the serving sequence, landing lanes, gusts and tempo.
// The coordinate system is independent of the canvas and the aspect ratio.
const STEP=1/120, MAX=24, RISE=.707, LIMIT=1.48
const stops=tr(['Latarnia','Dachy','Chmury','Gwiazdy'],['Lighthouse','Rooftops','Clouds','Stars'])
const storey=n=>min(3,floor(n/6))
const clipSide=n=>clip(n,-LIMIT,LIMIT)
function course(seed){
 const r=randomFrom(seed),order=[0,1,2],deck=[3,4,5,6,7,8]
 for(let i=deck.length-1;i>0;i--){let j=floor(r()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 let prev=-1,pos=0
 return Array.from({length:MAX},(_,i)=>{
   if(i>=3&&i%2===1&&deck.length)order.push(deck.pop())
   const options=order.filter(x=>x!==prev)
   prev=i<3?i:i<=13&&i%2===1?order[order.length-1]:options[floor(options.length*r())]
   const stage=storey(i),sign=(pos>0?-1:1)
   pos=i===0?0:sign*(.39+r()*(.32+.14*stage))
   if(i>=5&&r()<.28)pos=sign*(r()-.53)*.76
   return {id:prev,pos,gust:i<3?0:(r()<.5?-1:1)*(.114+stage*.078+.06*r()),
    phase:r()*TAU,prize:i%4===3,style:floor(r()*5000),speed:1.75+stage*.48+r()*.42}
 })
}
function makeSession(seed){
 return {seed,deck:course(seed),list:[],base:0,target:0,vel:0,lean:0,stress:0,step:'load',age:.11,time:0,score:0,perfect:0,combo:0,
  shield:false,save:0,fly:null,cam:0,bob:0,cheer:0,caught:new Set(),unlocks:[],totalBonus:0,reason:'',loose:[],loss:0,
  chances:3,misses:0,fast:0,done:0,turn:0,big:0,pulse:0,grace:0,hat:0,flight:0,from:null,swipe:0}
}
const topOf=s=>s.list.at(-1)?.x??s.base
const item=s=>s.deck[min(MAX-1,s.list.length)]
const wind=s=>item(s).gust*(.84+.16*sin(s.turn*2.7+item(s).phase))
const lane=s=>clip(item(s).pos+wind(s)+(s.list.length>3?.109*sin(s.turn*item(s).speed+item(s).phase):0),-1.24,1.24)
const landing=s=>s.fly?s.fly.x:lane(s)
const holdTime=s=>s.list.length===0?1.38:.97-.116*storey(s.list.length)
const scoopTime=s=>.67-.058*storey(s.list.length)
function inRange(s){return s.list.length===0?.73:s.list.length<5?.58:.494}
function shift(s,step){s.step=step;s.age=0}
function drop(hurry=true){
 const s=session
 if(!inRound()||paused||blocked()||s.step!=='aim'||modal)return
 s.fly={...item(s),x:lane(s),wind:wind(s),dur:(.86-.089*storey(s.list.length))*(hurry?.85:1),fast:hurry}
 s.from=null
 shift(s,'cast')
 tone('whisk')
}
function spill(s,error){
 s.misses++;s.chances--;s.combo=0;s.hat=1.8;s.cheer=0;s.stress=0
 s.loose=[{...s.fly,y:0,vx:Math.sign(error||1)*1.13,vy:-2.34,spin:error>0?5:-5,rot:0}]
 if(!s.chances){finishRound(s,'miss',error);return}
 shift(s,'oops')
 message(tr('Jeszcze raz!','Try again!'),'#ffdfb6')
 spark(s.fly.x,0,14);tone('slip');shake=.69;say('wow')
}
function land(s){
 const n=s.list.length, x0=topOf(s),fly=s.fly
 let error=fly.x-x0,d=abs(error),rescued=false
 if(d>inRange(s)){
   if(s.shield){
    s.shield=false;s.combo=0;s.save=.8;rescued=true
    tone('shield');spark(x0,0,25,'#bdfbff');error=0;d=.27
   }else{return spill(s,error)}
 }
 const exact=d<.172,good=d<.333
 s.combo=exact?s.combo+1:0
 if(exact){s.perfect++;s.cheer=.57;s.stress*=.38}
 if(s.combo>0&&s.combo%3===0){s.shield=true;s.save=.9;tone('shield')}
 let bonus=(exact?45+min(s.combo-1,4)*10:good?20:0)+(fly.prize?50:0)
 if(fly.fast&&!rescued){bonus+=25;s.fast++}
 if((n+1)%6===0){
   s.done++;s.big=1.43;bonus+=100;s.cheer=1.17
   tone('prize');spark(0,0,35)
 }
 s.totalBonus+=bonus;s.score+=100+bonus
 const obj={id:fly.id,style:fly.style,prize:fly.prize,x:x0+clip(error*.73,-.37,.37),v:error*1.73,offset:exact?0:error*.52,age:0}
 s.list.push(obj);s.caught.add(obj.id)
 const fresh=!(book&1<<obj.id)
 if(fresh){book|=1<<obj.id;save(prefix+'tastes',book);s.unlocks.push(obj.id)}
 let msg=exact?(s.combo===1?tr('W punkt!','Perfect!'):tr('Seria ×','Streak ×')+s.combo):good?tr('Brawo!','Nice!'):tr('Uff!','Phew!')
 if(fly.prize)msg=tr('Złota gałka!','Golden scoop!')
 if(s.save>0)msg=rescued?tr('Uratowane!','Saved!'):tr('Tarcza!','Shield!')
 if(s.big>0)msg=stops[s.done-1]+'!'
 message(msg+'  +'+(100+bonus),exact||fly.prize||s.big?'#ffe562':'#fff')
 s.bob=1;shake=exact?.15:.31
 spark(obj.x,0,exact?27:13)
 tone(exact?'perfect':'land',s.combo)
 if(n===0)say('hop')
 else if((n===5||n===17)&&exact)say('wow')
 s.fly=null;s.turn=0
 if(n+1===MAX){finishRound(s,'win');return}
 shift(s,s.big>0?'level':'load')
}
function physics(s,dt){
 s.age+=dt;s.time+=dt;s.turn+=dt
 for(const k of ['cheer','save','big','hat','grace','pulse'])s[k]=max(0,s[k]-dt)
 s.bob*=exp(-5*dt)
 const n=s.list.length
 s.cam=mix(s.cam,n,1-exp(-6.3*dt))
 for(let p of s.loose){
   p.vy+=dt*14;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.spin*dt
 }
 if(s.step==='end'){
   if(s.age>(s.reason==='win'?3.02:2.22))results(s)
   return
 }
 const move=Number(buttons.has('right'))-Number(buttons.has('left'))
 if(move)s.target=clipSide(s.target+3.45*move*dt)
 const last=s.vel
 s.vel+=((s.target-s.base)*242-s.vel*27)*dt
 s.vel=clip(s.vel,-5.7,5.7)
 const accel=(s.vel-last)/dt
 s.base+=s.vel*dt
 const w=wind(s)
 let axis=s.base, weighted=0
 for(let j=0;j<n;j++){
   let p=s.list[j],f=(j+1)/n
   p.age+=dt
   p.offset*=exp(-.108*dt)
   axis+=p.offset
   axis=mix(axis,s.base,.035)
   const below=j?s.list[j-1].x:s.base
   const aim=axis+w*(.38+.53*f)*min(1,n/8)+sin(2.35*s.time-.22*j)*.082*f*min(1,n/5)
   const stiffness=235-95*f*min(1,n/10)
   p.v+=(stiffness*(aim-p.x)+46*(below+p.offset-p.x)-(21-8*f)*p.v-.12*f*accel)*dt
   p.x=clip(p.x+p.v*dt,below-.32,below+.32)
   weighted+=(p.x-s.base)*(1+f)
 }
 s.lean=n?weighted/(1.5*n):0
 const risk=max(abs(s.lean)*1.41,abs(topOf(s)-s.base))
 s.stress=clip(s.stress+dt*(risk>.76&&!s.grace?(risk-.72)*2+.34:-.97))
 if(s.stress>=1&&s.step!=='fall'){
   if(s.shield){s.shield=false;s.stress=0;s.grace=.55;s.list.forEach(p=>p.offset=0);message(tr('Uratowane!','Saved!'),'#79ffed');tone('shield')}
   else{finishRound(s,'tip',s.lean);return}
 }
 switch(s.step){
 case 'oops':
  if(s.age>.63){s.loose=[];s.fly=null;s.turn=0;shift(s,'load')}
  break
 case 'level':if(s.age>1.17){s.turn=0;shift(s,'load')}break
 case 'load':if(s.age>=scoopTime(s))shift(s,'aim');break
 case 'aim':if(s.age>=holdTime(s))drop(false);break
 case 'cast':if(s.age>=.168){shift(s,'fall');tone('drop')}break
 case 'fall':if(s.age>=s.fly.dur)land(s);break
 }
}
function serve(){
 const s=session
 if(!inRound()||paused||modal||blocked()||s.list.length<3||s.step==='end')return
 finishRound(s,'served')
}
function finishRound(s,reason,direction=0){
 if(s.step==='end')return
 s.reason=reason
 const n=s.list.length
 const safe=reason==='win'||reason==='served'
 if(safe){let bonus=reason==='win'?600:15*n;s.score+=bonus;s.totalBonus+=bonus}
 s.score=max(1,s.score)
 s.record=s.score>best;s.tall=n>high
 best=max(best,s.score);high=max(high,n)
 save(prefix+'score',best);save(prefix+'height',high)
 clearInputs();s.loose=[]
 shift(s,'end')
 s.cheer=safe?2.45:0
 s.loss=safe?0:1
 if(safe){
   message(reason==='win'?tr('Aż do gwiazd!','To the stars!'):tr('Podano!','Served!'),'#fff97c')
   spark(topOf(s),0,58)
   if(s.record)say(pl?'record':'wow')
   tone('win')
 }else{
   const r=randomFrom(s.seed+n)
   s.loose=s.list.map((p,j)=>({...p,y:(n-j)*RISE,rot:0,vx:(r()-.47)*4+Math.sign(direction)*j/n*2,vy:-2-r()*2,spin:r()*10-5}))
   if(s.fly)s.loose.push({...s.fly,y:0,rot:0,vy:-2.7,vx:Math.sign(direction)*1.8,spin:6})
   message(reason==='quit'?tr('Gotowe!','Done!'):tr('Lawina!','Avalanche!'),'#fff1c1')
   shake=1;tone('oops');say('wow')
   spark(topOf(s),0,39)
 }
}


// Background and light effects. The environment is kept separate from interaction coordinates.
let g=ctx, layers={}
const path=(d,c,s,w)=>{const shape=new Path2D(d);if(c){g.fillStyle=c;g.fill(shape)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(shape)}}
function grad(x,y,X,Y,...colors){
 const z=g.createLinearGradient(x,y,X,Y)
 colors.forEach((s,i)=>z.addColorStop(i/(colors.length-1),s));return z
}
const fill=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
function rect(c,x,y,w,h,r=0,s,l=1){
 g.beginPath()
 if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)
 if(c){g.fillStyle=c;g.fill()}
 if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}
}
function oval(c,x,y,a,b=a,rot=0){
 if(a<=0||b<=0)return
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);g.fill()
}
function line(c,w,x,y,X,Y){
 g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
}
function local(x,y,scale,ang=0){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(scale,scale)
}
function cache(w,h,draw){
 const prev=g,c=document.createElement('canvas');c.width=round(w);c.height=round(h)
 g=c.getContext('2d');g.lineCap='round';g.lineJoin='round'
 draw();g=prev;return c
}
function star(x,y,r,c,a=0){
 local(x,y,r,a)
 path('M0 -1Q.08 -.08 .8 0Q.08 .08 0 1Q-.08 .08 -.8 0Q-.08 -.08 0 -1',c)
 g.restore()
}
function glow(x,y,w,h,alpha=1){
 g.save();g.globalAlpha*=alpha;g.globalCompositeOperation='lighter'
 g.drawImage(layers.glow,x-w,y-h,2*w,2*h);g.restore()
}
function bakeLight(){
 layers.lemons=[1.55,4.76].map(blur=>cache(512,512,()=>{
   if('filter' in g)g.filter='blur('+blur+'px)'
   g.drawImage(art.lemons,0,0,512,512)
 }))
 layers.glow=cache(192,192,()=>{
   const r=g.createRadialGradient(96,96,0,96,96,96)
   ;['#fff5b4','#ffc78e9c','#ff856532','#ff61350b','#ff400000'].forEach((a,i)=>r.addColorStop([0,.14,.4,.7,1][i],a))
   fill(r,0,0,192,192)
 })
 // Downsample only the distant plane for an optical separation from the near geometry.
 for(const k of ['port','sky']){
  layers[k]=cache(1440,810,()=>{
   if('filter' in g)g.filter='blur(1.55px)'
   g.drawImage(art[k],-5,-4,1450,818)
  })
 }
}
function gull(x,y,r,a){
 local(x,y,r,cos(a*.25)*.21)
 for(let side of [-1,1]){
   g.save();g.scale(side,1)
   let h=-3+sin(a)*6
   path('M-1 0Q5 '+h+' 13 '+(h+1)+' Q6 '+h+' 0 1.7Z','#f9f9ff')
   g.restore()
 }
 g.restore()
}
function background(level,menu=false,poster=false){
 const wide=wideScene(),lift=smooth(level/13),high=smooth((level-5)/7),night=smooth((level-12)/11)
 const z=1.038+.014*cos(now*.311)+.026*(1-lift)
 const w=max(W,H*16/9)*z,h=w*.5625
 const offset=(W-w)*(wide?.5:.787+.022*cos(.21*now))+min(12,W*.014)*sin(now*.201)-H*vista.x*.135
 const offY=(H-h)*.56+sin(now*.48)*3-H*vista.y*.146
 const px=W*.133,py=H*(.07+.45*lift)
 fill(grad(0,0,0,H,'#339cff','#8dddff','#90e8ff'),0,0,W,H)
 if(high<1){
  g.drawImage(layers.port,offset,offY+H*lift*.425,w,h)
  if(lift>.002){
   const b=offY+H*lift*.425
   fill(grad(0,b-10,0,b+H*.28,'#369bf9','#429eff00'),0,0,W,max(0,b+H*.28))
  }
 }
 if(high>0){
   g.save();g.globalAlpha=high
   const dh=max(H*1.16,W*9/16)*1.03,dw=dh*16/9
   g.drawImage(layers.sky,(W-dw)*(wide?.45+.11*sin(.112*now):.078+.029*sin(.11*now)),(H-dh)*(1-night),dw,dh)
   g.restore()
 }
 festival(level,menu,(offY+H*lift*.425+h*.56)/H,poster)
 if(!menu){
   fill(grad(0,0,0,H,'#0813311a','#20143e09','#1e094610','#180c3352'),0,0,W,H)
 }
 bunting(menu,level)
 const rand=randomFrom(901)
 if(high<1){
   g.save()
   g.globalAlpha=1-high
   const waveY=offY+H*lift*.425+h*.56
   for(let j=0;j<68;j++){
    const x=offset+(.27+.5*rand())*w,y=waveY+rand()*.31*h,r=powSpark(j)
    if(y>H||x<0||x>W)continue
    glow(x,y,r*19,r*3.1,r*.48)
    if(r>.76)star(x,y,(r-.76)*29,'#fffada')
   }
   for(let j=0;j<6;j++){
     let x=(now*(13+j*.65)+W*.45-j*33)%(W*1.2)-W*.1,y=(.19+.44*lift+.04*cos(j+now*.48))*H
     gull(x,y,(.38+rand()*.51)*min(W/600,H/650),now*5+j*.7)
   }
   glow(px,py,H*.46,H*.37,.55)
   g.restore()
 }
 if(high>0){
   g.save();g.globalAlpha=high
   for(let j=0;j<34;j++){
     const x=rand()*W,y=rand()*H,r=powSpark(j)
     star(x,y,1+r*(2+5*rand()),'#fff7cf',now*.24+j)
   }
   for(let j=0;j<4;j++){
    const k=(now*.32+j*.307)%1
    if(k<.48){
     const x=W*(.93-k*1.1-.14*j),y=H*(.015+k*.52)
     const tail=grad(x,y,x+W*.15,y-H*.085,'#fffad9','#ffd0df00')
     line(tail,1.8,x,y,x+W*.15,y-H*.085);glow(x,y,21,21)
    }
   }
   g.restore()
 }
 for(let i=0;i<18;i++){
  const r=rand(),x=((rand()+now*.008)*(W+50))%(W+50)-25,y=(H+50)*(1-((rand()+now*(.015+.009*r))%1))-20
  oval('rgba(255,244,193,'+(.085+.17*powSpark(i))+')',x,y,r*4+1)
 }
}
function powSpark(i){return (.5+.5*cos(i*67+now*(2+.1*(i%9))))**5}
function menuVignette(){
 if(wideScene()){
  fill(grad(0,H*.53,W*.61,H*.45,'#2a085553','#331b6c23','#231b4000'),0,0,W,H)
 }else fill(grad(0,0,0,H,'#12084357','#070d3400','#0d0c2933','#0d0c3992'),0,0,W,H)
}


// The camera looks along +Z. One unit of world distance spans the height at z = 1.
const vista={x:0,y:0,a:0,b:0,last:0,next:0,img:null}
function trackVista(dt){
 const mobile=!wideScene()
 const desire=mode==='menu'?vista.a:(session?.base||0)*.62
 const speed=1-exp(-4.3*dt)
 vista.x=mix(vista.x,desire*(mobile?.032:.063)+.023*sin(now*.39),speed)
 vista.y=mix(vista.y,(mode==='menu'?vista.b*.03:0)+.009*cos(now*.57),speed)
}
canvas.addEventListener('pointermove',e=>{
 if(mode==='menu'&&!blocked()&&!modal&&e.pointerType!=='touch'){
  vista.a=clip(e.clientX/W*2-1,-1,1);vista.b=clip(e.clientY/H*2-1,-1,1)
 }
})
canvas.addEventListener('pointerleave',()=>{vista.a=0;vista.b=0})
function project(x,y,z,offset=0){
 const k=H/z
 return [W*.5+(x-vista.x)*k,H*.5+(y-vista.y+offset)*k,k]
}
function pierArt(level){
 if(!rig)return art.harbour
 if(vista.next<=now||level<5&&vista.last>7||!vista.img||level>8&&vista.last<=8||level<11&&vista.last>=11){
   try{vista.img=rig.horizon(now,level);vista.last=level;vista.next=now+.058}catch{vista.img=null}
 }
 return vista.img||art.harbour
}
function festival(level,menu,water,poster){
 const sheet=pierArt(level),tile=sheet.width/2
 const aspect=W/H,portrait=!wideScene(),wide=!portrait
 const high=smooth((level-6)/6),night=smooth((level-11)/7)
 const scale=clip(aspect*1.1,.67,1)
 function prop(i,x,y,z,size,angle,alpha=1,raise=0,reflect=false){
   const [px,py,m]=project((x-.5)*aspect*z,(y-.5)*z,z,raise)
   const d=size*m*scale
   if(alpha<=.005||px+d<0||py+d<0||px-d>W||py-d>H)return
   const u=(i%2)*tile,v=floor(i/2)*tile
   if(i===3)glow(px,py,d,d*.82,.42*alpha)
   if(reflect){
     const surface=py+.428*d
     g.save()
     g.globalAlpha=alpha
     for(let j=0;j<20;j++){
       const q=j/20
       g.globalAlpha=alpha*(1-q)*.34
       const offset=sin(.91*j+now*4)*d*(.008+.06*q)
       g.drawImage(sheet,u,v+tile*(.934-q*.94),tile,tile*.043,px-d*.5+offset,surface+q*d*.62,d,d*.0316)
     }
     g.globalAlpha=alpha*.57
     oval('#457996',px,surface,d*.417,.022*d)
     for(let k=0;k<30;k++){
       const f=(now*.63+k*.237)%1
       const side=k%2?-1:1,yy=surface+d*side*(.04+f*.115)
       const xx=px+d*(.29-f*1.51)
       g.globalAlpha=alpha*(1-f)*.61
       oval('#f5fffe',xx,yy,.078*d,.007*d)
     }
     g.restore()
   }
   local(px,py,1,angle);g.globalAlpha*=alpha
   g.drawImage(sheet,u,v,tile,tile,-d*.5,-d*.5,d,d);g.restore()
 }
 // The distant balloons lead the player from the lighthouse up into the cloud bank.
 if(level<19){
  const sway=.019*sin(now*.56)
  const zone=1-smooth((level-13)/6)
  const rise=.026*level
  prop(1,menu?(wide?.72:.935):wide?.409:.762,(menu?wide?.464:.219:.135)+sway+.015*cos(now*.31),4.6,.47,.093*cos(now*.65),.74*zone,rise*.14)
  prop(0,poster?.419:menu?(wide?.697:.416):wide?.877:.883,(poster?.323:menu?wide?.252:.388:portrait?.303:.262)+sway,2.1+.19*sin(now*.31),menu?(wide?.362:.238):portrait?.357:.393,.076*sin(now*.83),(menu?.99:.83)*zone,rise)
  if(!menu)prop(1,portrait?.18:.088,.31+.015*sin(now*.39),2.52,.411,.06*sin(now*.7),high*zone,.462)
 }
 if(level<11&&!poster){
   const t=(now*.017+(menu?.46:portrait?.133:.38))%1
   const f=.17+.83*sin(t*PI)**.46
   const x=portrait?(menu?.13+t*.31:.084+t*.46):(.308+.41*t)
   const z=2.15+.7*cos(t*PI)
   const size=portrait?(menu?.349:.486):.442
   const h=size/z*scale
   prop(2,x,water+((menu&&portrait?.176:.205)-.427*h)+.003*cos(now*3.1),z,size,.025*cos(now*2),f*(1-high),0,true)
 }
 if(level>8){
  const t=smooth((level-9)/10)
  const z=2.64-.85*t
  const x=portrait?.22:.884
  prop(3,x+.017*sin(now*.28),.231+.033*cos(now*.32)+.23*t,z,.664,.061*cos(now*.31),t*.93)
  if(night>0){
    for(let i=0;i<11;i++){
      const y=H*(.07+.006*i+.035*cos(now*.44+i*.18))
      const x=W*(.06+i*.094)
      const a=powSpark(i+25)
      glow(x,y,34+a*25,22+a*21,.3*night*a)
    }
  }
 }
}
function cut(points,c){
 g.beginPath()
 for(const p of points)g.lineTo(p[0],p[1])
 g.closePath();g.fillStyle=c;g.fill()
}
function bunting(menu,level){
 // Each pennant hangs from a catenary. The free tip's motion is out of phase with its base.
 const portrait=!wideScene(),t=now
 const vertical=menu?0:smooth(level/5)
 if(vertical>.99)return
 const size=portrait?.76:1,aspect=W/H
 const extent=portrait?.385:.363,drop=portrait?.046:.097
 const colors=['#ff4169','#fff1c8','#25dac2','#ffe03c','#ff6266','#6fd4ff']
 const booth=menu?.14:0
 for(const side of [-1,1]){
  const n=portrait?6:11,off=side<0?.12:.64
  function mount(u,below=0){
    const c=u+off*.041
    const z=.81+c*.87
    const x=(.5-u*extent)*aspect*side
    const y=-.58+drop*2.2*(1-c*c)+.013*sin(t*1.7+c*6*side)+(portrait?.038:0)-.044*(1-booth)-vertical*.243
    return project(x*z,y*z+below,z)
  }
  g.save()
  g.globalAlpha=(menu?1:.8)*(1-vertical)
  const cord=[]
  for(let i=0;i<=24;i++)cord.push(mount((i-3)/20))
  g.lineWidth=2;g.strokeStyle='#583769'
  g.beginPath();for(const p of cord)g.lineTo(p[0],p[1]);g.stroke()
  g.strokeStyle='#ffcb6e';g.lineWidth=.85;g.stroke()
  for(let i=n-1;i>=-2;i--){
   const u=i/n
   const [x,y,k]=mount(u)
   let wave=3.0*t+u*6+side*.82,flap=.45+.45*sin(wave)
   const a=mount(u-.345/n),b=mount(u+.345/n)
   const d=.089*size
   const z=.81+(u+off*.041)*.87
   const lean=cos(wave)*.36
   const tip=project((.5-u*extent)*side*aspect*z+lean*d,(y/H-.5)*z+vista.y+d*(1-.24*flap),z+.066*flap)
   const mid=mount(u,d*.31)
   const c=colors[(i+7+side)%colors.length]
   const stripe=grad(a[0],a[1],b[0]+1,b[1]+1,c,'#fff6',c)
   cut([a,b,tip],c)
   cut([a,mid,tip],side>0?'#700b3d22':'#fff3')
   cut([a,b,mid],stripe)
   line('#fff5',max(1,k*.002),a[0],a[1],b[0],b[1])
   const [xx,yy,r]=mount(u+.5/n)
   const rad=r*.009*size
   oval('#956240',xx,yy+rad*.42,rad*.86,rad)
   const warm=1.1+.65*cos(2*t+i*1.5)
   glow(xx,yy+rad*1.6,rad*6,rad*6,.68*warm)
   oval('#fff1a7',xx,yy+rad*1.6,rad,1.26*rad)
   oval('#fff',xx-rad*.19,yy+rad*1.29,rad*.46,rad*.58)
  }
  g.restore()
 }
}



function terrace(menu=false){
 const wide=wideScene(),lift=menu?0:smooth(session.cam/4.15)
 if(lift>=1)return
 for(let side of [-1,1]){
  const near=side<0
  const d=min(H*(near?.476:.401),W*(near?.432:.36))*(menu?1:.91)
  const x=(near?0:W)+d*side*(near?.101:.23)-H*vista.x*(near?.56:.41)
  const y=H+d*(lift+(near?.13:.084))-H*.38*vista.y
  g.save()
  g.translate(x,y)
  g.scale(-side,1)
  g.rotate(.028*sin(now*1.3+side)+(near?.009:.093))
  g.drawImage(layers.lemons[near?0:1],0,-d,d,d)
  g.restore()
 }
}


function makeLayers(){
 bakeLight()
 layers.scoops=flavors.map((_,i)=>cache(420,420,()=>{
   g.drawImage(art.ice,418*(i%3)+4,418*floor(i/3)+3,410,410,0,0,420,420)
 }))
 layers.cart=cache(1380,460,()=>{
  g.drawImage(art.cart,0,0,1380,460)
  g.drawImage(art.logo,565,214,248,124)
 })
 layers.tubs=layers.scoops.map(im=>cache(380,178,()=>{
   g.scale(1.48,1.48);g.translate(-570,28)
   g.beginPath();g.moveTo(587,72)
   g.bezierCurveTo(601,85,791,87,813,72)
   g.lineTo(813,-27);g.lineTo(587,-27);g.closePath();g.clip()
   for(const [x,y,d,rot] of [[640,82,135,.54],[760,83,135,-.29],[701,71,166,.14]]){
    local(x,y,d/420,rot)
    g.drawImage(im,-210,-210);g.restore()
   }
 }))
 layers.cone=cache(560,1140,()=>g.drawImage(art.fruit,9,54,560,1140,0,0,560,1140))
 layers.fruit=[[590,103,333,435],[967,92,278,446],[645,582,117,612],[847,660,396,406]].map(([x,y,w,h])=>cache(w,h,()=>g.drawImage(art.fruit,x,y,w,h,0,0,w,h)))
 layers.star=cache(126,126,()=>{
  g.translate(63,63)
  const shape='M-6 -50Q0 -62 6 -50L20 -23L50 -19Q62 -16 54 -6L31 16L36 45Q39 59 26 52L0 39L-26 52Q-39 59 -36 45L-31 16L-54 -6Q-62 -16 -50 -19L-20 -23Z'
  path(shape,grad(0,-50,0,49,'#fff78f','#ffd107','#ef761b'),'#aa3b0a',5)
  g.scale(.87,.87);path(shape,grad(-51,-43,27,42,'#fff9c1','#ffde2e','#ffad0a'),'#ffeb53',6)
  path('M-16 -23L-6 -47Q-1 -54 1 -47L-5 -23L-13 -15L-42 -12Z','#fffbe0')
 })
}
function garnish(i,x,y,size,rot=0){
 const img=layers.fruit[i],k=size/max(img.width,img.height)
 local(x,y,k,rot);g.drawImage(img,-img.width/2,-img.height/2);g.restore()
}
function badge(x,y,w,rot=0){
 local(x,y,w/126,rot)
 g.drawImage(layers.star,-63,-63);g.restore()
}
function cherry(x,y,r){garnish(1,x,y-r*.87,3.8*r,-.27)}
function drawCone(x,y,d,b){
 local(x,y,d/560,b)
 g.drawImage(layers.cone,-280,-98)
 g.restore()
}
function drawScoop(id,x,y,d,a=0,bounce=0,prize=false){
 if(d<1)return
 if(prize){
  glow(x,y,d*.77,d*.77,.8)
  for(let i=0;i<5;i++)star(x+d*.52*cos(i*TAU/5+now),y+d*.46*sin(i*TAU/5+now),.073*d,'#fff4a8',now)
 }
 local(x,y,d/420,a)
 g.scale(1+bounce,1-bounce)
 g.drawImage(layers.scoops[id],-210,-207)
 if(prize)badge(108,-67,124,-.18)
 g.restore()
}
function contact(x,y,d,opacity=.56){
 g.save();g.translate(x,y);g.scale(d,d*.41)
 const shade=g.createRadialGradient(0,0,.03,0,0,.49)
 shade.addColorStop(0,'rgba(49,4,36,'+opacity+')');shade.addColorStop(1,'#340b2200')
 fill(shade,-.5,-.5,1,1);g.restore()
}
function fallbackRig(o){
 let f=round(o.lift*16)
 if(o.whip>.1)f=round(16+7*o.whip)
 else if(o.duck>.14)f=round(31+4*o.duck)
 else if(o.wave>.1&&o.lift>.76)f=round(23+8*o.wave)
 const [bx,by,hx,hy]=bakery[f]
 return {image:art.chef,f,bx,by,hx,hy}
}
function drawChef(x,y,k,o){
 const cfg={t:now,look:0,duck:0,whip:0,wave:0,reach:0,...o,size:clip((o.ball||inRound()?view(session).hero:k)*dpr,208,1090)}
 let model
 try{model=rig?.draw(cfg)}catch{rig=null}
 if(!model)model=fallbackRig(cfg)
 const {image,f,bx,by,hx,hy}=model
 // The character origin follows the jet pods. Screen space offsets below result from projecting its bones.
 const Y=y+k*.011*sin(now*3.13)
 const X=x+k*.013*sin(now*1.78)
 const cy=Y+.642*k, sx=X+.066*k, cw=k*1.263
 for(let s of [-1,1]){
  const xx=sx+s*cw*.304,yy=cy+cw*.296
  g.save();g.globalCompositeOperation='lighter'
  local(xx,yy,cw)
  const jet=grad(0,0,0,.185,'#1affff9c','#00afff51','#19aaff00')
  path('M-.057 0L-.022 .17L.02 .17L.057 0Z',jet)
  oval('#7fffff9e',0,.015,.033,.071+.018*sin(19*now+s))
  g.restore();g.restore()
 }
 g.save()
 g.beginPath();g.rect(X-.7*k,Y,1.71*k,k*.758);g.clip()
 if(f===undefined)g.drawImage(image,X-.615*k,Y,k*1.555,k*.985)
 else g.drawImage(image,f%6*520,floor(f/6)*330,520,330,X-.615*k,Y,k*1.555,k*.985)
 g.restore()
 const tip={x:X+k*bx,y:Y+k*by,headX:X+k*hx,headY:Y+k*hy}
 const size=.263*k*(o.fill??1)
 if(o.ball&&by>.569&&size>0)drawScoop(o.ball.id,tip.x,tip.y-.282*size,size,-.14,0,o.ball.prize)
 g.drawImage(layers.cart,sx-cw*.5,cy,cw,cw/3)
 if(o.flavour!==undefined&&o.flavour!==2){
   const ratio=cw/900
   g.drawImage(layers.tubs[o.flavour],sx+120*ratio,cy-28*ratio,380/1.48*ratio,178/1.48*ratio)
 }
 if(o.servePhase==='load'&&o.lift>.08&&o.lift<.94){
   const q=o.lift
   for(let j=0;j<7;j++){
    const dx=(j-3)*k*.056*q
    const px=sx+.28*cw+dx,py=cy+k*(.025-(.16+sin(j*3.13)*.053)*sin(q*PI))
    if(j%2)sprinkle(px,py,k*.011,palette[j%6],j+q*7)
    else star(px,py,k*.023*(1-q*q),'#fffced',j+q)
   }
 }
 for(let s of [-1,1])glow(sx+s*cw*.304,cy+cw*.301,.069*cw,.029*cw,.7)
 if(o.ball&&by<=.569&&size>0){
   contact(tip.x,tip.y,size,.37)
   drawScoop(o.ball.id,tip.x,tip.y-.314*size,size,-.14,0,o.ball.prize)
 }
 if(o.hat>0){
  const u=o.hat
  const yy=tip.headY-k*(.20-.025*sin(now*6))-(1-u)*k*.36
  drawScoop(o.hatID||0,tip.headX-k*.042,yy,k*.36*u,.26,.055*sin(u*6),false)
  cherry(tip.headX,yy-k*.157,k*.049*u)
 }
 return tip
}
function sprinkle(x,y,w,c,a){
 local(x,y,w,a)
 rect('#3d183546',-.4,-1.7,1,3.5,.5)
 rect(c,-.5,-1.9,1,3.4,.5)
 rect('#fff9',-.28,-1.5,.24,1.23,.12)
 g.restore()
}


function titleScene(cover=false){
 const wide=wideScene(), t=cover?1.32:now
 const k=cover?H*1.063:wide?min(H*.891,W*.560):min(W*.767,H*.402)
 const X=cover?W*.282:wide?W*.553:W*.24
 const Y=cover?-H*.026:wide?H*.106:H*.488-k*.49
 const cx=cover?W*.845:wide?W*.882:W*.837,cy=cover?H*.739:wide?H*.844:Y+k*.69
 const d=cover?H*.326:wide?k*.279:min(k*.296,H*.093)
 const bob=sin(2.62*t)
 const w=powSpark(0)
 const swing=cover?.75:.46+.46*sin(t*3.71)
 const tip=drawChef(X,Y,k,{lift:cover?.933:.955+.031*sin(2.62*t),wave:swing,look:.21-.48*sin(2.62*t),reach:.43*bob,whip:cover?.174:wide?.212+.058*w:.185+.12*w})
 const lift=cover?0:(wide?.035:.029)*k*max(0,sin(t*2.62))**3
 const bs=k*(cover?.298:wide?.256:.252)
 const a=tip.x-lift*.54,b=tip.y-.324*bs-lift
 contact(tip.x,tip.y,bs,.37);drawScoop(0,a,b,bs,-.1+lift/k)
 for(let j=0;j<4;j++)star(a+.58*bs*cos(1.55*j+t),b+.52*bs*sin(1.55*j+t),bs*(.035+.053*powSpark(j)),'#fff9ce',.4)
 local(cx,cy,1,(wide?-.096:.045)+.028*bob)
 drawCone(0,0,d*.992,0)
 const high=2
 for(let j=0;j<high;j++){
   const x=(j%2?-.056:.025)*d,y=-d*(.326+j*.715)-j*.027*d*abs(sin(t*3.22))
   contact(x,y+.424*d,d)
   if(j===1){
    garnish(2,x+.33*d,y-.444*d,.886*d,.47)
    garnish(3,x-.26*d,y-.368*d,.43*d,-.16)
   }
   drawScoop(j===0?3:1,x,y,d,.043*sin(t*2+j))
   if(j===1)cherry(x+(wide&&!cover?.164:-.02)*d,y-.517*d,d*.125)
 }
 g.restore()
 const rand=randomFrom(99), m=min(H,W*.8)
 for(let i=0;i<34;i++){
  const p=(rand()+t*(.052+.09*rand()))%1
  const x=(wide&&!cover?.39+rand()*.63:rand())*W+10*sin(t+6*i)
  const y=H*(1.15-p*1.35)
  if(Math.hypot(x-X,y-Y-.37*k)<k*.215)continue
  if(i%5===3)star(x,y,m*(.01+.013*rand()),'#fff9cd',p*4)
  else sprinkle(x,y,m*(.004+.005*rand()),palette[i%6],p*10+i)
 }
 if(wide){
  garnish(0,W*(cover?.101:.416)+bob*14,H*(.755+.03*bob),m*.198,-.73+t*.087)
  garnish(3,W*(cover?.938:.954)+10*sin(t*2),H*(.834+.018*bob),m*.121,.38-t*.22)
  garnish(0,W*(cover?.957:.94),H*(.264-.028*bob),m*.117,.89+.34*sin(t))
  badge(W*(cover?.446:.644),H*(.146+.035*cos(2*t)),m*.092,.31*sin(t*2))
  if(cover)badge(W*.086,H*.21,m*.113,-.22)
 }else{
  garnish(0,W*.065,Y+.38*k+sin(t*3)*7,k*.14,-.24-.6*bob)
  garnish(3,W*.92,Y+.058*k+sin(t*3)*8,k*.099,-.33-.56*bob)
 }
}
function message(text,hue){tip=text;tipLeft=.8;tipHue=hue}
function spark(x,y,count,hue){
 for(let i=0;i<count;i++){
  const a=Math.random()*TAU,r=.48+Math.random()*1.7
  fx.push({x,y,vx:cos(a)*r,vy:sin(a)*r-1.6,time:.65+Math.random()*.37,rot:a,size:.03+Math.random()*.043,c:hue||palette[i%6],tw:i%3===0})
 }
}
function updateFX(dt){
 tipLeft=max(0,tipLeft-dt);shake*=exp(-7*dt)
 for(let p of fx){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*6;p.time-=dt;p.rot+=dt*4}
 fx=fx.filter(p=>p.time>0)
}
function outlineText(txt,x,y,h,c,limit){
 g.font=h+'px Lilita, sans-serif';g.textAlign='center';g.textBaseline='middle'
 g.lineWidth=h*.192;g.strokeStyle='#251947';g.strokeText(txt,x,y+h*.09,limit)
 g.lineWidth=h*.14;g.strokeText(txt,x,y,limit)
 g.fillStyle=c;g.fillText(txt,x,y,limit)
}
function view(s){
 const portrait=!wideScene(),top=stageTop,A=max(120,stageEnd-stageTop)
 const climbSide=portrait?smooth((s.cam-2.25)/4):0
 const hero=portrait?min(W*(.472-.124*climbSide),A*.425):min(W*.367,A*.758)
 const hx=portrait?min(.259*W,.56*hero):W*.194
 const hy=top+(portrait?.047:.079)*A
 const reveal=s.step==='end'&&!s.loss?smooth((s.age-.1)/1.07):0
 const cap=portrait?clip((A/39-4.9)/RISE,3.8,9.3):clip((A/51-4.9)/RISE,2.4,6.8)
 const d0=min(portrait?W*.244:W*.152,A/((portrait?4.7:4.15)+RISE*min(s.cam,cap)))
 const d=mix(d0,min(d0,A/(3.18+RISE*s.cam)),reveal)
 const unit=portrait?W*(.216-.083*climbSide):min(W*.152,A*.365)
 const span=mix(min(unit,1.73*d),min(unit,1.14*d),reveal)
 const cx=portrait?W*(.50+.168*climbSide):W*.659
 const floorY=stageEnd-min(d*1.79,A*.34)
 const climb=max(0,s.cam-cap)*RISE*d*(1-reveal)
 const rim=floorY+climb
 const goal=rim-d*(.339+s.list.length*RISE)
 return {portrait,top,A,d,cx,rim,goal,hero,hx,hy,span}
}
function actChef(s,v){
 const {hero,hx,hy}=v,k=hero
 const flight=s.step==='fall'?clip(s.age/s.fly.dur):0
 let q=s.step==='load'?smooth(s.age/scoopTime(s)):1
 let lift=q,whip=0,wave=0,duck=0,look=0,fill=1,ball=item(s),reach=0
 if(s.step==='load'){lift=.025+.905*q;fill=ease(s.age/.353);wave=.9*s.cheer;look=1-q}
 if(s.step==='aim'){lift=.93+.042*sin(s.age*5);look=.4;reach=sin(s.age*3)*.52}
 if(s.step==='cast'){
   const t=clip(s.age/.168)
   lift=.922-.092*sin(PI*t)+.06*t;whip=.277*t**3
   look=.4-1.08*t;reach=.52*sin((s.turn-s.age)*3)*(1-t)+.69*t
 }
 if(s.step==='fall'){
   lift=.95-.92*smooth((flight-.28)/.72)
   whip=.62*sin(.46+2.68*clip(flight*1.71))
   look=1.21*flight-.67
   wave=.74*sin(flight*PI);ball=null;reach=.69*(1-flight)
 }
 if(s.step==='level'){
   const u=sin(PI*clip(s.age/1.17))
   wave=.98*u;ball=null;lift=.032+.84*u;whip=.31*u;look=.5-u
 }
 if(s.step==='oops'){lift=.08;ball=null;duck=.9*sin(s.age/.67*PI)}
 if(s.step==='end'){
   const q=smooth(s.age/.34)
   ball=null;lift=mix(s.lastLift??.025,s.loss?.22:.97,q)
   wave=q*(s.loss?.42:.81+.19*sin(12*now))
   duck=s.loss?.5+.4*cos(11*s.age):0
   look=s.loss?1:-.61;whip=s.loss?0:.26+.17*sin(now*7)
 }
 let hat=0
 if(s.step==='end'&&s.loss)hat=smooth((s.age-.41)/.26)
 else if(s.hat>0)hat=smooth((1.8-s.hat)/.31)*smooth(s.hat/.32)
 if(s.step!=='end')s.lastLift=lift
 const intro=1-ease(s.time/.68)
 const z=1+.023*sin(now*2.1)+.063*s.bob
 const size=mix(k*z,v.portrait?min(W*.767,H*.402):min(H*.891,W*.560),intro)
 const ox=mix(hx+.029*k*sin(now*1.81),W*(v.portrait?.24:.553),intro)
 const oy=mix(hy-.043*k*s.cheer,v.portrait?H*.488-size*.49:H*.106,intro)
 const tip=drawChef(ox,oy,size,{lift:mix(lift,.953,intro),whip,wave:mix(wave,.71,intro),look,duck,reach,fill,ball,hat,hatID:item(s).id,flavour:item(s).id,servePhase:s.step})
 if(s.step!=='fall'||!s.from){
   s.from={x:tip.x/W,y:(tip.y-k*.085)/H,size:k*.263/W}
 }
 if(!['fall','cast','load','aim'].includes(s.step))return
 const x=v.cx+landing(s)*v.span,y=v.goal
 const x0=s.from.x*W,y0=s.from.y*H
 const amp=min(v.A*.26,max(v.A*.102,(y-y0)*.54),max(10,(y+y0)*.5-v.top-v.d*.4))
 const arc=v.portrait?min(W*.22,abs(y-y0)*.39)*clip(1-abs(x0-x)/W):0
 function point(t){return [mix(x0,x,t)+(4*arc-wind(s)*v.span*1.62)*t*(1-t),mix(y0,y,t)-amp*4*t*(1-t)]}
 if(s.step==='aim'||s.step==='cast'||flight>0){
   const f=max(.055,flight)
   for(let j=0;j<12;j++){
     let u=(j+.26+(s.time*3)%1)/12
     if(u<f+.08||u>.962)continue
     const [a,b]=point(u),rr=clip(v.d*.025,1.7,3.75)
     oval('#49285f70',a,b,rr+1.25);oval('#fffde4',a,b,rr)
   }
 }
 if(s.step==='fall'){
   const [px,py]=point(flight)
   const size=mix(s.from.size*W,v.d,smooth(flight))*(1+.14*sin(PI*flight))
   for(let j=1;j<=6;j++){
    const u=flight-j*.023
    if(u<0)break
    const [a,b]=point(u)
    g.save();g.globalAlpha=(7-j)*.105
    oval(livery[s.fly.id],a,b,size*(.39-.043*j));g.restore()
   }
   drawScoop(s.fly.id,px,py,size,1.04*sin(PI*flight),0,s.fly.prize)
 }
}
function targetRing(s,v){
 if(!['load','aim','cast','fall'].includes(s.step))return
 const tx=v.cx+v.span*landing(s)
 const active=abs(landing(s)-topOf(s))<inRange(s)
 const y=v.goal+.185*v.d
 const color=active?'#8affa5':'#ffce32',r=v.d*(.448+.029*sin(s.time*8))
 const lineW=clip(v.d*.043,2.6,5.6)
 const spin=now*2
 g.save();g.translate(tx,y)
 glow(0,0,r*1.5,r*.63,.43)
 for(let j=0;j<2;j++){
  g.strokeStyle=j?color:'#381d5999';g.lineWidth=j?lineW:lineW+3
  g.beginPath();g.ellipse(0,0,r,r*.224,0,0,TAU);g.stroke()
 }
 star(r*cos(spin),r*.224*sin(spin),r*.226,'white')
 const to=tx-(v.cx+topOf(s)*v.span)
 if(!active){
  for(const a of [-1,1]){
    const b=r*a*.38
    line('#331b4ea8',lineW+2,b,-r*.60,0,-r*.31)
    line('#ffe75f',lineW,b,-r*.60,0,-r*.31)
  }
  const i=Math.sign(to)
  local(-i*(r+10),r*.33,clip(v.d*.16,7,18))
  g.scale(i,1)
  path('M-3.1 -.25L-1.4 -.25L-1.4 -.87L0 0L-1.4 .87L-1.4 .25L-3.1 .25Z','#ffdf41','#422052',.12)
  g.restore()
 }
 g.restore()
}
function celebration(s){
 const r=randomFrom(765)
 const T=s.age
 for(let k=0;k<6;k++){
  const a=T-.17*k
  if(a<0||a>1.8)continue
  const x=W*(.1+.77*r()),y=H*(.19+.44*r())
  for(let j=0;j<21;j++){
   const angle=j*TAU/21,d=(1-exp(-a*3.2))*min(H,W)*(.06+.114*r())
   const ax=x+d*cos(angle),ay=y+d*sin(angle)+.086*H*a*a
   const c=palette[(j+k)%6]
   g.save();g.globalAlpha=clip(1.32-.8*a)
   line(c,2,ax,ay,ax-d*.15*cos(angle),ay-d*.15*sin(angle))
   star(ax,ay,3+r()*7,c,angle);g.restore()
  }
 }
}
function breeze(s,v){
 const w=wind(s)
 if(abs(w)<.04||s.step==='end')return
 const r=randomFrom(57),side=Math.sign(w),m=clip((abs(w)-.08)/.31)
 const drift=now*(.22+.31*m)
 const size=min(W,H*1.1)
 g.save()
 for(let j=0;j<4+round(5*m);j++){
   const k=(drift+r())%1
   const x=(side>0?k:1-k)*1.46*W-W*.23
   const y=v.top+(.095+.87*r())*v.A+.02*size*sin(TAU*k)
   const len=size*(.077+.084*r())
   const color=g.createLinearGradient(x-side*len,y,x,y)
   color.addColorStop(0,'#e2ffff00');color.addColorStop(1,'#e6ffff9e')
   g.globalAlpha=sin(PI*k)*(.35+.4*m)
   line(color,1.3+m,x-side*len,y+len*.095,x,y)
   if(j%2===0)sprinkle(x,y,size*.006,palette[j%6],k*10+j)
 }
 g.restore()
}
function playScene(s){
 const n=s.list.length
 const v=view(s)
 const {portrait,top,A,d,cx,rim,goal,span}=v
 const bx=cx+s.base*span,tx=cx+topOf(s)*span
 const end=s.step==='end',miss=s.loss
 breeze(s,v)
 if(end&&!miss)celebration(s)
 actChef(s,v)
 if(rim+d*1.79<stageEnd+10){
   contact(bx,rim+1.81*d,d*.96,.67)
   glow(bx,rim+1.78*d,d*.67,d*.192,.63)
 }
 drawCone(bx,rim+H*.41*(1-ease(s.time/.55)),d*.986,-.082*clip(s.lean,-1,1)+s.vel*.015)
 if(!miss)for(let j=0;j<n;j++){
   const p=s.list[j],px=cx+p.x*span,py=rim-d*(.339+j*RISE)
   if(py>H+d)continue
   const squash=.125*exp(-p.age*8)*sin(27*p.age)
   const z=j>0?p.x-s.list[j-1].x:p.x-s.base
   contact(px,py+d*.388,d*.9,.77)
   if(j%6===5)garnish(2,px+.383*d,py-.245*d,.739*d,.79)
   drawScoop(p.id,px,py,d,.29*z+.028*sin(2*p.style),squash,p.prize)
 }
 if(s.time>.24)targetRing(s,v)
 if(!end&&s.shield){
   g.beginPath();g.arc(tx,goal+d*.353,d*.66,PI*.95,PI*2.05)
   g.strokeStyle='#092f895e';g.lineWidth=7;g.stroke()
   g.strokeStyle='#a1ffff';g.lineWidth=4;g.stroke()
   star(tx-d*.66,goal+.35*d,d*.185,'#fff')
 }
 for(const p of s.loose)drawScoop(p.id,cx+p.x*span,goal+p.y*d,d,p.rot,0,p.prize)
 if(miss){
   const k=smooth((s.age-.29)*1.68)
   for(let j=0;j<16;j++){
     const a=j*7.34,d1=max(W/9,d)*1.24
     drawScoop(j%9,j*W/13,H+(1.13-k*1.31+sin(a)*.215)*d1,d1,a+k,.07*k)
   }
 }else if(end){
   const k=smooth(s.age/.42)
   cherry(tx,goal+.092*d+(1-k)*(-H*.23),d*.189)
   for(let j=0;j<12;j++)star(tx+cos(now*2+j*PI/6)*d*1.3,goal+d*.067+sin(now*2+j*PI/6)*d*.7,.102*d,'#fff8ac',j)
 }
 if(!end&&s.stress>.04){
  let y=clip(goal+1.35*d,top+18,stageEnd-12)
  rect('#552451',tx-60,y,120,14,7)
  rect('#ff5353',tx-57,y+3,114*s.stress,8,4)
  outlineText(tr('Wyrównaj!','Steady!'),tx,y-14,21,'#fff8bc',130)
 }
 for(let p of fx){
   const size=d*p.size*clip(p.time*5)
   const x=cx+p.x*span,y=goal+p.y*d
   if(p.tw)star(x,y,size*1.95,p.c,p.rot);else sprinkle(x,y,.76*size,p.c,p.rot)
 }
 if(tipLeft>0){
   const f=clip(tipLeft*7)
   g.save();g.globalAlpha=f
   const fs=clip(min(W*.069,H*.063),17,56)
   let x1=end?W*.5:clip(tx,W*.27,W*.73)
   const y1=end?(miss?H*.53:H*.74):clip(goal-d*(.12+(1-tipLeft)*.42),top+fs,stageEnd-fs)
   outlineText(tip,x1,y1,fs*(1+.087*sin(tipLeft*11)),tipHue,W*.5)
   g.restore()
 }
}
function repaint(){
 g=ctx
 g.setTransform(dpr,0,0,dpr,0,0);g.lineJoin='round';g.lineCap='round'
 const show=mode==='menu'
 background(show?0:session.cam,show)
 if(show){menuVignette();titleScene();terrace(true);return}
 g.save();g.translate(shake*4*sin(now*74),shake*5*cos(now*55))
 playScene(session)
 g.restore()
 terrace()
}


// Original loop, played by a small Web Audio instrument after a gesture.
let ac,mainGain,muted=read(prefix+'mute')==='1',music=read(prefix+'music')!=='0',voices=read(prefix+'voice')!=='0'
let beat=0,tickAt=0,stopped=true,playing=null
const sounds={}
function loadVoices(){
 for(const id of ['wow','hop','record']){
   const sound=sounds[id]=new Audio('media/'+id+'.mp3')
   sound.preload='auto';sound.volume=.67
 }
}
function say(id){
 if(stopped||muted||!voices||blocked()||!sounds[id])return
 if(playing)playing.pause()
 playing=sounds[id]
 playing.currentTime=0
 playing.play().catch(()=>{})
}
function unlock(){
 if(muted)return
 if(!ac)try{
   ac=new (window.AudioContext||window.webkitAudioContext)()
   mainGain=ac.createGain()
   mainGain.gain.value=.67
   mainGain.connect(ac.destination)
 }catch{return}
 if(ac.state==='suspended')ac.resume().catch(()=>{})
}
function syncSound(hold){
 stopped=hold||muted
 if(stopped&&playing)playing.pause()
 if(ac&&ac.state!=='closed'){
   const t=ac.currentTime
   mainGain.gain.setTargetAtTime(stopped?0:.67,t,.012)
 }
}
function note(freq,dur,vol,delay=0,wave='sine',end=freq){
 if(!ac||stopped||muted)return
 const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+delay
 o.type=wave;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+dur)
 a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(vol,t+.009)
 a.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(a);a.connect(mainGain)
 o.start(t);o.stop(t+dur+.02)
}
let hiss
function brush(hz,dur,volume,delay=0,to=hz){
 if(!ac||stopped||muted)return
 if(!hiss){
  hiss=ac.createBuffer(1,ac.sampleRate*.75,ac.sampleRate)
  const data=hiss.getChannelData(0),rand=randomFrom(854)
  for(let i=0;i<data.length;i++)data[i]=rand()*2-1
 }
 const n=ac.createBufferSource(),bp=ac.createBiquadFilter(),v=ac.createGain()
 n.buffer=hiss;bp.type='bandpass';bp.Q.value=1.5
 const t=ac.currentTime+delay
 bp.frequency.setValueAtTime(hz,t);bp.frequency.exponentialRampToValueAtTime(to,t+dur)
 v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(volume,t+dur*.16)
 v.gain.exponentialRampToValueAtTime(.0001,t+dur)
 n.connect(bp);bp.connect(v);v.connect(mainGain)
 n.start(t);n.stop(t+dur+.02)
}
function mallet(f,amp,delay,tail=.41){
 note(f,tail,amp,delay,'sine',f*.997)
 note(f*2.004,tail*.48,.30*amp,delay,'sine',f*2)
 note(f*4.09,.084,.25*amp,delay,'sine',f*4.01)
}
function tone(type,num=1){
 if(type==='whisk'){brush(439,.32,.27,.09,3321);note(281,.24,.063,.078,'sine',821)}
 if(type==='drop')note(813,.21,.076,0,'sine',1300)
 if(type==='slip'){note(601,.36,.18,0,'sine',152);brush(560,.23,.26,.23,128)}
 if(type==='land'||type==='perfect'){
   note(295,.218,.36,0,'sine',67);brush(525,.18,.27,0,162)
   note(220,.107,.116,.087,'sine',451)
   const f=[523.25,659.3,784,1046.5,1318.6][clip(num-1,0,4)]
   mallet(f,.15,.021,.34)
   if(type==='perfect')mallet(f*1.5,.117,.128,.47)
 }
 if(type==='tap')note(475,.105,.15,0,'sine',815)
 if(['win','shield','prize'].includes(type)){
  const chords=type==='win'?[523,659,784,1046,1318,1568,2093]:type==='prize'?[784,988,1175,1318,1568]:[1046,1568,2093]
  chords.forEach((f,i)=>mallet(f,.114,i*.095+.081,.62))
  brush(2280,.54,.127,0,8300)
 }
 if(type==='oops'){
  note(610,.57,.17,0,'triangle',82)
  for(let i=0;i<6;i++){
    note(190+45*i,.18,.19,.4+.087*i,'sine',115)
    brush(715,.24,.22,.35+.087*i,228)
  }
 }
}
// A lilting 8-bar theme. The high counterline only enters above the harbour.
const melody=[76,0,79,81,0,79,0,72, 74,0,77,0,72,0,69,0, 72,76,0,79,0,81,83,0, 81,0,79,0,0,0,67,0,
 76,0,79,81,0,84,0,81, 79,0,76,0,72,0,69,0, 71,74,0,77,0,76,74,0, 72,0,0,0,0,0,0,0]
const hz=n=>440*Math.pow(2,(n-69)/12)
const harmony=[[48,64,67,71],[41,60,64,69],[45,60,64,67],[43,59,62,65],[48,64,67,72],[41,60,64,69],[43,59,62,65],[48,60,64,67]]
function soundtrack(){
 if(!music||stopped||muted||!ac||!inRound()||session.step==='end')return
 if(ac.currentTime+.085<tickAt)return
 const delay=max(0,tickAt-ac.currentTime)
 const pos=beat%8,key=melody[beat],chord=harmony[beat>>3],stage=storey(session.list.length)
 tickAt=max(tickAt,ac.currentTime)+(.239-.008*stage)+(pos%2?-.021:.021)
 if(key)mallet(hz(key),.068,delay,pos%2?.34:.53)
 if(pos===0||pos===3||pos===6){
   note(hz(chord[0]+(pos===3?7:0)),.479,.139,delay,'triangle')
   note(128,.177,.121,delay,'sine',49)
 }
 if([1,4,7].includes(pos)){
  for(let j=1;j<4;j++)note(hz(chord[j]),.235,.03,delay+j*.012,'triangle')
  brush(1652,.09,.04,delay,543)
 }
 if(pos===2||pos===6){brush(1720,.142,.091,delay,730);note(395,.076,.056,delay,'sine',161)}
 if(pos%2===1)brush(7428,.102,.049,delay,5005)
 if(stage>=2&&!key)mallet(hz(chord[1+beat%3]+12),.026,delay+.102,.24)
 beat=(beat+1)%melody.length
}


const paths={
 heart:'M12 22L2 12C-5 3 6 -2 12 5C18 -2 29 3 22 12Z',
 play:'M6 3.8Q6 1.2 8.5 2.7L21 10Q23.8 12 21 14L8.5 21.3Q6 22.8 6 20Z',
 speaker:'M2 8H6L13 2V22L6 16H2ZM15 7Q21 12 15 17V14Q17 12 15 10ZM17 4Q25 12 17 20L19 22Q29 12 19 2Z',
 mute:'M2 8H6L13 2V22L6 16H2ZM15 9L17 7L19 10L21 7L23 9L21 12L23 15L21 17L19 14L17 17L15 15L17 12Z',
 people:'M7 3A4 4 0 1 1 6.99 3M17 3A4 4 0 1 1 16.99 3M0 21V18Q0 13 7 13Q14 13 14 18V21ZM15 14Q23 11 24 18V21H16V17Z',
 pause:'M5 3H10V21H5ZM14 3H19V21H14Z',
 star:'M12 1L15.6 8L23.5 9.5L18 15L19.2 23L12 19L4.8 23L6 15L.5 9.5L8.4 8Z',
 cup:'M5 2H19V4H23Q24 14 17 14Q16 16 14 16V19H19V22H5V19H10V16Q8 16 7 14Q0 14 1 4H5ZM5 7H3Q3.5 11 6 11ZM19 7L18 11Q21 11 21 7Z',
 left:'M2 12L12 2L15 5L10 10H22V14H10L15 19L12 22Z',
 right:'M22 12L12 2L9 5L14 10H2V14H14L9 19L12 22Z',
 wind:'M1 7H10A2 2 0 1 0 8 5H5A5 5 0 1 1 10 10H1ZM1 12H18A2 2 0 1 0 16 10H13A5 5 0 1 1 18 15H1ZM4 17H12A4 4 0 1 1 8 21H11A1 1 0 1 0 12 20H4Z',
 serve:'M1 13L4 10L9 15L20 4L23 7L9 21Z',
 drop:'M3 9L6 6L10 10V1H14V10L18 6L21 9L12 18ZM3 20H21V23H3Z',
 home:'M2 10L12 1L22 10V22H15V15H9V22H2Z',
 retry:'M5 6A10 10 0 1 1 2 15L6 14A6 6 0 1 0 8 9L12 13H1V2Z',
 share:'M12 1L21 9H15V15H9V9H3ZM2 13H5V19H19V13H22V22H2Z',
}
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'
const ballPic=i=>'<span class="miniBall" aria-hidden="true" style="background-position:'+i%3*50+'% '+floor(i/3)*50+'%"></span>'
const points=n=>n+' '+(n===1&&!pl?'pt':pointName)
const pic=[]
function label(key,text,shape){
 const node=$(key);node.setAttribute('aria-label',text);node.title=text
 if(shape)node.innerHTML=icon(shape)
}
function updateMute(){label('mute',muted?tr('Włącz dźwięk','Sound on'):tr('Wycisz','Mute'),muted?'mute':'speaker')}
function tally(){return flavors.reduce((v,_,i)=>v+Number(!!(book&1<<i)),0)}
function recordLabel(){
 $('record').innerHTML=icon('cup')+'<b>'+tr('Rekord','Best')+'</b> '+points(best)+'<i></i>'+pic[0]+scoopsText(high)
 $('collection').innerHTML='<span class="album">'+pic[1]+pic[2]+pic[0]+'</span><span>'+tally()+'/9</span>'
}
function initUI(){
 flavors.forEach((v,i)=>pic.push(ballPic(i)))
 label('scene',tr('Edek z łyżką lodów i rożek','Edek with a scoop and a cone'))
 label('collection',tr('Kolekcja smaków','Flavour collection'))
 label('pause',tr('Pauza','Pause'),'pause');label('question',tr('Jak grać?','How to play'))
 label('left',tr('Rożek w lewo','Move cone left'),'left')
 label('right',tr('Rożek w prawo','Move cone right'),'right')
 $('solo').innerHTML='<span>'+icon('play')+'</span><b>'+tr('GRAJ','PLAY')+'</b>'
 $('duo').innerHTML=icon('people')+tr('Dwie osoby','Two players')
 label('title',tr('Lody Gigant','Mega Scoops'))
 $('title').textContent=tr('Lody Gigant','Mega Scoops')
 $('promise').textContent=tr('Złap 24 gałki i sięgnij gwiazd!','Catch 24 scoops and reach the stars!')
 $('drop').innerHTML=icon('drop')+tr('Rzut','Toss')
 $('serve').innerHTML=icon('serve')+tr('Podaj','Serve')
 $('solo').disabled=$('duo').disabled=false
 recordLabel();updateMute()
}
const choose=(action,text,shape='',cls='')=>'<button type="button" class="'+cls+'" data-act="'+action+'">'+(shape?icon(shape):'')+text+'</button>'
const row=(...els)=>'<div class="row">'+els.join('')+'</div>'
const para=text=>'<p>'+text+'</p>'
function switchers(){
 return row(choose('music',tr('Muzyka','Music')+' '+(music?'✓':'×'),'',music?'':'off'),choose('voice',tr('Głos','Voice')+' '+(voices?'✓':'×'),'',voices?'':'off'))
}
function dialog(type,title,body){
 modal=type
 $('card').dataset.page=type
 $('card').innerHTML='<h2 id="heading">'+title+'</h2>'+body
 $('veil').hidden=false
 $('card').scrollTop=0
 clearInputs()
 syncSound(true)
}
function closeCard(){modal='';$('veil').hidden=true;paused=false;syncSound(blocked()||document.hidden)}
function instructions(){
 dialog('help',tr('Jak grać?','How to play'),'<div class="steps">'+
  para(icon('drop')+tr('Edek sam rzuca gałki. Złap 24, żeby sięgnąć gwiazd. Masz trzy serca.','Edek tosses the scoops. Catch 24 to reach the stars. You have three hearts.'))+
  para(icon('left')+tr('Przeciągaj rożek, dotknij miejsca lądowania albo użyj strzałek. Ustaw szczyt wieży pod obręczą.','Drag, tap a landing spot or use the arrow keys. Line up the top scoop with the ring.'))+
  para(icon('wind')+tr('Uważaj na wiatr. Traf po szybszym rzucie za 25 pkt więcej. Użyj spacji lub przycisku „Rzut”.','Watch the wind. Press Toss or Space to launch early and catch for 25 extra points.'))+
  para(icon('star')+tr('Złota gałka daje 50 pkt więcej. Trzy trafienia w środek z rzędu dają tarczę.','Gold adds 50 points. Three perfect catches in a row give you a shield.'))+
  para(icon('serve')+tr('Po trzech gałkach możesz podać deser za 15 pkt więcej od gałki. Pełna wieża daje 600 pkt premii!','Serve after 3 scoops for 15 extra points per scoop. Reach 24 for a 600-point bonus!'))+
  '</div>'+switchers()+choose('back',tr('Rozumiem','Got it'),'serve','primary'))
}
function shelf(){
 let tiles=flavors.map((name,i)=>'<div>'+pic[i].replace('miniBall',book&1<<i?'miniBall':'miniBall locked')+(book&1<<i?name:'?')+'</div>').join('')
 dialog('shelf',tr('Smaki','Flavours')+' '+tally()+'/9','<div class="shelf">'+tiles+'</div>'+para(tally()===9?tr('Masz komplet!','You found them all!'):tr('Złap gałkę, żeby dodać jej smak do kolekcji.','Catch a scoop to add its flavour to your collection.'))+choose('back',tr('Wróć','Back'),'left','primary'))
}
function pause(){
 if(!inRound()||session.step==='end'||modal||blocked())return
 paused=true
 dialog('pause',tr('Pauza','Paused'),para(scoopsText(session.list.length)+' · '+points(session.score))+
 para(tr('Prowadź rożek pod złotą obręcz. Spacją lub przyciskiem „Rzut” przyspieszysz podrzut.','Line up the cone with the gold ring. Press Space or Toss to launch early.'))+
 switchers()+choose('mute',muted?tr('Włącz dźwięk','Sound on'):tr('Wycisz wszystko','Mute all'),muted?'mute':'speaker')+
 choose('back',tr('Graj dalej','Resume'),'play','primary')+choose('quit',session.list.length>=3?tr('Podaj deser','Serve now'):tr('Przerwij grę','Leave game')))
}
function reportCard(){
 const r=result,p1=duel?.first,first=duel&&!p1
 const head=first?tr('Koniec tury 1','Turn 1 complete'):p1?(p1.score===r.score?tr('Remis!','It’s a tie!'):tr('Wygrywa gracz ','Player ')+(p1.score>r.score?1:2)+tr('!',' wins!')):r.reason==='quit'?tr('Twój wynik','Your score'):r.record?tr('Nowy rekord!','New record!'):r.reason==='win'?tr('Wieża do nieba!','Sky-high tower!'):r.reason==='served'?tr('Smacznego!','Enjoy!'):tr('Lodowa lawina!','Ice cream avalanche!')
 const band='<div class="ribbon" aria-hidden="true">'+[0,1,2].map((x,i)=>pic[r.tastes.at(i-3)??x]).join('')+icon('cup')+'</div>'
 const duelInfo=p1?'<div class="duelScores">'+[p1,r].map((v,i)=>'<div class="'+(v.score===max(p1.score,r.score)?'leader':'')+'">'+tr('Gracz ','Player ')+(i+1)+'<strong>'+points(v.score)+'</strong>'+scoopsText(v.height)+'</div>').join('')+'</div>':'<div class="big">'+points(r.score)+'</div><div class="details">'+scoopsText(r.height)+' · '+tr('W punkt','Perfect')+' ×'+r.perfect+' <span class="bonus">'+tr('Premie','Bonuses')+' +'+points(r.bonus)+'</span></div>'
 const fresh=r.unlocks.length?'<div class="extras">'+r.unlocks.map(i=>pic[i]).join('')+'<b>'+tr('Nowe smaki','New flavours')+' +'+r.unlocks.length+'</b></div>':''
 const extra=first?para(tr('Podaj urządzenie drugiej osobie. Układ zostaje ten sam.','Pass the device to player two. Same scoops, same wind.')):row(choose('league',tr('Liga','League'),'cup'),choose('share',tr('Pokaż wynik','Share score'),'share'))
 dialog('result',head,band+duelInfo+
  '<small>'+tr('Rekord','Best')+' '+points(best)+' · '+scoopsText(high)+'</small>'+fresh+
  (first?extra:'')+
  choose(first?'pass':'rematch',first?tr('Gracz 2','Player 2'):tr('Rewanż','Rematch'),first?'people':'retry','primary')+
  (first?'':extra)+row(!first&&supplied===null?choose('again',tr('Nowy układ','New mix'),'play'):'',choose('menu',tr('Menu','Menu'),'home')))
}
let scoopRace=false
function results(s){
 if(!inRound())return
 mode='result'
 $('hud').hidden=true;$('tools').hidden=true
 const detail=scoopsText(s.list.length)+' · '+tr('w punkt','perfect')+' ×'+s.perfect+' · '+tr('premie','bonuses')+' +'+s.totalBonus
 result={score:s.score,detail,perfect:s.perfect,bonus:s.totalBonus,height:s.list.length,seed:s.seed,tastes:s.list.map(p=>p.id),record:s.record,unlocks:s.unlocks,reason:s.reason}
 let list=[]
 try{list=JSON.parse(read(prefix+'board')||'[]').filter(v=>Number.isSafeInteger(v.score)&&Number.isSafeInteger(v.height))}catch{}
 list.push({score:s.score,height:s.list.length})
 save(prefix+'board',JSON.stringify(list.sort((a,b)=>b.score-a.score).slice(0,5)))
 if(scoopRace)return
 reportCard()
 sdkCall('finish',{score:s.score,detail})
}
function league(){
 if(typeof window.EdekWorld?.open==='function'){sdkCall('open','league');return}
 let list=[]
 try{list=JSON.parse(read(prefix+'board')||'[]').filter(v=>Number.isSafeInteger(v.score)&&Number.isSafeInteger(v.height))}catch{}
 dialog('league',tr('Liga na tym urządzeniu','On this device'),list.map((v,i)=>para((i+1)+'. '+points(v.score)+' · '+scoopsText(v.height))).join('')+choose('result',tr('Wróć','Back'),'left','primary'))
}
function share(){
 if(typeof window.EdekWorld?.share==='function'){sdkCall('share');return}
 const web=/^https?:$/.test(location.protocol)&&!['localhost','127.0.0.1'].includes(location.hostname)
 dialog('share',tr('Mój deser','My dessert'),para('EDEK World · '+tr('Lody Gigant','Mega Scoops'))+'<div class="big">'+points(result.score)+'</div>'+para(result.detail)+para(tr('Ten sam układ','Same challenge')+' #'+result.seed)+
 (web?'<input id="link" readonly><small>'+tr('Skopiuj adres, żeby zagrać na tym samym układzie.','Copy the link to play the same challenge.')+'</small>':para(tr('Pokaż wynik i wybierz rewanż na tym urządzeniu.','Show your score and play a rematch on this device.')))+choose('result',tr('Wróć','Back'),'left','primary'))
 if(web){let url=new URL(location.pathname,location.origin);url.searchParams.set('seed',String(result.seed));$('link').value=url.href;$('link').onclick=()=>$('link').select()}
}
let stageTop=0,stageEnd=0
function measure(){
 const safeTop=parseFloat(getComputedStyle($('tools')).top)||10
 const safeBottom=parseFloat(getComputedStyle($('controls')).bottom)||15
 stageTop=safeTop+($('tools').offsetHeight||44)+min(18,H*.028)
 stageEnd=H-safeBottom-($('controls').offsetHeight||76)-5
}
function resize(){
 W=canvas.clientWidth;H=canvas.clientHeight
 dpr=min(window.devicePixelRatio||1,2.4,sqrt(3300000/max(1,W*H)))
 canvas.width=max(1,round(W*dpr));canvas.height=max(1,round(H*dpr))
 measure()
}
function clearInputs(){
 pointer=null;buttons.clear()
 for(const key of ['left','right'])$(key).classList.remove('down')
}
function page(play){
 $('game').classList.toggle('live',play)
 for(const id of ['home','brand','question','collection'])$(id).hidden=play
 for(const id of ['pause','hud'])$(id).hidden=!play
 $('tools').hidden=false
 $('controls').hidden=false
 $('serve').hidden=true
 $('turn').hidden=!duel
 $('taste').hidden=false
 clearInputs()
 closeCard()
}
function home(){
 mode='menu';session=null;result=null;duel=null;fx=[];shake=0;page(false);recordLabel()
}
let oldHUD=''
function start(seed,two=false,next=false){
 if(!ready||blocked())return
 if(next)duel.first=result
 else duel=two?{first:null}:null
 mode='play';result=null;session=makeSession(seed)
 bank=0;fx=[];shake=tipLeft=0;beat=0;tickAt=0;oldHUD=''
 page(true)
 unlock();tone('tap')
 hud(session);measure()
 if(!scoopRace)sdkCall('start')
}
function hud(s){
 const n=s.list.length
 if(s.step==='aim')$('drop').style.setProperty('--window',String(clip(1-s.age/holdTime(s))))
 const key=[s.score,s.step,s.shield,n,s.stress>.04,s.chances,usingTouch].join('-')
 if(key===oldHUD)return
 oldHUD=key
 const end=s.step==='end',aim=s.step==='aim'
 $('controls').hidden=end
 $('pause').disabled=end
 $('score').innerHTML=icon('star')+s.score
 $('height').innerHTML=pic[0]+n
 $('turn').textContent=tr('Gracz ','Player ')+(duel?.first?'2  ·  '+points(duel.first.score):'1')
 $('serve').hidden=end||n<3
 $('taste').hidden=end
 $('lives').innerHTML=Array.from({length:3},(_,j)=>'<i'+(j<s.chances?'':' class="empty"')+'>'+icon('heart')+'</i>').join('')
 label('lives',tr('Serca ','Hearts ')+s.chances)
 const goal=(storey(n)+1)*6
 $('mission').innerHTML='<b>'+stops[storey(n)]+'</b> '+n+' / '+goal+'<span><i style="width:'+clip((n-goal+6)/6)*100+'%"></i></span>'
 $('taste').innerHTML=pic[item(s).id]+flavors[item(s).id]
 const gust=item(s).gust
 $('weather').innerHTML=(s.shield?'❄ ':'')+icon('wind')+(gust?(gust<0?'←':'→').repeat(abs(gust)>.24?3:abs(gust)>.14?2:1):tr('Cisza','Calm'))
 $('drop').classList.toggle('wait',!aim)
 $('drop').setAttribute('aria-disabled',String(!aim))
 const touch=usingTouch
 $('coach').textContent=n<=1?(touch?tr('Przeciągnij rożek pod obręcz','Drag the cone under the ring'):tr('Kliknij obręcz lub użyj ← →','Click the ring or use ← →')):s.shield?tr('Tarcza chroni przed upadkiem','Shield saves one fall'):n===3?tr('Wiatr! Obserwuj obręcz','Wind! Watch the ring'):n===4?tr('Podaj deser lub buduj dalej','Serve or keep stacking'):tr('Szybki rzut +25 pkt','Fast toss +25 pts')
 $('status').textContent=n+' / '+MAX+', '+points(s.score)
}


function toggleMute(){
 muted=!muted;save(prefix+'mute',+muted);updateMute()
 if(!muted)unlock()
 syncSound(blocked()||document.hidden||!!modal)
 if(!muted)tone('tap')
}
function act(name){
 if(blocked()||!ready)return
 unlock()
 switch(name){
 case 'mute':toggleMute();if(modal==='pause'){modal='';pause()}break
 case 'voice':case 'music':
   if(name==='voice'){voices=!voices;save(prefix+'voice',+voices)}
   else{music=!music;save(prefix+'music',+music)}
   if(modal==='pause'){modal='';pause()}else instructions()
   break
 case 'back': closeCard();break
 case 'quit':
   closeCard()
   if(session.list.length>=3)finishRound(session,'served')
   else finishRound(session,'quit')
   break
 case 'question':instructions();break
 case 'collection':shelf();break
 case 'scoopOnline':window.EdekParty.open();break
 case 'solo':case 'duo':start(newSeed(),name==='duo');break
 case 'pass':start(result.seed,true,true);break
 case 'rematch':start(result.seed,!!duel);break
 case 'again':start(newSeed(),!!duel);break
 case 'league':league();break
 case 'share':share();break
 case 'result':reportCard();break
 case 'menu':home();break
 case 'pause':pause();break
 case 'serve':serve();break
 case 'drop':drop();break
 }
}
$('game').addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'&&!usingTouch){usingTouch=true;oldHUD=''}
},true)
$('game').addEventListener('click',e=>{
 const el=e.target.closest('button')
 if(!el||el.disabled||blocked()||(modal&&!el.closest('#card')))return
 act(el.dataset.act||el.id)
 el.blur()
})
for(const id of ['left','right']){
 const el=$(id)
 el.addEventListener('pointerdown',e=>{
   if(!inRound()||modal||blocked())return
   e.preventDefault();el.setPointerCapture(e.pointerId)
   buttons.add(id);el.classList.add('down')
 })
 const release=()=>{buttons.delete(id);el.classList.remove('down')}
 el.addEventListener('pointerup',release);el.addEventListener('lostpointercapture',release);el.addEventListener('pointercancel',release)
}
canvas.addEventListener('pointerdown',e=>{
 if(!inRound()||blocked()||modal||pointer||e.button!==0)return
 unlock()
 canvas.setPointerCapture(e.pointerId)
 pointer={id:e.pointerId,x:e.clientX,base:session.target,moved:false}
})
canvas.addEventListener('pointermove',e=>{
 if(e.pointerId!==pointer?.id||blocked()||modal||!session)return
 const dx=e.clientX-pointer.x
 if(abs(dx)>6)pointer.moved=true
 if(pointer.moved)session.target=clipSide(pointer.base+dx/view(session).span)
})
canvas.addEventListener('pointerup',e=>{
 if(pointer?.id!==e.pointerId)return
 if(!pointer.moved&&session&&inRound()&&!modal&&!blocked()){
   const v=view(session);session.target=clipSide((e.clientX-v.cx)/v.span)
 }
 pointer=null
})
canvas.addEventListener('pointercancel',()=>pointer=null)
const sides={ArrowLeft:'left',ArrowRight:'right',KeyA:'left',KeyD:'right'}
window.addEventListener('keydown',e=>{
 if(!ready||blocked()||e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='INPUT')return
 const code=e.code
 if(code==='Escape'||code==='KeyP'){
  if(e.repeat)return
  if(!modal)pause()
  else if(['help','pause','shelf'].includes(modal))act('back')
  else if(['share','league'].includes(modal))reportCard()
  else if(modal==='result')home()
  return
 }
 if(code==='KeyM'&&!e.repeat){act('mute');return}
 if(e.target.tagName==='BUTTON'&&(code==='Space'||code==='Enter'))return
 if(modal){
   if(modal==='result'&&code==='Enter'&&!e.repeat)act(duel&&!duel.first?'pass':'rematch')
   return
 }
 if(['Space','Enter','ArrowDown'].includes(code)){
  e.preventDefault()
  if(e.repeat)return
  if(mode==='menu')act('solo');else drop()
 }
 if(inRound()&&sides[code]){
  e.preventDefault();buttons.add(sides[code]);$(sides[code]).classList.add('down')
 }
 if(code==='KeyS'&&!e.repeat)serve()
})
window.addEventListener('keyup',e=>{
 if(sides[e.code]){buttons.delete(sides[e.code]);$(sides[e.code]).classList.remove('down')}
})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){clearInputs();pause();syncSound(true)}
 lastTick=performance.now()
})
window.addEventListener('blur',()=>{clearInputs();if(inRound()&&!blocked())pause()})
window.addEventListener('resize',()=>{resize();if(ready)repaint()})
$('game').addEventListener('contextmenu',e=>e.preventDefault())
let lastTick=0,bank=0,wasBlocked=false,lastDraw=0
function frame(t){
 requestAnimationFrame(frame)
 const dt=min(.08,max((t-lastTick)/1000,0));lastTick=t
 let stop=blocked()||document.hidden
 if(stop!==wasBlocked){
   clearInputs();syncSound(stop||!!modal);wasBlocked=stop
   return
 }
 if(stop)return
 if(modal||paused)return
 now+=dt;trackVista(dt)
 if(inRound()){
   bank+=dt
   while(bank>=STEP&&inRound()){
    physics(session,STEP);updateFX(STEP);bank-=STEP
   }
   if(inRound()){hud(session);soundtrack()}
 }else if(mode==='menu'&&t-lastDraw<26)return
 repaint();lastDraw=t
}
async function boot(){
 const entries=Object.entries({lemons:'terrace.webp',harbour:'diorama.webp',titles:'titles.webp',ice:'scoops.webp',chef:'chef.webp',logo:'edek-world.webp',port:'port.webp',sky:'sky.webp',fruit:'fruit.webp',cart:'cart.webp'})
 await Promise.all(entries.map(([k,url])=>new Promise((resolve,reject)=>{
  const im=art[k]=new Image()
  im.onload=resolve;im.onerror=reject;im.src='media/'+url
 })))
 try{rig=window.LodyChef?.()||null}catch{rig=null}
 makeLayers();loadVoices();initUI();resize();ready=true;home();repaint()
 $('scoopOnline').textContent=tr('Zagraj online','Play online')
 $('scoopOnline').hidden=!window.EdekParty?.available
 window.EWLiveGame={
  start(n){scoopRace=true;closeCard();start(n)},
  stop(){if(!scoopRace)return;scoopRace=false;clearInputs();closeCard();home()},
  sample(){
   const s=session,done=mode==='result'
   if(!s)return {score:0,progress:0,x:.5,y:1,done:false}
   const height=clip(s.list.length/MAX)
   return {score:s.score,progress:done?1:height,done,x:clip(.5+s.base/(2*LIMIT)),y:1-height}
  }
 }
 document.fonts.ready.then(()=>{resize();repaint()})
 lastTick=performance.now()
 requestAnimationFrame(frame)
}
boot().catch(e=>{console.error(e);document.getElementById('record').textContent=tr('Brak plików gry. Odśwież stronę.','Missing game files. Reload the page.')})
})()

