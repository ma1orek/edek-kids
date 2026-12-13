(() => {
'use strict'
const $=id=>document.getElementById(id), E=() => window.EdekWorld
const ram=new Map()
const store={
 get(k,d){
  if(ram.has(k))return ram.get(k)
  try{return JSON.parse(localStorage.getItem('edek.salon.'+k))??d}catch{return d}
 },
 set(k,v){
  ram.set(k,v)
  try{localStorage.setItem('edek.salon.'+k,JSON.stringify(v));return true}catch{return false}
 }
}
const q=new URLSearchParams(location.search)
let lang=q.get('lang')
if(!['en','pl'].includes(lang))try{lang=localStorage.getItem('edek.lang')}catch{}
if(!['en','pl'].includes(lang))lang=/^pl\b/i.test(navigator.language)?'pl':'en'
const t=(a,b)=>lang==='pl'?a:b
document.documentElement.lang=lang
const title=t('Edek fryzjer','Edek’s Salon'),unit=t('pkt','pts')
document.title=title+' | Edek World'
const {cos,sin,PI,abs,max,min,hypot,floor,round,sqrt,pow}=Math,tau=2*PI
const clip=(v,l=0,h=1)=>max(l,min(h,v)),mix=(x,y,n)=>x+(y-x)*n
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const colors=[
 ['#ffe3bd','#ffb04a','#fd6922','#c6371b','#8b2437'],
 ['#ffe4f2','#ff92bd','#ff4382','#dc1662','#94154f'],
 ['#fbecff','#dfadff','#ae62ff','#7830d7','#421068'],
 ['#dcffff','#6de9ff','#309cfa','#365ce0','#242887'],
 ['#e5fff4','#65ffe0','#14d5b9','#0197a3','#215782'],
 ['#faffde','#d4ff66','#74d436','#249364','#17615a'],
 ['#fffce2','#ffe87c','#ffbe28','#e9761a','#ad3e1b'],
 ['#fff','#eaefff','#bfcee9','#8695c9','#44497b'],
 ['#cdc6ff','#897fa9','#454063','#27203f','#121122'],
 ['#ffefa0','#ffb368','#f94d46','#c01e42','#8f2246']
]
const names=[t('Mandarynka','Tangerine'),t('Malina','Berry'),t('Fiołek','Violet'),t('Błękit','Blue'),t('Mięta','Mint'),t('Limonka','Lime'),t('Miód','Honey'),t('Perła','Pearl'),t('Noc','Midnight'),t('Wiśnia','Cherry'),t('Tęcza','Rainbow')]
const pets=[
 {name:'Kiki',fur:['#ffefb0','#ffca68','#ff9e38','#e76a2a','#ab3828'],hair:9,iris:'#16b9ac',cape:2},
 {name:'Fifi',fur:['#fffdfd','#ffe8ef','#ffc6de','#e685ac','#ad5076'],hair:2,iris:'#6e4fe2',cape:4},
 {name:'Bruno',fur:['#fff2cb','#ffd699','#d28a53','#af5a37','#743137'],hair:6,iris:'#4ba2f9',cape:3},
 {name:'Pola',fur:['#faffff','#e5f5ff','#bcdaf1','#8799c0','#5b628c'],hair:4,iris:'#b37cfb',cape:1}
]
const labels=[t('Tnij','Cut'),t('Czesz','Comb'),t('Kręć','Curl'),t('Myj','Wash'),t('Susz','Dry'),t('Zapuść','Grow'),t('Farbuj','Dye'),t('Ozdób','Clips')]
const tips=[
 t('Przeciągnij nożyczkami po włosach','Swipe the scissors across the hair'),
 t('Pociągnij pasmo w lewo lub w prawo','Pull a lock to the left or right'),
 t('Dotknij pasma, żeby je zakręcić','Tap a lock to curl it'),
 t('Rozprowadź pianę po włosach','Rub the bubbles into the hair'),
 t('Przesuń po włosach, żeby je unieść','Sweep over the hair to lift it'),
 t('Przytrzymaj, żeby włosy odrosły','Hold to grow the hair back'),
 t('Wybierz kolor i pomaluj pasma','Choose a color and paint the locks'),
 t('Przypnij ozdobę. Dotknij jej, żeby ją zdjąć','Tap to pin a clip. Tap it again to remove it')
]
const clips=[t('Kokarda','Bow'),t('Gwiazdka','Star'),t('Kwiat','Flower'),t('Serce','Heart'),t('Korona','Crown'),t('Motyl','Butterfly')]
const scene=$('scene'),ctx=scene.getContext('2d',{alpha:false})
let c=ctx
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const img=src=>Object.assign(new Image(),{src}),robot=img('edek.webp'),logo=img('edek-kids.png')
const save=(x=0,y=0,r=0,w=1,h=w)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(w!==1||h!==1)c.scale(w,h)}
const end=()=>c.restore()
function fill(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.lineJoin=c.lineCap='round';c.lineWidth=w;c.strokeStyle=s;c.stroke()}}
function path(d,f,s,w){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineJoin=c.lineCap='round';c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}return p}
function oval(x,y,a,b,f,s,w,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,tau);fill(f,s,w)}
function rect(x,y,a,b,r,f,s,w){c.beginPath()
 if(c.roundRect)c.roundRect(x,y,a,b,r)
 else{
  r=min(r,a/2,b/2)
  c.moveTo(x+r,y);c.arcTo(x+a,y,x+a,y+b,r);c.arcTo(x+a,y+b,x,y+b,r)
  c.arcTo(x,y+b,x,y,r);c.arcTo(x,y,x+a,y,r);c.closePath()
 }
 fill(f,s,w)}
function stops(g,cc){cc.forEach((v,i)=>Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(cc.length-1),v));return g}
const grad=(x,y,a,b,...cc)=>stops(c.createLinearGradient(x,y,a,b),cc),rad=(x,y,r,...cc)=>stops(c.createRadialGradient(x,y,0,x,y,r),cc)
function shade(x,y,a,b,col='#5323455c'){save(x,y,0,a,b);oval(0,0,1,1,rad(0,0,1,col,col.slice(0,7)+'00'));end()}
function star(x,y,r,col,n=4,rot=0,f=.42,s=null,w=1){
 c.beginPath()
 for(let j=0;j<n*2;j++){let a=rot+j*PI/n,R=j%2?r*f:r;c.lineTo(x+sin(a)*R,y-cos(a)*R)}
 c.closePath();fill(col,s,w)
}
function heart(x,y,r,col,s,w){
 save(x,y,0,r/20)
 path('M0 19C-35 -3 -12 -24 0 -10C12 -24 35 -3 0 19Z',col,s,w);end()
}
function text(str,x,y,size,color,align='center',face='Baloo'){
 c.font='800 '+size+'px '+face+',sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y)
}
function capture(w,h,draw){
 const pic=canvas(w,h),prev=c;c=pic.getContext('2d');draw(pic);c=prev;return pic
}
let W,H,D,ox,oy,m,room,base,animal=0,mode='order',seed=0,locks=[],pins=[],undoStack=[],goals=[],tool=0,color=4,dec=0,active=false,finished=false
let playTime=0,anim=0,blinkAt=2,drag=null,eyeX=0,eyeY=0,reaction=0,face=0,pop=0,wind=0,bounce=0,wink=0,fx=[],tipTime=0,usingKeys=false
const cursor={x:0,y:138}, hover={x:0,y:330,visible:false}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const blocked=()=>!!E()?.isOpen||document.hidden
const paused=()=>blocked()||!$('shade').hidden


