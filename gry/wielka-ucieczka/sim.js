export const gates=[12,26,41], starts=[1,12.85,26.85], camps=[[3.3,-1.85],[9.55,-2.14],[19.65,-2.12],[24.56,-1.76],[31.27,-2.26],[36.02,-2.3]]
// x, z, width, depth, height, geometry, palette
export const ledges=[
 [5.9,0,2.06,1.41,.75,'book',0],[9.35,2.18,1.8,1.8,.96,'drum'],[10.8,1.6,1,1,1,'cube',2],
 [14.2,1.8,2.06,1.41,.5,'book',2],[17.75,-1.87,1,1,1,'cube',0],[19.2,2.12,1.8,1.8,.96,'drum'],[23.58,-.38,1,1,1,'cube',1],
 [29.5,1.37,2.06,1.41,.75,'book',2],[33.65,-1.52,1.8,1.8,.96,'drum'],[38.1,1.67,1.6,1.6,.89,'cube',3],
 [35.55,2.12,2.06,1.41,.5,'book',0],[39.9,-1.86,1,1,1,'cube',1]]
export const targets=[[[5.9,0,.75]],[[15.85,-1.48,0],[22.06,1.57,0]],[[29.5,1.37,.75],[33.65,-1.52,.96],[38.1,1.67,.89]]]
export const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
export const distance=(x,z,X,Z)=>Math.hypot(x-X,z-Z)
// Distances to the solid part of a prop. The bristles and fabric trim are flexible.
const sole=.165
export function clearance(x,z,item){
 const [a,b,w,d,,k]=item
 if(k==='drum')return Math.hypot(x-a,z-b)-.94
 const dx=Math.abs(x-a)-w*.5,dz=Math.abs(z-b)-d*.5
 return dx<=0||dz<=0?Math.max(dx,dz):Math.hypot(dx,dz)
}
export function ground(x,z,top=9,margin=.04){
 let h=0
 for(const item of ledges){
  if(item[4]>top||item[4]<=h||Math.abs(x-item[0])>item[2]/2+margin+.07)continue
  if(clearance(x,z,item)<=margin)h=item[4]
 }
 return h
}
// Keep the vacuum centre on a walkable curve. Advance by distance along the curve
// so turns do not cause speed spikes. Yarn attracts it to the nearest point.
const tracks=[
 [[1.95,.095],[3,.28],[4.12,1.52],[4.75,1.67],[6.88,1.72],[7.4,1.59],[7.78,1.13],[8.17,.54],[8.76,.18],[10.78,.01]],
 [[13.91,-.33],[15.48,-.76],[17.22,-.11],[18.86,.02],[20.7,.04],[21.5,.66],[22.58,1.39],[23.97,1.4],[24.94,1.05]],
 [[28,-.38],[28.42,-.33],[30.54,-.27],[31.15,-.14],[31.9,.13],[32.87,.42],[33.65,.42],[34.67,.37],[35.57,.14],[36.69,-.12],[37.16,-.27],[37.56,-.33],[39.18,-.33],[39.86,.23]]
]
export function route(l,x){
 const path=tracks[l]
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[c,d]=path[i]
  if(x<=c||i===path.length-1)return b+(d-b)*clamp((x-a)/(c-a),0,1)
 }
}
function patrol(g,l,orb,dt){
 const v=g.vc,path=tracks[l],lo=path[0][0],hi=path.at(-1)[0]
 let dest
 if(orb){
  let best=Infinity
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],dx=path[i][0]-x,dz=path[i][1]-z
   let f=clamp(((orb.x-x)*dx+(orb.z-z)*dz)/(dx*dx+dz*dz),0,1)
   let r=(x+dx*f-orb.x)**2+(z+dz*f-orb.z)**2
   if(r<best){best=r;dest=x+dx*f}
  }
 }else{
  if(v[0]>=hi)v[2]=-1
  if(v[0]<=lo)v[2]=1
  dest=v[2]>0?hi:lo
 }
 const speed=(orb?2.75:1.75+.32*l)*dt
 const oldX=v[0],oldZ=v[1]
 let dx=clamp(dest-oldX,-speed,speed),dz=route(l,oldX+dx)-oldZ
 const f=Math.min(1,speed/Math.max(.00001,Math.hypot(dx,dz)))
 v[0]+=dx*f;v[1]+=dz*f
 if(Math.abs(dx)>.0001)v[2]=Math.sign(dx)
 if(Math.hypot(dx,dz)>.0001)v[3]=Math.atan2(-dz,dx)
}
function moveBody(g,p,x,z,y){
 const L=starts[g.level]-.77,R=gates[g.level]+(g.door>.76?.17:-.37)
 x=clamp(x,L,R);z=clamp(z,-2.36,2.36)
 for(const item of ledges){
  const [a,b,w,d,h,k]=item
  if(h<=y+.004||Math.abs(x-a)>w/2+.24||Math.abs(z-b)>d/2+.24)continue
  const dx=k==='drum'?x-a:x-clamp(x,a-w/2,a+w/2)
  const dz=k==='drum'?z-b:z-clamp(z,b-d/2,b+d/2)
  const len=Math.hypot(dx,dz),r=sole+(k==='drum'?.94:0)
  if(len>=r||len<1e-8)continue
  const nx=dx/len,nz=dz/len,into=Math.min(0,nx*p.dx+nz*p.dz)
  x+=nx*(r-len);z+=nz*(r-len)
  p.dx-=nx*into;p.dz-=nz*into
 }
 p.x=clamp(x,L,R);p.z=clamp(z,-2.36,2.36)
}
function splitGroup(g,dt){
 const team=g.p
 for(let i=0;i<team.length;i++)for(let j=i+1;j<team.length;j++){
  const a=team[i],b=team[j],dx=b.x-a.x,dz=b.z-a.z
  if(a.hurt||b.hurt||a.wait&&b.wait||Math.abs(a.y-b.y)>.75)continue
  const d=Math.hypot(dx,dz)
  if(d>.43)continue
  const f=Math.min(1,dt*22)*(.43-d)
  const x=d>.0001?dx/d:0,z=d>.0001?dz/d:1
  // No shoving other players off high platforms.
  if(!a.wait&&ground(a.x-x*f,a.z-z*f,9,.12)>=a.y-.08)moveBody(g,a,a.x-x*f*.5,a.z-z*f*.5,a.y)
  if(!b.wait&&ground(b.x+x*f,b.z+z*f,9,.12)>=b.y-.08)moveBody(g,b,b.x+x*f*.5,b.z+z*f*.5,b.y)
 }
}
export function player(id,i,l=0){
 return {id,i,x:starts[l]-.48*(i%2),z:([0,-1.16,1.16,-2,2])[i],y:0,dx:0,dz:0,vy:0,face:1.57,run:0,air:0,step:0,jump:0,land:0,grace:.105,queued:0,pressed:false,quiet:false,safe:false,heat:0,hurt:0,immune:1.3,cool:0,toss:0,wait:false}
}
export function game(ids=['solo'],seed=32){
 return {seed,ids,p:ids.map((id,i)=>player(id,i)),level:0,t:0,lt:0,left:165,hits:0,saves:0,pads:0,order:seed%2?[1,0,2]:[0,2,1],limit:0,open:false,door:0,orb:null,vc:[9,route(0,9),1,0],cat:[7,1,0,7],event:'',ev:0,serial:0,won:0,score:0,quietTime:0,decoys:0}
}
function note(g,event,t=1.65){g.event=event;g.ev=t;g.serial++}
export function goal(g){
 let j=g.level
 if(g.open)return [gates[j],0,0]
 return targets[j][j===2?g.order[g.pads]:j===1?g.pads:0]
}
function bump(g,p,cat){
 if(p.hurt||p.safe||p.immune||p.wait)return
 g.hits++;p.hurt=.68;p.heat=0;g.left=Math.max(0,g.left-3);note(g,cat?'caught':'swept')
}
export function tick(g,inputs,dt){
 if(g.won)return
 const l=g.level,L=starts[l],R=gates[l]
 g.lt+=dt;g.t+=dt;g.left-=dt;g.ev=Math.max(0,g.ev-dt)
 if(g.left<=0){g.left=0;g.won=-1;note(g,'time');return}
 if(g.limit>0&&(g.limit-=dt)<=0){g.pads=0;note(g,'late')}
 if(g.open)g.door=Math.min(1,g.door+dt*1.6)
 const orb=g.orb, distracted=orb&&orb.age>.28
 if(orb&&(orb.age+=dt)>4.4)g.orb=null
 const cat=g.cat,v=g.vc
 const tx=distracted?orb.x:L+(R-L)*(.52+.329*Math.sin(g.lt*(.67+.1*l)+.72))
 cat[3]=tx
 cat[0]+=clamp(tx-cat[0],-dt*4,dt*4)
 cat[1]=distracted?orb.z:Math.sin(g.lt*1.55)*1.62
 cat[2]=distracted?0:((g.lt+2.25)%(6.7-l*.55))<3.75?1:0
 patrol(g,l,distracted?orb:null,dt)
 splitGroup(g,dt)
 for(const p of g.p){
  let a=inputs.get(p.id)||{}
  if(p.hurt>0){
   if((p.hurt-=dt)<=0)Object.assign(p,player(p.id,p.i,l),{immune:3})
   continue
  }
  if(p.wait)continue
  p.immune=Math.max(0,p.immune-dt);p.cool=Math.max(0,p.cool-dt);p.land=Math.max(0,p.land-dt)
  p.quiet=!!a.q
  if(a.b&&p.cool===0&&l>0&&!g.orb&&!g.p.some(q=>q.toss>0)){
   p.toss=.54;p.cool=6;g.decoys++;note(g,'yarn')
  }
  if(p.toss>0){
   if(p.toss>=.32&&p.toss-dt<.32){
    let x=clamp(p.x+Math.sin(p.face)*3.1,L+1.3,R-1.4),z=clamp(p.z+Math.cos(p.face)*3,-2,2)
    if(ground(x,z,9,.21)>0){
     let gap=Infinity,free=z
     for(let i=-21;i<=21;i++)if(Math.abs(i/10-z)<gap&&!ground(x,i/10,9,.21)){gap=Math.abs(i/10-z);free=i/10}
     z=free
    }
    g.orb={a:p.x+.3*Math.sin(p.face),b:p.z+.3*Math.cos(p.face),h:p.y+.76,x,z,age:0}
   }
   p.toss=Math.max(0,p.toss-dt)
  }
  let x=a.x||0,z=a.z||0,len=Math.hypot(x,z),speed=(p.quiet?1.39:3.26)/Math.max(1,len)
  let f=1-Math.exp(-dt*(p.air?11:21))
  p.dx+=(x*speed-p.dx)*f;p.dz+=(z*speed-p.dz)*f
  if(len>.1)p.face=Math.atan2(x,z)
  if(a.j&&!p.pressed)p.queued=.155
  else p.queued=Math.max(0,p.queued-dt)
  p.pressed=!!a.j
  p.grace=p.air?Math.max(0,p.grace-dt):.105
  if(p.queued>0&&p.grace>0&&p.land<.158){p.vy=5.8;p.jump++;p.air=1;p.grace=0;p.queued=0}
  p.vy-=13.8*dt
  const ny=p.y+p.vy*dt,beforeX=p.x,beforeZ=p.z
  moveBody(g,p,p.x+p.dx*dt,p.z+p.dz*dt,Math.max(ny,p.y))
  // Smaller support radius than body radius prevents snapping up a wall.
  const h=ground(p.x,p.z,Math.max(ny,p.y)+.004,.122)
  if(ny<=h&&p.vy<=0){if(p.air)p.land=.19;p.air=0;p.y=h;p.vy=0}
  else {p.y=ny;p.air=1}
  let walk=distance(p.x,p.z,beforeX,beforeZ)
  p.run=walk/dt
  if(!p.air)p.step+=walk
  p.safe=p.y<.14&&camps.some(([cx,cz])=>Math.abs(p.x-cx)<1.07&&Math.abs(p.z-cz)<.84)
  const under=cat[2]&&distance(p.x,p.z,cat[0],cat[1])<2.1&&!p.safe&&!p.immune
  p.heat=clamp(p.heat+dt*(under&&(p.run>1.55||p.air)?1.19+l*.28:-1.6),0,1)
  if(p.safe&&p.run>.18)g.quietTime+=dt
  if(p.heat>=1)bump(g,p,true)
  const gap=distance(p.x,p.z,v[0],v[1])
  if((p.y<.5&&gap<.973||p.y<.637&&gap<.32))bump(g,p,false)
  if(p.hurt)continue
  if(!g.open&&!p.air){
   const [gx,gz,h]=goal(g)
   if(distance(p.x,p.z,gx,gz)<(l===0?.85:.69)&&Math.abs(p.y-h)<.28){
    g.pads++
    if(g.pads===l+1){g.open=true;g.limit=0;note(g,'open')}
    else {if(l===1)g.limit=9;note(g,'chime',.85)}
   }
  }
  if(g.door>.76&&p.x>=R-.09){p.wait=true;p.run=p.dx=p.dz=0}
 }
 if(g.left<=0){g.won=-1;note(g,'time');return}
 if(g.p.length&&g.p.every(p=>p.wait)){
  if(l===2){
   g.won=1;g.score=300+Math.ceil(g.left)*4+Math.max(0,200-25*g.hits);note(g,'win')
  }else{
   g.level++;g.pads=0;g.lt=0;g.open=false;g.door=0;g.orb=null
   g.p=g.p.map(p=>player(p.id,p.i,g.level))
   g.vc=[R+9,route(g.level,R+9),1,0];g.cat=[R+7,0,0,R+7];note(g,l?'melody':'unlocked',2)
  }
 }
}
