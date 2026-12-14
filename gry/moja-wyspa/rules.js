import * as C from './camp.js'
import * as M from './collision.js'
// Distances in island metres. The room host is the sole writer of the journal.
export const sites=[
 [0,-2.8,-2.35,[2,1,0,0],'Home0'], [0,0,5.75,[2,1,0,0],'Pier'],
 [0,0,8.75,[],'Launch'],[1,2.7,-2.25,[0,1,2,0],'Home1'],[1,0,8.75,[],'Launch'],
 [2,-2.8,-2.35,[2,0,0,2],'Home2'],[2,0,8.75,[],'Launch'],
 [0,2.8,-2.35,[2,1,0,0],'Home1'],[0,0,-4.75,[1,2,0,0],'Tower']]
export const items=[
 [[-.85,.95,0],[1.35,.2,1],[-3,1.33,0],[3.25,2,0],[-4.8,-.4,1],[-.34,3.8,0],[2.5,4.35,1],[4.65,-.95,0],[-2.8,4,0],[4.52,.42,1],[.5,-1.64,1],[-4.85,2.78,0]],
 [[-1.6,3.8,2],[2,2.55,1],[-3.15,-.4,2],[-1,-3,1],[4.36,.63,2],[-4,2.7,0],[.5,.29,2],[3.7,4.34,0]],
 [[2,3.6,3],[-1.2,2.25,0],[3.85,-.54,0],[-3.7,1.36,3],[.99,-2.5,3],[2.44,-4,0],[-4.6,3,1],[4,2.9,1]]]

for(let list of items)list.push(...C.extra,...C.extension)
export const trees=C.trees,props=C.names
export const dur=12
export const gates=[[-1.8,1.5,2,-1.8],[1.9,-2.3,.4,2.3],[-2.5,2.6,-1.9,1.5]]
export const dist=Math.hypot,limit=(x,l,h)=>Math.max(l,Math.min(x,h))
export const newPlayer=(i=0)=>({x:(i%2?1:-1)*Math.ceil(i/2)*.82,z:2.24+(i>2?1.13:i===1?-.82:0),angle:0,target:null,busy:0,walk:0,stars:0,lane:0,vel:0,slot:i,energy:100,inside:0,fishing:0,action:'idle'})
export function fresh(seed=1){return C.prepare({version:3,seed,stage:0,bag:[0,0,0,0],taken:[0,0,0],crew:{},time:0,sea:0,hits:0,possible:0,score:0,seq:0,event:null,delay:0,roof:0,plot:1})}
export const isle=s=>s.roam??sites[s.stage]?.[0]??0