// Sculpted layers. Coordinates are local to the chair and stay fixed during a gesture.
function ear(i,side,angle=0){
 const F=pets[i].fur
 save(137*side,247,0,side,1);c.rotate(angle)
 if(i===0){
  path('M-100 -23 Q-21 -121 53 -133 C87 -140 86 13 43 53Z',grad(-56,-110,28,42,F[0],F[1],F[2],F[3]),F[4],3)
  path('M-64 -34 Q8 -103 46 -111 Q74 -109 34 19Z',grad(13,-113,4,-5,'#dc555a','#ff95a0','#ffccd2'),'#fff1c8',6)
  path('M7 -13L35 -51L32 -24L54 -41L36 12Z','#fff2c3')
 }else if(i===1){
  save(0,-29,.32)
  oval(-9,-70,52,124,grad(-62,-60,42,-30,F[2],F[0],F[1],F[2]),F[3],3)
  oval(-6,-76,29,92,grad(0,-152,9,-14,'#dc6794','#ff9fb2','#ffb9c9'))
  oval(-13,-108,10,39,'#fff5ed65');end()
 }else if(i===2){
  path('M-53 -33C-8 -103 88 -94 112 54C141 218 18 174 -4 96Z',grad(20,-73,50,157,'#a74633','#8f3a29','#692536','#401634'),'#692632',4)
  path('M12 -36C74 -53 91 28 90 83Q84 16 24 -14Z','#ffb86c66')
  oval(74,54,10,22,'#ffb87438',null,0,-.27)
 }else{
  oval(9,-48,68,72,rad(-9,-86,107,'#787097','#34375d','#17142e'),'#1a1733',3)
  oval(11,-51,44,47,grad(2,-100,2,-14,'#43183e','#ed8da4','#ffd4d7'))
 }
 end()
}
function furLayer(i){
 let F=pets[i].fur,k=i===0,puppy=i===2
 let outline=k?'M0 180C115 177 176 225 189 326L210 310Q210 344 197 358L218 353Q214 383 196 396L214 398Q173 524 0 523Q-173 524 -214 398L-196 396Q-214 383 -218 353L-197 358Q-210 344 -210 310L-189 326C-176 225 -115 177 0 180Z':'M0 179C127 179 195 237 192 344C232 433 146 523 0 523C-146 523 -232 433 -192 344C-195 237 -127 179 0 179Z'
 let p=path(outline,rad(-35,249,297,F[0],F[1],F[2],F[3],F[4]),F[4],3)
 c.save();c.clip(p)
 oval(0,397,255,158,grad(0,381,0,519,'#ffdfb800','#ff9b4826','#94312c46'))
 if(k){
  for(const s of [-1,1]){
   save(0,0,0,s,1)
   path('M185 290 Q124 297 146 315 Q153 320 198 308 M202 322 Q150 333 156 345 Q160 353 211 336','#d46726')
   path('M24 205 Q21 280 41 276 Q56 278 63 205','#e67528')
   end()
  }
  path('M-219 445Q-140 393 -119 417Q-45 442 -24 371Q0 317 24 371Q45 442 119 417Q140 393 219 445V550H-219Z',grad(0,387,0,539,'#fffdf3','#ffefcc','#ffbc78'))
 }else if(puppy){
  oval(-102,278,96,129,grad(0,233,0,412,'#783235','#ae4f2e','#d47441'),null,0,-.3)
  path('M-119 516Q-159 437 -54 399Q-24 387 -17 304Q0 215 17 304Q24 387 54 399Q159 437 119 516Z',grad(0,351,0,528,'#ffeebc','#ffffe9','#ffcb88'))
 }else if(i===3){
  for(const s of [-1,1])oval(s*95,354,70,88,rad(s*106,304,139,'#656287','#34365b','#211c3e'),null,0,-.48*s)
 }
 for(const s of [-1,1]){
  shade(133*s,408,57,34,i===3?'#ff88a9df':'#fd5274db')
  oval(136*s,408,29,12,'#ff799587')
  for(let j=0;j<3;j++)oval((121+12*j)*s,408,2.4,6,'#ffe6d8b8',null,0,.4)
 }
 const rand=rng(i+733)
 for(let n=0;n<870;n++){
  let a=rand()*tau,d=sqrt(rand()),x=211*d*sin(a),y=342+180*d*cos(a)
  oval(x,y,.8+rand(),1+rand()*4,n%2?'#ffffff19':'#a02c3510',null,0,-x/167)
 }
 c.restore()
 if(k)for(let s of [-1,1]){
  save(0,0,0,s,1)
  path('M144 433Q176 420 224 422 M149 445Q191 443 216 456 M139 454Q177 461 198 478',null,'#934631c2',3.3)
  end()
 }
 shade(0,251,170,55,'#7c1d4361')
}
function eye(i,s,blink,laugh,dx,dy){
 let x=s*(i===1?80:86),y=i===1?353:346,col=pets[i].iris
 save(x,y)
 if(laugh||blink>.82){
  let up=laugh?-1:1
  save(0,4,0,1,up)
  path('M-36 0Q-4 38 36 0',null,'#301932',10);end()
  if(laugh)star(s*44,-12,9,'#fffecc')
  end();return
 }
 c.scale(1,(1-blink*.9)*(face===0&&reaction>0?1.06:1))
 shade(-2,3,68,67,'#69222c99')
 oval(0,4,46,54,'#ffffff95')
 oval(0,0,45,52,grad(0,-52,0,30,'#ae93b9','#fff8ef','#fff'),'#482035',4)
 c.save();c.clip()
 save(-s*5+dx,4+dy)
 oval(0,0,39.5,47,grad(0,-30,0,53,'#141333','#2b1d49',col,'#d3ffe8'),'#241435',3)
 for(let j=0;j<13;j++){
  let a=j*.193-1.15
  oval(34*sin(a),39*cos(a),1.6,4,'#ffffff45',null,0,-a)
 }
 oval(0,-5,31,37,rad(0,18,53,'#2d193d','#100e22','#161334'))
 oval(-6,-20,29,17,grad(0,-39,0,-5,'#939af48c','#53256900'),null,0,-.1)
 oval(-12,-19,12,14,'#fff')
 oval(12,9,5.6,5.6,'white')
 star(16,-21,6,'#fffdde')
 oval(-7,33,12,3,'#ecffff88',null,0,.24)
 end()
 c.restore()
 save(0,0,0,s,1)
 path('M-41 -21Q-23 -61 14 -51Q44 -43 45 -5Q30 -74 -26 -45Z','#34162a')
 if(i===1||i===0)path('M29 -41Q45 -33 56 -42Q52 -25 39 -24Z','#372037')
 end();end()
}
function mouth(i,emotion,energy){
 let cream=i===3?'#fff':i===1?'#fff8fd':'#fff7da',line='#532037'
 save(0,i===1?412:414)
 shade(0,14,92,57,'#ad3f456f')
 for(let s of [-1,1]){
  oval(s*26,3,42,30,grad(0,-21,0,39,'#fff',cream,i===1?'#ffccdc':i===3?'#c3d4f1':'#ffd9a3'))
  if(i===0||i===2)for(let j=0;j<3;j++)oval(s*(38+j*7),j%2?8:-1,2.2,2.2,'#aa554582')
 }
 let w=emotion===4?15:emotion===2?40:32,h=emotion===4?28:emotion===2?55:33
 if(emotion===0)w=21,h=42
 if(emotion===3)h=13
 if(emotion===5)w=26,h=19
 save(0,20,0,w/32,h/39*(1+energy*.14))
 let p=path('M-32 0Q0 -8 32 0C28 53 -25 53 -32 0Z',grad(0,-3,0,42,'#4e1330','#8c2547'),line,4)
 c.save();c.clip(p)
 oval(3,37,26,17,grad(2,20,2,45,'#ff9aaa','#ff446e'))
 if(i===1){rect(-13,-3,12,16,3,'white');rect(1,-3,12,16,3,'white')}
 c.restore();end()
 if(emotion===5||i===2&&emotion<0){
  path('M-16 30Q-21 62 3 62Q23 63 19 29Q0 19 -16 30Z',grad(0,27,0,62,'#e93967','#ffa39e'),line,3)
  path('M1 34L2 47',null,'#c93963',2.4)
 }
 path('M0 1V12 M-44 10Q-25 34 0 12Q25 34 44 10',null,line,5)
 let pink=i===0||i===1
 save(0,-10,0,i===2?1.42:i===1?.83:1)
 path('M-23 -4C-22 -19 22 -19 23 -4C25 7 9 19 0 19C-9 19 -25 7 -23 -4Z',grad(0,-16,0,20,...(pink?['#ffb2b1','#ff7482','#c5335b']:['#846178','#34273e','#181325'])),line,3)
 oval(-7,-6,7,3.8,'#fff9f9af',null,0,-.17);end();end()
}
const skins=[]
function animalFace(i,mood=-1,b=0,x=0,y=0,e=0){
 for(let side of [-1,1])ear(i,side,(.022*sin(anim*3.2+side)+e*.14)*side)
 if(!skins[i])skins[i]=capture(970,740,()=>{c.scale(2,2);c.translate(242,-170);furLayer(i)})
 c.drawImage(skins[i],-242,170,485,370)
 for(let s of [-1,1]){
  let laugh=mood===2||mood===4||mood===1&&s===1||mood===7&&s===-1
  eye(i,s,b,laugh,x,y)
  save(87*s,279-(mood===0?13:0)+e*s*4,.08*s,1,1)
  path('M-22 0Q-6 -15 20 -6',null,i===3?'#483552':i===1?'#a44772':'#9f4029',8);end()
 }
 mouth(i,mood,e)
}
function chair(i){
 let coat=colors[pets[i].cape]
 rect(-239,384,478,340,104,grad(0,392,0,654,'#ffb8a5','#f54876','#aa2056'),'#a9365a',6)
 rect(-224,400,448,320,90,null,'#ffb79b',4)
 for(let s of [-1,1]){
  rect(s*222-47,577,94,112,37,grad(0,577,0,639,'#ffe579','#ef8e37','#ca4554'))
  rect(s*222-54,559,108,58,27,grad(0,558,0,619,'#ffb9ad','#ff6784','#b01854'),'#a92251',3)
 }
 path('M-228 757Q-240 490 -65 478H65Q240 490 228 757Z',rad(-40,560,245,coat[1],coat[2],coat[3],coat[4]),coat[4],4)
 for(let s of [-1,1]){
  save(0,0,0,s,1)
  path('M108 510 Q196 583 201 689 Q144 559 108 510 M82 508Q127 588 130 720Q104 578 82 508',coat[0]+'69')
  for(let j=0;j<4;j++)star(102+(j%2)*37,549+j*39,j%2?10:7,'#ffffffaf',4,.13)
  end()
 }
 oval(0,496,120,54,grad(0,493,0,544,'#67225b','#fff5dc','#f8c276'),coat[4],3)
 shade(0,504,164,45,'#40133bc7')
 if(location.protocol==='file:'&&c!==ctx){
  // Chrome isolates local file origins. Keep file previews exportable without a filesystem image.
  star(0,581,33,'#ffde42',5,0,.52,'white',4)
 }else if(logo.naturalWidth)c.drawImage(logo,-58,550,116,62)
 for(let side of [-1,1]){
  save(213*side,558,side*.24)
  let f=pets[i].fur
  shade(2,14,57,41)
  oval(0,-5,40,36,rad(-8,-24,49,f[0],f[1],f[2],f[3]),f[4],3)
  for(let j=-1;j<2;j++)oval(j*20,j?3:6,14,19,grad(0,-13,0,25,f[0],f[1],f[2]),f[3],1)
  end()
 }
}


