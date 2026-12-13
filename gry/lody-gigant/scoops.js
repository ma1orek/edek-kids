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
document.title=tr('Lody Gigant','Mega Scoops')+' | Edek World'
const flavors=tr(['Truskawka','Mięta','Wanilia','Czekolada','Jagoda','Mango','Malina ze śmietanką','Guma balonowa','Pistacja'],['Strawberry','Mint','Vanilla','Chocolate','Blueberry','Mango','Raspberry ripple','Bubblegum','Pistachio'])
const pointName=tr('pkt','pts')
const scoopsText=n=>n+' '+(pl?(n===1?'gałka':(n%10>=2&&n%10<=4&&floor(n/10)!==1)?'gałki':'gałek'):n===1?'scoop':'scoops')
const supplied=/^-?\d{1,15}$/.test(query.get('seed')||'')?Number(query.get('seed')):null
const newSeed=()=>supplied??floor(Math.random()*1e9)
const prefix='edek.megaScoops.v1.'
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
const flavorColors=['#fc5883','#44cba2','#ffbc54','#8f4435','#8665dc','#ff9329','#e65d84','#3ba8ff','#87c13f']
const palms=[[453, 302], [459, 295], [465, 287], [470, 278], [474, 269], [477, 259], [479, 249], [480, 239], [479, 228], [478, 216], [476, 205], [473, 194], [469, 183], [463, 172], [457, 162], [450, 152], [450, 152], [452, 157], [453, 163], [454, 169], [456, 176], [443, 145], [434, 139], [424, 135], [413, 132]]


