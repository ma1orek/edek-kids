(() => {
'use strict'
const {cell,clamp,hash,gem,layer,range,city,id}=DigMine
const canvas=document.getElementById('world'),g=canvas.getContext('2d',{alpha:false})
const load=url=>{const a=new Image();a.src=url;return a}
const cities=load('cities.webp'),cave=load('cave.webp'),hero=load('edek.webp'),wall=load('wall.webp'),motion=load('motion.webp')
const pi=Math.PI,tau=pi*2,{sin,cos,floor,ceil,abs}=Math
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
let W,H,dpr,tile,now=0,px,py,fx=[],stars=[],shake=0,pulse=0,facing=-1,win=0
let atlas=[],lights={}
const palettes=[
 ['#d3ffff','#5affff','#00ccff','#0086dc','#0754b7','#8dffff'],
 ['#fff0ff','#ff97ff','#f34aff','#a023ec','#671bcd','#ff85f6'],
 ['#fffacc','#fff058','#ffa113','#fc501d','#b92d0c','#fff36a']
]
const hue=[0,-52,48,124,-94],ambient=['#1549aa','#037589','#822989','#993b34','#06816b']
const color=k=>k==='gold'?2:k==='violet'?1:0
function resize(){
 W=canvas.clientWidth;H=canvas.clientHeight
 if(!W||!H)return
 dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(2950000/(W*H)))
 canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)
 g.setTransform(dpr,0,0,dpr,0,0)
 tile=Math.max(36,Math.min(W/6.85,H/(H<520?5.7:7.35),152))
}
resize()
addEventListener('resize',resize)
function grad(x,y,r,color,a=1){
 if(a<=0||r<=0)return
 if(!lights[color]){
  let s=document.createElement('canvas');s.width=s.height=128
  let c=s.getContext('2d'),v=c.createRadialGradient(64,64,0,64,64,64)
  for(const [u,b] of [[0,'ff'],[.18,'b8'],[.49,'4a'],[1,'00']])v.addColorStop(u,color+b)
  c.fillStyle=v;c.fillRect(0,0,128,128);lights[color]=s
 }
 const prev=g.globalAlpha;g.globalAlpha*=Math.min(1,a)
 g.drawImage(lights[color],x-r,y-r,r*2,r*2);g.globalAlpha=prev
}
function poly(fill,...coords){
 g.beginPath();g.moveTo(coords[0],coords[1])
 for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1])
 g.closePath();g.fillStyle=fill;g.fill()
}
function oval(x,y,rx,ry,c){
 g.beginPath();g.ellipse(x,y,rx,ry,0,0,tau);g.fillStyle=c;g.fill()
}
function rect(x,y,w,h,r,c){
 g.fillStyle=c
 if(!g.roundRect){g.beginPath();g.rect(x,y,w,h);g.fill();return}
 g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function gleam(x,y,r,c='#ffffff'){
 poly(c,x,y-r,x+r*.16,y-r*.18,x+r*.79,y,x+r*.16,y+r*.16,x,y+r,x-r*.17,y+r*.16,x-r*.8,y,x-r*.17,y-r*.19)
}
function column(x,y,s,a,p){
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s)
 poly(p[0],0,-.96,.28,-.59,.23,.02,0,.24,-.26,.04,-.3,-.59)
 poly(p[3],-.29,-.58,-.095,-.45,-.04,.18,-.245,.04)
 poly(p[1],0,-.935,.25,-.6,.02,-.48,-.26,-.59)
 poly(p[2],.01,-.915,.26,-.59,.05,-.51)
 poly(p[4],.265,-.58,.22,.02,.055,.17,.086,-.45)
 poly(p[2],-.093,-.47,.085,-.45,.055,.17,-.04,.19)
 poly(p[5],-.086,-.456,.09,-.46,-.053,-.12)
 poly('#ffffffb5',-.287,-.57,-.1,-.46,.084,-.456,.272,-.59,.102,-.42,-.104,-.42)
 poly('#ffffff66',-.26,-.25,.25,-.48,.24,-.38,-.246,-.15)
 poly(p[1],-.18,.06,.22,-.06,.04,.17)
 g.restore()
}
function crystal(x,y,v,index,phase){
 let p=palettes[index]
 g.save();g.translate(x,y);g.scale(v,v)
 oval(0,.27,.39,.105,'#020a3a99')
 grad(0,0,.87,p[2],.65+.08*sin(now*3+phase))
 column(-.13,.185,.38,-.58,p);column(.145,.195,.41,.53,p);column(.015,.16,.59,-.09,p)
 column(-.065,.27,.24,-.82,p);column(.126,.268,.24,.7,p)
 gleam(-.15,-.23,.072+.04*sin(now*3+phase))
 gleam(.29,.06,.04+.02*cos(now*3+phase))
 g.restore()
}
function fossil(n){
 grad(0,0,.56,'#ffa54e',.44)
 g.strokeStyle='#ffde9e';g.lineWidth=.043;g.lineCap='round'
 if(n%3===0){
  g.beginPath()
  for(let i=0;i<13.2;i+=.12){
   let r=.023*i
   g.lineTo(r*cos(i),r*sin(i))
  }
  g.stroke()
  for(let i=7;i<13.1;i+=.54){
   let r=.023*i
   g.beginPath();g.moveTo(cos(i)*r,sin(i)*r);g.lineTo(cos(i+.19)*(r-.09),sin(i+.19)*(r-.09));g.stroke()
  }
 }else if(n%3===1){
  g.rotate(.6);rect(-.019,-.29,.038,.64,.018,'#ffdea0')
  for(let i=0;i<5;i++)for(let d of [-1,1]){
   g.save();g.translate(.09*d,-.245+i*.106);g.rotate(d*.75)
   oval(0,0,.046,.09,'#ffdfaa');g.restore()
  }
 }else{
  g.rotate(-.43);rect(-.29,-.02,.52,.04,.02,'#ffdea0')
  for(let j=0;j<3;j++)for(let d of [-1,1]){
   const x=-.145+j*.096
   g.beginPath();g.moveTo(x,0);g.lineTo(x-.045,d*.15);g.stroke()
  }
  poly('#ffe1ac',.125,-.17,.37,0,.125,.17);poly('#ffe1ac',-.2,0,-.36,-.13,-.36,.13);oval(.207,-.038,.033,.033,'#5c3150')
 }
}
function item(k,x,y,s,n,ph){
 if(gem(k)){crystal(x,y,s,color(k),ph);return}
 g.save();g.translate(x,y);g.scale(s,s)
 if(k==='battery'){
  grad(0,0,.72,'#3bffa4',.48)
  g.rotate(.22)
  rect(-.09,-.36,.18,.1,.027,'#e1fff6');rect(-.195,-.282,.39,.6,.072,'#bdfff1')
  rect(-.156,-.24,.312,.516,.046,'#064953');rect(-.133,-.213,.266,.466,.033,'#26d578')
  poly('#fffbbf',.053,-.215,-.112,.067,-.019,.067,-.049,.238,.135,-.045,.037,-.045)
 }else if(k==='fossil')fossil(n)
 else if(k==='chest'){
  grad(0,0,.68,'#ffb730',.44)
  rect(-.31,-.23,.62,.48,.083,'#ffe491');rect(-.275,-.19,.55,.4,.06,'#ca4f1b')
  rect(-.27,-.17,.54,.11,.03,'#ff8b21')
  for(let a of [-.224,.168])rect(a,-.22,.056,.44,.01,'#ffc635')
  rect(-.31,-.057,.62,.055,.02,'#ffe275');rect(-.087,-.106,.174,.165,.04,'#fff4a8')
  oval(0,-.029,.033,.044,'#663458')
  gleam(-.168,-.22,.08+.04*cos(now*4))
 }else if(k==='hard'){
  for(let i=0;i<3;i++){
   let x1=-.42+.2*i,y1=.04-i*.145
   poly('#586cad',x1,y1,x1+.18,y1-.13,x1+.36,y1-.055,x1+.1,y1+.27)
   poly('#263c73',x1+.1,y1+.27,x1+.36,y1-.055,x1+.32,y1+.175)
   poly('#9fbbdd',x1,y1,x1+.18,y1-.13,x1+.3,y1-.085,x1+.16,y1-.064)
  }
 }
 g.restore()
}
function scene(x,y,w,h,focus=.5){
 if(!cave.naturalWidth)return
 const k=Math.max(w/cave.width,h/cave.height)
 g.drawImage(cave,x+(w-cave.width*k)*focus,y+(h-cave.height*k)*.5,cave.width*k,cave.height*k)
}
function flies(count){
 if(calm)return
 for(let i=0;i<count;i++){
  const t=now*(.3+hash(i,5,0)*.62),x=hash(i,4,0)*W+sin(t+i)*23,y=hash(i,1,1)*H+cos(t*1.35)*30
  const r=1.1+sin(t*3+i)
  grad(x,y,r*6,i%2?'#ffba29':'#55faff',.6)
  oval(x,y,r,r,'#fff7ba')
 }
}
function coverBot(bot){
 // Used by the local cover exporter on a 16:9 canvas.
 scene(0,0,W,H)
 g.globalCompositeOperation='lighter'
 grad(.425*W,.42*H,H*.64,'#248dff',.7)
 g.globalCompositeOperation='source-over'
 let a=H*1.095,x=W*.425-a*.5,y=H*.511-a*.5
 g.drawImage(bot,x,y,a,a)
 crystal(W*.142,H*.879,H*.52,0,0)
 crystal(W*.893,H*.934,H*.64,1,1)
 for(let i=0;i<45;i++){
  let h=hash(i,1,1),x1=.16*W+(h-.48)*.3*W,y1=H*(.679+(hash(i,2,0)-.5)*.37)
  if(i%5===0)gleam(x1,y1,H*.018,'#fffbd9')
  else{grad(x1,y1,H*.025,'#ff8b19',.9);oval(x1,y1,H*.004,H*.004,'#fff589')}
 }
 grad(.162*W,H*.706,H*.19,'#ffb636',.7)
 gleam(.162*W,H*.706,H*.061,'#ffffcb')
}
function home(time){
 now=time;const tall=W/H<=.9
 g.fillStyle='#06133b';g.fillRect(0,0,W,H)
 if(tall){
  scene(0,0,W,H*(H<635?.847:.88),.716)
  let a=g.createLinearGradient(0,0,0,H)
  for(let [p,v] of [[0,'#030d38bb'],[.32,'#061b5955'],[.57,'#09195800'],[.76,'#06153944'],[.875,'#060d35'],[1,'#061138']])a.addColorStop(p,v)
  g.fillStyle=a;g.fillRect(0,0,W,H)
 }else scene(0,0,W,H,.48)
 let u=tall?Math.min(W*.97,H*(H<635?.435:.484)):Math.min(H*.84,W*.60),x=tall?W*.53:W*(W/H<1.48?.741:W/H<1.73?.689:.653),y=tall?H*(H<635?.691:.725):Math.min(H*.91,Math.max(H*.81,H*.5+W*.19))
 oval(x,y,u*.23,u*.032,'#030b3066')
 g.globalCompositeOperation='lighter'
 grad(x,y-u*.49,u*.58,'#00aafa',.4)
 g.globalCompositeOperation='source-over'
 if(hero.naturalWidth){
  g.save();g.translate(x,y);g.rotate(calm?0:.008*sin(now*1.9));g.drawImage(hero,-.598*u,-.9*u,u,u)
  grad(.002*u,-.676*u,.144*u,'#03edff',.35+.14*sin(time*3))
  gleam(-.04*u,-.676*u,.025*u)
  let dx=-.4*u,dy=-.182*u
  grad(dx,dy,.11*u,'#ff9226',.63);gleam(dx,dy,(.02+sin(now*6)*.008)*u,'#fff9ae')
  for(let i=0;i<14&&!calm;i++){
   let j=(now*1.33+i*.17)%1
   let sx=dx-(.05+hash(i,2,2)*.21)*u*j,sy=dy+((hash(i,3,2)-.82)*.32*j+.14*j*j)*u
   grad(sx,sy,(1-j)*u*.019,'#ff741c',.85)
   oval(sx,sy,(1-j)*u*.004,(1-j)*u*.004,'#fff692')
  }
  g.restore()
 }
 flies(45)
}
function stone(n){
 const i=n%5
 if(atlas[i])return atlas[i]
 if(!wall.naturalWidth)return null
 let a=document.createElement('canvas');a.width=a.height=768
 let c=a.getContext('2d')
 c.filter='hue-rotate('+hue[i]+'deg) brightness(1.13)';c.drawImage(wall,0,0)
 c.globalCompositeOperation='screen';c.fillStyle=ambient[i]+'42';c.fillRect(0,0,768,768)
 return atlas[i]=a
}
function hills(left,y,s,seed){
 let z=grad(W*.46,y,W*.37,'#06c6e4',.26)
 rect(-1,y-4,W+2,9,0,'#025475');rect(-1,y-4,W+2,3,0,'#53dfcb')
 for(let j=floor(-left/s)-1;j<ceil((W-left)/s)+1;j++){
  const x=left+j*s,k=hash(seed,j,5)
  for(let i=0;i<6;i++){
   const h=s*(.05+hash(j,i,3)*.135)
   poly(i%2?'#138b98':'#41bdad',x+s*i/6,y,x+s*i/6-h*.65,y-h,x+s*i/6+.08*s,y)
  }
  if(k>.59){
   const h=s*(.15+k*.12)
   rect(x,y-h,h*.15,h,h*.05,'#b1fdff')
   grad(x,y-h,h*.95,'#ff9541',.58);oval(x,y-h,h*.54,h*.23,'#ffae46');oval(x,y-h*.96,h*.46,h*.13,'#fff8b6')
  }
 }
}
function paintCity(m,c,x,y,s,lit){
 g.save()
 const w=4.98*s,h=2.98*s
 g.translate(x,y)
 rect(-w/2,-h/2,w,h,s*.15,'#031335');g.clip()
 g.globalAlpha=lit?.93:.67
 let i=c.n%5-1
 if(i>=0&&cities.naturalWidth){
  let a=cities.width/2,b=cities.height/2
  g.drawImage(cities,(i%2)*a+2,floor(i/2)*b+2,a-4,b-4,-w/2,-h/2,w,h)
 }else if(cave.naturalWidth)g.drawImage(cave,824,16,805,600,-w/2,-h/2,w,h)
 g.globalAlpha=1
 if(!lit){rect(-w/2,-h/2,w,h,0,'#1412514d');grad(0,0,1.35*s,'#ffd227',.6)
  const b=s*(.34+.024*sin(now*3))
  g.translate(0,-.02*s);g.rotate(now*.21)
  g.strokeStyle='#fffab5';g.lineWidth=s*.027;g.setLineDash([.18*s,.092*s])
  g.beginPath();g.arc(0,0,s*.439,0,tau);g.stroke()
  for(let i=0;i<8;i++){g.rotate(pi/4);poly(i%2?'#ffad18':'#ffea64',0,-b,.36*b,0,-.36*b,0)}
  oval(0,0,.48*b,.48*b,'#ffffca')
 }else grad(0,0,1.95*s,'#ffca4e',.25)
 g.restore()
}
function label(t,x,y,size,c){
 g.font='900 '+size+'px Round,sans-serif';g.lineJoin='round';g.textAlign='center'
 g.lineWidth=size*.23;g.strokeStyle='#051136';g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)
}
function boom(x,y,k,points,chain){
 const prize=gem(k)||['city','chest','battery','fossil'].includes(k)
 const col=gem(k)?palettes[color(k)][1]:k==='battery'?'#75ffa5':prize?'#ffed68':'#90bfff'
 const many=k==='city'||k==='chest'
 if(!calm){
  for(let i=0;i<(many?48:prize?23:10);i++){
   const angle=Math.random()*tau,speed=(.7+Math.random()*1.8)*(many?2:1)
   fx.push({x,y,vx:cos(angle)*speed,vy:sin(angle)*speed-1.6,time:0,dur:.32+Math.random()*.41,c:i%3===0?'#fffadb':col,s:.025+Math.random()*.06,shiny:prize})
  }
  shake=many?.12:prize?.066:.032
 }
 if(points)fx.push({x,y:y-.26,time:0,dur:.84,c:col,msg:'+'+points+(gem(k)&&chain>1?'  ×'+chain:'')})
 if(many)win=.63
}
function render(time,dt,m,e,move,exit){
 now=time
 let a=move?Math.min(1,move.p):0,j=move?.solid ? .52 : .03,k=clamp((a-j)/(1-j),0,1)
 k=k*k*(3-2*k)
 let x=e.x+(move?move.dx*k:0),y=e.y+(move?move.dy*k:0)
 if(move&&move.dx)facing=move.dx
 const s=tile,baseY=H*(H>W?.422:.443)
 shake=Math.max(0,shake-dt*.42);pulse=Math.max(0,pulse-dt);win=Math.max(0,win-dt)
 px=W*.5+sin(now*115)*s*shake;py=baseY+cos(now*99)*s*shake
 const lx=px-x*s,ty=py-y*s
 const minX=floor(-lx/s-.5),maxX=ceil((W-lx)/s+.5),minY=Math.max(1,floor(-ty/s-.5)),maxY=ceil((H-ty)/s+.5)
 const n=layer(e.y)
 g.fillStyle='#050e2c';g.fillRect(0,0,W,H)
 if(ty+s*.5>0){
  g.save();g.beginPath();g.rect(0,0,W,ty+s*.5);g.clip()
  scene(0,ty+s*.5-Math.max(H*.74,W*.38),W,Math.max(H*.74,W*.38),.76+e.x*.01)
  g.restore()
 }
 let r=range(m)+(e.glow?4.1:0)
 grad(px,py,s*5.5,ambient[n%5],.51)
 let items=[],sides=[]
 for(let b=minY;b<=maxY;b++){
  const Y=ty+s*b,z=layer(b),q=stone(z)
  for(let a=minX;a<=maxX;a++){
   const X=lx+s*a,h=hash(m.seed,a,b,98),kind=cell(m,a,b)
   if(gem(m.holes[id(a,b)])){items.push([kind,X,Y,z,h,0,true]);continue}
   if(kind==='air'||kind==='city'){
    if(h<.27){grad(X+.21*s,Y,s*.25,'#24cce2',.21);oval(X+.21*s,Y,1.5,1.5,'#87feff')}
    continue
   }
   let left=floor(X-s*.5),top=floor(Y-s*.5)
   if(kind==='rim'){rect(left,top,s+1,s+1,0,'#051234');continue}
   const l=floor(h*16),dist=Math.hypot(a-x,b-y)
   if(q)g.drawImage(q,l%4*192,floor(l/4)*192,192,192,left,top,ceil(s)+1,ceil(s)+1)
   if(dist<r+1.5){
    for(let i=0;i<4;i++){
     let u=a+[0,1,0,-1][i],v=b+[-1,0,1,0][i]
     if(v&&(cell(m,u,v)==='air'||m.holes[id(u,v)]))sides.push([X,Y,i,h,z])
    }
   }
   if(kind!=='stone'&&(dist<r+1.3||kind==='hard'))items.push([kind,X,Y,z,h,dist])
  }
 }
 for(let [x0,y0,j,f,z] of sides){
  g.save();g.translate(x0,y0);g.rotate(pi/2*j);g.scale(s,s)
  const cl=['#6ac9ff','#80ffe8','#ee87ff','#ffa569','#73ffbe'][z%5]
  poly('#02091e83',-.5,-.445,-.48,-.56,-.33,-.60,-.04,-.56,.32,-.61,.51,-.53,.5,-.45)
  poly(cl+'82',-.48,-.464,-.35,-.515,-.09,-.505,.1,-.53,.46,-.501,.39,-.48,.14,-.49,-.32,-.461)
  for(let i=0;i<5;i++){
   let x1=-.42+i*.18,h=(sin(i*4+f*128)+1)*.059
   if(f>.36)poly(cl+'66',x1,-.468,x1+.04,-.47-h,x1+.1,-.46)
  }
  g.restore()
 }
 if(ty+s*.5>0)hills(lx,ty+s*.5,s,m.seed)
 for(let v=layer(minY);v<=layer(maxY);v++){
  const c=city(m,v)
  if(c.y<minY-1||c.y>maxY+1)continue
  let lit=m.holes[id(c.x,c.y)]
  paintCity(m,c,lx+s*c.x,ty+s*c.y,s,lit)
 }
 for(let [kind,X,Y,z,h,d,loose] of items){
  if(kind!=='hard')g.globalAlpha=clamp((r+1.3-d)*1.5,.1,1)
  item(kind,X,Y+(loose?s*.14:0),s*(loose?.51:.94+h*.12),z,h*7);g.globalAlpha=1
 }
 const shade=g.createRadialGradient(px,py,.55*s,px,py,(r+1.95)*s)
 for(const [u,v] of [[0,'#05042000'],[.52,'#03062333'],[.78,'#03071d87'],[1,'#020522d8']])shade.addColorStop(u,v)
 g.fillStyle=shade;g.fillRect(0,Math.max(0,floor(ty+s*.5)),W,H)
 if(pulse>0){
  g.beginPath();g.arc(px,py,s*(1-pulse)*8.8,0,tau);g.lineWidth=4*pulse;g.strokeStyle='rgba(121,255,255,'+pulse+')';g.stroke()
 }
 if(!e.steps&&e.y===0&&!move){
  const u=py+s*(.52+sin(now*4)*.04)
  for(let i=0;i<2;i++){
   const z=u-s*i*.11
   poly('#fff47e',px-s*.13,z,px,z+s*.09,px+s*.13,z,px+s*.13,z+.06*s,px,z+.15*s,px-s*.13,z+.06*s)
  }
 }
 if(move&&move.solid){
  let dx=move.dx*(1-k),dy=move.dy*(1-k)
  const X=px+dx*s,Y=py+dy*s
  g.strokeStyle='#81faff';g.lineWidth=.025*s
  rect(X-s*.474,Y-s*.474,s*.948,s*.948,.13*s,'#fff8d42b');g.stroke()
  for(let i=0;i<7;i++){
   let theta=i*.9,l=s*(a*.42+.04)*(.65+.25*sin(i))
   g.beginPath();g.moveTo(X,Y);g.lineTo(X+l*.63*cos(theta+.3),Y+l*.6*sin(theta+.3));g.lineTo(X+l*cos(theta),Y+l*sin(theta));g.strokeStyle='#102052';g.lineWidth=.023*s;g.stroke()
  }
  grad(px+dx*s*.59,py+dy*s*.59,s*.69,'#ffbc27',.62)
  if(!calm)for(let i=0;i<11;i++){
   let mu=(now*5+i*.14)%1,theta=i*.92
   gleam(px+dx*s*.56+s*.45*mu*cos(theta),py+dy*s*.56+s*.45*mu*sin(theta),s*.055*(1-mu),'#fff580')
  }
 }
 let X=px,Y=py-(calm?0:sin(now*3)*s*.018)
 if(exit){Y-=Math.pow(exit,2)*H*1.1;grad(X,Y+s*.7,s*1.1,'#48faff',.85)}
 grad(X,Y,s*1.32,'#28dcff',.27)
 oval(X,Y+.47*s,.32*s,.067*s,'#00062796')
 if(motion.naturalWidth){
  let pose=move?(move.solid?(move.dy>0?5:move.dy<0?4:2):1):win>0||exit?3:0
  let size=s*(pose===4?1.39:1.23)
  g.save();g.translate(X,Y)
  if(facing===1&&pose!==0)g.scale(-1,1)
  g.drawImage(motion,floor((pose===0?now*5:now*19)%8)*208,pose*208,208,208,-size*.594,-size*.5,size,size)
  g.restore()
 }
 fx=fx.filter(p=>{
  p.time+=dt
  if(p.time>=p.dur)return false
  let f=p.time/p.dur
  g.globalAlpha=clamp((1-f)*2.1,0,1)
  let x1=lx+p.x*s,y1=ty+p.y*s
  if(p.msg)label(p.msg,x1,Math.min(y1-s*(.58+f*.79),py-.72*s),clamp(s*.29,17,31),p.c)
  else{
   x1+=p.vx*s*p.time;y1+=s*(p.vy*p.time+3*p.time*p.time)
   if(p.shiny)gleam(x1,y1,p.s*s,p.c)
   else poly(p.c,x1,y1-p.s*s,x1+p.s*s,y1,x1-s*p.s,y1+p.s*s)
  }
  g.globalAlpha=1;return true
 })
 flies(13)
}
window.DigArt={home,render,boom,coverBot,scan(){pulse=1},clear(){fx=[];pulse=shake=win=0;facing=-1},dir(x,y){const dx=x-px,dy=y-py;return Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}}
})()