// Each lock owns its curve, length, pigment and grooming state.
function makeHair(i,seed){
 let rand=rng(seed+33),out=[]
 const add=(x,y,dx,dy,w,arc,kind)=>out.push({x,y,dx,dy,w,arc,kind,n:out.length,len:1,dye:-1,curl:0,dxtra:0,wet:0,dry:0,combed:0,washed:0,grown:0})
 for(let s of [-1,1])for(let n=0;n<6;n++){
  let h=n/5
  add(s*(127+h*43),233+h*41,s*(64+18*sin(n*1.3)),133+rand()*93+51*cos(h*PI),34-4*h,s*(32+24*rand()),0)
 }
 for(let n=0;n<13;n++){
  let u=(n-6)/6
  add(u*127,222+36*u*u,92+u*12-85*u*u,-115-52*cos((u+.3)*2.5)+rand()*28,44+rand()*5,-29+21*u,1)
 }
 for(let n=0;n<9;n++){
  let u=(n-4)/4
  add(u*97-23,147+u*u*42,89-125*u*u+(u>0?86*u*u:0),75+rand()*21-34*u*u,38-9*u*u,-16+u*15,2)
 }
 for(let n=0;n<7;n++){
  let u=(n-3)/3
  add(u*111-9,181+u*u*24,(u<-.4?-1:1)*(37+22*rand()),90+rand()*18-25*u*u,34+rand()*7,u<-.4?5:-16+11*u,3)
 }
 if(i===1||i===3)for(let l of out){l.dx*=-1;l.x*=-1;l.arc*=-1;if(i===1&&l.kind===0)l.dy+=53;if(i===3)l.curl=.48}
 if(i===2)for(let l of out){l.arc*=.7;if(l.kind===0)l.dy*=.68;if(l.kind===1)l.dy*=1.23}
 return out
}
function curve(l,wave){
 let {x,y,dx,dy,w,arc,kind,len,curl,dxtra,wet,dry,n}=l

 if(kind>=2)y=mix(211+abs(x)*.21,y,min(1,len))
 let top=dy<0,boost=top?1+dry*.15-wet*.42:1+wet*.13-dry*.09
 let xx=dx+dxtra+(top?wet*39:0),yy=dy*boost,a=[],last=0
 for(let j=0;j<=16;j++){
  let u=j/16,t=u*len,v=sin(u*PI),curlFactor=curl*(kind?15:23)*sin(u*PI*3.6)*sqrt(u)*len
  let px=x+t*xx+(arc*(kind===1?1.45:1)*sin(u*PI)*len)+curlFactor+wave*t*(sin(n*2.7+anim*16-u*3)*11+14)
  let py=y+t*yy+curl*7*v*sin(u*PI*4)+(kind===3?17:kind===2?9:kind===0?-8:-16)*v*len
  if(kind===1) py-=min(0,arc)*u**6*.35*len
  px=clip(px,-282,282);py=clip(py,23,585)
  let r=(.46+.62*sin(u*PI)-.46*u**3)*(kind>=2?.10+.90*min(1,sqrt(u*3)):1)*w*(1-wet*.32)*(1-.32*curl)*(min(1,.53+len*.61))
  a.push({x:px,y:py,r,dx:0,dy:0})
 }
 for(let j=0;j<a.length;j++){
  let p=a[max(0,j-2)],q=a[min(16,j+2)],x=q.x-p.x,y=q.y-p.y,d=hypot(x,y)||1
  a[j].dx=-y/d;a[j].dy=x/d
 }
 return a
}
function strokeLock(l,a,palette){
 let k=l.kind,z=l.n%7,first=a[0],last=a[16],p=palette
 // Varying cross-section and a fine specular stripe follow the tangent.
 function line(j,mul){
  let b=a[j],w=b.r*mul
  return [b.x+b.dx*w,b.y+b.dy*w]
 }
 function ribbon(left,right,from,to,col,fine=false){
  c.beginPath()
  const smoothSide=(s,start,stop,step)=>{
   let prev=line(start,s)
   c.lineTo(...prev)
   for(let j=start+step;j!==stop+step;j+=step){
    let pt=line(j,s)
    c.quadraticCurveTo(...prev,(prev[0]+pt[0])*.5,(prev[1]+pt[1])*.5)
    prev=pt
   }
   c.lineTo(...prev)
  }
  smoothSide(left,from,to,1)
  smoothSide(right,to,from,-1)
  c.closePath();fill(col)
 }
 let g=(...cc)=>grad(first.x,first.y,last.x,last.y,...cc)
 let body=g(p[4],p[3],p[2],p[1],p[2])
 ribbon(-1,1,0,16,body)
 ribbon(-.93,.77,0,16,g(p[2],p[2],p[1],p[2],p[3]))
 ribbon(-.63,.37,1,16,g(p[3]+'00',p[1]+'55',p[0]+'81',p[0]+'00'))
 ribbon(.71,1,0,16,g(p[4]+'88',p[4]+'58',p[3]+'35'))
 ribbon(-1,-.91,2,16,g(p[3]+'44',p[0]+'8e',p[0]+'12'))
 for(let j=0;j<7;j++){
  let x=sin(23.4*j+z)*.84
  ribbon(x,x+.02,j%3,15,j%3===0?'#56143825':'#fffbdd35')
 }
 let j=7+round(1.6*sin(z))
 ribbon(-.53,-.11,j,j+1,g(p[0]+'08',p[0]+'a8',p[0]+'00'))
 ribbon(-.04,.16,j,j+1,p[0]+'75')
 if(l.wet)ribbon(-1,1,0,16,'#2268a43d')
}
let tracks=[],hairDirty=true,backHair,frontHair
function hairPaint(list,i,wave=0,snapshot=false){
 const paint=(back)=>{
  if(!back){
   let p=colors[pets[i].hair]
   path('M-144 248Q-87 119 58 180Q122 206 148 248Q103 253 96 242Q51 276 12 249Q-55 283 -96 244Q-124 258 -144 248',grad(0,159,0,271,p[1],p[2],p[3]))
   shade(0,266,154,32,'#6e17346b')
  }
  for(const l of (back?list:list.slice().sort((a,b)=>[0,1,3,2][a.kind]-[0,1,3,2][b.kind])))if(back===(l.kind===0)){
   let a=curve(l,wave),p=colors[l.dye<0?pets[i].hair:l.dye]
   if(!snapshot)tracks[l.n]=a
   strokeLock(l,a,p)
  }
 }
 if(snapshot)return paint
 if(hairDirty||wave>.01){
  if(!backHair){backHair=canvas(1024,1024);frontHair=canvas(1024,1024)}
  const prev=c
  for(let layer of [backHair,frontHair]){
   c=layer.getContext('2d');c.clearRect(0,0,1024,1024);save(512,0,0,1.52);paint(layer===backHair);end()
  }
  c=prev;hairDirty=wave>.01
 }
 return back=>c.drawImage(back?backHair:frontHair,-512/1.52,0,1024/1.52,1024/1.52)
}
function bow(k,x,y,r,s=1){
 save(x,y,r,s)
 shade(0,9,51,33)
 const p=grad(0,-29,0,27,'#ffb3cb','#ff3873','#b71550'),gold=grad(0,-33,0,30,'#ffff74','#ffc52d','#ec6820')
 if(k===0){
  for(const a of [-1,1]){
   save(0,0,0,a,1)
   path('M7 0L34 28L19 28L13 39L-2 7Z',p,'#ae124e',2)
   path('M0 -3C30 -37 48 -34 44 -1Q46 40 0 7Z',p,'#b20f52',3)
   path('M4 3L34 -7Q22 9 4 3','#ad154b')
   oval(30,-15,6,3,'#ffdfec',null,0,-.55);end()
  }
  oval(0,2,13,16,gold,'#d8522e',2);oval(-3,-4,4,4,'#fff')
 }else if(k===1){
  star(0,0,37,gold,5,0,.54,'#fc7d24',5);star(-6,-6,9,'white')
 }else if(k===2){
  for(let j=0;j<6;j++){save(0,0,j*tau/6);oval(0,-21,14,18,grad(0,-38,0,0,'#fff','#ffecf6','#ff81bb'),'#ff9ea9',2);end()}
  oval(0,0,16,16,gold,'#ef8830',2)
 }else if(k===3){
  heart(0,1,38,p,'#98183d',2);oval(-15,-12,8,4,'#fff',null,0,-.66)
 }else if(k===4){
  path('M-34 25L-44 -18L-18 -4L0 -33L18 -4L44 -18L34 25Z',gold,'#c44c17',3)
  for(let j of [-1,0,1])oval(j*42,j?-18:-33,7,7,p,'#fef4bd',2)
  rect(-35,14,70,12,6,gold,'#ea6a29',2);oval(0,1,9,12,p,'#fff7dd',3)
 }else{
  for(const a of [-1,1]){
   save(0,0,0,a,1)
   path('M0 4C-1 -35 53 -51 34 -12L22 4C55 25 6 50 0 4Z',grad(0,-26,0,26,'#85fff4','#3ac8ff','#8d59ff'),'#373299',3)
   oval(21,-12,6,10,'#fff',null,0,.68)
   path('M0 0Q0 -18 9 -23',null,'#472974',3);end()
  }
  oval(0,2,6,18,'#572582')
 }
 end()
}
function bubbles(list){
 for(let l of list)if(l.wet){
  const a=curve(l,0)
  for(let j=0;j<4;j++){
   let f=a[(l.n*5+j*7)%16],r=10+8*sin(l.n*22+j*11)
   let x=f.x+sin(l.n)*7,y=f.y+cos(j*3.7)*7
   oval(x,y,r,r,rad(x-3,y-5,r*1.5,'#fff','#eefcffee','#9cd1f6c7'),'#fff',1.8)
   oval(x-r*.32,y-r*.36,r*.23,r*.2,'#fff')
  }
 }
}
function drawPet(i,list,decs,still=false,finish=false){
 let paint=hairPaint(list,i,still?0:wind,still)
 chair(i)
 save(0,still?0:reduce||drag?0:sin(anim*2.7)*2-bounce*12)
 paint(true)
 let b=still?0:clip(1-abs(blinkAt)/.094)
 animalFace(i,still?(finish?7:-1):reaction>0?face:-1,b,still?0:eyeX,still?0:eyeY,still?0:reaction)
 if(!still&&!reduce&&!drag){
  const swing=sin(anim*4)*.005+sin(25*bounce)*bounce*.048
  save(0,227,swing);c.translate(0,-227);paint(false);end()
 }else paint(false)
 bubbles(list)
 for(let p of decs)bow(p.k,p.x,p.y,p.r)
 end()
}