// Distances in scoop diameters. An individual course is independent of viewport and device speed.
const STEP=1/120, MAX=24, RISE=.69
function course(seed){
 const r=randomFrom(seed),order=[0,1,2],deck=[3,4,5,6,7,8]
 for(let i=deck.length-1;i>0;i--){let j=floor(r()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 let prev=-1
 return Array.from({length:MAX},(_,i)=>{
   if(i>=3&&i%2===1&&deck.length)order.push(deck.pop())
   const options=order.filter(x=>x!==prev)
   prev=i<3?i:i<=13&&i%2===1?order[order.length-1]:options[floor(options.length*r())]
   return {id:prev,sign:r()>.5?1:-1,range:i===0?.52:i===1?.71:.79+.22*r(),
    speed:1.55+min(1.7,i*.085)+.21*r(),gust:i<3?0:(r()<.5?-1:1)*(.066+min(i,18)*.012+.036*r()),
    phase:r()*TAU,prize:i%4===3,style:floor(r()*5000)}
 })
}
function makeSession(seed){
 const s={seed,deck:course(seed),list:[],base:0,target:0,vel:0,lean:0,stress:0,step:'load',age:.44,time:0,score:0,perfect:0,combo:0,
  shield:false,save:0,beat:0,fly:null,cam:0,bob:0,cheer:0,caught:new Set(),unlocks:[],totalBonus:0,reason:'',elapsed:0,loose:[],loss:0}
 return s
}
const topOf=s=>s.list.at(-1)?.x??s.base
const item=s=>s.deck[min(MAX-1,s.list.length)]
const wind=s=>item(s).gust*(.8+.2*sin(s.time*2.7+item(s).phase))
const swing=s=>item(s).sign*item(s).range*cos(item(s).speed*(s.step==='aim'?s.age:0))
function inRange(s){return s.list.length===0?.59:s.list.length<4?.55:.49}
function shift(s,step){s.step=step;s.age=0}
function drop(){
 let s=session
 if(!inRound()||paused||blocked()||s.step!=='aim'||modal)return
 s.fly={x:swing(s),wind:wind(s),dur:.46-min(.13,s.list.length*.007),...item(s)}
 shift(s,'fall')
 tone('drop')
}
function land(s){
 const n=s.list.length, x0=topOf(s),fly=s.fly
 let error=fly.x+fly.wind-x0,d=abs(error)
 if(d>inRange(s)){
   if(s.shield){
    s.shield=false;s.combo=0;s.save=.65
    message(tr('Lodowa tarcza!','Ice shield!'),'#8cffff')
    tone('shield');spark(x0,0,18,'#bdfbff')
    error=0;d=.24
   }else{
    finishRound(s,'miss',error)
    return
   }
 }
 const exact=d<.144, good=d<.29
 s.combo=exact?s.combo+1:0
 if(exact){s.perfect++;s.cheer=.57;s.stress*=.38}
 if(s.combo>0&&s.combo%3===0){s.shield=true;s.save=.78;tone('shield')}
 let bonus=(exact?45+min(s.combo-1,4)*10:good?20:0)+(fly.prize?50:0)
 s.totalBonus+=bonus;s.score+=100+bonus
 const obj={id:fly.id,style:fly.style,prize:fly.prize,x:x0+error*.87,v:error*1.6,offset:exact?0:error*.58,age:0}
 s.list.push(obj);s.caught.add(obj.id)
 const fresh=!(book&1<<obj.id)
 if(fresh){book|=1<<obj.id;save(prefix+'tastes',book);s.unlocks.push(obj.id)}
 let msg=exact?(s.combo===1?tr('W punkt!','Perfect!'):tr('Seria ×','Streak ×')+s.combo):good?tr('Brawo!','Nice!'):tr('Uff!','Phew!')
 if(fly.prize)msg=tr('Złota gałka!','Golden scoop!')
 if(s.save>0)msg=tr('Lodowa tarcza!','Ice shield!')
 message(msg+'  +'+(100+bonus),exact||fly.prize?'#fff17a':'#fff')
 s.bob=1;shake=exact?.15:.36
 spark(obj.x,0,exact?27:13)
 tone(exact?'perfect':'land',s.combo)
 if(n===0)say('hop')
 else if((n===5||n===13)&&exact)say('wow')
 s.fly=null
 if(n+1===MAX){finishRound(s,'win');return}
 shift(s,'load')
}
function physics(s,dt){
 s.age+=dt;s.time+=dt
 s.cheer=max(0,s.cheer-dt);s.save=max(0,s.save-dt);s.bob*=exp(-5*dt)
 const n=s.list.length
 s.cam=mix(s.cam,n,1-exp(-8*dt))
 if(s.step==='end'){
   for(let p of s.loose){
    p.vy+=dt*14;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.spin*dt
   }
   if(s.age>1.8)results(s)
   return
 }
 const move=Number(buttons.has('right'))-Number(buttons.has('left'))
 if(move)s.target=clip(s.target+2.42*move*dt,-.84,.84)
 const last=s.vel
 s.vel+=((s.target-s.base)*180-s.vel*22)*dt
 s.vel=clip(s.vel,-3.6,3.6)
 const accel=(s.vel-last)/dt
 s.base+=s.vel*dt
 // Layer contact springs carry an inertial impulse up the tower. Elastic return decays with height.
 const w=wind(s)
 let axis=s.base, weighted=0
 for(let j=0;j<n;j++){
   let p=s.list[j],f=(j+1)/n
   p.age+=dt
   p.offset*=exp(-.095*dt)
   axis+=p.offset
   axis=mix(axis,s.base,.033)
   const below=j?s.list[j-1].x:s.base
   const aim=axis+w*(.38+.62*f)*min(1,n/8)+sin(2.35*s.time-.22*j)*.081*f*min(1,n/5)
   const stiffness=163-83*f*min(1,n/10)
   p.v+=(stiffness*(aim-p.x)+44*(below+p.offset-p.x)-(18-5*f)*p.v-.08*f*accel)*dt
   p.x=clip(p.x+p.v*dt,below-.34,below+.34)
   weighted+=(p.x-s.base)*(1+f)
 }
 s.lean=n?weighted/(1.5*n):0
 const risk=max(abs(s.lean)*1.48,abs(topOf(s)-s.base))
 s.stress=clip(s.stress+dt*(risk>.73?(risk-.7)*3.1+.36:-.9))
 if(s.stress>=1&&s.step!=='fall'){
   if(s.shield){s.shield=false;s.stress=0;s.list.forEach(p=>p.offset=0);message(tr('Uratowane!','Saved!'),'#79ffed');tone('shield')}
   else{finishRound(s,'tip',s.lean);return}
 }
 if(s.step==='load'&&s.age>=.72)shift(s,'aim')
 if(s.step==='fall'&&s.age>=s.fly.dur)land(s)
}
function serve(){
 const s=session
 if(!inRound()||paused||modal||blocked()||s.step!=='aim'||s.list.length<3)return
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
 clearInputs()
 shift(s,'end')
 s.cheer=safe?2:0
 s.loss=safe?0:1
 if(safe){
   message(reason==='win'?tr('Aż do gwiazd!','To the stars!'):tr('Podano!','Served!'),'#fff97c')
   spark(topOf(s),0,58)
   if(s.record)say(pl?'record':'wow')
   tone('win')
 }else{
   const r=randomFrom(s.seed+n)
   s.loose=s.list.map((p,j)=>({...p,y:(n-j)*RISE,rot:0,vx:(r()-.47)*4+Math.sign(direction)*j/n*2,vy:-2-r()*2,spin:r()*10-5}))
   if(s.fly)s.loose.push({...s.fly,x:s.fly.x+s.fly.wind,y:0,rot:0,vy:-2.7,vx:Math.sign(direction)*1.8,spin:6})
   message(reason==='quit'?tr('Gotowe!','Done!'):tr('Lawina!','Avalanche!'),'#fff1c1')
   shake=1;tone('oops');say('wow')
   spark(topOf(s),0,39)
 }
}


// Vector scenery is drawn into reusable depth planes.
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
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);g.fill()
}
function line(c,w,x,y,X,Y){
 g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
}
function local(x,y,scale,ang=0){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(scale,scale)
}
function cache(w,h,draw){
 const prev=g,c=document.createElement('canvas')
 c.width=round(w);c.height=round(h)
 g=c.getContext('2d');g.lineCap='round';g.lineJoin='round'
 draw();g=prev;return c
}
function star(x,y,r,c,a=0){
 local(x,y,r,a)
 path('M0 -1Q.08 -.08 .8 0Q.08 .08 0 1Q-.08 .08 -.8 0Q-.08 -.08 0 -1',c)
 g.restore()
}
function cloud(x,y,size){
 local(x,y,size)
 path('M-150 9Q-160 -8 -125 -15Q-110 -54 -78 -40C-66 -111 22 -111 42 -56Q98 -76 105 -24Q153 -23 154 5C117 26 -108 35 -150 9',grad(0,-35,0,30,'#fffefa','#fff8f1','#c8ebf9'))
 path('M-78 -29Q-63 -104 8 -79Q-57 -92 -78 -29M45 -47Q90 -72 102 -23Q84 -52 45 -47','#fff')
 oval('#ffffffbb',-148,30,29,3);oval('#fff9ec',98,39,48,3)
 g.restore()
}
function hill(x,y,r){
 local(x,y,r)
 path('M-187 0Q-198 -54 -139 -60Q-112 -137 -70 -97Q-5 -274 50 -100Q119 -119 124 -47Q191 -47 200 0',grad(0,-180,0,0,'#83c8da','#badfbb'))
 path('M-72 -91Q-28 -230 24 -148Q-19 -175 -72 -91M64 -92Q115 -108 120 -54Z','#f8f6c55c')
 g.restore()
}
function house(x,y,w,h,i){
 const wall=['#ffc07b','#ffe3bd','#f79285','#8ae1cc','#ffa3a7','#ffd37e'][i%6]
 const roof=['#e05e58','#4e86a9','#df6274','#e88b54'][i%4]
 local(x,y,1)
 fill(wall,0,0,w,h)
 fill('#90365427',w*.75,0,w*.25,h)
 fill('#99505640',0,0,w,13)
 fill('#fff2cf',0,4,w,4)
 rect('#ffa586',w*.65,-45,15,34,2);rect('#fff4cf',w*.65-3,-48,21,6,2)
 path('M-8 0L10 -27L'+(w-15)+' -27L'+(w+8)+' 0Z',roof)
 rect('#8d535d',-8,0,w+16,4,2)
 for(let a=1;a<5;a++)line('#ffffff39',2,5+a*(w-12)/5,-25,-7+a*(w+14)/5,-3)
 for(let a=0;a<3;a++)for(let row=0;row<4;row++){
  let ux=12+a*w*.31,uy=22+row*54
  rect('#fff4cf',ux-4,uy-3,26,34,6)
  rect('#386080',ux,uy,18,28,5)
  rect('#91dbea',ux+2,uy+3,14,13,3)
  fill('#fff5d5',ux+8,uy,2,27);rect('#fff2cd',ux-7,uy+25,32,6,3)
  if((i+a+row)%3===0){for(let j=0;j<5;j++)oval(j%2?'#fb496b':'#6aa04a',ux+j*5,uy+20,5);rect('#ce6244',ux-3,uy+23,25,6,2)}
 }
 g.restore()
}
function town(){
 const r=randomFrom(2347)
 for(let j=0;j<11;j++)hill(191*j,302,.5+r()*.9)
 fill(grad(0,296,0,500,'#41c9df','#66e4df','#81cbf2'),0,292,2000,525)
 for(let i=0;i<220;i++)rect('#fff5de77',r()*2000,295+r()*275,9+r()*48,1+r()*3,2)
 for(let k=0;k<8;k++){
  const x=k*278+r()*40,y=315+r()*55
  local(x,y,.5+r()*.6)
  path('M-35 0L33 0L21 10H-25Z','#c05b4f')
  line('#6c6283',2,0,0,0,-61)
  path('M-30 -6L-3 -57V-6Z','#fff2c3')
  path('M4 -49L26 -8H4Z',k%2?'#fff':'#ff949a')
  oval('#fffbe5a0',0,12,43,3)
  g.restore()
 }
 for(let j=0;j<16;j++){
  const x=130*j-24
  if(j===7||j===8)continue
  house(x,220+floor(r()*126),129,430,j+1)
 }
 for(let j=0;j<13;j++){
  const x=162*j-42
  if(j===6||j===7)continue
  house(x,385+floor(r()*150),163,405,j+4)
 }
 for(let j=0;j<35;j++){
  let x=r()*2050,y=485+r()*220
  for(let k=0;k<5;k++)oval(grad(x,y-48,x,y+34,'#c7e680','#62bc8b','#39898b'),x+r()*68,y+r()*34,26+r()*22)
 }
}
function balloon(x,y,size,red){
 local(x,y,size)
 const d='M0 -74C51 -74 72 -17 32 19L13 43H-13L-32 19C-72 -17 -51 -74 0 -74'
 path(d,red?'#ff686c':'#784de2')
 path('M0 -74Q-68 -57 -10 42H-5Q-37 -56 0 -74Q38 -56 6 42H11Q68 -57 0 -74','#fff4c4')
 path(d,grad(-42,0,46,16,'#ffffff3d','#fff0','#8c0f6d63'))
 line('#794060',2,-11,42,-8,57);line('#794060',2,11,42,8,57)
 rect('#c37840',-10,53,20,16,4);rect('#ffbb50',-12,53,24,5,2)
 g.restore()
}
function pennants(x,y,w,slope){
 local(x,y,1,slope)
 const pos=f=>Math.sin(f*PI)*w*.116
 g.beginPath();g.moveTo(0,0)
 for(let j=0;j<10;j++){
  let a=j/10,b=(j+1)/10
  g.lineTo(b*w,pos(b))
 }
 g.strokeStyle='#46507e';g.lineWidth=w*.006;g.stroke()
 for(let j=0;j<10;j++){
  let a=(j+.06)/10,b=(j+.94)/10
  local(a*w,pos(a),w/500,Math.atan2(pos(b)-pos(a),(b-a)*w))
  path('M0 0H44L25 61Z',palette[j%5])
  path('M0 0H44L15 10L25 61Z','#fff4')
  g.restore()
 }
 g.restore()
}
function background(level,menu=false){
 const scale=max(W/1960,H/870),horizon=H*(.58+.036*level),r=randomFrom(888)
 const gradient=grad(0,-H*(.8-level*.037),0,H*(1.15-level*.006),'#3233a9','#2270d2','#38c5ff','#adf6f7','#fff6c1')
 fill(gradient,0,0,W,H)
 let sx=W*.77,sy=H*(.137+.015*level)
 const halo=g.createRadialGradient(sx,sy,0,sx,sy,H*.37)
 halo.addColorStop(0,'#fffeb5ea');halo.addColorStop(.28,'#fffaca55');halo.addColorStop(1,'#fffbd000')
 fill(halo,0,0,W,H)
 if(level>9){
   g.save();g.globalAlpha=clip((level-9)/10)
   for(let j=0;j<58;j++)star(r()*W,r()*H,1+r()*H*.008,'#fff')
   g.restore()
 }
 for(let i=0;i<10;i++){
   let x=((r()*(W+430*scale)+now*(5+6*r())*scale)%(W+430*scale))-215*scale
   let y=H*((i*.179+.057+.019*level)%1.3-.16)
   let k=(.3+r()*.8)*scale
   g.drawImage(layers.cloud,x-170*k,y-100*k,340*k,150*k)
 }
 g.save();g.globalAlpha=.81
 g.drawImage(layers.town,W/2-1000*scale,horizon-292*scale,2000*scale,830*scale)
 g.restore()
 balloon(W*((menu?.92:.87)+.02*sin(now*.35)),H*((menu?.386:.29)+sin(now*1.1)*.018+.016*level),min(W/770,scale)*.79,true)
 balloon(W*(.08+sin(now*.24)*.027),H*(.34+cos(now*.87)*.012+.023*level),min(W/640,scale)*.48,false)
 if(menu){
   pennants(-W*.09,H*.098,min(W*.47,H*.76),-.24)
   pennants(W*.71,-H*.062,min(W*.46,H*.8),.28)
 }
 for(let i=0;i<18;i++){
  const t=now*.87+i*.83
  star(W*r(),H*(.02+.8*r()),scale*(4+7*r())*(.63+.37*cos(t)),'#fff',t*.13)
 }
}


