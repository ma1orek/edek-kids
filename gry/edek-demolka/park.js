/* Original artwork. Canvas 2D layers are drawn at display density and reused. */
window.Park=(()=>{
'use strict'
const {x0,y0,levels,random,clamp}=Bounce
const pi=Math.PI,tau=2*pi,{sin,cos,min,max}=Math
let c,canvas,W,H,density,sky,lastSky='',clock=0,scene=0,sprites=new Map()
const images=[],sparkles=[],trail=[],floating=[]
for(let n=0;n<46;n++){
 const img=new Image()
 img.src='e'+(n>=37?n+3:n)+'.webp'
 images.push(img)
}
const ink='#20194c',cream='#fffbdc'
function path(fill,stroke,lw=1){
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
}
function rect(x,y,w,h,r,f,s,d){
 c.beginPath()
 if(c.roundRect)c.roundRect(x,y,w,h,r)
 else{r=min(w*.5,h*.5,r);c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r)}
 path(f,s,d)
}
function oval(x,y,w,h,f,s,d,rot=0){c.beginPath();c.ellipse(x,y,w,h,rot,0,tau);path(f,s,d)}
function dot(x,y,r,f,s,d){oval(x,y,r,r,f,s,d)}
function poly(points,f,s,d){c.beginPath();for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);c.closePath();path(f,s,d)}
function line(x,y,a,b,s,d=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);path(null,s,d)}
function grad(x,y,u,v,...colors){let g=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
function vert(y,v,...colors){return grad(0,y,0,v,...colors)}
function glow(x,y,r,col,edge){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,edge);dot(x,y,r,g)}
function at(x,y,s=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)}
function back(){c.restore()}
function star(x,y,r,color='#ffe039',border='#de6724',width=2,angle=0,n=5,inner=.55){
 let p=[]
 for(let j=0;j<2*n;j++){const a=j*pi/n+angle,l=r*(j%2?inner:1);p.push(x+l*sin(a),y-l*cos(a))}
 poly(p,color,border,width)
}
function glint(x,y,r,col='#fff'){star(x,y,r,col,null,0,0,4,.28)}
function gold(x,y,r,a=0){
 at(x,y,r/28,a)
 star(0,2,27,'#f79310','#87343c',5)
 star(0,0,26,vert(-22,20,'#fff78b','#ffdd1b','#ff9910'),'#ffef7a',2)
 star(-1,-1,17,vert(-11,14,'#fff8a4','#ffcb13'),null)
 glint(-11,-9,6);back()
}
function label(t,x,y,size,color='#fff',stroke=ink,weight=4,font='Lilita'){
 c.font=size+'px '+font+', sans-serif';c.textAlign='center';c.textBaseline='middle'
 if(stroke){c.strokeStyle=stroke;c.lineWidth=weight;c.strokeText(t,x,y+1)}
 c.fillStyle=color;c.fillText(t,x,y)
}
function cache(key,x,y,w,h,paint,ss=2){
 if(!sprites.has(key)){
  let prev=c,buf=document.createElement('canvas');buf.width=Math.ceil(w*ss);buf.height=Math.ceil(h*ss)
  c=buf.getContext('2d');c.scale(ss,ss);c.translate(w/2,h/2);c.lineCap=c.lineJoin='round'
  paint();sprites.set(key,buf);c=prev
 }
 c.drawImage(sprites.get(key),x-w/2,y-h/2,w,h)
}
const tones={
 o:['#ffef85','#ffac18','#ed6c18','#a83c36'],
 i:['#cbffff','#59e2ff','#1893ec','#2159ab'],
 m:['#bbffbe','#42e9a1','#04b696','#096583'],
 r:['#e9bfff','#b07bff','#7640ce','#462180'],
 p:['#ffb19b','#ff5366','#ec2559','#9d1c59']
}
function brick(type,w,h){
 const [light,mid,dark,rim]=tones[type],x=-w/2,y=-h/2,R=min(10,h/3)
 rect(x,y,w,h,R,dark,rim,2.4)
 rect(x+1,y+1,w-2,h-7,R,vert(y,y+h,light,mid,mid,dark))
 rect(x+3,y+3,w-6,h-11,R-2,null,'#ffffff6b',1.8)
 line(x+8,y+3,-x-9,y+3,'#ffffffb5',2.4)
 line(x+7,-y-3,-x-7,-y-3,'#5e125a33',2)
 c.save();rect(x+3,y+3,w-6,h-10,R-1);c.clip()
 if(type==='i'){
  for(let k=x-16;k<w;k+=65)poly([k-21,-y,k+5,-y,k+h+7,y,k+h-17,y],'#ffffff59')
  poly([x,y,x+12,y+4,x+4,-y,-x,-y+2,x,-y+2],'#fff4')
  glint(x+9,y+11,5)
 }else if(type==='r'){
  for(let k=x-h;k<w;k+=22)poly([k,-y,k+10,-y,k+h,y,k+h-10,y],'#fff3')
 }else if(type==='p'){
  for(let k=0;k<12;k++)star(0,0,60,'#fff1',null,0,k*.524,2,.095)
 }else{
  let rng=random(w*6+h)
  for(let j=0;j<w*h/165;j++){
   let x1=x+w*rng(),y1=y+h*rng(),r=1.2+2*rng()
   dot(x1,y1+1,r,'#ffffff63');dot(x1,y1,r,dark+'aa')
  }
 }
 back()
 if(type==='p')gold(0,-2,min(w,h)*.36,-.16)
 if(type==='m'&&w>90){
  for(let j=-1;j<2;j++)star(28*j,-2,j?6:9,'#0f987b','#72ffba',1.8,0,4,.54)
 }
}
function roof(w,h,tint){
 const [a,b,d,e]=tones[tint?'r':'p'],top=-h*2/3,bot=h/3
 line(0,top+9,0,top-34,'#7c3d56',5)
 poly([1,top-35,40,top-26,1,top-15],tint?'#fff235':'#22ffcb','#50337b',2.2)
 dot(0,top-37,5,'#ffec5a','#b46124',2)
 poly([-w/2,bot,0,top,w/2,bot],grad(-w/2,0,w/2,12,a,b,b,d),e,5)
 poly([0,top+2,w/2-2,bot-2,w*.25,bot-1],d+'ba')
 poly([-w/2+3,bot-3,0,top+2,-w*.22,bot-3],'#fff4')
 for(let j=0;j<3;j++){
  const t=(j+1)*.25;line(-w*t*.5,top+h*t,w*t*.5,top+h*t,'#fff4',3)
 }
 rect(-w/2,bot-8,w,9,4,vert(bot-8,bot,a,b),e,2)
 dot(0,top+h*.63,12,e);dot(0,top+h*.63,9,'#fff69c');star(0,top+h*.63,7,'#ffac1d',null)
}
function plush(kind){
 const [hi,base,shade,rim]=[
  ['#fff8fc','#fff1eb','#f6b4c1','#a94c7c'],['#fff2a1','#ffb538','#d76a2a','#913c21'],
  ['#fff986','#ffdf21','#ff9518','#b8542a'],['#96fbcc','#38dfaa','#139b90','#175274'],
  ['#ffe3bd','#ff9045','#f64e26','#9f3343'],['#ede2ff','#bdadfa','#8179de','#4f418e']
 ][kind]
 const fur=(x,y,w,h,rot=0)=>oval(x,y,w,h,vert(y-h,y+h,hi,base,base,shade),rim,2,rot)
 const blush=(x,y)=>oval(x,y,4.7,2.6,'#ff668499')
 const deep='#33203b'
 if(kind===0)for(let s of [-1,1]){fur(s*11,-20,7.8,16,s*.24);oval(s*11,-20,3.8,11,'#ff90a5',null,0,s*.24)}
 if(kind===1||kind===5)for(let s of [-1,1]){fur(s*17,-14,10,10);dot(s*17,-14,5,kind===1?'#ee8743':'#f891ac')}
 if(kind===2){fur(0,-19,4,9,.42);fur(-5,-19,3,7,-.65)}
 if(kind===3)for(let s of [-1,1]){fur(s*13,-11,11,11)}
 if(kind===4)for(let s of [-1,1]){
  poly([s*4,-14,s*21,-28,s*22,0],base,rim,2);poly([s*11,-12,s*19,-22,s*19,-4],'#ffb5a2')
 }
 fur(0,15,16,16);oval(0,18,10,11,cream)
 for(let s of [-1,1]){fur(s*17,13,6,9,-s*.85);fur(s*10,26,7.5,6.6);oval(s*10,27,4,3.6,kind===2?'#ff8b18':'#fca3a9')}
 fur(0,kind===0?0:-2,25,kind===0?18.5:21)
 if(kind===4)for(let s of [-1,1])oval(s*9,8,14,9,cream,null,0,-s*.34)
 if(kind!==2&&kind!==3)oval(0,6,10,8,cream)
 for(let s of [-1,1]){
  let xx=s*10.4,yy=kind===3?-9:-3
  if(kind===3)dot(xx,yy,7,'#fff')
  oval(xx,yy,3.6,4.8,deep);dot(xx-1,yy-2,1.45,'#fff');blush(s*17,4)
 }
 if(kind===2){oval(0,6,10,5.5,'#ff9220','#c25632',1.7);line(-6,6,6,6,'#ce5825',1.7)}
 else if(kind===3){c.beginPath();c.arc(0,1,6,.22,pi-.22);path(null,deep,2)}
 else{
  c.beginPath();c.moveTo(-6,7);c.quadraticCurveTo(-3,12,0,6);c.quadraticCurveTo(3,12,6,7);path(null,deep,1.7)
  oval(0,4,kind===5?4.6:3.5,kind===5?5:2.5,kind===0?'#ec5d83':deep)
 }
}
function bubble(k){
 dot(0,0,40,'#134fa65c','#663291',3)
 dot(0,-1,39,vert(-42,45,'#fffceeec','#64e9ffb5','#bf7ef3b5','#ff97e8df'),'#fff',2.4)
 dot(0,-1,36,null,'#81f5ff',2.5)
 at(0,0,1.026);plush(k);back()
 oval(-23,-24,8.5,3.8,'#ffffffe6',null,0,-.8);dot(-31,-12,2.8,'#fff')
 glint(28,19,7)
}
function trampoline(x,y,stretch=0){
 at(x,y)
 oval(0,48,109,15,'#2d275448')
 for(let s of [-1,1]){
  rect(s*74-13,25,28,30,9,'#322c67',ink,3)
  rect(s*74-11,28,24,17,6,'#6c7ed4')
 }
 rect(-94,20,188,30,13,vert(18,50,'#c49aff','#6943d1','#391873'),ink,3.5)
 for(let j=0;j<3;j++){
  let yy=20-(j+1)*(25-stretch)/3
  rect(-71,yy+4,142,13,6,vert(yy,yy+16,'#a8feff','#25ceed','#156ebf'),ink,3)
  line(-53,yy+8,-21,yy+8,'#fff9',2.5)
 }
 for(let s of [-1,1])for(let i=0;i<3;i++)dot(s*(40+15*i),35,4,'#50fbff')
 at(0,stretch)
 oval(0,4,99,19,'#ec3d60',ink,3);oval(0,-2,99,18,vert(-18,10,'#fffba9','#ffcb14','#ff8123'),ink,3)
 oval(0,-4,82,12,'#19b6d2','#fff7a4',3);oval(0,-3,75,8,'#5afaff')
 for(let i=-3;i<4;i++)line(i*26-1,9-i*i*.28,i*26+2,15-i*i*.28,'#fff9',3)
 back()
 dot(0,34,21,'#ffd728',ink,3.5);dot(0,34,16,'#ff6962','#fffeb6',2)
 for(let j of [32,40]){line(-8,j,0,j-6,'#fff',4);line(0,j-6,8,j,'#fff',4)}
 back()
}
function island(x,y,w,h){
 at(x,y)
 cache('isle'+w,0,h/2-6,w+64,h+126,()=>{
  const rng=random(w),X=-w/2,Y=6-h/2
  rect(X+19,Y,w-38,h,48,vert(Y,Y+h,'#73357d','#5f3b9a','#342169'),'#452461',4)
  for(let i=X+35;i<w/2-19;i+=36){
   rect(i-14,Y+18,31,h-22-9*rng(),15,i%3?'#ac59b058':'#6438ac')
   line(i-6,Y+28,i-6,Y+h-24,'#ffc1cd29',3)
  }
  rect(X+1,Y+6,w-2,44,21,vert(Y,Y+51,'#fffa8a','#ffb52e','#df6054'),'#863360',3)
  for(let i=X+23;i<w/2-10;i+=31)dot(i,Y+35,5,'#ffeb83')
  for(let i=X+3;i<w/2-20;i+=34){
   const r=15+11*rng()
   dot(i+11,Y+14,r,'#187785')
   dot(i+11,Y+10,r,vert(Y-10,Y+32,'#d0ff64','#49da88','#09978b'))
  }
  rect(X-9,Y-4,w+18,22,10,vert(Y-4,Y+18,'#ffffac','#bcf451','#44ce83'))
  line(X+6,Y-1,-X-6,Y-1,'#fffee0',4)
  for(const s of [-1,1])for(let j=0;j<3;j++){
   const k=s*(w/2-13-19*j)
   for(let f=0;f<5;f++)dot(k+5*sin(f*tau/5),Y+5+5*cos(f*tau/5),4,j%2?'#fff6ec':'#ff829c')
   dot(k,Y+5,3.7,'#ffca19')
  }
 },1.65)
 back()
}
function cloud(x,y,size){
 at(x,y,size)
 cache('cloud',0,0,314,162,()=>{
  const shape=[[-111,22,42],[-68,-4,62],[-18,4,61],[31,-19,59],[82,2,55],[124,23,31]]
  oval(0,37,149,37,'#a9c5ff')
  for(let [x,y,r] of shape)dot(x,y+5,r,'#badbff')
  for(let [x,y,r] of shape)dot(x,y,r,vert(y-r,60,'#fffefa','#fffefc','#d7ecff'))
  oval(-6,28,139,29,vert(-1,57,'#fffeff00','#d6e8ff'))
 },1.45);back()
}
function balloon(x,y,size,col='#ff5669'){
 at(x,y,size,.08*sin(clock+.2*x))
 cache('bal'+col,0,0,142,202,()=>{
  for(let s of [-1,1])line(s*26,31,s*12,74,'#af5a42',3)
  rect(-16,70,32,24,6,vert(70,94,'#ffce58','#db5860'),'#ae4f51',2)
  rect(-20,67,40,8,4,'#ffef7c')
  for(let j of [1,.75,.49,.21]){
   c.beginPath();c.moveTo(-14*j,49)
   c.bezierCurveTo(-109*j,-35,-59*j,-97,0,-97)
   c.bezierCurveTo(59*j,-97,109*j,-35,14*j,49)
   path(j===.75||j===.21?'#fff8c5':col)
  }
  oval(-29,-68,17,7,'#fff7',null,0,-.72);oval(0,47,19,6,'#ed7751')
 },1.7);back()
}
const themes=[
 ['#299cf3','#52ddff','#fff3b1','#86c3ff','#1e9abf','#4cdab7','#ffd877'],
 ['#7351ce','#f990b4','#ffe595','#de86a4','#a85aab','#e3759e','#ffc473'],
 ['#201664','#384ab6','#ef92ed','#7861bf','#392582','#5358ba','#5a7cdd']
]
function scenery(){
 let key=[W,H,density,scene].join(':')
 if(key===lastSky)return
 lastSky=key
 sky=document.createElement('canvas');sky.width=canvas.width;sky.height=canvas.height
 let prev=c;c=sky.getContext('2d');c.scale(density,density);c.lineJoin=c.lineCap='round'
 const [top,mid,low,haze,far,close,ground]=themes[scene],rng=random(263),s=min(H*.00162,W*.00135),h=H*.77
 rect(0,0,W,H,0,vert(-20,h,top,mid,low))
 const sx=W*.38,sy=H*.56
 glow(sx,sy,W*.53,'#fffed9ac','#ffffcf00')
 for(let j=0;j<27;j++){
  let a=j*.233
  poly([sx,sy,sx+2*W*cos(a),sy+2*H*sin(a),sx+2*W*cos(a+.079),sy+2*H*sin(a+.079)],'#ffffff0c')
 }
 for(let i=0;i<92;i++)glint(W*rng(),h*rng(),(1+4*rng())*s,scene===2?'#ffffdd':'#ffffff91')
 if(scene===2){glow(.74*W,.27*H,100*s,'#fff6ac88','#fff20000');dot(.74*W,.27*H,37*s,'#fffee1')}
 c.globalAlpha=scene===2?.21:.58
 for(let j=-1;j<W/(220*s)+3;j++)cloud((200*j+33*rng())*s,h-(100+rng()*82)*s,s*(1.15+rng()*.46))
 c.globalAlpha=1
 for(let j=0;j<3;j++){
  c.globalAlpha=[.36,.51,.75][j]
  for(let i=-100*s;i<W+150*s;i+=(60+80*rng())*s){
   const h1=(100+180*rng()-j*55)*s,w1=(80+80*rng())*s
   rect(i,h-h1+j*45*s,w1,max(w1,Math.abs(h1)+400*s),w1/2,[haze,far,close][j])
   oval(i+w1*.22,h-h1+j*45*s+w1*.36,w1*.06,w1*.19,'#ffffff61',null,0,.54)
  }
 }
 
 c.globalAlpha=.72
 at(W*.27,h-60*s,1.25*s)
 for(let dir of [-1,1])line(dir*70,154,0,-9,far,10)
 for(let r of [98,88,57,38])dot(0,0,r,null,'#ffffffc0',3)
 for(let j=0;j<14;j++){
  let a=j*tau/14,x=95*cos(a),y=95*sin(a)
  line(0,0,x,y,'#ffffffbe',3)
  rect(x-10,y-2,20,17,6,[haze,low,mid][j%3],'#fff',1.6)
 }
 dot(0,0,17,'#fff');dot(0,0,12,mid);back()
 c.globalAlpha=.68
 for(let i=-20*s;i<W+90*s;i+=110*s){
  const y=h+(rng()*120-15)*s
  at(i,y,s*(.62+rng()*.45))
  rect(-49,-26,98,95,10,low)
  poly([-65,-24,0,-94,65,-24],jcolor())
  for(let u=-2;u<3;u+=2)poly([u*22-10,-24,0,-94,u*22+10,-24],'#fffc')
  line(0,-94,0,-117,far,3);poly([1,-117,31,-108,1,-101],mid);back()
 }
 function jcolor(){return rng()>.48?'#fa7487':'#9772e0'}
 c.globalAlpha=1
 rect(0,h+89*s,W,H,0,vert(h,H,ground,far))
 for(let i=0;i<2;i++){
  c.globalAlpha=scene===2?.32:i?.85:.6
  for(let x=-70*s;x<W+175*s;x+=170*s)cloud(x,h+(94+i*75-52*rng())*s,(1.17+rng()*.63)*s)
 }
 c.globalAlpha=1
 const fade=c.createLinearGradient(0,.68*H,0,H);fade.addColorStop(0,'#2a429500');fade.addColorStop(1,scene===2?'#181055':'#3e5abdc2')
 rect(0,.65*H,W,H,0,fade)
 c=prev
}
function backdrop(theme,t){
 scene=theme;clock=t;scenery()
 c.setTransform(density,0,0,density,0,0);c.lineCap=c.lineJoin='round'
 c.drawImage(sky,0,0,W,H)
 const s=min(W/810,H/570)
 c.globalAlpha=theme===2?.47:.82
 cloud(W*.085+sin(t*.19)*23,H*.218,1.06*s)
 cloud(W*.9+sin(t*.12)*39,H*.28,.86*s)
 c.globalAlpha=theme===2?.67:.89
 balloon(.81*W+15*cos(t*.18),.237*H+8*sin(t*.82),s*.39,'#9b69f2')
 balloon(.175*W+12*cos(t*.33),.33*H+9*sin(t*.67),s*.52)
 c.globalAlpha=1
 for(let j=0;j<24;j++){
  let a=t*.22+j*1.74
  glint(W*(.5+.49*sin(j*34.7)+.018*sin(a)),H*(.4+.34*cos(j*321)),s*(.6+4*(.5+.5*sin(a*8))),'#fff9')
 }
}