function toolArt(tool,x,y,size,rot=0,pigment=1,cl=0,open=0){
 save(x,y,rot,size/100)
 const steel=grad(-33,-17,27,18,'#8ab2ce','#defaff','#ffffff','#72a7d6','#455b95')
 const pink=grad(0,-29,0,39,'#ffb8cb','#ff6f94','#eb275e','#bb154c')
 const gold=grad(0,-32,0,35,'#fff37b','#ffd235','#ff952b','#e8630e')
 const mint=grad(-34,-26,20,20,'#b4fff2','#50edd1','#11bdd2','#108dce')
 const violet=grad(-25,-20,15,12,'#ffc6ff','#c896ff','#9059f7','#5521a9')
 const line='#513056'
 switch(tool){
 case 0:
  c.rotate(.58)
  for(let a of [-1,1]){
   save(0,0,0,a,1);c.rotate(-open*.19)
   path('M7 25L-22 -50Q-31 -40 -18 -14L-5 10Z',steel,'#374976',3)
   path('M-21 -39L-2 2L-15 -19Z','#fff')
   path('M-1 7L9 22',null,line,12)
   path('M-1 7L9 22',null,a<0?'#ff8b38':'#ff4572',7)
   oval(17,26,13,16,null,line,14,-.45)
   oval(17,26,13,16,null,a<0?gold:pink,9,-.45)
   path('M14 11Q28 10 29 24',null,'#ffffffaa',3);end()
  }
  oval(0,0,7,7,gold,line,2);oval(-1,-2,2,2,'white');break
 case 1:
  c.rotate(.77)
  for(let j=0;j<=8;j++)rect(-17,-44+j*8,36,5,2.5,mint,'#216087',2)
  rect(-22,-47,13,96,6,mint,'#216087',3);rect(-19,-42,3,74,2,'#befff6')
  star(19,31,16,gold,4,.02,.36,'#bd6312',2);break
 case 2:
  c.rotate(.68)
  rect(-10,-49,21,59,9,steel,line,3)
  rect(-11,-43,6,36,3,'#fff')
  for(let j=0;j<3;j++){
   let y=-41+j*15
   path('M-10 '+y+'q38 -14 28 3q-2 5 -34 9',null,'#953263',10)
   path('M-10 '+y+'q38 -14 28 3q-2 5 -34 9',null,'#ff8a87',6)
  }
  rect(-16,1,32,49,11,violet,line,3);rect(-18,-2,36,10,5,gold,line,2)
  oval(0,20,6,7,gold,line,2);rect(-11,14,4,23,2,'#ffffffaa');break
 case 3:
  c.rotate(.14)
  rect(-11,-35,22,22,6,steel,line,3)
  rect(-17,-44,43,12,6,gold,line,3)
  rect(-27,-22,54,67,17,mint,'#1f4875',3)
  rect(-25,-5,50,33,8,'#fffbdd')
  heart(0,10,11,pink)
  rect(-20,-14,6,33,3,'#fffc')
  for(let [x,y,r] of [[-28,-19,11],[-12,-28,8],[-31,-36,6],[24,-14,12],[39,-27,7]]){
   oval(x,y,r,r,rad(x-3,y-3,13,'#fff','#e1faff','#65cffd'),'#4198da',1.9);oval(x-3,y-4,r*.27,r*.23,'white')
  }break
 case 4:
  c.rotate(-.27)
  rect(0,-1,22,51,9,violet,line,3)
  rect(3,19,8,7,3,'#ffda56',line,2)
  path('M-23 -29L-48 -35V3L-23 0Z',steel,line,3)
  path('M-27 -30L12 -41Q45 -45 45 -14Q45 13 14 13L-27 2Z',grad(0,-43,0,14,'#c7ffff','#60ccff','#2e80ff','#4545bc'),line,3)
  oval(23,-14,17,22,violet,line,3)
  oval(23,-14,10,13,'#342968')
  for(let k=0;k<4;k++)rect(17,-23+5*k,12,2,1,'#c69aff')
  path('M-17 -25L10 -31',null,'#fffd',5)
  star(-4,-11,11,'#ffef63',5)
  break
 case 5:
  c.rotate(.23)
  rect(-12,-34,24,30,4,steel,line,3)
  rect(-16,-42,32,17,6,gold,line,3)
  path('M-12 -20C-55 -4 -38 45 0 45C38 45 55 -4 12 -20Z',grad(0,-20,0,45,'#f2ffff','#adfff8','#8eef71','#02b776'),line,3)
  path('M-15 -11Q-29 -2 -23 13',null,'#fff',6)
  path('M-16 12L0 -5L16 12H7V28H-7V12Z','#fff','#298c69',2)
  star(29,-28,13,gold,4,0,.4,'#c5622f',2);break
 case 6:
  c.rotate(.3)
  let a=colors[pigment%10]
  rect(-12,-43,24,20,4,steel,line,3);rect(-10,-38,8,8,2,line)
  rect(-20,-27,40,20,9,gold,line,3)
  rect(-24,-17,48,62,11,pigment===10?grad(0,-17,0,45,'#ff5763','#ffe54e','#53f89e','#2ccfff','#cb54ff'):grad(-21,0,23,0,a[2],a[1],a[2],a[3]),line,3)
  rect(-17,-10,5,45,2,'#fffa');rect(-19,35,38,5,2,steel)
  path('M0 -7Q-24 22 0 25Q24 22 0 -7Z','white',a[3],2)
  for(let j=0;j<3;j++)oval(-23-j*7,-35+(j-1)*11,4,4,a[2],a[3],1)
  break
 case 7:bow(cl,0,0,-.17,1.02)
 }
 end()
}
const icons=new Map()
function art(k,col=1,cl=0){
 let key=[k,col,cl].join(':')
 if(!icons.has(key))icons.set(key,capture(164,164,()=>toolArt(k,82,82,139,0,col,cl)).toDataURL())
 return '<img draggable="false" src="'+icons.get(key)+'" alt="">'
}
function shelf(x,y,s,kind){
 save(x,y,0,s)
 shade(0,20,184,39,'#9b486c63')
 for(let x of [-93,93])rect(x-9,3,18,53,9,grad(x,3,x,58,'#b55437','#ffe396','#ca6437'))
 rect(-150,-5,300,27,12,grad(0,-6,0,22,'#fff3c9','#ffb76a','#e47c51','#b95646'),'#df7954',2)
 rect(-143,-3,286,6,3,'#ffeebc')
 if(kind===1){
  for(let j=0;j<3;j++){
   let y=-36-32*j,x=-130+j*7,f=colors[[3,4,7][j]]
   rect(x,y,148,32,16,grad(x,y,x,y+32,f[0],f[1],f[2],f[3]))
   rect(x+10,y+9,126,16,8,null,f[3]+'88',3)
   rect(x+25,y+4,95,5,2,'#fff7')
  }
  plant(86,-7,1)
 }else if(kind===0){
  for(let i=0;i<4;i++){
   let f=colors[[1,6,4,2][i]],x=-105+i*64,y=-[86,116,68,101][i]
   rect(x-12,y-23,24,36,5,grad(x-12,0,x+12,0,'#c98245','#fcdb94','#e09347'))
   rect(x-19,y-32,38,18,5,grad(x-19,0,x+19,0,'#ffffff','#ffedd2','#eeab89'))
   rect(x-26,y,52,-y-5,16,grad(x-26,0,x+26,0,f[2],f[1],f[2],f[3]))
   rect(x-24,y+21,48,29,6,'#fff3cb')
   heart(x,y+34,8,f[2]);rect(x-18,y+7,6,24,3,'#fffa')
  }
 }else{
  plant(-71,-6,1)
  for(let j=0;j<4;j++)toolArt(j,54+j*14,-73,87,-.57+j*.36)
  rect(29,-69,98,63,18,grad(31,0,124,0,'#a4498c','#ffaad2','#ff6398','#da3160'))
  star(79,-37,17,'#ffe977',5)
 }
 end()
}
function plant(x,y,s){
 save(x,y,0,s)
 for(let j=-2;j<3;j++){
  save(0,-27,j*.55)
  path('M0 0Q-48 -63 0 -129Q41 -78 0 0',grad(0,-118,20,0,'#bdff85','#40ca87','#008a78','#04626e'))
  path('M0 0L-3 -98L6 -7Z','#eeff9166');end()
 }
 path('M-46 -58Q-45 0 -28 0H28Q45 0 46 -58Z',grad(-46,0,46,0,'#fda36c','#fff7b2','#ffce83','#ea7a55'))
 rect(-49,-65,98,16,8,'#ffe899')
 for(let x of [-18,18])oval(x,-32,4,6,'#643348')
 path('M-8 -25Q0 -17 8 -25',null,'#843b4f',3);end()
}
function backdrop(w,h,cx,cy,scale,cover=false){
 const lx=cx/scale,rx=(w-cx)/scale
 c.fillStyle=grad(0,0,0,h,'#ffb79f','#ffcac0','#ffa5b7','#e9689f');c.fillRect(0,0,w,h)
 save(cx,cy,0,scale)

 for(let j=-Math.ceil(lx/54);j<rx/54;j++)if(!(j%2)){
  c.fillStyle='#ffecbf31';c.fillRect(j*54,-h/scale,54,2*h/scale)
  for(let y=-360;y<580;y+=116){star(j*54+27,y,12,'#fff1c381',4,0,.33);oval(j*54+27,y+52,4,4,'#fff6dd6e')}
 }
 rect(-lx,502,lx+rx,1500,0,grad(0,502,0,750,'#e0717e','#fff4ba','#faa865','#da5366'))
 rect(-lx,493,lx+rx,22,0,grad(0,493,0,515,'#fffbbf','#ffa663','#e67651'))
 for(let j=0;j<2;j++){
  let s=j===0?-1:1,dist=j===0?lx:rx
  if(dist>355){
   if(!cover)shelf(s*(max(432,dist*.76)),196,1,j===0?2:0)
   shelf(s*max(454,dist*.79),422,.95,j===0?0:1)
  }
 }
 // Round vanity mirror with enamel frame, reflected windows and warm bulbs.
 const rr=333,y=320
 shade(0,355,399,420,'#a6256399')
 oval(0,y,rr+26,rr+25,grad(0,-15,0,653,'#ffefb9','#e38157','#ffac50','#b14b50'),'#e47663',5)
 oval(0,y,rr+18,rr+18,grad(-260,-11,160,590,'#fff7cc','#ffc970','#ffaf41','#ffdc79','#d86a31'),'#fffdd1',5)
 oval(0,y,rr-25,rr-25,grad(-254,66,167,612,'#6ad4df','#b1f8f2','#b9eff7','#7dc0fb'),'#b65e49',7)
 c.save();c.clip()
 shade(0,351,295,312,'#fffffffa')
 save(0,0,.5)
 for(let x of [-180,-105,268,306,455])rect(x,-300,x===-180?28:x===-105?78:x===306?102:15,1080,0,'#ffffff38')
 end()
 for(let j=0;j<58;j++){let x=sin(j*3.4)*296,y=cos(j*18)*289+303;oval(x,y,3+j%19,3+j%19,'#fff2')}
 c.restore()
 oval(0,y,rr-31,rr-31,null,'#fff9e58e',5)
 for(let a=0;a<tau-.01;a+=PI/12){
  let x=sin(a)*rr,yy=y-rr*cos(a)
  oval(x,yy+3,18,18,'#cd693f')
  oval(x,yy,17,17,rad(x-4,yy-6,21,'#fff','#ffffeb','#ffed82'),'#fff8cb',2)
  shade(x,yy,34,32,'#ffffb6bf')
 }
 for(let s of [-1,1])for(let [x,y,r] of [[254,181,16],[223,144,6],[266,317,10],[278,380,7],[200,106,12]])star(s*x,y,r,'#fffde5',4,.1,.29)
 end()
}
function edek(x,y,r,k,state=0){
 if(!robot.naturalWidth)return
 save(x,y,reduce?0:-.055+.027*sin(anim*2.7),r)
 c.drawImage(robot,-390,-95,780,800)
 toolArt(k,-274,344,244,-.86+state*.36,color,dec,.6+.48*sin(anim*7))
 end()
}