export function lot(s,i){
 const a=sites[i],v=s.spots?.[i]
 if(v)return [a[0],v[0],v[1],a[3],a[4]]
 return (i===0||i===7)&&s.plot===-1?[a[0],-a[1],...a.slice(2)]:a
}
export const site=s=>s.roam==null?lot(s,s.stage):sites[[2,4,6][s.roam]]
export const touring=s=>s.roam!=null
export const isHome=i=>[0,3,5,7].includes(i)
export const yaw=(s,i)=>s.spots[i]?.[2]??(lot(s,i)[1]<0?.29:-.29)
export function structures(s,k=isle(s)){
 let h=C.structures(s,k)
 for(let i=0;i<s.stage;i++){
  const [a,x,z]=lot(s,i)
  if(a===k&&(isHome(i)||i===8))h.push([x,z,i===8?1.16:1.83,i===8?18:6,i+1,yaw(s,i),s.spots[i]?.[3]??(i===0?s.roof:1)])
 }
 return h
}
export function solids(s,k=isle(s)){
 return structures(s,k).concat(C.liveTrees(s,k).filter(a=>a[3]).map(([x,z])=>[x,z,.4,17]))
}
export function inLand(s,k,x,z,margin=0){
 const g=C.growth(s,k)
 return dist(x,z+g)<=6.81+g-margin
}
export function available(s,k,j,blocks=structures(s,k)){
 const [x,z,n,l=0]=items[k][j]
 return l<=s.size[k]&&!(s.taken[k]>>j&1)&&!blocks.some(([a,b,r])=>dist(a-x,b-z)<r+.06)
}
export function find(s,p,type=-1){
 let best=Infinity,index=-1,k=isle(s),blocks=structures(s,k)
 items[k].forEach(([x,z,a],i)=>{
  if(type>=0?a!==type:!(s.bag[a]<site(s)?.[3][a]))return
  let d=dist(x-p.x,z-p.z)
  if(Object.values(s.crew).some(a=>a!==p&&(a.target?.[2]===i||a.job?.[0]===i)))d+=25
  if(available(s,k,i,blocks)&&d<best){best=d;index=i}
 })
 return index
}
export function next(s,p){return ready(s)?99:find(s,p)}
export const reason=(s,k,n)=>n===6&&isHome(s.stage)?(ready(s)?0:4):C.reason(s,k,n)
export const expense=(s,k,n)=>n===6&&isHome(s.stage)?Object.fromEntries(site(s)[3].flatMap((a,i)=>a?[[i,a]]:[])):C.expense(s,k,n)
export const front=(x,z,a,g=2.06)=>[x+Math.sin(a)*g,z+Math.cos(a)*g]
export function check(s,k,t,x,z,a,move=0){
 const r=C.recipes[t]?.[4]
 if(!r||!Number.isFinite(x+z+a)||!inLand(s,k,x,z,r))return 1
 if(Math.abs(x)<r+1&&z>4.78-r||k===0&&dist(x,z+4.75)<1.17+r)return 2
 const b=solids(s,k).filter(v=>!move||v[4]!==move)
 if(b.some(([u,v,w])=>dist(u-x,v-z)<r+w+.07))return 3
 const [u,v]=front(x,z,a)
 if(t===6&&(!inLand(s,k,u,v,.12)||b.some(([i,j,w])=>dist(u-i,v-j)<w+.19)))return 4
 for(const [i,j,w,n,,ang] of b){
  if(n!==6)continue
  const [fx,fz]=front(i,j,ang)
  if(dist(fx-x,fz-z)<r+.15)return 4
 }
 return 0
}
export function suggested(s,t,move=0){
 const k=isle(s)
 if(move){let v=structures(s).find(b=>b[4]===move);if(v)return [v[0],v[1],v[5],v[6]]}
 if(t===6&&isHome(s.stage)){
  const [,x,z]=site(s),a=yaw(s,s.stage)
  if(!check(s,k,t,x,z,a))return [x,z,a,s.roof]
 }
 const a=C.growth(s,k)
 for(const [x,z] of [[-1.6,.68],[2.12,1.66],[3,-2.5],[-3,-2.5],[.4,-1.7],[.32,-3.3]]){
  if(!check(s,k,t,x,z,0))return [x,z,0,s.roof]
 }
 for(let z=4;z>=-6-a*2;z-=.75)for(let x=-6-a;x<6+a;x+=.75){
  if(!check(s,k,t,x,z,0))return [x,z,0,s.roof]
 }
 return [0,0,0,s.roof]
}
export function valid(s){
 return s?.version===4&&Array.isArray(s.builds)&&s.builds.length<=57&&Array.isArray(s.size)&&s.size.length===3&&Number.isFinite(s.clock)&&Array.isArray(s.cut)&&Array.isArray(s.hearth)&&s.spots&&(s.roam==null||s.stage===9&&[0,1,2].includes(s.roam))&&[0,1,2].includes(s.roof)&&Number.isFinite(s.delay)&&Number.isInteger(s.score)&&Number.isInteger(s.stage)&&s.stage>=0&&s.stage<=9&&Number.isFinite(s.time)&&Number.isFinite(s.sea)&&s.sea>=0&&s.sea<=dur&&Array.isArray(s.bag)&&s.bag.length===18&&s.bag.every(x=>Number.isInteger(x)&&x>=0&&x<1000)&&Array.isArray(s.taken)&&s.taken.length===3&&s.taken.every(Number.isInteger)&&s.crew&&Object.keys(s.crew).length<=5&&Object.values(s.crew).every(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.angle)&&Number.isFinite(p.lane)&&p.slot>=0&&p.slot<5)
}
export function ready(s){return site(s)?.[3].every((n,i)=>s.bag[i]>=n)}
const fields=new WeakMap()
export function terrain(s,k=isle(s)){
 const stamp=[s.stage,k,s.seq,s.size[k],s.cut[k],s.taken[k],s.builds.length,s.roam].join('.')
 let v=fields.get(s)
 if(v?.stamp!==stamp){
  const built=structures(s,k),f=M.outdoors(s,k,built)
  items[k].forEach(([x,z,n],j)=>{
   if(![0,1,5].includes(n)||!available(s,k,j,built))return
   const r=n===0?.424:n===1?.37:.407
   f.blocks.push({x,z,r,extent:r,item:j})
  })
  v={stamp,f};fields.set(s,v)
 }
 return v.f
}
export function resettle(s){
 if(!s.sea)M.fitCrew(Object.values(s.crew),terrain(s))
}
function displace(s,k,x,z,r){
 for(const a of Object.values(s.crew)){
  if(a.inside)continue
  if(a.target)paths.delete(a.target)
  if(dist(a.x-x,a.z-z)>=r+.34)continue
  a.target=null;a.job=null;a.busy=0;a.action='idle';a.haul=0;a.walk=0;a.fishing=0
 }
}
function construct(s,k,id,p,t,x,z,a,roof,move){
 if(!C.recipes[t]?.[3]||check(s,k,t,x,z,a,move)||!Number.isInteger(roof)||roof<0||roof>2||Math.abs(a)>10)return
 let code=move
 const main=!move&&t===6&&isHome(s.stage)
 if(move){
  let b=structures(s,k).find(v=>v[4]===move&&v[3]===t)
  if(!b||t!==6||Object.values(s.crew).some(p=>p.inside===move))return
 }else{
  if(reason(s,k,t))return
  C.pay(s,expense(s,k,t))
  s.recipes|=1<<t
  if(main){code=++s.stage;s.score+=100}
  else{const free=s.builds.findIndex(o=>o[0]<0);code=(free>=0?free:s.builds.length)+20}
 }
 if(code<20){s.spots[code-1]=[x,z,a,roof];if(code===1)s.roof=roof}
 else s.builds[code-20]=[k,x,z,t,a,roof]
 displace(s,k,x,z,C.recipes[t][4])
 p.target=null;p.job=null;p.haul=0;p.fishing=0
 if(t===6){
  ;[p.x,p.z]=front(x,z,a);p.angle=a+Math.PI
 }
 s.delay=1.12;p.action='cheer';p.busy=1.04
 C.event(s,id,code<20?'build':'place',x,z,code<20?code-1:code-20)
 resettle(s)
}
export function command(s,id,c){
 const p=s.crew[id],k=isle(s)
 if(!p||s.sea||!Array.isArray(c)||!c.every(Number.isFinite)||s.delay>0)return
 if(c[0]===4&&s.stage===9&&s.roam==null){s.roam=0;return}
 if(s.stage===9&&!touring(s))return
 let [op,x,z,a,angle,roof,move=0]=c
 if(op===18){if(!p.inside)return;p.inside=0;p.target=null;p.walk=0;p.roomGoal=null;resettle(s);return}
 if(op===19||op===14||op===21){C.perform(s,k,id,p,c);return}
 if(p.inside&&op===23&&Number.isFinite(x+z)){p.roomGoal=M.free(M.room,limit(x,-3.02,3.02),limit(z,-2.25,2.24));return}
 if(p.inside||p.busy)return
 if(op===22){p.fishing=0;p.target=null;return}
 if(op===16&&p.fishing){C.catchFish(s,id,p);return}
 p.fishing=0
 if(op===10){construct(s,k,id,p,x,z,a,angle,roof,move);return}
 if(op===11){
  if(!(s.tools&1))return
  let tree=C.liveTrees(s,k).find(q=>q[2]===x&&q[3])
  if(tree)C.direction(p,tree[0],tree[1],200+x)
  return
 }
 if(op===16){
  if(s.tools&2)C.direction(p,0,k||s.stage>=2?9.24:6.68,120)
  return
 }
 if(op===17){
  const b=structures(s,k).find(o=>o[4]===x&&o[3]===6)
  if(b){const [u,v]=front(b[0],b[1],b[5]);C.direction(p,u,v,300+x)}
  return
 }
 if(op>=13){C.perform(s,k,id,p,c);if(op===13&&x===7)resettle(s);return}
 if(op===5&&Math.abs(x)===1&&s.stage===0){s.plot=x;for(let a of Object.values(s.crew))if(a.target?.[2]===99)a.target=null;return}
 if(op===3&&[0,1,2].includes(x)&&s.stage===0){s.roof=x;return}
 if(op===2&&Number.isFinite(x)&&Number.isFinite(z)){
  const g=C.growth(s,k)
  if((s.stage>=2||k)&&Math.abs(x)<1.02&&z>5.16){p.target=[limit(x,-.44,.44),limit(z,5.16,9.3),-1];return}
  const d=Math.min(1,(6.78+g)/Math.max(.001,dist(x,z+g)))
  p.target=[...M.free(terrain(s),x*d,(z+g)*d-g),-1];return
 }
 if(op===0)x=next(s,p)
 if(op!==0&&op!==1)return
 if(x===99&&ready(s)){
  if(isHome(s.stage)){construct(s,k,id,p,6,...suggested(s,6),0);return}
  const [,u,v,,model]=site(s)
  p.target=[u,v+(model==='Tower'?1.65:0),99]
 }else if(Number.isInteger(x)&&x>=0&&x<items[k].length&&available(s,k,x))
  p.target=[...items[k][x].slice(0,2),x]
}
function reach(s,p,id,i,x,z){
 const k=isle(s)
 if(i>=300){
  const h=structures(s,k).find(o=>o[4]===i-300&&o[3]===6)
  if(h){p.inside=i-300;p.roomGoal=null;p.ix=0;p.iz=1.27;p.angle=0;C.event(s,id,'enter');resettle(s)}
 }else if(i>=200){
  const j=i-200,t=C.liveTrees(s,k).find(q=>q[2]===j&&q[3])
  if(!t)return
  if(j<32)s.cut[k]|=1<<j
  else {let b=s.builds[j-32];b[0]=-1}
  C.give(s,0,4);C.give(s,5,1);C.give(s,4,2);C.event(s,id,'timber',x,z,j)
 }else if(i===120){
  p.fishing=.001;p.angle=0;p.action='idle';C.event(s,id,'cast',x,z)
 }else if(i!==99){
  if(!available(s,k,i))return
  const n=items[k][i][2]
  C.give(s,n,[4,6,8].includes(n)?2:1);s.taken[k]|=1<<i
  if(!touring(s))s.score+=10
  C.event(s,id,'get',x,z,n)
 }else if(ready(s)&&site(s)[1]===x&&site(s)[2]===z){
  let [,,,cost,model]=site(s)
  for(const a of Object.values(s.crew)){a.target=null;a.job=null;a.busy=0;a.action='idle';a.haul=0;a.walk=0;a.fishing=0;if(model==='Launch'||model==='Tower')a.inside=0}
  if(model==='Launch'){
   s.sea=.001;s.hits=0;s.possible=0;C.event(s,id,'sail',x,z,k)
   for(let a of Object.values(s.crew)){a.lane=0;a.vel=0;a.action='boat'}
   return
  }
  if(model==='Tower')displace(s,k,x,z,1.3)
  cost.forEach((v,j)=>s.bag[j]-=v)
  s.score+=100;C.event(s,id,'build',x,z,s.stage);s.stage++;s.delay=1.12
  p.action='cheer';p.busy=1.05;resettle(s)
 }
}
// A short local path over the walkable disk keeps automatic jobs clear of custom buildings.
const paths=new WeakMap()
function way(goal,f,x,z,near){
 let via=paths.get(goal)
 if(!via){via=M.route(f,x,z,goal[0],goal[1],near);paths.set(goal,via)}
 const visible=(u,v)=>{
  const count=Math.ceil(dist(u-x,v-z)/.08)
  for(let i=1;i<=count;i++)if(!M.clear(f,x+(u-x)*i/count,z+(v-z)*i/count,.001))return false
  return true
 }
 while(via.length&&dist(x-via.at(-1)[0],z-via.at(-1)[1])<.095)via.pop()
 for(let n=Math.min(8,via.length);n>=2;n--){
  if(visible(...via.at(-n))){via.length-=n-1;break}
 }
 return via.at(-1)||goal
}
function land(s,p,id,input,dt){
 const k=isle(s)
 let [dx,dz]=input,d=dist(dx,dz)
 if(p.inside){
  if(d>.08)p.roomGoal=null
  if(p.roomGoal){
   const [u,v]=way(p.roomGoal,M.room,p.ix,p.iz,.055)
   dx=u-p.ix;dz=v-p.iz;d=dist(dx,dz)
   if(d<.047){p.roomGoal=null;dx=dz=d=0}
  }
  p.walk=0
  if(d>.001){
   const speed=Math.min(1,d+(p.roomGoal?1:0))*Math.min(dt*1.72,d)/d
   const [x,z]=M.walk(M.room,p.ix,p.iz,p.ix+dx*speed,p.iz+dz*speed)
   p.walk=dist(x-p.ix,z-p.iz)/dt
   if(p.walk<.018)p.roomGoal=null
   else p.angle=Math.atan2(x-p.ix,z-p.iz)
   p.ix=x;p.iz=z
  }
  return
 }
 if(p.busy>0){
  let before=p.busy;p.busy=Math.max(0,before-dt)
  if(p.job&&((p.action==='pick'&&before>.33&&p.busy<=.33)||(p.action==='cut'&&before>.28&&p.busy<=.28))){
   const job=p.job;p.job=null;reach(s,p,id,...job)
  }
  if(!p.busy){p.action='idle';p.haul=0}
  return
 }
 if(s.delay>0||(s.stage===9&&!touring(s)))return
 if(d>.1){p.target=null;p.fishing=0}
 const auto=!!p.target
 if(!auto&&d<.06){p.walk=0;return}
 const field=terrain(s,k)
 if(auto){
  const [x,z,i]=p.target
  if(i>=0&&i<99&&!available(s,k,i)||i>=200&&i<300&&!C.liveTrees(s,k).some(q=>q[2]===i-200&&q[3])){p.target=null;return}
  dx=x-p.x;dz=z-p.z;d=dist(dx,dz)
  let near=i===99?(site(s)[4]==='Launch'?.51:site(s)[4]==='Pier'?1.52:.37):i>=300?.29:i>=200?.82:i===120?.12:i<0?.08:.47
  if(d<near){
   p.target=null;p.walk=0
   if(i>=0){
    p.angle=Math.atan2(dx,dz)
    if(i===99){
     const [,u,v]=site(s)
     p.angle=Math.atan2(u-p.x,v-p.z);reach(s,p,id,i,u,v)
    }else if(i===120||i>=300)reach(s,p,id,i,x,z)
    else {p.busy=i>=200?1.72:.67;p.action=i>=200?'cut':'pick';p.job=[i,x,z]}
   }
   return
  }
  const [u,v]=way(p.target,field,p.x,p.z,near)
  dx=u-p.x;dz=v-p.z;d=dist(dx,dz)
 }
 dx/=d;dz/=d
 const speed=Math.min(d,dt*(p.energy<15?1.86:2.56)*(auto?1:Math.min(d*1.35,1)))
 const [u,v]=M.walk(field,p.x,p.z,p.x+dx*speed,p.z+dz*speed)
 p.walk=dist(u-p.x,v-p.z)/dt
 if(p.walk>.03)p.angle=Math.atan2(u-p.x,v-p.z)
 if(auto&&p.walk<.018)p.target=null
 p.x=u;p.z=v
}
export function tick(s,inputs,dt){
 if(s.stage===9&&!touring(s)&&s.delay<=0)return
 s.time+=dt;C.heartbeat(s,isle(s),dt);s.delay=Math.max(0,s.delay-dt)
 if(s.sea){
  const k=isle(s),old=s.sea
  s.sea+=dt
  for(const [id,p] of Object.entries(s.crew)){
   let steer=inputs[id]?.[0]||0
   p.vel+=(steer*5.2-p.vel)*(1-Math.exp(-dt*9));const fairway=3.25*limit(Math.min(s.sea,dur-s.sea)/1.62,0,1)
   p.lane=limit(p.lane+dt*p.vel,-fairway,fairway)
   gates[k].forEach((lane,i)=>{
    const at=(i+1)*dur/5
    if(old<at&&s.sea>=at){
     const hit=Math.abs(lane-p.lane)<1.12
     s.possible++
     if(hit){s.hits++;if(!touring(s)){p.stars++;s.score+=25}}
     p.bell=hit?i+1:-i-1
    }
   })
  }
  if(s.sea>=dur){
   if(touring(s))s.roam=(s.roam+1)%3;else s.stage++;s.sea=0;s.delay=.64
   if(s.stage===7)s.taken[0]=0
   for(const p of Object.values(s.crew)){let {slot,stars,energy}=p;const [x,z]=[[0,5.86],[-.44,4.52],[.44,4.52],[-1.28,4.05],[1.28,4.05]][slot];Object.assign(p,newPlayer(slot),{stars,energy,x,z,angle:Math.PI,bell:0,job:null,haul:0,roomGoal:null})}
   C.event(s,'','arrive',0,5.85,k);resettle(s)
  }
  return
 }
 const f=terrain(s),crew=Object.values(s.crew)
 for(const p of crew){
  if(!p.inside&&!M.clear(f,p.x,p.z,-.001))[p.x,p.z]=M.free(f,p.x,p.z)
 }
 for(const [id,p] of Object.entries(s.crew)){if(s.sea)break;land(s,p,id,inputs[id]||[0,0],dt)}
 if(!s.sea&&crew.length>1)M.separate(crew,terrain(s))
}