function makeCone(){
 const shape='M22 33Q180 91 338 33L191 478Q180 507 169 478Z'
 g.save()
 g.clip(new Path2D(shape))
 fill(grad(15,35,346,35,'#c26a25','#ffa729','#ffbe55','#e58628','#ac4118'),0,0,360,500)
 const r=randomFrom(326)
 for(let i=0;i<5900;i++)oval(r()>.53?'#fff09237':'#b6391827',r()*360,r()*500,r()*2.2)
 for(let i=-16;i<17;i++)for(let m of [-1,1]){
  let x=180+i*43
  line('#ae441b94',12,x,3,x+m*480,502)
  line('#ffcf70',8,x,0,x+m*480,499)
  line('#fff0af',2,x,0,x+m*480,499)
 }
 fill(grad(26,0,318,0,'#7c28004a','#fff3b345','#ffe99210','#a1370463'),0,0,360,500)
 g.restore()
 path('M17 25Q180 79 343 25L333 68Q178 118 26 68Z',grad(13,0,340,0,'#a74a20','#ffc757','#ef932e','#a34a24'))
 path('M23 51Q176 104 337 49',null,'#ffe491',5)
 oval(grad(0,0,0,66,'#ffe7a0','#ec962b','#ba5a22'),180,34,170,34)
 oval(grad(0,6,0,54,'#742517','#b54f1f','#e98432'),180,31,158,24)
 path('M14 30Q46 69 192 63',null,'#ffe092',6)
}
function makeScoop(index){
 g.drawImage(art.ice,index%3*360,floor(index/3)*360,360,360,0,0,360,360)
 const r=randomFrom(98+index*17)
 for(let i=0;i<(index===2?27:18);i++){
  let a=r()*TAU,d=sqrt(r())*127,x=180+d*cos(a),y=137+d*.77*sin(a),f=r()*5
  g.save();g.translate(x,y);g.rotate(a+r()*3)
  let c=(index===1||index===3||index===8)?['#62291a','#451e22','#7c4220','#3d1c24'][i%4]:palette[i%6]
  if(index===4||index===6)c=index===6?'#eb2e60':'#492677'
  if(index===5)c=i%2?'#ff8b38':'#fff4a8'
  if(index===3||index===1||index===8){
   path('M-8 -4L-1 -9L10 -7L9 4L-5 8Z','#320e31a0')
   path('M-8 -6L-1 -11L10 -8L9 1L-5 6Z',c)
   path('M-8 -6L-1 -11L10 -8L-3 -7L-5 6Z','#ffdeba66')
  }else if(index===4||index===6){
   oval(c,0,0,7+f*.4)
   oval('#fff9',-3,-3,2)
  }else{
   rect('#62002762',-7,-2,15+f,8,4)
   rect(c,-7,-5,15+f,8,4)
   rect('#fff9',-5,-4,8,2,1)
  }
  g.restore()
 }
}
function makeLayers(){
 layers.cloud=cache(680,300,()=>{g.scale(2,2);cloud(170,100,1)})
 layers.town=cache(2000,830,town)
 layers.cone=cache(360,500,makeCone)
 layers.scoops=flavors.map((_,i)=>cache(360,360,()=>makeScoop(i)))
 layers.cart=cache(625,240,()=>{
   let red='#ed3567'
   path('M12 67Q35 208 101 210H535Q600 195 615 67Z',grad(0,100,0,224,'#9b284c','#6a264c','#312646'))
   for(let i=0;i<13;i++){
    let x=25+i*44
    rect(grad(0,95,0,190,...(i%2?['#fff5cd','#fffcf2','#ffc8b5']:['#ff4a79','#ff4161','#cb1a53'])),x,64,45,124,20)
   }
   rect(grad(0,40,0,100,'#fff2e3','#fff','#dde2ff','#7667ba'),3,42,619,56,25)
   rect(red,11,81,603,7,5)
   rect(grad(0,0,0,66,'#e43860','#ffd0c6','#ffe5d4','#ff7794'),8,15,609,50,24)
   rect('#9e345a',25,24,575,24,12)
   for(let i=0;i<3;i++){
     rect('#ac274f',66+170*i,23,149,30,13)
     for(let j=0;j<4;j++)oval(['#ffd154','#ff6980','#5fdcb5'][i],91+33*j+i*170,32+3*cos(j+i),23,18)
   }
   for(let j=0;j<3;j++)for(let m=0;m<8;m++)oval('#fff8',85+170*j+m*15,23+5*sin(m),4,2,-.4)
   rect('#fff9ee',178,55,269,153,65,'#ef4e78',6)
   g.drawImage(art.logo,199,66,227,126)
 })
}
function drawCone(x,y,d,b){
 local(x,y,d/360,b)
 g.drawImage(layers.cone,0,0,360,500,-180,-30,360,500)
 g.restore()
}
function drawScoop(id,x,y,d,a=0,bounce=0,prize=false){
 local(x,y,d/360,a)
 g.scale(1+bounce,1-bounce)
 if(prize){
  oval('#fff488',0,-2,168,152)
  for(let i=0;i<6;i++)star(168*cos(i*1.05+now),152*sin(i*1.05+now),26,'#fffba5',now)
 }
 g.drawImage(layers.scoops[id],-180,-166,360,360)
 if(prize)medal(84,-57,35)
 g.restore()
}
function medal(x,y,r){
 local(x,y,r/36,-.16)
 oval('#753c12',0,3,36)
 oval(grad(-24,-31,22,32,'#fffebb','#ffbe06','#ec7511'),0,0,35)
 oval('#ffb325',0,0,26);oval('#dc6d12',0,1,24)
 path('M0 -23 L7 -8L23 -6L11 5L14 21L0 14L-14 21L-11 5L-23 -6L-7 -8Z','#fff7a4')
 g.restore()
}
function cherry(x,y,r){
 local(x,y,r/50)
 path('M1 -25Q-14 -94 64 -121',null,'#573554',6)
 path('M19 -93Q17 -135 -61 -142Q-49 -92 19 -93',grad(-56,-132,5,-100,'#c9ef33','#25b76a'))
 let z=g.createRadialGradient(-20,-20,2,-5,-11,53)
 ;['#ffcff5','#ff4e78','#f00840','#b70042'].forEach((a,i)=>z.addColorStop(i/3,a))
 oval(z,0,0,50,45);oval('#fff',-20,-21,14,7,-.65)
 g.restore()
}
function spoon(x,y,toX,toY,d,flip){
 let dx=toX-x,dy=toY-y,len=Math.hypot(dx,dy)
 local(x,y,1,Math.atan2(dy,dx))
 const h=d*.126
 rect(grad(0,-h/2,0,h/2,'#445672','#fffafb','#d6e4ff','#6b7baf','#293257'),-d*.22,-h/2,len+d*.27,h,h/2)
 rect(grad(0,-h,0,h,'#4e1548','#ff5885','#f52261','#841959'),-d*.24,-h*.83,min(d*.51,len+.16*d),h*1.66,h*.68)
 rect('#ffa7b5',-d*.18,-h*.48,.18*d,h*.21,.02*d)
 g.restore()
 local(toX,toY,d/360,flip)
 path('M-184 -10 Q-163 107 0 101 Q167 103 184 -10Z',grad(-165,-15,159,51,'#3b4669','#a4b4d7','#fcf8f2','#8eb1ce','#424777','#ffc3a0'))
 oval(grad(0,-40,0,30,'#263252','#788abc','#ffffef'),0,-10,185,37)
 path('M-137 35Q-95 79 -26 81',null,'#ffffffaa',7)
 g.restore()
}
// The animated palm socket was projected from the Edek Kids skeleton for each pose.
function actor(X,Y,width,frame,cart=true){
 const f=clip(round(frame),0,24), k=width/540
 g.drawImage(art.edek,f%5*540,floor(f/5)*460,540,cart?356:460,X-width/2,Y,width,(cart?356:460)*k)
 if(cart){
   for(const i of [-1,1]) {
    const x=X+i*width*.27, y=Y+465*k
    oval('#fff8',x,y,width*.064,width*(.108+.028*sin(14*now)))
    oval('#7ffffd',x,y,width*.037,width*.088)
   }
   g.drawImage(layers.cart,X-width*.48,Y+305*k,width,width*240/625)
 }
 return [X+(palms[f][0]-270)*k,Y+palms[f][1]*k]
}
function held(hand,x,y,d,ball,tilt=0,scale=1){
 const by=y+.265*d
 spoon(hand[0],hand[1],x,by,d,tilt)
 if(ball&&scale)drawScoop(ball.id,x,y+.18*d*(1-scale),d*scale,.06*sin(now*2),0,ball.prize)
 if(ball&&scale>.3){
   local(x,by,d/360,tilt)
   path('M-185 -10Q0 44 185 -10Q170 40 127 62Q-4 101 -127 62Q-164 44 -185 -10',grad(-178,0,153,32,'#495779','#cadff3','#fffff8','#6785b3','#ffc7ac'))
   path('M-183 -10Q0 46 183 -10',null,'#f5feff',9)
   g.restore()
 }
}