// Original toy piano loop, tool sounds and nonverbal pet voices. No microphone or system speech.
const audio=(()=>{
 let ac,master,bgm,sfx,noise,at=0,step=0,lastFX=-1,lastVoice=-1
 let music=!!store.get('music',true),sound=!!store.get('sfx',true)
 const speech=['ha.mp3','wow.mp3'].map(path=>{let v=new Audio(path);v.volume=.59;return v})
 function say(i){
  if(!sound||blocked()||speech.some(v=>!v.paused))return
  const v=speech[i];v.currentTime=0;v.play()?.catch(()=>{})
 }
 function quiet(){speech.forEach(v=>v.pause())}
 function unlock(){
  if(blocked())return
  try{
   if(!ac){
    const Context=window.AudioContext||window.webkitAudioContext
    if(!Context)return
    ac=new Context()
    master=ac.createGain();master.gain.value=.5;master.connect(ac.destination)
    bgm=ac.createGain();sfx=ac.createGain();bgm.connect(master);sfx.connect(master)
    bgm.gain.value=music?.47:0;sfx.gain.value=sound?.86:0
    noise=ac.createBuffer(1,ac.sampleRate*.65,ac.sampleRate)
    let d=noise.getChannelData(0)
    for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
   }
   if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{})
  }catch{}
 }
 function note(freq,dur,vol,delay=0,wave='sine',endFreq=freq,channel=sfx){
  if(!ac||ac.state!=='running')return
  let o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime+delay
  o.type=wave;o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(endFreq,now+dur*.81)
  g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(vol,now+.012);g.gain.exponentialRampToValueAtTime(.0001,now+dur)
  o.connect(g);g.connect(channel);o.start(now);o.stop(now+dur+.02)
 }
 function air(freq,dur,vol,delay=0){
  if(!ac)return
  let n=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter(),now=ac.currentTime+delay
  n.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=1.5
  g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(vol,now+.024);g.gain.exponentialRampToValueAtTime(.0001,now+dur)
  n.connect(f);f.connect(g);g.connect(sfx);n.start(now);n.stop(now+dur)
 }
 const songs=[ [72,76,79,81,79,0,76,0],[74,0,72,69,67,0,0,0],[69,72,74,76,74,0,72,0],[71,74,79,0,67,0,0,0],
 [76,0,79,81,84,0,79,0],[77,76,74,72,69,0,65,0],[67,69,71,74,79,0,74,0],[72,0,67,0,72,0,0,0] ]
 function pulse(){
  if(!ac||blocked()||!music||ac.state!=='running'||ac.currentTime+.07<at)return
  at=max(at,ac.currentTime)
  let j=step%8,k=floor(step/8)%8,id=songs[k][j],bass=[48,45,41,43,48,41,43,48][k]
  const play=(n,v,d)=>{let f=440*2**((n-69)/12);note(f,d,v,at-ac.currentTime,'sine',f,bgm);note(2*f,d*.5,v*.28,at-ac.currentTime,'sine',2*f,bgm)}
  if(id)play(id,.112,.51)
  if(j%4===0)play(bass+(j===4?7:0),.191,.57)
  if(j%4===2){play(bass+19,.044,.23);play(bass+24,.037,.24)}
  step++;at+=j%2?.236:.312
 }
 function voice(i){
  if(!sound||!ac||ac.currentTime-lastVoice<1.05)return
  lastVoice=ac.currentTime
  let f=[540,684,342,455][i]
  for(let n=0;n<2;n++){
   let x=f*(1+n*.16)
   note(x*.77,.205,.135,n*.105,'triangle',x*1.36)
   note(x*1.3,.24,.125,n*.105+.073,'sine',x*.88)
   note(x*2,.18,.039,n*.105,'sine',x*2.7)
  }
 }
 function fx(k){
  if(!ac||!sound||ac.currentTime-lastFX<(k===4?.155:.085))return
  lastFX=ac.currentTime
  if(k===0){air(5900,.082,.6);air(3100,.07,.45,.043);note(1540,.061,.092,.032,'triangle',690)}
  if(k===1){for(let j=0;j<4;j++)note(310+j*62,.05,.074,j*.014,'triangle',124)}
  if(k===2)note(489,.29,.145,0,'triangle',1350)
  if(k===3){for(let j=0;j<3;j++)note(390+Math.random()*300,.126,.184,j*.052,'sine',1280)}
  if(k===4){air(740,.53,.68);air(1880,.48,.21,.036);note(140,.39,.082,0,'triangle',219)}
  if(k===5||k===7)[586,792,988].forEach((f,j)=>note(f,.26,.12,j*.059))
  if(k===6){air(3970,.23,.33);note(740,.11,.08,0,'sine',433)}
 }
 function set(type){
  if(type==='music'){music=!music;store.set('music',music);if(bgm)bgm.gain.setTargetAtTime(music?.47:0,ac.currentTime,.012)}
  else{sound=!sound;if(!sound)quiet();store.set('sfx',sound);if(sfx)sfx.gain.setTargetAtTime(sound?.86:0,ac.currentTime,.012)}
  buttons();click()
 }
 function buttons(){
  $('music').setAttribute('aria-pressed',String(music));$('sound').setAttribute('aria-pressed',String(sound))
 }
 function click(){if(sound)note(635,.137,.127,0,'sine',978)}
 function fanfare(full){if(sound)(full?[523,659,784,1047,1319,1568]:[785,1047,1319]).forEach((f,j)=>note(f,full?.58:.3,.154,j*.081,'triangle'))}
 function pause(){quiet();if(ac?.state==='running')ac.suspend().catch(()=>{})}
 return {unlock,set,say,pulse,click,fanfare,voice,fx,buttons,pause}
})()


const svg={
 undo:'M9 4L3 10L9 16 M4 10H14C23 10 23 21 15 21H11',
 music:'M9 17V5L21 2V15M9 9L21 6 M9 17A3.5 3.5 0 1 1 2 17A3.5 3.5 0 1 1 9 17 M21 15A3.5 3.5 0 1 1 14 15A3.5 3.5 0 1 1 21 15',
 sound:'M3 9H7L13 4V20L7 15H3Z M17 8Q21 12 17 16 M20 4Q27 12 20 20',
 help:'M6 8C6 0 19 0 18 8C17 12 12 11 12 15 M12 20V21',
 album:'M3 7V20Q3 22 5 22H18 M7 4Q7 2 9 2H20Q22 2 22 4V16Q22 18 20 18H9Q7 18 7 16Z M7 14L12 9L16 13L18 11L22 15 M17 6H17.2',
 photo:'M3 7H7L9 4H15L17 7H21Q23 7 23 9V18Q23 20 21 20H3Q1 20 1 18V9Q1 7 3 7Z M16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',
 ok:'M3 12L9 18L21 5',close:'M5 5L19 19M19 5L5 19',
 heart:'M12 21C-8 9 6 -2 12 7C18 -2 32 9 12 21Z',
 magic:'M3 21L17 7L20 10L6 24Z M9 2V8M6 5H12M19 15V21M16 18H22 M20 2V4',
 job:'M8 5H5V22H20V5H16M9 3H16V7H9Z M9 14L12 17L17 11',
 league:'M6 3H18V9Q18 16 12 16Q6 16 6 9Z M6 6H2Q2 12 6 12 M18 6H22Q22 12 18 12 M12 16V21M7 21H17',
 share:'M12 15V2L7 7M12 2L17 7M4 13V21H20V13',
 next:'M4 12H20L13 5M20 12L13 19',
 download:'M12 2V16L7 11M12 16L17 11M4 17V22H20V17'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='heart'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k==='help'?3.5:2.4)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+svg[k]+'"/></svg>'