function edek(n,x,y,size,a){
 let im=images[n]
 at(x,y,1,a)
 if(im.complete&&im.naturalWidth)c.drawImage(im,-size/2,-size/2,size,size)
 back()
}
function burst(x,y,n,pal,speed=210){
 for(let j=0;j<n;j++){
  const a=Math.random()*tau,v=speed*(.3+Math.random())
  sparkles.push({x,y,vx:cos(a)*v,vy:sin(a)*v-95,spin:Math.random()*15-7,size:3+Math.random()*8,age:0,life:.41+Math.random()*.57,color:pal[j%pal.length],style:j%4})
 }
 if(sparkles.length>190)sparkles.splice(0,sparkles.length-190)
}
function note(pos,text,color='#ffda28'){
 floating.push({...pos,text,color,age:0,life:1.04})
}
function ring(pos,color,r=155){
 floating.push({...pos,ring:r,color,age:0,life:.43})
}
const confetti=['#ff4981','#fff68e','#58ffda','#56d8ff','#fff','#ba7aff']
function event(ev,p,d,pl,lift=0){
 if(p&&lift&&p.x<418&&ev!=='save'&&ev!=='break')p={x:p.x,y:p.y+lift*clamp((418-p.x)/280,0,1)**2}
 switch(ev){
 case 'jump':burst(p.x,p.y+45,40,confetti,182);ring({x:p.x,y:p.y+50},'#8ffbff',80);break
 case 'token':note(p,'+250');burst(p.x,p.y,18,['#ffeb56','#fff'],140);break
 case 'break':burst(p.x,p.y,8,tones[d.t]||tones.p,177)
  if([3,6,10,15,20].includes(d.count)){
    const prev=floating.find(e=>e.combo)
    if(prev)floating.splice(floating.indexOf(prev),1)
    note({x:clamp(p.x,525,930),y:p.y-24},(pl?'Seria ':'Combo ')+'×'+d.count,'#fff');floating[floating.length-1].combo=true
   }
  break
 case 'save':burst(p.x,p.y,26,confetti);ring(p,'#ffffcd',95);floating.push({...p,skin:d,age:0,life:1.15});break
 case 'pop':ring(p,'#ffec70',202);burst(p.x,p.y,25,confetti,388);break
 case 'dive':ring(p,'#fff',73);break
 case 'wave':ring(p,'#4bfaff',d?216:172);ring(p,'#fff',110);burst(p.x,p.y,22,['#fff','#45f8ff','#ffe138'],295);break
 case 'all':for(const e of floating)if(e.skin!=null)e.retiring=1;burst(p.x,p.y,48,confetti,440);break
 }
}
function fx(dt,won){
 for(let k=sparkles.length-1;k>=0;k--){
  const e=sparkles[k];e.age+=dt
  if(e.age>e.life){sparkles.splice(k,1);continue}
  e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=565*dt
  at(e.x,e.y,e.size*(1-(e.age/e.life)**3),e.spin*e.age)
  if(e.style===0)star(0,0,1.3,e.color,null)
  else if(e.style===1)glint(0,0,1.14,e.color)
  else rect(-.7,-.5,1.4,1,.25,e.color)
  back()
 }
 for(let j=floating.length-1;j>=0;j--){
  const e=floating[j],q=(e.age+=dt)/e.life
  if(q>=1){floating.splice(j,1);continue}
  c.globalAlpha=clamp((1-q)*4,0,1)
  if(e.text){
   if(won&&e.combo)at(729,436,1+.12*sin(q*pi))
   else at(e.x,max(171,e.y-40-58*q),1+.2*sin(q*pi))
   label(e.text,0,0,30,e.color,ink,6);back()
  }else if(e.ring){
   dot(e.x,e.y,1+e.ring*(1-(1-q)**3),null,e.color,(1-q)*12)
  }else{
   if(e.retiring)c.globalAlpha*=clamp(e.retiring-=dt*4,0,1)
   if(e.retiring<=0){floating.splice(j,1);c.globalAlpha=1;continue}
   at(e.x-90*q*q,max(54,e.y-170*q),1.2+sin(q*pi)*.58,.22*sin(q*tau));plush(e.skin);back()
  }
  c.globalAlpha=1
 }
}
function showTitle(pl,x,y,maxW,scale){
 at(x,y,scale,-.075)
 const title=(t,size,cy,w,colors)=>{
  c.font=size+'px Lilita,sans-serif'
  const k=w/c.measureText(t).width
  at(0,cy);c.scale(k,1)
  for(const [dy,col,sw] of [[7,'#221654',21],[1,'#fffefc',19],[3,'#211955',14],[7,'#74408d',9],[1,'#281655',9]])
   label(t,0,dy,size,col,col,sw)
  label(t,0,0,size,vert(-.36*size,.37*size,...colors),null);back()
 }
 title(pl?'EDEK':'EDEK’S',84,-39,pl?216:274,['#fff','#fff','#84e8ff'])
 title(pl?'DEMOLKA':'BIG BOUNCE',pl?92:82,30,maxW,['#fff995','#ffe91d','#ff9e14'])
 for(let s of [-1,1]){
  const off=(pl?126:154)*s
  gold(off+s*15,-41,24,.23*s)
  glint(off+s*45,-63,12,'#fffdce');glint(off+s*57,-40,6)
 }
 back()
}
function ribbon(x,y,size){
 at(x,y,size)
 for(let j=5;j>=0;j--){
  c.beginPath();c.moveTo(-616,538+19*j)
  c.bezierCurveTo(-150,584+20*j,-340,180+23*j,-35,12+18*j)
  c.lineWidth=28;c.strokeStyle=['#fffff8','#fff443','#ff9341','#ff5379','#8c69ff','#3ce6ff'][j];c.stroke()
 }
 back()
}
function mainArt(t,cover=false,pl=false){
 backdrop(0,t)
 let portrait=W/H<.93
 let s=cover?W/1100:portrait?min(W/606,H/875):min(H/615,W/1080)
 let cx=W/2,cy=H*(cover?.51:portrait?.494:.51)
 at(cx,cy,s)
 const sway=sin(t*2.35)
 let ex=cover?-233:portrait?-142:-339,ey=(cover?0:portrait?-19:5)+sway*10
 let bx=cover?256:portrait?147:335,by=cover?105:portrait?79:98
 let k=cover?1.55:portrait?.83:1
 if(!cover){
  island(ex-27,214,224,91)
  at(ex-29,163,1.05);trampoline(0,0);back()
 }
 at(bx,by,k,.08+.025*sin(t*2.6))
 island(0,62,320,124)
 for(let i of [-1,1]){
  at(i*93,5,1);brick('o',69,106);back()
  at(i*93,-62,1);brick('m',116,31);back()
  at(i*93,-98,1);roof(112,60,i<0?0:1);back()
 }
 at(0,19);brick('p',97,83);back()
 at(0,-38);brick('i',181,36);back()
 at(0,-116+4*sin(3*t),1.58,-.16);bubble(0);back()
 back()
 if(!cover){
  for(let i=0;i<11;i++)dot(ex-28+sin(i*1.72+t)*21,145-i*11,5+i*.52,'#fff8')
 }
 ribbon(ex,ey+.07*H/s,cover?1.55:.91)
 for(let j=0;j<2;j++){
  at(ex+(cover?212:portrait?65:148)+j*83,ey+(cover?108:portrait?111:29)+sin(j+t*2)*8+j*55,cover?1.8:portrait?.65:1.08,-.42+.2*j+.1*sin(t*2))
  if(j===0)bubble(2);else gold(0,0,25);back()
 }
 const bits=cover?[[44,-219,'m'],[214,206,'o'],[-140,228,'i'],[-411,-190,'p'],[429,145,'m'],[465,-199,'o'],[-125,-208,'i']]:
  portrait?[[-251,-164,'m'],[34,158,'o'],[256,-153,'i']]:[[-477,-139,'m'],[137,84,'i'],[-77,103,'o'],[504,-181,'o'],[432,188,'i'],[-247,119,'p']]
 bits.forEach(([x,y,type],j)=>{
  at(x+sin(t+j)*8,y+9*sin(t*2.3+j),cover?1.24:portrait?.8:1,(j%2?1:-1)*.52+.22*sin(t+j));brick(type,49+j%3*8,46);back()
 })
 let rng=random(33)
 for(let i=0;i<(cover?77:49);i++){
  const ax=(rng()-.5)*(portrait?631:1110),ay=(rng()-.5)*(cover?599:470)
  at(ax,ay+9*sin(t+i),rng()*.7+.4,t+i)
  if(i%3===0)glint(0,0,11)
  else rect(-4,-9,8,18,3,confetti[i%6]);back()
 }
 glow(ex,ey,cover?312:180,'#fffdfaaa','#fffade00')
 edek(cover?37:37+Math.round(4+4*sin(2.35*t)),ex,ey,cover?757:portrait?368:470,.34+sin(2*t)*.038)
 if(!cover){
  const wide=pl?422:475
  showTitle(pl,9,portrait?-271:-181,wide,portrait?min(1.05,(H/s*.47-127)/405):.94)
  if(!portrait){
   gold(-129,-31,29,.28+.16*sway)
   gold(177,-61,20,-.26+.2*sway)
  }
 }else{
  gold(-13,-106,50,.23)
  gold(420,-101,42,.37)
  glint(43,-128,21)
 }
 back()
}
function frame(state,dt){
 const {game:g,aim:a,index,t,pl}=state
 if(!g||state.mode==='home'||state.mode==='map'){
  mainArt(t,false,pl);return
 }
 const phone=W/H<.93
 backdrop(levels[index][2],t)
 let ui=state.safe,top=ui.top+(phone?135:H<501?48:70),bottom=ui.bottom+(phone?132:H<501?66:132)
 let k=min(W/(phone?1076:1124),(H-top-bottom)/534)
 k=max(k,.2)
 // Portrait starts the spring lower. Its extra arc finishes before the first block.
 const lift=phone?clamp((H-top-bottom)/k-560,0,622)*.73:0
 const extra=x=>lift*(clamp((418-x)/280,0,1)**2)
 const fly=g.phase==='fly',active=fly&&!g.hero.gone
 const focus=fly&&state.motion?clamp((g.t-.18)/.77,0,1):0
 const zoom=1+focus*(phone?.42:.21)
 let target=active&&!g.won?clamp(g.hero.position.x+177,632,819):786
 let xx=540+(target-540)*focus*.88
 let yy=265+focus*(active?clamp(g.hero.position.y-260,-140,115):100)*.53
 const shake=state.motion?state.shake:0
 const ox=W/2-xx*k*zoom+sin(t*85)*shake*k,oy=top+(H-top-bottom)/2-yy*k*zoom+cos(t*121)*shake*k-lift*k*(.53-.36*focus)
 state.view={x:ox,y:oy,k:k*zoom,lift}
 at(ox,oy,k*zoom)
 island(138,505+lift,235,111);island(764,508,670,128)
 let press=state.ready,stretch=press*11+sin(t*3)*2
 if(fly)stretch=-21*Math.exp(-g.t*8)*sin(g.t*30)
 trampoline(x0,454+lift,stretch)
 for(const b of g.parts){
  if(b.gone)continue
  let {x,y}=b.position,w=b.w,h=b.h
  at(x,y,1,b.angle)
  switch(b.typeId){
   case 'toy':cache('toy'+b.skin,0,0,90,90,()=>bubble(b.skin));break
   case 'roof':cache('roof'+w+'_'+b.tint,0,0,w+30,h*2+97,()=>roof(w,h,b.tint));break
   default:cache(b.typeId+w+'x'+h,0,0,w+6,h+6,()=>brick(b.typeId,w,h))
  }
  back()
 }
 if(!g.coin){
  const {x,y}=g.token
  glow(x,y,51,'#ffee64cc','#fffb8c00')
  gold(x,y+3*sin(t*3),26,sin(t*4)*.21)
  glint(x+18,y-13,5+3*sin(t*4))
 }
 if(g.phase==='aim'){
  const tx=a.x,ty=a.at((tx-x0)/a.vx).y
  const stop=(tx-x0)/a.vx, big=phone?1.17:1
  const spacing=lift>80?.030:.057
  for(let u=(clock%spacing);u<stop;u+=spacing){
   let p=a.at(u);if(u<(lift>80?.037:.085))continue
   dot(p.x,p.y+extra(p.x),(6-u*1.72)*big,'#fff','#2d286893',2.2*big)
  }
  at(tx,ty,big,t*.62)
  for(let j=0;j<4;j++){
   c.rotate(pi/2);c.beginPath();c.arc(0,0,22+1.5*sin(t*5),.22,1.34);path(null,ink,8);path(null,'#fff',4)
  }
  dot(0,0,4,'#ffe93a',ink,2);back()
  let counter=Math.floor(t*8)%12
  const size=phone?246:181
  let n=press>.2?32+Math.round(press*4):counter
  edek(n,x0,452+lift-size*(.322-.024*press)+stretch,size,.024*sin(t*3))
  trail.length=0
 }else if(active&&!g.won){
  let h={x:g.hero.position.x,y:g.hero.position.y+extra(g.hero.position.x)}
  trail.push({...h});if(trail.length>17)trail.shift()
  for(let i=0;i<trail.length;i++){
   let f=i/trail.length,p=trail[i]
   dot(p.x,p.y,f*36,i%2?'#fff38ac9':'#fff9')
   glint(p.x+sin(i*4)*32,p.y+cos(i*4)*32,7*f)
  }
  const dive=g.special==='dive'
  glow(h.x,h.y,76,dive?'#ffa72fdd':'#68ffffcf','#99fbff00')
  dot(h.x,h.y,49,'#66ffff38',dive?'#fff75f':'#eaffff99',3)
  const angle=dive?1.9:g.t<.75?.36+.25*sin(g.t*6):.19+.45*sin(6*g.t)+g.hero.angle*.38
  edek(12+Math.floor(g.t*16)%12,h.x,h.y,phone?208:149,angle)
 }
 if(g.won&&g.t>0){
  const r=state.victory, via=state.via||{x:655,y:385},q=1-(1-clamp(r/.54,0,1))**3
  const x=via.x*(1-q)+729*q,y=via.y*(1-q)+q*(297+13*sin(6*t))-sin(q*pi)*65
  glow(x,y,145*q+3,'#fffadaef','#fff48b00')
  edek(24+Math.floor(t*8)%8,x,y,157+123*q,.06*sin(5*t))
  if(r>.36){
   let i=0
   for(const b of g.parts)if(b.typeId==='toy'){
    const a=pi*(.06+i*.88/(g.total-1)),p=clamp((r-.36-i*.06)/.32,0,1)
    if(p>0){
     at(x+147*cos(a),y-102*sin(a)+7*sin(6*t+i),p*1.38,.14*sin(6*t+i))
     cache('plush'+b.skin,0,0,80,80,()=>plush(b.skin));back()
    }
    i++
   }
  }
 }
 fx(dt,g.won)
 back()
}
function size(el,w,h,dpr){
 canvas=el;W=w;H=h;density=min(dpr,2,Math.sqrt(3300000/(w*h)))
 el.width=Math.round(w*density);el.height=Math.round(h*density)
 c=el.getContext('2d',{alpha:false})
}
function icon(k){
 let prev=c,buf=document.createElement('canvas');buf.width=buf.height=160
 c=buf.getContext('2d');c.translate(80,82);c.scale(2.12,2.12);c.lineJoin=c.lineCap='round'
 if(k===6)gold(0,0,31);else plush(k)
 c=prev;return buf.toDataURL()
}
return {size,frame,images,icon,event,reset(){sparkles.length=floating.length=trail.length=0},poster:()=>mainArt(1.05,true)}
})()

