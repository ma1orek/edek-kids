/* Edek Demolka | deterministic playfield in world pixels. MIT engine packaged separately. */
(function(host,M){
'use strict';
const {Engine,Body,Bodies,Composite,Events,Vector}=M;
const step=1000/120, floor=508, x0=138,y0=388, gravity=1200;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function random(s){return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
const levels=[
 ['Piankowy zamek','Foam Castle',0],
 ['Poczta balonowa','Balloon Post',0],
 ['Skoczne schodki','Spring Steps',0],
 ['Most do chmur','Cloud Bridge',0],
 ['Owocowe wieże','Fruit Towers',1],
 ['Karuzela','Whirligig',1],
 ['Królicze uszy','Bunny Ears',1],
 ['Słodki pałac','Candy Palace',1],
 ['Nocny ekspres','Night Express',2],
 ['Księżycowa brama','Moon Gate',2],
 ['Wielki wóz','Big Dipper',2],
 ['Pod gwiazdami','Starlight Circus',2]
];
// The pointer selects a point along the arc. Seconds are quantised like the fixed-step integrator.
function aim(x,y){
 x=clamp(x,438,1040);y=clamp(y,66,510)
 const time=.734+(x-615)*.00073, vx=(x-x0)/time, vy=clamp((y-y0)/time-600*(time+step/1000),-899,-175)
 return {x,y,vx,vy,at:t=>({x:x0+t*vx,y:y0+t*vy+600*t*(t+step/1000)})}
}
function play(index,seed,emit=()=>{}){
 const rng=random((seed^Math.imul(seed,0x97229a35))>>>0), eng=Engine.create({positionIterations:9,velocityIterations:7,gravity:{x:0,y:1,scale:gravity/1e6}})
 const difficulty=Math.min(1,index/8)
 const parts=[],waiting=[],events=[],shift=(Math.floor(rng()*3)-1)*10
 let hero=null,shot=0,streak=0,chain=0,bonus=0,freed=0,total=0,blocks=0,points=0,time=0,
     special='',spent=false,idle=0,status='aim',timeWon=-1,hasHit=false,coin=false
 const offset=Math.floor(rng()*6)
 const token={x:390+rng()*84,y:[238,162,210,137,123,155,227,144,192,109,153,131][index]}
 function add(body,type,w,h){
  Object.assign(body,{typeId:type,w,h,home:{...body.position},gone:false,scheduled:false})
  parts.push(body);Composite.add(eng.world,body);return body
 }
 function rect(x,y,w,h,t='o'){
  const opt={density:({i:.0009,o:.0011,m:.00125,r:.0025,p:.0012})[t],friction:.67,frictionStatic:1.2,restitution:t==='r'?.81:.095,frictionAir:.006,slop:.015,chamfer:{radius:Math.min(4,h*.1),quality:2}}
  return add(Bodies.rectangle(x+shift,floor-y-h/2,w-.22,h-.14,opt),t,w,h)
 }
 function cap(x,y,w=100,c=0){
  const h=w*.54,b=add(Bodies.polygon(x+shift,floor-y-h/3,3,w/2,{density:.00083,friction:.6}),'roof',w,h)
  Body.setVertices(b,[{x:-w/2,y:h/3},{x:0,y:-2*h/3},{x:w/2,y:h/3}])
  b.tint=c;return b
 }
 function toy(x,y){
  const b=add(Bodies.circle(x+shift,floor-y-39.5,39.5,{density:.00075,friction:.63,restitution:.15},24),'toy',80,80)
  b.skin=(offset+total*5)%6;total++;return b
 }
 function room(x,y,left='o',right='o',top='m',inside='t',width=148){
  for(const s of [-1,1])rect(x+s*(width-34)/2,y,34,90,s===-1?left:right)
  rect(x,y+90,width+10,29,top)
  if(inside==='t')toy(x,y)
  else if(inside)rect(x,y,74,74,inside)
  return y+119
 }
 function plinth(x,y,t='p',w=82){rect(x,y,w,70,t);return y+70}
 function stack(x,y,n,t='i',w=90){for(let i=0;i<n;i++)rect(x,y+i*44,w,44,i%2?t:'o');return y+n*44}
 function tower(x,y,a='o',b='o',c='m',pet='t',w=148,col=0){cap(x,room(x,y,a,b,c,pet,w),w+8,col)}
 function pair(x,y,heroSide=true){
  rect(x-52,y,54,76,heroSide?'p':'i');rect(x+52,y,54,76,heroSide?'i':'p')
  rect(x,y+76,176,30,'m');return y+106
 }
 switch(index){
 case 0:
  tower(619,plinth(619,0,'p',116),'i','i','o')
  tower(942,plinth(942,0,'o',120),'i','o','m')
  tower(781,room(781,0,'o','o','i','p'),'m','m','o','p',148,1)
  break
 case 1:
  toy(548,stack(548,0,2)); tower(738,pair(738,0),'m','i','o','p',148,1)
  tower(946,stack(946,0,4,'i',128),'i','o','m')
  break
 case 2:
  tower(544,0,'i','m','o')
  cap(706,plinth(706,stack(706,0,2)),104,1)
  tower(867,room(867,0,'r','i','o','p'),'m','m','o')
  toy(995,stack(995,0,6,'m'))
  break
 case 3:
  room(573,0,'o','i');room(932,0,'i','o')
  rect(752,119,397,32,'i')
  tower(752,151,'o','o','m','t',148,1)
  plinth(595,151);plinth(914,151)
  break
 case 4:
  tower(543,pair(543,0),'i','r','o')
  toy(750,plinth(750,0,'m',115))
  tower(959,room(959,0,'m','o','i','p'),'i','i','o','t',148,1)
  break
 case 5:
  tower(536,stack(536,0,1,'i',136),'r','i','o','p')
  tower(731,room(731,0,'m','m','o'),'i','o','m','t',148,1)
  tower(932,pair(932,0,false),'o','o','m','t')
  break
 case 6:
  tower(554,room(554,0,'i','m','r','t'),'o','o','m','p')
  toy(745,stack(745,0,1))
  tower(937,room(937,0,'m','i','r','p'),'o','i','m','t')
  break
 case 7:
  tower(550,0,'r','o','i','t',148,1)
  tower(757,room(757,pair(757,0,false),'m','m','o','p'),'i','i','m','t',148,0)
  tower(960,plinth(960,0,'o',122),'r','i','o','t',148,1)
  break
 case 8:
  rect(746,0,485,36,'r')
  for(let k=0;k<3;k++){
   let x=574+k*162
   room(x,36,k===1?'o':'i','m','o',k===1?'p':'t')
   if(k===1)tower(x,155,'i','i','r','t',148,1)
   else cap(x,155,140)
  }
  break
 case 9:
  room(548,0,'o','r','i','p');room(948,0,'i','m','o')
  room(548,119,'i','i','o');room(948,119,'o','i','m','p')
  rect(748,238,440,28,'r'); toy(749,266)
  cap(565,266,108,1);cap(931,266,108,1)
  break
 case 10:
  tower(517,pair(517,0,false),'r','o','m','t',142)
  tower(706,0,'m','i','o','t',140,1)
  tower(914,room(914,0,'i','r','o','t',168),'r','i','m','p',148)
  break
 case 11:
  tower(539,room(539,0,'r','i','o','t'),'o','m','r','p')
  tower(748,room(748,plinth(748,0,'o',127),'i','r','m','p'),'i','i','o','t',148,1)
  tower(949,room(949,0,'i','o','r','p'),'m','r','i','t')
 }
 const ground=Bodies.rectangle(764,583,670,150,{isStatic:true,friction:.88})
 ground.typeId='floor';Composite.add(eng.world,ground)
 function fire(a){
  if(status!=='aim')return false
  shot++;time=streak=idle=0;spent=hasHit=false;special='';status='fly'
  hero=Bodies.circle(x0,y0,39,{density:.004,friction:.26,restitution:.40,frictionAir:0},32)
  hero.typeId='hero';Body.setVelocity(hero,{x:a.vx/60,y:a.vy/60})
  Composite.add(eng.world,hero);emit('jump',{x:x0,y:y0},shot);return true
 }
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
 function remove(b){b.gone=true;Composite.remove(eng.world,b)}
 function crack(b,delay=0){
  if(!b||b.gone||b.scheduled||b===hero||b===ground)return
  b.scheduled=true;waiting.push([time+delay,b])
 }
 function gust(center,radius,power){
  for(const b of parts){
   if(b.gone)continue
   const p=b.position,d=dist(p,center),reach=d-Math.min(55,Math.max(b.w,b.h)*.28)
   if(reach>radius)continue
   const mass=clamp(5/b.mass,.65,1.35)
   const f=(1-clamp(reach/radius,0,.95))*power*mass
   const {x,y}=Vector.normalise(Vector.sub(p,center))
   Body.setVelocity(b,{x:b.velocity.x+x*f+1.4,y:b.velocity.y+(y*.7-.85)*f})
   Body.setAngularVelocity(b,clamp(b.angularVelocity+x*f*.023,-.4,.4))
   if(b.typeId==='toy'&&reach<radius*.8||b.typeId==='p'&&reach<radius*.93||b.typeId==='i'&&reach<radius*.88||b.typeId!=='r'&&reach<radius*.46)crack(b,.02+.12*d/radius)
  }
 }
 function pop(b){
  if(b.gone)return
  const p={...b.position},t=b.typeId;remove(b)
  if(t==='toy'){
   freed++;points+=1800/total;emit('save',p,b.skin)
   if(freed===total){timeWon=time;spent=true;emit('all',p)}
  }else{
   blocks++;streak++;chain=Math.max(chain,streak)
   const gain=20+Math.min(8,streak-1)*4
   points+=gain;emit('break',p,{t,w:b.w,h:b.h,count:streak,gain})
   if(t==='p'){gust(p,204-difficulty*62,14-difficulty*4);emit('pop',p)}
  }
 }
 function power(type){
  if(status!=='fly'||spent||hero.gone||timeWon>=0)return false
  spent=true;special=type
  if(type==='dive'){
   Body.setVelocity(hero,{x:hero.velocity.x*.18,y:19})
   emit('dive',{...hero.position})
  }else{
   gust({...hero.position},172,16);emit('wave',{...hero.position})
   Body.setVelocity(hero,{x:hero.velocity.x+2.7,y:-5})
  }
  return true
 }
 Events.on(eng,'collisionStart',e=>{
  for(const {bodyA:a,bodyB:b,collision:c} of e.pairs){
   if(a.gone||b.gone)continue
   let v=Math.abs(Vector.dot(Vector.sub(a.velocity,b.velocity),c.normal))
   if(a===hero||b===hero){
    let t=a===hero?b:a
    if(!hasHit){hasHit=true;emit('impact',{...hero.position},t.typeId)}
    if(special==='dive'){special='slam';events.push({center:{...hero.position}})}
    if((v>1.15+difficulty*1.6&&t.typeId!=='r')||t.typeId==='toy'||special==='slam'||v>12)crack(t)
    if(v>4&&t!==ground)events.push({hit:t,velocity:{...hero.velocity}})
   }else if(time>.055){
    for(const z of [a,b])if(z!==ground&&v>({i:3.4,o:5.7,m:6.7,r:11,roof:4.7,toy:2.9,p:3.6}[z.typeId])*(1+difficulty*.58))crack(z)
   }
  }
 })
 function tick(){
  if(status!=='fly')return
  time+=step/1000
  Engine.update(eng,step)
  while(events.length){
   const e=events.shift()
   if(e.center){gust(e.center,216,19);emit('wave',e.center,1)}
   else{
    const p=e.hit.position
    for(const b of parts){
     if(b.gone||b===e.hit||dist(b.position,p)>124-difficulty*37)continue
     Body.setVelocity(b,{x:b.velocity.x+e.velocity.x*(.29-.18*difficulty),y:b.velocity.y-1.6+difficulty})
     Body.setAngularVelocity(b,b.angularVelocity+(b.position.y>p.y?.052:-.052))
    }
   }
  }
  const pos=hero.position
  if(!coin&&dist(pos,token)<60){coin=true;bonus=250;points+=bonus;emit('token',{...token})}
  let activity=0
  for(const b of parts){
   if(b.gone)continue
   if(b.position.y>575||b.position.x<375||b.position.x>1160)crack(b)
   if(b.typeId==='toy'&&(b.position.y-b.home.y>48+difficulty*25||Math.abs(b.position.x-b.home.x)>70+difficulty*56))crack(b)
   activity=Math.max(activity,b.speed)
  }
  for(let k=waiting.length-1;k>=0;k--){
   if(waiting[k][0]<=time)pop(waiting.splice(k,1)[0][1])
  }
  if(!hero.gone){
   if(pos.y>578||pos.x>1180||pos.x<10){remove(hero);spent=true}
   else activity=Math.max(activity,hero.speed)
  }
  idle=activity<.67?idle+step/1000:0
  if(timeWon>=0?time-timeWon>1.13:!waiting.length&&(time>4.65||time>.78&&idle>.33)){
   if(!hero.gone)remove(hero)

   if(timeWon>=0||shot===3){
    status='end';if(freed===total)points+=(3-shot)*350
    emit('end',null,game.result())
   }else{status='aim';emit('ready',null,streak)}
  }
 }
 const game={parts,token,fire,power,tick,get hero(){return hero},get t(){return time},get phase(){return status},
  get jumps(){return 3-shot},get special(){return special},get available(){return status==='fly'&&!spent},
  get saved(){return freed},get total(){return total},get chain(){return chain},get count(){return streak},
  get score(){return Math.round(points)},get coin(){return coin},get won(){return timeWon>=0},
  result(){return {score:Math.max(1,Math.round(points)),rescued:freed,total,chain,blocks,coin,shot,stars:freed===total?Math.min(3,4-shot+(coin?1:0)):0}}}
 return game
}
host.Bounce={play,aim,levels,x0,y0,floor,step,random,clamp}
})(typeof window==='undefined'?module.exports:window,typeof window==='undefined'?require('./matter.min.js'):window.Matter);