const texts={undo:t('Cofnij','Undo'),album:t('Album','Album'),help:t('Jak grać?','How to play'),sound:t('Odgłosy','Sound effects'),music:t('Muzyka','Music'),done:t('Gotowe!','Done!'),close:t('Zamknij','Close'),next:t('Następny klient','Next pet'),league:t('Liga','League'),share:t('Udostępnij','Share'),again:t('Rewanż','Rematch'),save:t('Zapisz kartę','Save card')}
// A compatibility click can land on a new button after the touch has already changed views.
let lastTouch=null
$('salon').addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')lastTouch=null},true)
function bind(button,fn){
 let down=null
 function run(ev){
  if(blocked()||button.disabled)return
  ev.preventDefault();audio.unlock();audio.click();release(true);fn(ev)
 }
 button.onpointerdown=e=>{if(e.pointerType==='touch')down=e}
 button.onpointercancel=()=>{down=null}
 button.onpointerup=e=>{
  if(down&&down.pointerId===e.pointerId&&hypot(e.clientX-down.clientX,e.clientY-down.clientY)<16){
   lastTouch={x:e.clientX,y:e.clientY,at:performance.now()};run(e)
  }
  down=null
 }
 button.onclick=e=>{
  if(e.detail&&lastTouch&&performance.now()-lastTouch.at<550&&hypot(e.clientX-lastTouch.x,e.clientY-lastTouch.y)<24){e.preventDefault();return}
  run(e)
 }
}
function label(b,str){b.title=str;b.setAttribute('aria-label',str)}
function button(parent,html,name,fn){
 let b=document.createElement('button');b.innerHTML=html;label(b,name);bind(b,fn);parent.append(b);return b
}
function note(msg,time=1.84){$('hint').textContent=msg;tipTime=time}
function select(k,tip=true,goal=null){
 tool=k
 if(goal&&k===6)color=goal.col
 if(goal&&k===7)dec=goal.cl
 Array.from($('tools').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===tool))
 const opts=$('options')
 opts.replaceChildren();opts.hidden=k!==6&&k!==7
 $('safe').style.setProperty('--extra',opts.hidden?'0em':'4.5em')
 if(!opts.hidden){
  let items=k===6?names:clips
  items.forEach((v,j)=>{
   let current=k===6?color===j:dec===j
   let b=button(opts,k===6?current?icon('ok'):'':art(7,1,j),v,()=>{
    if(k===6)color=j;else dec=j
    select(k,false);note(v,.8)
   })
   if(k===6)b.style.background=j===10?'conic-gradient(#ff4868,#fcb529,#ffee43,#36e9ab,#4fbfff,#ab56ff,#ff4868)':('linear-gradient(155deg,'+colors[j][1]+','+colors[j][2]+','+colors[j][3]+')')
   b.setAttribute('aria-pressed',current)
  })
 }
 if(tip)note(tips[k])
}
const freeText=t('Twój pomysł! Wybierz dowolne narzędzie.','Your style! Try any tool you like.')
function goalsUI(){
 $('mode').disabled=!!opponent
 if(opponent)$('mode').textContent=t('Gracz 2','Player 2')
 $('guest').innerHTML=icon('heart')+pets[animal].name
 if(!opponent)$('mode').innerHTML=mode==='order'?icon('magic')+t('Swobodnie','Free play'):icon('job')+t('Zlecenie','Order')
 label($('mode'),opponent?t('Gracz 2','Player 2'):mode==='order'?t('Graj swobodnie','Switch to free play'):t('Wróć do zlecenia','Return to the order'))
 $('wishes').replaceChildren()
 $('wishes').hidden=mode!=='order';$('wild').hidden=mode==='order'
 $('wild').textContent=freeText
 for(let g of goals)button($('wishes'),art(g.k,g.col,g.cl)+'<span>'+g.label+'</span><i>'+icon('ok')+'</i>',g.label,()=>select(g.k,true,g))
 Array.from($('customers').children).forEach((b,j)=>b.setAttribute('aria-pressed',animal===j))
}
function updateUI(){
 let st=stats()
 Array.from($('wishes').children).forEach((b,i)=>{
  let pct=round(st.vals[i]*100)
  if(b.dataset.complete===String(pct))return
  b.dataset.complete=pct;b.style.setProperty('--pct',pct+'%');b.classList.toggle('hit',pct>=100)
  label(b,goals[i].label+' · '+pct+'%')
 })
 $('undo').disabled=!undoStack.length
 $('done').classList.toggle('ready',mode==='order'&&st.stars===3)
}
let dialogCloser=null,lastFocus=null
const btn=(id,label,ic,primary=false)=>'<button data-cmd="'+id+'" class="'+(primary?'primary':'')+'">'+(ic?icon(ic):'')+label+'</button>'
function modal(html,actions={},cls='',onClose=hide){
 release(true);usingKeys=false
 if($('shade').hidden)lastFocus=document.activeElement
 $('shade').hidden=false
 $('safe').inert=true;scene.inert=true
 let sheet=$('sheet');dialogCloser=onClose
 sheet.className=cls;sheet.innerHTML=html;sheet.scrollTop=0
 sheet.setAttribute('aria-label',sheet.querySelector('h1')?.textContent||title)
 sheet.querySelectorAll('button[data-cmd]').forEach(b=>bind(b,actions[b.dataset.cmd]||onClose))
 sheet.focus({preventScroll:true})
}
function hide(){
 $('shade').hidden=true;$('sheet').replaceChildren()
 $('safe').inert=false;scene.inert=false
 dialogCloser=null
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})
}
function help(){
 modal('<h1>'+title+'</h1><p>'+t('Wybierz zwierzaka. Dotknij życzenia, a Edek poda narzędzie. Przesuń nim po włosach. Zielone pole oznacza spełnione życzenie.','Pick a pet. Tap a wish and Edek will hand you the tool. Swipe over the hair. A green check means the wish is complete.')+'</p><p>'+t('Nożyczki tną tam, gdzie dotkniesz. Przytrzymaj zielony eliksir na włosach, żeby odrosły. Grzebień też prostuje loki.','Scissors cut where you touch. Hold the green potion over hair to grow it back. The comb also straightens curls.')+'</p><p>'+t('Każde życzenie daje do 260 pkt. Za użycie nowego narzędzia dostaniesz po 30 pkt (do 120 pkt). W swobodnej zabawie każde z ośmiu narzędzi daje 75 pkt.','Earn up to 260 pts per wish and 30 pts per tool (up to 120 pts). In free play each of the eight tools earns 75 pts.')+'</p><p><b>'+t('Premie po 100 pkt','Bonuses worth 100 pts each')+'</b><br>'+t('Przytnij po co najmniej 3 pasma z obu stron. Różnica może wynosić jedno pasmo. Użyj trzech farb. Umyj i wysusz co najmniej 8 pasm.','Trim at least three locks on each side. The two counts can differ by one. Use three dyes. Wash and dry at least eight locks.')+'</p><small>'+t('Klawisze 1 do 8 wybierają narzędzia. Strzałki przesuwają kursor, spacja używa narzędzia, C zmienia kolor lub ozdobę, Z cofa ruch, Enter kończy rundę.','Keys 1 to 8 select tools. Arrows move, Space uses the tool, C changes color or clip, Z undoes a move, Enter finishes the round.')+'</small><div class="row">'+btn('close',t('Graj','Play'),'ok',true)+'</div>')
}
function choosePet(i){
 if(i===animal){audio.voice(i);spiral();return}
 const go=()=>{hide();reset((seed&~3)+i,mode);audio.voice(i)}
 if(opponent||active&&undoStack.length)modal('<h1>'+pets[i].name+'</h1><p>'+t('Zmienić klienta i zacząć od nowa? Ta fryzura nie trafi do albumu.','Switch pets and start over? This look won’t be saved to the album.')+'</p><div class="row">'+btn('back',t('Wróć','Back'))+btn('go',t('Zmień klienta','Switch pet'),'next',true)+'</div>',{go})
 else go()
}
const portraits=[]
function setupUI(){
 label(scene,t('Salon. Użyj strzałek i spacji.','Salon. Use arrow keys and Space.'))
 for(let key of ['undo','help','music','sound','album','done']){
  let b=$(key);label(b,texts[key]);b.innerHTML=key==='done'?icon('photo')+texts.done:icon(key)
  bind(b,({undo,help,album:showAlbum,done:finish,music:()=>audio.set('music'),sound:()=>audio.set('sfx')})[key])
 }
 audio.buttons()
 for(let j=0;j<4;j++){
  portraits.push(capture(176,176,()=>{save(88,-20,0,.345);animalFace(j);end()}).toDataURL())
  button($('customers'),'<img draggable="false" alt="" src="'+portraits[j]+'">',pets[j].name,()=>choosePet(j))
 }
 labels.forEach((l,k)=>button($('tools'),art(k)+'<span>'+l+'</span>',l,()=>select(k)))
 bind($('mode'),()=>{
  mode=mode==='order'?'free':'order';goalsUI();updateUI()
  note(mode==='order'?t('Dotknij życzenia, żeby wybrać narzędzie','Tap a wish to select its tool'):freeText)
 })
}
function drawCard(rec){
 const i=rec.seed%4,before=makeHair(i,rec.seed),after=restore(makeHair(i,rec.seed),rec.state)
 return capture(1152,780,()=>{
  rect(0,0,1152,780,0,grad(0,0,1130,770,'#672582','#ac489c','#ff8a86'))
  for(let n=0;n<40;n++)star(80+sin(n*13)*650+481,(257*n)%799,5+n%10,'#ffe9ae6b')
  text('EDEK WORLD',55,62,38,'#fff6bb','left')
  text(pets[i].name+'   /   '+title,1095,62,36,'white','right')
  for(let j=0;j<2;j++){
   save(304+j*544,387,j?.026:-.035)
   rect(-268,-267,536,550,33,'#fff9e0')
   rect(-255,-253,510,475,25,j?grad(0,-242,0,207,'#9bfcf0','#41cfde'):grad(0,-242,0,207,'#ffdea2','#ff9e7c'))
   c.save();c.clip()
   for(let n=0;n<11;n++){star(n%2?-219:218,n*44-224,8+n%4*3,'#ffffffaa')}
   save(0,-260,0,.765);drawPet(i,j?after:before,j?rec.state.pins:[],true,!!j);end()
   c.restore()
   text(j?t('PO','AFTER'):t('PRZED','BEFORE'),0,257,38,'#672858')
   end()
  }
  save(575,383);oval(0,0,48,48,'#ff4774','#fff4da',8)
  path('M-25 0H22L3 -21M23 0L3 20',null,'white',10);end()
  star(149,721,33,'#ffe461',5,-.1,.55,'#fff8df',3)
  text(rec.score+' '+unit,209,729,56,'white','left')
  text('#'+rec.seed,1005,726,34,'#fff6ca','right')
 })
}
let saved=store.get('album',[]),last=null
if(!Array.isArray(saved))saved=[]
saved=saved.filter(r=>Number.isInteger(r?.seed)&&r?.state?.hair?.length===41&&r.state.hair.every(a=>Array.isArray(a)&&a.length===9&&a.every(Number.isFinite))&&Array.isArray(r.state.pins)&&r.state.pins.length<=12&&r.state.pins.every(p=>Number.isInteger(p?.k)&&Number.isFinite(p?.r)&&Number.isFinite(p?.x)&&Number.isFinite(p?.y))&&Number.isInteger(r.score)).slice(0,8)
let keep=true
function showAlbum(){
 let html='<h1>'+texts.album+'</h1><p>'+t('Ostatnie fryzury na tym urządzeniu','Recent styles on this device')+'</p>'
 if(!saved.length)html+='<p>'+t('Zrób pierwszą fryzurę i wybierz „Gotowe!”.','Create a look and tap “Done!”')+'</p>'
 else html+='<div class="gallery">'+saved.map((r,j)=>'<button data-pos="'+j+'"><img alt="'+pets[r.seed%4].name+' · '+r.score+' '+unit+'" src="'+drawCard(r).toDataURL('image/jpeg',.79)+'"></button>').join('')+'</div>'
 modal(html+'<div class="row">'+btn('close',texts.close,'close')+'</div>')
 $('sheet').querySelectorAll('[data-pos]').forEach(b=>bind(b,()=>photo(saved[+b.dataset.pos],showAlbum)))
}
function photo(rec,back){
 const url=drawCard(rec).toDataURL('image/png')
 modal('<h1>'+pets[rec.seed%4].name+'</h1><img class="photo" src="'+url+'" alt="'+title+'"><div class="row">'+btn('back',t('Wróć','Back'))+btn('download',texts.save,'download',true)+'</div>',{download:()=>{
  let a=document.createElement('a');a.href=url;a.download='Edek-World-'+pets[rec.seed%4].name+'-'+rec.seed+'.png'
  document.body.append(a);a.click();a.remove()
 }},'',back)
}
function localLeague(){
 let top=store.get('best',[0,0,0,0])
 modal('<h1>'+t('Rekordy na urządzeniu','Device records')+'</h1><ul class="scores">'+pets.map((p,i)=>'<li><img src="'+portraits[i]+'" alt="">'+p.name+'<b>'+(+top[i]||0)+' '+unit+'</b></li>').join('')+'</ul><div class="row">'+btn('back',t('Wróć','Back'))+'</div>',{},'',result)
}
function finish(){
 if(finished||paused())return
 if(!active||!undoStack.length){note(t('Najpierw dotknij włosów narzędziem','Use a tool on the hair first'));return}
 finished=true
 let st=stats(),score=st.score,detail=pets[animal].name+' · '+(mode==='free'?t('Swobodnie','Free play'):t('Życzenia','Wishes')+' '+st.stars+'/3')+' · +'+st.bonus+' · #'+seed
 last={seed,mode,score,detail,state:state(),bonus:st.bonus,stars:st.stars,used:st.used}
 saved.unshift(last);saved.length=min(8,saved.length);keep=store.set('album',saved)
 let top=store.get('best',[0,0,0,0]);if(!Array.isArray(top))top=[0,0,0,0]
 top[animal]=max(Number(top[animal])||0,score);store.set('best',top);store.set('next',(seed+1)>>>0)
 audio.fanfare(true)
 try{E()?.finish?.({score,detail})}catch{}
 result()
}
function result(){
 let rec=last
 let rival=opponent
 const two=t('Gracz 2','Player 2')
 const duel=rival?'<p class="duel">'+t('Gracz 1','Player 1')+'  <b>'+rival.score+'</b>  ·  '+two+'  <b>'+rec.score+'</b>  '+unit+'</p>':''
 const banner=rival?(rec.score===rival.score?t('Remis!','Tie!'):t('Wygrywa gracz ','Player ')+(rec.score>rival.score?2:1)+t('!',' wins!')):t('Fryzura gotowa!','All styled!')
 function again(n){hide();reset(n,rec.mode);audio.voice(animal)}
 modal('<h1>'+banner+'</h1><img class="photo" alt="'+t('Przed i po','Before and after')+'" src="'+drawCard(rec).toDataURL('image/png')+'"><div class="bar"><span>'+(mode==='order'?t('Życzenia','Wishes')+' '+rec.stars+'/3':t('Narzędzia','Tools')+' '+rec.used+'/8')+'</span><span>'+t('Premia','Bonus')+' +'+rec.bonus+'</span><b>'+rec.score+' '+unit+'</b></div>'+
 duel+(!keep?'<p>'+t('Album jest dostępny do zamknięcia gry.','The album will last until you close the game.')+'</p>':'')+
 '<div class="row">'+btn('again',texts.again,'undo')+btn('next',texts.next,'next',true)+'</div><div class="row">'+btn('duo',t('Grajcie we dwoje','Two players'))+btn('league',texts.league,'league')+btn('share',E()?.share?texts.share:texts.save,E()?.share?'share':'download')+'</div>',{
  duo:()=>modal('<h1>'+two+'</h1><p>'+t('Przekaż urządzenie drugiej osobie. Spróbuje ułożyć fryzurę temu samemu zwierzakowi w tym samym trybie.','Pass the device to a friend. They get the same pet and the same challenge.')+'</p><p>'+t('Twój wynik','Your score')+' <b>'+rec.score+' '+unit+'</b></p><div class="row">'+btn('back',t('Wróć','Back'))+btn('play',t('Start!','Start!'),'next',true)+'</div>',{play:()=>{hide();reset(rec.seed,rec.mode,rec);note(two,1.3)}},'',result),
  again:()=>again(rec.seed),next:()=>again((rec.seed+1)>>>0),
  share:()=>{if(E()?.share)E().share();else photo(rec,result)},
  league:()=>{if(E()?.open)E().open('league');else localLeague()}
 },'result',()=>{})
}