function titleScene(cover=false){
 const wide=W/H>1.16,unit=cover?min(H,W*.565):wide?min(H,W*.66):min(W,H*.66)
 const center=cover?W*.55:wide?W*.707:W*.519
 const y=cover?H*.536:wide?H*.546:H*.493
 const k=cover?H*1.26:wide?min(H*.728,W*.49):min(W*.853,H*.41)
 const rx=center-k*(cover?.303:wide?.334:.247), ry=y-k*(wide?.342:.323), cx=center+k*(wide?.367:.333),cy=y+k*.14
 const tick=cover?0:now
 const d=.317*k
 const hop=cover?0:Math.pow(max(0,cos(tick*2.05-1.55)),6)
 const toss=cover?0:smooth(sin(1.02*tick+.3))*hop
 const hand=actor(rx,ry+(sin(tick*2.35)*.012-.012*hop)*k,k*1.012,cover?16:16+3*(.5+.5*sin(tick*2.35))+5*hop)
 const a=sin(tick*2.15)*.058
 drawCone(cx,cy,d*1.096,a)
 drawScoop(3,cx+.015*k,cy-.106*k,d*1.04,a)
 drawScoop(1,cx-.016*k+.058*a*k,cy-.294*k,d,0)
 const bounce=abs(sin(tick*1.5))
 drawScoop(2,cx+.002*k+a*k*.25,cy-.48*k-k*.026*bounce,d*.96,.14*a,.04*(1-bounce))
 cherry(cx+.034*k+a*k*.25,cy-.634*k-k*.026*bounce,d*.123)
 const X=center+k*(wide?.042:.063)+sin(2.35*tick)*k*.025, Y=y-k*.258-.025*k*cos(tick*2.35)
 held(hand,X,Y,d*.9,toss>.07?null:{id:0},-.055-.08*toss)
 if(toss>.07)drawScoop(0,X-.013*toss*k,Y-k*(wide?.127:.06)*toss,d*.9,.14*toss)
 const r=randomFrom(731)
 for(let j=0;j<20;j++){
   const x=center+k*(r()-.47),v=y+k*(r()-.51)
   if(Math.hypot(x-rx,v-(ry+.18*k))<k*.22||v>y+.38*k)continue
   if(j%3===0)star(x,v,k*(.014+.014*r())*(1+.32*sin(tick*2+j)),j%2?'#fffda5':'#fff',j+.5*tick)
   else{
    local(x,v,k*.0016,j*4+tick)
    rect(palette[j%5],-4,-10,8,20,4)
    g.restore()
   }
 }
}
function message(text,hue){tip=text;tipLeft=1.04;tipHue=hue}
function spark(x,y,count,hue){
 for(let i=0;i<count;i++){
  const a=Math.random()*TAU,d=.52+Math.random()*1.7
  fx.push({x,y,vx:cos(a)*d,vy:sin(a)*d-1.6,time:.65+Math.random()*.37,rot:a,size:.035+Math.random()*.046,c:hue||palette[i%6],tw:i%3===0})
 }
}
function updateFX(dt){
 tipLeft=max(0,tipLeft-dt);shake*=exp(-7*dt)
 for(let p of fx){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*6;p.time-=dt;p.rot+=dt*4}
 fx=fx.filter(p=>p.time>0)
}
function outlineText(txt,x,y,h,c,limit){
 g.font=h+'px Lilita, sans-serif';g.textAlign='center';g.textBaseline='middle'
 g.lineWidth=h*.19;g.strokeStyle='#4b214d';g.strokeText(txt,x,y+2,limit)
 g.lineWidth=h*.137;g.strokeText(txt,x,y,limit)
 g.fillStyle=c;g.fillText(txt,x,y,limit)
}
function view(s){
 const portrait=W/H<.86
 const top=stageTop, A=max(124,stageEnd-stageTop)
 const layersShown=clip((A/33-4.34)/RISE,3.6,8.7)
 const reveal=s.step==='end'&&!s.loss?smooth((s.age-.18)/.83):0
 const d=min(W*.227,A/(4.34+RISE*mix(min(layersShown,s.cam),s.cam,reveal)))
 const gap=max(0,A-(4.34+RISE*s.cam)*d)
 const cx=W*(portrait?.575:.537)
 const ax=top+d*.635+gap*.28
 const rim=ax+d*(2.236+RISE*s.cam)+gap*.67
 const goal=rim-d*(.375+s.list.length*RISE)
 return {portrait,top,A,d,cx,ax,rim,goal}
}
function playScene(s){
 const n=s.list.length
 const {portrait,top,A,d,cx,ax,rim,goal}=view(s)
 const bx=cx+s.base*d, tx=cx+topOf(s)*d
 const end=s.step==='end', miss=s.loss, loading=s.step==='load', dropping=s.step==='fall'
 const extra=loading?1-smooth((s.age-.17)/.55):dropping?smooth(s.age/s.fly.dur):0
 const flight=dropping?clip(s.age/s.fly.dur):0
 const x=cx+(dropping?s.fly.x:swing(s))*d
 const handler=min(W*.464,A*(portrait?.53:.74))
 const cartX=min(cx-d*1.89-handler*.28,portrait?W*.198:cx-min(W*.31,A*.72))
 const heroX=max(handler*.43,cartX)-clip(handler*.84-(x-d*.44),0,handler*.105)
 const heroY=max(top+14,min(stageEnd-handler*1.015,ax-handler*.158+d*.29))+sin(s.time*3)*handler*.014
 let frame=loading?15*(1-extra):dropping?15*(1-extra):s.cheer>0?16+8*sin(PI*s.cheer/.58):16+4*(.5+.5*sin(s.age*item(s).speed))
 if(end)frame=miss?6+5*sin(s.age*10):22+2*sin(12*s.age)
 const hand=actor(heroX,heroY,handler,frame)
 const tubX=heroX+.31*handler,tubY=heroY+handler*.596
 const scoopY=ax+d*.02*sin(now*3.4)
 if(!end){
   const f=dropping?smooth((flight-.18)/.82):extra
   const spoonX=mix(x,tubX,f),spoonY=mix(scoopY,tubY-d*.19,f)-sin(f*PI)*d*.39
   const ballScale=loading?.09+.91*smooth(s.age/.34):1
   held(hand,spoonX,spoonY,d,dropping?null:item(s),dropping?-1.35*sin(PI*flight):-.08*f,ballScale)
   if(dropping){
     const u=flight*flight
     drawScoop(s.fly.id,x+s.fly.wind*u*d,mix(scoopY,goal,u),d,.32*flight,0,s.fly.prize)
   }
 }else if(miss&&s.age>.62){
   const k=smooth((s.age-.62)/.28)
   drawScoop(item(s).id,heroX,heroY+.04*handler,handler*.39*k,-.22)
   cherry(heroX+handler*.06,heroY-.102*handler,.049*handler*k)
 }
 if(rim+d*1.3<stageEnd+10)oval('#4420433b',bx,rim+1.32*d,d*.46,.058*d)
 drawCone(bx,rim,d*1.06,clip(s.lean,-.8,.8)*.16)
 if(!miss)for(let j=0;j<n;j++){
   const p=s.list[j],px=cx+p.x*d,py=rim-d*(.375+j*RISE)
   if(py>H+d)continue
   const squash=.159*exp(-p.age*8)*sin(27*p.age)
   const z=j>0?p.x-s.list[j-1].x:p.x-s.base
   if(j||n)oval('#4814373d',px,py+d*.31,d*.311,d*.112)
   drawScoop(p.id,px,py,d,.29*z+.028*sin(2*p.style),squash,p.prize)
 }
 if(miss){
   for(const p of s.loose)drawScoop(p.id,cx+p.x*d,goal+p.y*d,d,p.rot,0,p.prize)
   const k=smooth((s.age-.31)*1.78)
   for(let j=0;j<13;j++){
     let a=j*7.34,d1=max(W/8,d)*1.15
     drawScoop(j%9,j*W/11,H+(1.25-k*1.35+sin(a)*.23)*d1,d1,a+k,.14*k)
   }
 }else if(end){
   const k=smooth(s.age/.4)
   cherry(tx,goal+d*.094+(1-k)*(-H*.23),d*.186)
   for(let j=0;j<12;j++)star(tx+cos(now*2+j*PI/6)*d*1.3,goal+d*.067+sin(now*2+j*PI/6)*d*.7,.102*d,'#fff8ac',j)
 }else if(s.step==='aim'){
   const ahead=x+wind(s)*d,catchable=abs(ahead-tx)/d<inRange(s)
   const c=abs(ahead-tx)<d*.144?'#fff48d':catchable?'#f7ffff':'#ffd9ee'
   for(let j=0;j<8;j++){
    const u=(j/8+.15+(s.age*1.3%1)/8)*.89
    if(u>.91)continue
    let px=mix(x,ahead,u),py=mix(ax+.61*d,goal+.187*d,u)
    oval('#25356066',px,py,3.8);oval(c,px,py,2.4)
   }
   const y=goal+.22*d
   g.beginPath();g.ellipse(tx,y,d*.306,d*.061,0,0,TAU)
   g.strokeStyle='#381c5566';g.lineWidth=6;g.stroke()
   g.strokeStyle=c;g.lineWidth=3.5;g.stroke()
   star(tx,y,d*.083,'#fff385',0)
   if(s.shield){
    g.beginPath();g.arc(tx,y,d*.75,PI*.95,PI*2.05)
    g.strokeStyle='#d2fffa';g.lineWidth=5;g.stroke()
   }
 }
 if(!end&&s.stress>.04){
  let y=clip(goal+1.35*d,top+18,stageEnd-12)
  rect('#552451',tx-60,y,120,14,7)
  rect('#ff5353',tx-57,y+3,114*s.stress,8,4)
  outlineText(tr('Wyrównaj!','Steady!'),tx,y-14,21,'#fff8bc',130)
 }
 for(let p of fx){
   const size=d*p.size*clip(p.time*5)
   local(cx+p.x*d,goal+p.y*d,size,p.rot)
   if(p.tw)star(0,0,1.4,p.c);else rect(p.c,-.52,-1,1.04,2,.48)
   g.restore()
 }
 if(tipLeft>0){
   const f=clip(tipLeft*5)
   g.save();g.globalAlpha=f
   const fs=clip(min(W*.067,H*.055),19,46)
   let x1=end?W*.5:clip(tx+d*.68,W*.36,W*.70)
   const y1=end?(miss?H*.56:H*.73):clip(goal-d*(.6+(1-tipLeft)*.43),top+fs,stageEnd-fs)
   outlineText(tip,x1,y1,fs*(1+.095*sin(tipLeft*11)),tipHue,W*.57)
   g.restore()
 }
}
function repaint(){
 g=ctx
 g.setTransform(dpr,0,0,dpr,0,0)
 g.lineJoin='round';g.lineCap='round'
 const show=mode==='menu'
 background(show?0:session.cam,show)
 if(show){titleScene();return}
 g.save()
 g.translate(shake*4*sin(now*74),shake*5*cos(now*55))
 playScene(session)
 g.restore()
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
function tone(type,num=1){
 if(type==='drop')note(730,.129,.15,0,'sine',220)
 if(type==='land'||type==='perfect'){
   note(232,.21,.23,0,'sine',71)
   const f=[523.25,659.3,784,1046.5,1318.6][clip(num-1,0,4)]
   note(f,.23,.17,.019,'triangle',f*1.013)
   if(type==='perfect')note(f*1.5,.4,.14,.093)
 }
 if(type==='tap')note(475,.105,.15,0,'sine',815)
 if(type==='win'||type==='shield'){
  const chords=type==='win'?[523,659,784,1046,1318,1568]:[1046,1568,2093]
  chords.forEach((f,i)=>note(f,.49,.108,i*.099,'triangle'))
 }
 if(type==='oops'){
  note(610,.57,.17,0,'triangle',82)
  for(let i=0;i<6;i++)note(190+45*i,.187,.18,.4+.087*i,'sine',115)
 }
}
const melody=[76,0,79,81,0,79,0,72, 74,0,77,0,72,0,69,0, 72,76,0,79,0,81,83,0, 81,0,79,0,0,0,67,0,
 76,0,79,81,0,84,0,81, 79,0,76,0,72,0,69,0, 71,74,0,77,0,76,74,0, 72,0,0,0,0,0,0,0]
const hz=n=>440*Math.pow(2,(n-69)/12)
function soundtrack(){
 if(!music||stopped||muted||!ac||!inRound()||session.step==='end')return
 if(ac.currentTime+.072<tickAt)return
 const delay=max(0,tickAt-ac.currentTime)
 tickAt=max(tickAt,ac.currentTime)+.226
 const key=melody[beat],root=[48,41,45,43,48,41,43,48][beat>>3]
 if(key){note(hz(key),.32,.050,delay);note(hz(key+12),.191,.014,delay)}
 if(beat%4===0)note(hz(root),.46,.079,delay,'triangle')
 if(beat%4===2){note(hz(root+19),.17,.029,delay);note(hz(root+12),.21,.042,delay)}
 if(beat%2===1)note(820,.056,.016,delay,'triangle',140)
 beat=(beat+1)%melody.length
}


const paths={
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
const pic=[]
function label(key,text,shape){
 const node=$(key);node.setAttribute('aria-label',text);node.title=text
 if(shape)node.innerHTML=icon(shape)
}
function updateMute(){label('mute',muted?tr('Włącz dźwięk','Sound on'):tr('Wycisz','Mute'),muted?'mute':'speaker')}
function tally(){return flavors.reduce((v,_,i)=>v+Number(!!(book&1<<i)),0)}
function recordLabel(){
 $('record').innerHTML=icon('cup')+tr('Rekord','Best')+' '+best+' '+pointName+' · '+scoopsText(high)
 $('collection').innerHTML=pic[0]+tally()+'/9'
}
function initUI(){
 flavors.forEach((v,i)=>pic.push(ballPic(i)))
 label('scene',tr('Edek z łyżką lodów i rożek','Edek with a scoop and a cone'))
 label('collection',tr('Kolekcja smaków','Flavour collection'))
 label('pause',tr('Pauza','Pause'),'pause');label('question',tr('Jak grać?','How to play'))
 label('left',tr('Rożek w lewo','Move cone left'),'left')
 label('right',tr('Rożek w prawo','Move cone right'),'right')
 $('solo').innerHTML=icon('play')+tr('Graj','Play')
 $('duo').innerHTML=icon('people')+tr('Dwie osoby','Two players')
 label('title',tr('Lody Gigant','Mega Scoops'))
 $('title').innerHTML=tr('LODY GIGANT','MEGA SCOOPS').split(' ').map(word=>'<span>'+[...word].map(c=>'<i>'+c+'</i>').join('')+'</span>').join('')
 $('drop').innerHTML=icon('drop')+tr('Zrzuć','Drop')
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
 $('card').innerHTML='<h2 id="heading">'+title+'</h2>'+body
 $('veil').hidden=false
 $('card').scrollTop=0
 clearInputs()
 syncSound(true)
}
function closeCard(){modal='';$('veil').hidden=true;paused=false;syncSound(blocked()||document.hidden)}
function instructions(){
 dialog('help',tr('Jak grać?','How to play'),'<div class="steps">'+
  para(icon('drop')+tr('Gdy gałka jest nad celem, dotknij ekranu lub naciśnij spację.','Tap or press Space when the scoop is above the target.'))+
  para(icon('left')+tr('Przeciągnij palcem lub użyj strzałek, żeby przesunąć rożek. Wyrównuj wieżę łagodnie.','Drag or use the arrow keys to move the cone. Make gentle moves to steady it.'))+
  para(icon('wind')+tr('Wiatr znosi gałki. Kropki pokazują, gdzie spadną.','Wind pushes scoops sideways. The dots show where they’ll land.'))+
  para(icon('star')+tr('Złota gałka daje 50 pkt więcej. Traf w środek trzy razy z rzędu, a lodowa tarcza uratuje wieżę.','Gold adds 50 points. Hit the centre three times in a row to earn a shield that saves your tower once.'))+
  para(icon('serve')+tr('Od trzeciej gałki możesz podać lody za dodatkowe 15 pkt za każdą gałkę. Za 24 gałki dostaniesz 600 pkt premii!','Serve after 3 scoops for 15 extra points per scoop. Reach 24 for a 600-point bonus!'))+
  '</div>'+switchers()+choose('back',tr('Rozumiem','Got it'),'serve','primary'))
}
function shelf(){
 let tiles=flavors.map((name,i)=>'<div>'+pic[i].replace('miniBall',book&1<<i?'miniBall':'miniBall locked')+(book&1<<i?name:'?')+'</div>').join('')
 dialog('shelf',tr('Smaki','Flavours')+' '+tally()+'/9','<div class="shelf">'+tiles+'</div>'+para(tally()===9?tr('Masz komplet!','You found them all!'):tr('Złap gałkę, żeby dodać jej smak do kolekcji.','Catch a scoop to add its flavour to your collection.'))+choose('back',tr('Wróć','Back'),'left','primary'))
}
function pause(){
 if(!inRound()||session.step==='end'||modal||blocked())return
 paused=true
 dialog('pause',tr('Pauza','Paused'),para(scoopsText(session.list.length)+' · '+session.score+' '+pointName)+
 para(tr('Przeciągaj rożek. Dotknij ekranu lub naciśnij spację, żeby zrzucić gałkę.','Drag the cone. Tap or press Space to drop a scoop.'))+
 switchers()+choose('mute',muted?tr('Włącz dźwięk','Sound on'):tr('Wycisz wszystko','Mute all'),muted?'mute':'speaker')+
 choose('back',tr('Graj dalej','Resume'),'play','primary')+choose('quit',session.list.length>=3&&session.step==='aim'?tr('Podaj deser','Serve now'):tr('Przerwij grę','Leave game')))
}
function reportCard(){
 const r=result,p1=duel?.first,first=duel&&!p1
 const head=first?tr('Koniec tury 1','Turn 1 complete'):p1?(p1.score===r.score?tr('Remis!','It’s a tie!'):tr('Wygrywa gracz ','Player ')+(p1.score>r.score?1:2)+tr('!',' wins!')):r.reason==='quit'?tr('Twój wynik','Your score'):r.record?tr('Nowy rekord!','New record!'):r.reason==='win'?tr('Wieża do nieba!','Sky-high tower!'):r.reason==='served'?tr('Smacznego!','Enjoy!'):tr('Lodowa lawina!','Ice cream avalanche!')
 const duelInfo=p1?'<div class="duelScores">'+[p1,r].map((v,i)=>'<div class="'+(v.score===max(p1.score,r.score)?'leader':'')+'">'+tr('Gracz ','Player ')+(i+1)+'<strong>'+v.score+' '+pointName+'</strong>'+scoopsText(v.height)+'</div>').join('')+'</div>':'<div class="big">'+r.score+' '+pointName+'</div><div class="details">'+scoopsText(r.height)+' · '+tr('W punkt','Perfect')+' ×'+r.perfect+' <span class="bonus">'+tr('Premie','Bonuses')+' +'+r.bonus+' '+pointName+'</span></div>'
 const fresh=r.unlocks.length?'<div class="extras">'+r.unlocks.map(i=>pic[i]).join('')+'<b>'+tr('Nowe smaki','New flavours')+' +'+r.unlocks.length+'</b></div>':''
 const extra=first?para(tr('Podaj urządzenie drugiej osobie. Układ zostaje ten sam.','Pass the device to player two. Same scoops, same wind.')):row(choose('league',tr('Liga','League'),'cup'),choose('share',tr('Pokaż wynik','Share score'),'share'))
 dialog('result',head,duelInfo+
  '<small>'+tr('Rekord','Best')+' '+best+' '+pointName+' · '+scoopsText(high)+'</small>'+fresh+
  (first?extra:'')+
  choose(first?'pass':'rematch',first?tr('Gracz 2','Player 2'):tr('Rewanż','Rematch'),first?'people':'retry','primary')+
  (first?'':extra)+row(!first&&supplied===null?choose('again',tr('Nowy układ','New mix'),'play'):'',choose('menu',tr('Menu','Menu'),'home')))
}
function results(s){
 if(!inRound())return
 mode='result'
 $('hud').hidden=true;$('tools').hidden=true
 const detail=scoopsText(s.list.length)+' · '+tr('w punkt','perfect')+' ×'+s.perfect+' · '+tr('premie','bonuses')+' +'+s.totalBonus
 result={score:s.score,detail,perfect:s.perfect,bonus:s.totalBonus,height:s.list.length,seed:s.seed,record:s.record,unlocks:s.unlocks,reason:s.reason}
 let list=[]
 try{list=JSON.parse(read(prefix+'board')||'[]').filter(v=>Number.isSafeInteger(v.score)&&Number.isSafeInteger(v.height))}catch{}
 list.push({score:s.score,height:s.list.length})
 save(prefix+'board',JSON.stringify(list.sort((a,b)=>b.score-a.score).slice(0,5)))
 reportCard()
 sdkCall('finish',{score:s.score,detail})
}
function league(){
 if(typeof window.EdekWorld?.open==='function'){sdkCall('open','league');return}
 let list=[]
 try{list=JSON.parse(read(prefix+'board')||'[]').filter(v=>Number.isSafeInteger(v.score)&&Number.isSafeInteger(v.height))}catch{}
 dialog('league',tr('Liga na tym urządzeniu','On this device'),list.map((v,i)=>para((i+1)+'. '+v.score+' '+pointName+' · '+scoopsText(v.height))).join('')+choose('result',tr('Wróć','Back'),'left','primary'))
}
function share(){
 if(typeof window.EdekWorld?.share==='function'){sdkCall('share');return}
 const web=/^https?:$/.test(location.protocol)&&!['localhost','127.0.0.1'].includes(location.hostname)
 dialog('share',tr('Mój deser','My dessert'),para('Edek World · '+tr('Lody Gigant','Mega Scoops'))+'<div class="big">'+result.score+' '+pointName+'</div>'+para(result.detail)+para(tr('Ten sam układ','Same challenge')+' #'+result.seed)+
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
 sdkCall('start')
}
function hud(s){
 const n=s.list.length
 const key=[s.score,s.step,s.shield,n,s.stress>.04].join('-')
 if(key===oldHUD)return
 oldHUD=key
 const end=s.step==='end',aim=s.step==='aim'
 $('controls').hidden=end
 $('pause').disabled=end
 $('score').innerHTML=icon('star')+s.score
 $('height').innerHTML=pic[0]+n
 $('turn').textContent=tr('Gracz ','Player ')+(duel?.first?'2  ·  '+duel.first.score+' '+pointName:'1')
 $('serve').hidden=!aim||n<3
 $('taste').hidden=end
 $('taste').innerHTML=pic[item(s).id]+flavors[item(s).id]
 const gust=item(s).gust
 $('weather').innerHTML=(s.shield?'❄ ':icon('wind'))+(gust?(gust<0?'←':'→').repeat(abs(gust)>.24?3:abs(gust)>.14?2:1):tr('Cisza','Calm'))
 $('drop').classList.toggle('wait',!aim)
 const touch=usingTouch
 $('coach').textContent=n===0?(touch?tr('Dotknij, gdy gałka jest nad rożkiem','Tap when the scoop is above the cone'):tr('Kliknij lub naciśnij spację, żeby zrzucić gałkę','Click or press Space to drop a scoop')):n===1?(touch?tr('Przeciągaj rożek na boki','Drag the cone sideways'):tr('Przesuwaj rożek strzałkami ← →','Move the cone with ← →')):s.shield?tr('Tarcza chroni przed upadkiem','Shield saves one fall'):n===3?tr('Wiatr! Obserwuj kropki','Wind! Watch the dots'):n===4?tr('Podaj deser lub buduj dalej','Serve or keep stacking'):tr('W punkt','Perfect')+' ×'+s.combo+'   ·   '+n+' / '+MAX
 $('status').textContent=n+' / '+MAX+', '+s.score+' '+pointName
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
   if(session.list.length>=3&&session.step==='aim')finishRound(session,'served')
   else finishRound(session,'quit')
   break
 case 'question':instructions();break
 case 'collection':shelf();break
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
 if(pointer.moved)session.target=clip(pointer.base+dx/view(session).d,-.84,.84)
})
canvas.addEventListener('pointerup',e=>{
 if(pointer?.id!==e.pointerId)return
 if(!pointer.moved)drop()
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
window.addEventListener('resize',resize)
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
 if(modal||paused){
   if(!lastDraw||t-lastDraw>450){repaint();lastDraw=t}
   return
 }
 now+=dt
 if(inRound()){
   bank+=dt
   while(bank>=STEP&&inRound()){
    physics(session,STEP);updateFX(STEP);bank-=STEP
   }
   if(inRound()){hud(session);soundtrack()}
 }else if(mode==='menu'&&t-lastDraw<31)return
 repaint();lastDraw=t
}
async function boot(){
 const entries=Object.entries({ice:'gelato.webp',edek:'edek.webp',logo:'edek-kids.png'})
 await Promise.all(entries.map(([k,url])=>new Promise((resolve,reject)=>{
  const im=art[k]=new Image()
  im.onload=resolve;im.onerror=reject;im.src='media/'+url
 })))
 makeLayers();loadVoices();initUI();resize();ready=true;home()
 document.fonts.ready.then(resize)
 lastTick=performance.now()
 requestAnimationFrame(frame)
}
boot().catch(()=>{document.getElementById('record').textContent=tr('Brak plików gry. Odśwież stronę.','Missing game files. Reload the page.')})
})()