const hasSeed=q.has('seed')&&/^-?\d+$/.test(q.get('seed'))
const firstSeed=hasSeed?(Number(q.get('seed'))>>>0):(Number(store.get('next',0))>>>0)
function job(n){
 let i=n%4,level=floor(n/4),r=rng(n+8293)
 let a=[[0,6,7],[1,2,6],[3,4,7],[5,1,6],[0,2,7],[3,4,6],[5,6,7],[0,1,7]][n%8]
 let col=[4,1,3,6,2,0,9,5][(i+level)%8],cl=(i+level*3)%6
 return a.map(k=>{
  let count=[8,13,9,11,11,7,10,1][k]+(level>1&&k!==7?floor(r()*5):0)
  return {k,count,col,cl,label:[t('Skróć włosy','Trim hair'),t('Rozczesz','Comb out'),t('Zrób loki','Add curls'),t('Umyj włosy','Wash hair'),t('Wysusz','Blow dry'),t('Zapuść włosy','Grow hair'),names[col],clips[cl]][k]}
 })
}
function stats(){
 const count=f=>locks.filter(f).length
 const vals=goals.map(({k,col,cl,count:n})=>{
  let v=k===7?pins.some(p=>p.k===cl)?1:0:count(l=>[l.len<.91,l.combed,l.curl>.65,l.washed,l.dry,l.len>1.08,l.dye===col][k])
  return min(1,v/n)
 })
 let left=count(l=>l.kind===0&&l.x<0&&l.len<.91),right=count(l=>l.kind===0&&l.x>0&&l.len<.91)
 let skill=[left>=3&&right>=3&&abs(left-right)<=1,new Set(locks.filter(l=>l.dye>=0).map(l=>l.dye)).size>=3,count(l=>l.washed&&l.dry&&!l.wet)>=8]
 let used=[count(l=>l.len<.99),count(l=>l.combed),count(l=>l.curl>.65),count(l=>l.washed),count(l=>l.dry),count(l=>l.grown),count(l=>l.dye>=0),pins.length].filter(Boolean).length
 let bonus=skill.filter(Boolean).length*100
 let score=mode==='order'?round(vals.reduce((a,b)=>a+b,0)*260)+min(4,used)*30+bonus:used*75+bonus
 return {score:max(1,score),bonus,vals,skill,used,stars:vals.filter(x=>x===1).length}
}
const skillNames=[t('Równe boki','Even sides'),t('Trzy kolory','Three colors'),t('Umyte i suche','Washed and dry')]
let opponent=null
function reset(n,style='order',rival=null){
 opponent=rival
 seed=n>>>0;animal=seed%4;mode=style;goals=job(seed)
 locks=makeHair(animal,seed);pins=[];undoStack=[];hairDirty=true;tracks=[]
 drag=null;finished=active=false;playTime=0;fx=[];usingKeys=false
 cursor.x=0;cursor.y=138;wind=0;bounce=0;blinkAt=1.86
 color=goals[0].col;dec=goals[0].cl;pop=reduce?0:1;face=7;reaction=.68
 goalsUI();select(mode==='order'?goals[0].k:0,false);updateUI()
 if(!reduce){spray(0,191,'intro',20);spray(-147,194,'love',5)}
 tipTime=0;$('hint').textContent=''
}
function startRound(){
 if(active||finished)return
 active=true
 try{E()?.start?.()}catch{}
}
function state(){return {hair:locks.map(l=>[l.len,l.dye,l.curl,l.dxtra,l.wet,l.dry,l.combed,l.washed,l.grown]),pins:pins.map(p=>({...p}))}}
function restore(list,s){
 list.forEach((l,i)=>{[l.len,l.dye,l.curl,l.dxtra,l.wet,l.dry,l.combed,l.washed,l.grown]=s.hair[i]})
 return list
}
function undo(){
 if(finished||paused()||!undoStack.length)return
 release()
 let old=undoStack.pop()
 restore(locks,old);pins=old.pins;hairDirty=true;wind=0;fx=[];reaction=.38;face=5
 updateUI();note(t('Ruch cofnięty','Undone'),.95)
}
function localPoint(e){return {x:(e.clientX-ox)/m,y:(e.clientY-oy)/m}}
function begin(x,y,id){
 if(drag||paused()||finished)return
 audio.unlock()
 if(layout&&abs(x-layout.ex)<layout.actor*161&&y>layout.ey&&y<layout.ey+365*layout.actor){audio.say(0);pop=.8;spiral();note(t('Wybierz narzędzie i dotknij włosów','Pick a tool and touch the hair'));return}
 drag={x,y,id,old:state(),before:stats(),changed:false,seen:new Set(),growAt:0,startX:x,startY:y}
 apply(x,y,true)
}
function spiral(){spray(134,272,'love',8);face=2;reaction=.68}
function changed(){
 if(!drag.changed){
  startRound();undoStack.push(drag.old);if(undoStack.length>48)undoStack.shift()
  drag.changed=true;$('hint').textContent='';tipTime=0
  if(!reduce)bounce=.4
 }
}
function apply(x,y,first=false,again=false){
 if(!drag||paused())return
 let changedLocks=0,lastX=drag.x,lastY=drag.y
 drag.x=x;drag.y=y
 if(tool===7){
  if(!first)return
  let ix=pins.findIndex(p=>hypot(x-p.x,y-p.y)<46)
  if(ix>=0){changed();pins.splice(ix,1);changedLocks++}
  else if(abs(x)<258&&y>32&&y<550){
   changed();if(pins.length>=12)pins.shift()
   pins.push({x,y,k:dec,r:clip(x/500,-.48,.48)});changedLocks++
  }
 }else{
  let radius=[19,45,33,49,60,34,27][tool]+(m<.8?7:0)
  for(const l of locks){
   let a=tracks[l.n]||curve(l,0),d=Infinity,j=0
   if(l.kind===0&&abs(x)<128&&y>293)continue
   for(let p=0;p<a.length;p++){
    let u=hypot(a[p].x-x,a[p].y-y)-a[p].r*.69
    if(u<d){d=u;j=p}
   }
   if(d>radius)continue
   let seen=drag.seen.has(l.n)
   if(seen&&tool!==1&&!(tool===5&&again))continue
   let before=[l.len,l.dye,l.curl,l.dxtra,l.wet,l.dry,l.combed,l.washed,l.grown].join()
   if(tool===0){
    let was=l.len
    l.len=max(.145,min(l.len-.12,l.len*(j+.22)/16))
    if(l.len!==was&&changedLocks<5)spray(a[13].x,a[13].y,'hair',1,colors[l.dye<0?pets[animal].hair:l.dye][2])
   }else if(tool===1){
    let dist=x-drag.startX
    l.combed=1;l.curl=0
    l.dxtra=clip(abs(dist)>6?dist*.98:0,-143,143)
    if(seen&&lastX===x&&lastY===y)continue
   }else if(tool===2)l.curl=l.curl>.66?1.18:1
   else if(tool===3){l.wet=1;l.washed=1;l.dry=0}
   else if(tool===4){l.dry=1;l.wet=0}
   else if(tool===5){l.len=min(1.48,l.len+.23);l.grown=1}
   else if(tool===6)l.dye=color===10?[1,9,0,6,5,4,3,2][floor(l.n/2)%8]:color
   drag.seen.add(l.n)
   if(before!==[l.len,l.dye,l.curl,l.dxtra,l.wet,l.dry,l.combed,l.washed,l.grown].join()){
    changed();changedLocks++
   }
  }
 }
 if(changedLocks){
  if(tool!==7)hairDirty=true
  audio.fx(tool)
  if(first)audio.voice(animal)
  reaction=.57;face=tool
  if(tool===4&&!reduce)wind=1
  if(fx.length<84)spray(x,y,['spark','spark','love','soap','breeze','spark','dye','love'][tool],tool===3?5:3,colors[color%10][1])
  updateUI()
 }else if(first&&hypot(x,y-372)<164){
  spiral();audio.say(0)
 }
}
function travel(x,y){
 if(!drag||paused())return
 const ax=drag.x,ay=drag.y,n=clip(Math.ceil(hypot(x-ax,y-ay)/18),1,38)
 for(let j=1;j<=n;j++)apply(mix(ax,x,j/n),mix(ay,y,j/n))
}
function release(cancel=false){
 if(!drag)return
 const d=drag;drag=null
 if(!d.changed){if(!cancel&&!paused())note(tips[tool],1.7);return}
 if(!reduce)bounce=.48
 let now=stats(),old=d.before
 if(!cancel&&!paused()){
  let newBonus=now.skill.findIndex((v,i)=>v&&!old.skill[i])
  if(mode==='order'&&now.stars>old.stars||newBonus>=0){
   spray(0,186,'intro',22);if(newBonus>=0||now.stars===3)audio.say(1);audio.fanfare(now.stars===3);face=7;reaction=.86
   if(newBonus>=0)note(skillNames[newBonus]+' +100')
   else note(now.stars===3?t('Wszystkie życzenia spełnione!','All wishes fulfilled!'):t('Życzenie spełnione!','Wish granted!'),1.4)
  }
 }
 updateUI()
}
function spray(x,y,k,n,col='#ffde57'){
 if(reduce)n=min(n,1)
 for(let j=0;j<n;j++){
  const a=Math.random()*tau,b=k==='intro',v=b?245+Math.random()*245:30+Math.random()*154
  fx.push({x,y,k,vx:sin(a)*v,vy:b?cos(a)*v-105:-v*.87,d:0,r:6+Math.random()*11,t:a,col:b?colors[j%8][1]:col,life:.46+.55*Math.random()})
 }
}
function particles(dt){
 for(let f of fx){
  f.d+=dt
  f.x+=f.vx*dt;f.y+=f.vy*dt
  f.vy+=dt*(f.k==='soap'||f.k==='love'?34:666)
  save(f.x,f.y,f.t+f.d*4)
  c.globalAlpha=clip((f.life-f.d)*3)
  if(f.k==='hair')path('M-16 -23Q14 -5 -8 19Q28 0 -16 -23',f.col)
  else if(f.k==='soap')oval(0,0,f.r,f.r,rad(-f.r*.5,-f.r*.42,f.r*1.5,'white','#ffffff16','#91e6f4a8','#ffacdf'),'#fff',1.8)
  else if(f.k==='love'){c.rotate(-f.t-f.d*4);heart(0,0,f.r,'#ff4979','white',2)}
  else if(f.k==='breeze')path('M-19 2 Q11 -8 26 3',null,'white',4)
  else if(f.k==='dye')oval(0,0,f.r*.59,f.r*.59,f.col,'white',2)
  else star(0,0,f.r,f.col,4,0,.4,'white',2)
  end()
 }
 fx=fx.filter(f=>f.d<f.life)
}


let layout=null
function scale(){
 const area=$('safe').getBoundingClientRect(),dock=$('tools').getBoundingClientRect()
 W=scene.clientWidth;H=scene.clientHeight;D=min(devicePixelRatio||1,2,2048/max(W,H))
 if(!W||!H)return
 scene.width=round(W*D);scene.height=round(H*D)
 const compact=matchMedia('(max-aspect-ratio:11/10)').matches
 let top=compact?$('ticket').getBoundingClientRect().bottom+4:$('customers').getBoundingClientRect().bottom-13
 let low=dock.top+4
 ox=area.left+area.width*.5
 m=max(.18,min((low-top)/630,area.width/(compact?617:1080)))
 oy=compact?top+max(0,(low-top-630*m)*.67):low-630*m
 let wide=area.width*.5/m
 let actor=compact?clip((wide-197)/288,.34,.62):clip((wide-290)/339,.52,.76)
 let ex=compact?min(wide-actor*177,447):min(wide-185*actor,493)
 let ey=(H-oy)/m-(compact?705:669)*actor
 if(compact)ey=min(ey,432)
 layout={actor,ex,ey,compact,wide}
 room=capture(scene.width,scene.height,()=>{c.scale(D,D);backdrop(W,H,ox,oy,m)})
}
function draw(dt){
 if(!room)return
 const {actor,ex,ey,compact,wide}=layout
 c.setTransform(1,0,0,1,0,0)
 c.drawImage(room,0,0)
 c.scale(D,D)
 let x=carry?.position?.x??drag?.x??(usingKeys?cursor.x:hover.x),y=carry?.position?.y??(usingKeys?cursor.y:hover.y)
 const gaze=min(1,dt*11)
 eyeX=mix(eyeX,clip(x*.043,-7,7),gaze);eyeY=mix(eyeY,clip((y-346)*.033,-7,6),gaze)
 save(ox,oy,0,m)
 let bob=reduce?0:sin(anim*2.7)*5+pop*18
 const moving=clip(reaction*1.6)
 const drawRobot=()=>edek(ex,ey-bob,actor,tool,moving)
 if(!compact)drawRobot()
 if(pop>0&&!reduce){save(0,531,0,1-sin(pop*PI)*.035,1+sin(pop*PI)*.045);c.translate(0,-531)}
 drawPet(animal,locks,pins)
 if(pop>0&&!reduce)end()
 if(compact)drawRobot()
 particles(dt)
 if(drag||carry?.on||usingKeys||hover.visible&&abs(x)<300&&y<575){
  let r=clip(1/m,.76,1.63)
  save(x,y)
  oval(0,0,15*r,15*r,'#ffffff2e','#692957aa',5*r)
  oval(0,0,15*r,15*r,null,'#fff',3*r)
  if(carry?.on&&tool===7)bow(dec,0,0,x*.002)
  else if(drag||carry?.on||usingKeys)toolArt(tool,37*r,-33*r,78*r,.74+sin(anim*19)*.08,color,dec,.5+.5*sin(anim*27))
  end()
 }
 end()
}
// A tool can also be dragged straight from the tray, including a pigment or a hair clip.
let carry=null
const kit=$('kit')
kit.addEventListener('pointerdown',e=>{
 const b=e.target.closest('button')
 if(!b||blocked()||paused()||drag||carry||e.button!==0)return
 const group=b.parentElement,index=Array.from(group.children).indexOf(b)
 carry={id:e.pointerId,x:e.clientX,y:e.clientY,k:group===$('tools')?index:tool,option:group===$('options')?index:-1}
 audio.unlock()
})
document.addEventListener('pointermove',e=>{
 if(!carry||carry.id!==e.pointerId||paused())return
 if(!carry.on){
  if(e.clientY>carry.y-15)return
  carry.on=true
  try{kit.setPointerCapture(e.pointerId)}catch{}
  if(carry.option!==-1){
   if(carry.k===6)color=carry.option
   if(carry.k===7)dec=carry.option
  }
  select(carry.k,false)
  $('hint').textContent=''
 }
 e.preventDefault()
 let {x,y}=localPoint(e)
 carry.position={x,y}
 if(tool!==7&&abs(x)<280&&y>16&&y<538){
  if(!drag)begin(x,y,carry.id)
  else travel(x,y)
 }
},{capture:true})
function drop(e){
 if(!carry||carry.id!==e.pointerId)return
 let dropTool=carry;carry=null
 if(!dropTool.on)return
 if(tool===7&&e.type==='pointerup'&&!paused()){
  let {x,y}=localPoint(e)
  if(abs(x)<258&&y>32&&y<550)begin(x,y,e.pointerId)
 }
 release(paused()||e.type!=='pointerup')
 if(e.pointerType==='touch')lastTouch={x:e.clientX,y:e.clientY,at:performance.now()}
}
document.addEventListener('pointerup',drop,true)
document.addEventListener('pointercancel',drop,true)
const keys=new Set()
function clearInputs(){
 release(true);keys.clear();hover.visible=false;usingKeys=false;carry=null
}
let wasBlocked=false,prev=0
function frame(tm){
 requestAnimationFrame(frame)
 let block=blocked()
 if(block&&!wasBlocked){clearInputs();audio.pause()}
 if(!block&&wasBlocked)audio.unlock()
 wasBlocked=block
 if(block){prev=tm;return}
 audio.pulse()
 if(paused()){prev=tm;return}
 if(tm-prev<(wind>.02||drag||fx.length||keys.size?15:31))return
 const dt=min(.05,(tm-prev)/1000);prev=tm
 anim+=dt;if(active&&!finished)playTime+=dt
 if((blinkAt-=dt)<-.16)blinkAt=2.3+Math.random()*2.2
 reaction=max(0,reaction-dt);bounce=max(0,bounce-3*dt);pop=max(0,pop-1.6*dt);wind=max(0,wind-1.9*dt)
 if(tipTime>0&&(tipTime-=dt)<=0)$('hint').textContent=''
 if(drag&&tool===5&&(drag.growAt+=dt)>.17){drag.growAt=0;apply(drag.x,drag.y,false,true)}
 if(keys.size){
  let x=+keys.has('ArrowRight')-keys.has('ArrowLeft'),y=+keys.has('ArrowDown')-keys.has('ArrowUp')
  if(x||y)moveKeys(x,y,dt*264)
 }
 draw(dt)
}
function moveKeys(x,y,d){
 cursor.x=clip(cursor.x+x*d,-270,270);cursor.y=clip(cursor.y+y*d,24,551)
 if(drag?.id==='key')travel(cursor.x,cursor.y)
}
scene.addEventListener('pointerdown',e=>{
 if(e.button!==0||paused()||drag)return
 e.preventDefault();usingKeys=false;keys.clear();hover.visible=false
 try{scene.setPointerCapture(e.pointerId)}catch{}
 const {x,y}=localPoint(e)
 begin(x,y,e.pointerId)
})
scene.addEventListener('pointermove',e=>{
 if(paused())return
 let p=localPoint(e);Object.assign(hover,p,{visible:e.pointerType==='mouse'})
 if(drag?.id===e.pointerId)travel(p.x,p.y)
})
scene.addEventListener('pointerleave',()=>{hover.visible=false})
for(let name of ['pointerup','pointercancel','lostpointercapture'])scene.addEventListener(name,e=>{
 if(drag?.id===e.pointerId)release(name!=='pointerup')
})
scene.oncontextmenu=e=>e.preventDefault()
document.addEventListener('keydown',e=>{
 if(blocked()||e.metaKey||e.altKey||e.ctrlKey)return
 let key=e.key,code=e.code
 if(key==='Escape'&&dialogCloser){e.preventDefault();dialogCloser();return}
 if(paused())return
 if((key==='Enter'||code==='Space')&&e.target.closest?.('button')&&!usingKeys)return
 if(key==='Tab'){usingKeys=false;return}
 if(drag&&drag.id!=='key')return
 if(!/^Arrow|^Digit[1-8]$|^Key[CZ]$|^Space$|^Enter$/.test(code))return
 e.preventDefault()
 if(e.repeat)return
 scene.focus({preventScroll:true});usingKeys=true;audio.unlock()
 if(code.startsWith('Arrow')){
  keys.add(code);moveKeys((key==='ArrowRight')-(key==='ArrowLeft'),(key==='ArrowDown')-(key==='ArrowUp'),10)
 }else if(code==='Space')begin(cursor.x,cursor.y,'key')
 else{
  release()
  if(code==='Enter')finish()
  else if(code==='KeyZ')undo()
  else if(code==='KeyC'){
   if(tool===7){dec=(dec+1)%clips.length;note(clips[dec],.8)}
   else {tool=6;color=(color+1)%names.length;note(names[color],.8)}
   select(tool,false)
  }else select(Number(code.at(-1))-1)
 }
})
document.addEventListener('keyup',e=>{
 keys.delete(e.code)
 if(e.code==='Space'&&drag?.id==='key')release(blocked())
})
window.addEventListener('blur',clearInputs)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){clearInputs();audio.pause();wasBlocked=true}
})
window.addEventListener('pagehide',()=>{clearInputs();audio.pause();wasBlocked=true})
window.addEventListener('resize',scale)
setupUI();reset(firstSeed);scale()
document.fonts.ready.then(scale)
requestAnimationFrame(frame)


})();
